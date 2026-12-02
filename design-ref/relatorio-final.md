# Relatório final: etapas 5, 6 e 7, animações e README

Base: commit `e28e405`. Plano: `design-ref/plano-final.md`.

Situação: **implementado e verificado. Sem `git add`, commit, push nem deploy.**
- O `.env.local` não foi lido nem editado, e o número real não apareceu em nenhuma saída. Nos builds com o valor do `.env.local`, só contei ocorrências do número fictício.
- Fora do projeto, li só a pasta das originais (`fotos-clube-originais`), sem alterar nada. Também usei a pasta temporária da sessão (scratchpad do Claude Code) para scripts de diagnóstico e os JSON do Lighthouse; nada do projeto depende dela (ver seção 3).
- Única dependência nova: `sharp` 0.35.5 em `devDependencies`, com versão exata. Lighthouse 13.6.0 e `@axe-core/cli` 4.14.1 rodaram só via `npx`.
- CLAUDE.md: só os 5 trechos das exceções (seção 2.1).

## 1. O que abrir primeiro

1. **`design-ref/telas/`**: 12 capturas (6 rotas × 375 e 1280px), do build com número fictício, com `reduce` (tudo parado e visível).
2. **`npm run dev`**, para ver as animações (as capturas não mostram movimento). Confira:
   - Home: brasão e título entrando, brasas subindo e o parallax das montanhas ao rolar;
   - /historia: a linha do tempo se desenhando;
   - /galeria: polaroides caindo e o lightbox (teclado: Tab, Enter, setas, Esc).
3. **`scripts/otimizar-fotos.mjs`**: o script comentado para iniciante. É o conceito 1 da entrevista (seção 8).
4. **`design-ref/perguntas-conteudo.md`**: 19 perguntas para a diretoria, os pais e os desbravadores.

## 2. Decisões que tomei sozinho

### 2.1 CLAUDE.md (só as exceções autorizadas)
| Trecho | Mudança |
|---|---|
| Rota `/galeria` | "12 a 24" → "até 24 fotos (pode ter menos de 12)" |
| Fotos originais | "+ que entram no repositório (privado)" |
| Design, movimento | interação 150–250 ms; entradas e ambiente podem passar (entradas até 900 ms) |
| Como trabalhar, etapas | exceção: 5, 6 e 7 numa sessão |
| Etapas 5 e 6 | o assistente escreve o código, por exceção autorizada |

`public/galeria/` **não** entrou no `.gitignore`: as versões processadas vão para o repositório. As originais nunca estiveram no projeto.

### 2.2 Script e fotos
| Tema | Decisão | Por quê |
|---|---|---|
| Larguras | 480, 960, 1600 **menores que a original** + a própria largura original como a maior, quando ela é menor que 1600 | A maioria das originais tem 1280px (vieram do WhatsApp). Só com 480/960, o lightbox mostraria 960 esticado. Nunca amplia: 864px → `[480, 864]` |
| Ordem das operações | Duas passadas: (1) `autoOrient` + `flatten` → pixels crus; (2) `extract` (corte) + `flop` → pixels crus; depois cada largura | No sharp, a ordem entre girar e cortar muda o resultado. Separando as passadas, a ordem fica garantida |
| `metadata().autoOrient` | O corte é calculado com essas medidas, e o script confere se batem com o que o sharp gerou | Pedido seu. Nenhuma original tem orientação EXIF hoje, mas o código está pronto |
| Apagar `public/galeria/` | Só **depois** de validar a lista (zod) e conferir que todas as originais existem. Se uma foto falhar no meio, o script apaga a pasta inteira (o site fica no estado vazio, nunca com galeria pela metade) | Um erro de digitação não apaga a galeria que já existe |
| Pasta das originais | O script recusa pasta dentro do projeto, comparando com `path.relative` (no Windows, ignora maiúsculas e minúsculas) | Originais nunca entram no Git |
| Campos novos em `gallery-photos.json` | `pageOnly` (foto só em página) e `crop` (frações por lado) | O campo pedido e o "corte parte do chão" da diretoria (`{ "bottom": 0.25 }`, 1600×1200 → 1600×900) |
| Manifest | `{ slug, alt, width, height, widths, blurDataUrl, pageOnly }` | `pageOnly` é o único campo além do pedido: a página precisa saber o que fica fora da galeria |
| Slugs | Nome do arquivo sem extensão; `unidade-moria` como pedido | Rastreável até a original. Nenhum contém nome de pessoa |
| Alt da foto do portal | "Portal de bambu com a faixa Desbravadores, entre barracas num gramado" | Você não passou um alt para ela. Descreve só a cena |
| Qualidade | AVIF 55, WebP 78, blur WebP 16px (~150–250 bytes) | 59 arquivos, 5,9 MB no total |
| Transparência | `flatten` com fundo branco | PNG pode ter canal alfa; foto não precisa |

### 2.3 Enquadramento das polaroides (regra: ninguém cortado)
Olhei as 11 fotos (só composição).

| Polaroide | Foto | Enquadramento |
|---|---|---|
| Acampamentos | acampamento-2025 (vertical) | 4:3, foco `50% 66%`: o grupo inteiro fica, os coqueiros de cima saem |
| Campori | campori (já 4:3) | 4:3, nada cortado |
| Ordem Unida | clube-em-forma-original (vertical) | 4:3, foco `50% 80%`: a formação inteira fica, o teto sai |
| Provas de campo | atividade-na-lama (2,2:1) | proporção original (4:3 cortaria gente dos dois lados) |
| Gincanas | grupo-rostos-pintados (16:9) | proporção original |
| Fogueira | formacao-noturna (16:9) | proporção original (provisória, como você disse) |
| /sobre | grupo-gala-salao (4:3) | inteira |
| /participe | portal (vertical, sem pessoas) | 4:3, foco `50% 15%` (bandeira e portal; o gramado sai) |

O enquadramento fica validado no conteúdo (`framing: "4:3"` exige `focus`; `"original"`, não).

O `focus` é o `object-position` do CSS e não "o ponto que fica no centro": na vertical, 0% mostra o topo da foto e 100% mostra a base. Conferi pela conta:
- acampamento: mostra de 33% a 83% da altura, com o grupo entre 42% e 77%;
- Ordem Unida: mostra de 35% a 91%, com a formação entre 50% e 80%.

Nenhuma pessoa é cortada.

### 2.4 Galeria e lightbox
| Tema | Decisão |
|---|---|
| Arquivos | `lib/photo-manifest.ts` (lê no build, só servidor); `lib/photo-urls.ts` (sem import nenhum, usado no build e no navegador); `components/photo-picture.tsx` (`<picture>` sem estado); `components/photo-gallery.tsx` (o único `'use client'` da galeria) |
| Manifest inválido | zod + conferência de que cada arquivo citado existe. Os dois derrubam o build |
| Sem manifest | O build passa: estado vazio na /galeria e listras no lugar das fotos nas páginas. Slug citado por página e ausente de um manifest que existe: o build quebra |
| Grade | 2 colunas no celular, 3 no desktop, proporção original (nenhuma miniatura corta gente) |
| `lazy` | Todas menos a 1ª, que é `eager` + `fetchPriority="high"` (é o LCP). **Desvio consciente do "lazy" do pedido** (seção 3) |
| Lightbox | Tela cheia, fundo opaco. Voltas em círculo (nenhum botão fica desabilitado; botão desabilitado com foco perde o foco). O `<picture>` só existe com o lightbox aberto (a foto grande não é baixada antes). A foto nunca passa do tamanho real (a de 702px não é esticada) |
| Foco ao fechar | Volta para a miniatura da foto **que estava aberta** (pode ser outra, se a pessoa passou fotos) |
| Leitor de tela | `aria-labelledby` no contador ("Foto 2 de 10") com `aria-live="polite"`. O alt da foto nova vai junto, em `sr-only` |
| Sem clique fora | Não fecha clicando fora: a tela inteira é o lightbox. Fecha pelo botão e pelo Esc |
| Ctrl/Cmd + clique, navegador sem `<dialog>` | Seguem o link (abre a imagem) |
| Rolagem | `html:has(.lightbox[open]) { overflow: hidden }`, só CSS |

### 2.5 Animações
Tudo dentro de `prefers-reduced-motion: no-preference`; o que depende de rolagem também dentro de `@supports (animation-timeline: view())`.

| Onde | O quê | Tipo |
|---|---|---|
| Hero | Brasão cresce (900 ms), depois rótulo, as duas linhas do h1, o slogan, o texto e os botões, de 100 em 100 ms (os botões começam em 0,68 s e terminam em 1,48 s) | Tempo (todo navegador) |
| Hero | Fogueira com tremulação mais forte (1,8 s) e 8 brasas subindo com desvio lateral | Ambiente |
| Hero | Parallax: estrelas, montanha do fundo, do meio e da frente descem em ritmos diferentes no primeiro 100vh de rolagem | `scroll(root)` |
| Topo das páginas internas | Rótulo, h1, texto e serra em sequência | Tempo |
| Cards (tripé, classes, especialidades, atividades) | Entrada ao rolar com `--stagger`: o `animation-range` de cada card da linha começa 10% depois | `view()` |
| Polaroides (Home, /sobre, /participe, /galeria) | Caem de cima, giradas, passam um pouco e assentam | `view()` |
| /historia | Cada trecho da linha tracejada é coberto por um traço verde de cima para baixo; as bolinhas crescem | `view()` |
| Miniaturas | Endireitam e sobem no hover e no foco (200 ms) | Interação |
| Lightbox | Abre com fade + scale (200 ms, `@starting-style`); cada foto nova entra com fade (200 ms) | Interação |

- Sem `scale` na entrada ao rolar: ele encolhia a caixa dos links durante a animação, e o `check.mjs` mediu alvos de 43,x px.
- As seções com polaroide têm `overflow-x: clip`: o giro da queda passava da borda e criava rolagem lateral em 320–768px. O `clip`, ao contrário do `hidden`, não cria contêiner de rolagem, então as timelines `view()` continuam funcionando.

### 2.6 SEO
| Tema | Decisão |
|---|---|
| `lib/seo.ts` | `buildPageMetadata()` monta título curto (o template do layout completa), descrição, canonical, Open Graph, Twitter e robots |
| Descrições | O texto de abertura (`intro.lead`) de cada página, já aprovado. Home: a descrição antiga do layout |
| Robots | Demo: `noindex, nofollow` em tudo. Produção: `index, follow`. Home, /sobre e /galeria com `noimageindex` também em produção. /galeria sempre `noindex, nofollow` |
| `og:image` | Precisa estar no helper: quando a página define `openGraph`, o Next deixa de herdar a imagem do `opengraph-image.tsx` da raiz (no 1º build, só a Home tinha `og:image`). Por isso não há `twitter-image.tsx` |
| Imagem OG | Brasão (convertido de WebP para PNG com o sharp no build, porque o `next/og` não lê WebP) na faixa verde + "Guerreiros do Monte", "Clube de Desbravadores" e "Machado Mineiro (MG)" sobre o preto. **Interpretei "só com o brasão" como "nenhuma foto"**; se a ideia era nem texto, basta tirar o 2º `<div>` de `app/opengraph-image.tsx` |
| Export | `sitemap.ts`, `robots.ts` e `opengraph-image.tsx` precisam de `export const dynamic = "force-static"` com `output: "export"` (o build falha sem isso) |
| Sitemap | Demo: vazio. Produção: as 5 rotas indexáveis, sem `lastModified` (a data do build não é a data da mudança) |
| robots.txt | Demo: `Disallow: /`. Produção: `Disallow: /galeria` + sitemap |
| `vercel.json` | `X-Robots-Tag` em `/galeria(.*)` (página e fotos) e `Content-Type: image/png` na `/opengraph-image`, que sai **sem extensão** no export |
| JSON-LD | `NGO` só na Home: nome, `alternateName`, descrição, URL, logo, `foundingDate`, endereço (Machado Mineiro/MG/BR) e `parentOrganization` (AML). Sem `sameAs`. `<` trocado por `<` |
| `NEXT_PUBLIC_SITE_URL` | Aceita `https`, ou `http` só em localhost/127.0.0.1. Ausente ou inválida: tenta `VERCEL_PROJECT_PRODUCTION_URL` (a Vercel define no build) e depois `http://localhost:3000`, com aviso. **Em `production`, sem URL válida, o build para** (testado: exit 1). Placeholder no `.env.example`: `https://example.com` (domínio reservado para exemplos) |
| 404 | `app/not-found.tsx` em português, com a linguagem do site. Antes era a página padrão do Next, em inglês e com dois `<title>`. Continua com duas meta robots: uma o Next injeta sozinho em toda resposta 404. As duas dizem `noindex` |
| Compartilhar | `components/share-button.tsx` (`'use client'`, justificado), no rodapé. Com `navigator.share`: um botão. Sem ele: link `wa.me/?text=` + "Copiar link". Sem JS: só o link, com o domínio de `NEXT_PUBLIC_SITE_URL`. Com JS, o endereço vem da própria aba (`window.location.origin`), então funciona mesmo com a variável errada. `useSyncExternalStore` evita erro de hidratação. **Não aparece na /galeria** (página sempre fora do índice, só com fotos de menores) |

**Aviso de SEO que vale saber:** o CLAUDE.md pede `Disallow` + `noindex` na galeria. Com `Disallow`, o Google não baixa a página e não lê o `noindex`. Ela ainda pode aparecer só como URL, sem conteúdo, se alguém linkar para ela. Segui o CLAUDE.md; a alternativa seria tirar o `Disallow` e ficar só com `noindex` + `X-Robots-Tag`.

### 2.7 /privacidade, header e rodapé
- **/privacidade:** "Dados" (5 frases) e "Fotos" (4 frases), cada frase com o lugar do código que a confirma, comentado em `lib/privacy-content.ts`. O texto diz "o site não **pede** dados de quem visita", e não "não guarda": a hospedagem pode registrar acessos, e isso é `[A CONFIRMAR]`. Depois vem o pedido de remoção, com o botão de WhatsApp (nova variante `purpose="photo-removal"` do `WhatsappLink`, com mensagem própria). Sem número, o texto diz "fale com a diretoria do clube" (`[A CONFIRMAR]` o canal). Sem chamada final, para a página ficar curta.
- **Header em 768px:** cabia por 1px quando a barra de rolagem do Windows ocupa 15px. Entre `md` e `lg`, os links usam fonte de 16px e menos respiro, e a marca usa `text-lg`.
- **Item atual:** sublinhado grosso + fundo sutil + texto accent. No "Participe" atual, o botão fica cheio (amarelo com texto preto), em vez de texto verde dentro da borda amarela.
- **Rodapé em 768px:** o "Participe" caía sozinho na 2ª linha. Marca e links agora ficam lado a lado só a partir de `lg`; em 768px os 5 links cabem numa linha. Entraram o link "Privacidade" e o botão de compartilhar.
- **Rodapé sem `aria-current`:** marcar o item atual ali exigiria mais um Client Component. O item atual já é anunciado no menu do header.

### 2.8 Outras
- **Horário num lugar só:** `lib/club-facts.ts` (validado com zod, com fim depois do começo). A ficha da Home, o texto de /sobre e a ficha de /participe leem dali. As duas frases "todo domingo" do mockup ficaram como estavam, e o README avisa.
- **README** reescrito em português: rodar, variáveis, trocar horário/número/fotos, tirar todas as fotos, publicar só com build em Linux, cabeçalhos do `vercel.json` e saída do modo demo.

## 3. O que falhou ou não foi testado

### Falhou e foi resolvido
1. **Build:** `sitemap.ts`, `robots.ts` e `opengraph-image.tsx` sem `dynamic = "force-static"` derrubam o export. Corrigido.
2. **`og:image` só na Home** (herança perdida, seção 2.6). Corrigido no helper.
3. **`check.mjs`, 1ª rodada com animações: 10 falhas.**
   - 6 alvos com 43,x px, por causa do `scale` da entrada;
   - 4 rolagens laterais, por causa do giro das polaroides.

   Corrigido (seção 2.5). Duas falhas eram do próprio teste e foram corrigidas nele:
   - o `::before` do último marco tem `content: none`, mas mantém o nome da animação;
   - ao abrir uma imagem sem JS, o Chrome pede `/favicon.ico`.
4. **EXIF:** a 1ª versão da checagem procurava os bytes "GPS" e deu positivo numa WebP. O `sharp().metadata()` não achava EXIF; eram três letras por acaso dentro da imagem comprimida. Troquei pela leitura da estrutura: os blocos RIFF da WebP e os itens da AVIF.

### Não atingido (registrado, como o pedido manda depois de 3 tentativas)
**/galeria no Lighthouse do celular: performance 86 e SEO 69.**
- **SEO 69 é intencional:** `noindex` + `Disallow` (auditoria `is-crawlable`). Não dá para ter 95 sem tirar a galeria do bloqueio.
- **Performance: 3 tentativas.**
  - Todas `lazy`: 79, LCP de 5,5 s.
  - 3 primeiras `eager`: 72–74, LCP de 6,3 s (as três disputam banda).
  - 2 colunas no celular + só a 1ª `eager` com prioridade: 86–90, LCP de 3,7–4,2 s.
- **Causa:** o LCP observado (sem limitação de rede) é de 0,37 s. O Lighthouse simula 4G lento e conta como caminho do LCP tudo o que começou antes do primeiro desenho da tela. Nesse caminho entram ~620 KB:
  - JS e fontes (~250 KB);
  - o `app/icon.png` de 62 KB, que já existia;
  - as miniaturas de 480px que o Chrome pede cedo, mesmo `lazy`, porque estão perto da tela.
- **Próximos passos possíveis (não fiz):**
  - comprimir o `app/icon.png` (192×192 com 62 KB), que pesa em todas as páginas;
  - baixar a qualidade das miniaturas;
  - `content-visibility: auto` nas linhas de baixo.
- A /galeria é `noindex`, então essa nota não pesa no Google.

### Ferramenta trocada
- **`npx @axe-core/cli` não rodou.** O ChromeDriver que vem com ele aceita só o Chrome 154, e o instalado é o 158. A saída sugerida era instalar outra ferramenta (`browser-driver-manager`), o que é dependência nova.
- **O que fiz:** `design-ref/axe-check.mjs` injeta o **mesmo** `axe-core` 4.14.1 do pacote `@axe-core/cli` (executado com `npx -p @axe-core/cli -c ...`) e fala com o Chrome pelo DevTools Protocol, sem ChromeDriver.

### Não testado
- Safari e Firefox (só Chrome headless). O `@starting-style` e o `animation-timeline` ainda não existem em todos; nesses navegadores o conteúdo aparece parado, e é isso que o `@supports` garante. Mas não vi isso rodando.
- Leitor de tela real (NVDA, VoiceOver). Conferi a estrutura pelo DOM e por teclado.
- Celular de verdade: as animações foram medidas em emulação.
- Os cabeçalhos do `vercel.json` na Vercel (sem deploy). O `design-ref/serve.mjs` imita os dois.
- O compartilhamento nativo de verdade. No Chrome headless, o rodapé mostrou o botão, mas não abri o menu do sistema.
- Como fica a imagem OG no WhatsApp e no Instagram (só olhei o PNG gerado: 1200×630).

### Fora do meu controle, já existia
- O aviso de build "Failed to find font override values for font `Saira Stencil`".
- O bug do prefetch no export do Windows (relatório 4). O README agora manda publicar só com build em Linux.

## 4. Resultados

### Fotos
- `npm run fotos -- "<originais>"`: 11 fotos (10 na galeria + 1 só em página), 58 imagens + manifest, 5,9 MB.
- `node design-ref/exif-check.mjs`: 58 imagens, 0 com metadados. Todas as WebP só têm o bloco `VP8`; nenhuma AVIF tem item `Exif` ou XMP; `sharp().metadata()` sem EXIF/XMP/IPTC/ICC/orientação.

### Manifest (quebras propositais; backup e restauração conferidos por SHA-256)
| Quebra | Build | Mensagem |
|---|---|---|
| Chave desconhecida (`nome`) | exit 1 | `ZodError` "Unrecognized key: \"nome\"" |
| Slug `../fora` | exit 1 | `ZodError` no formato do slug |
| `widths` com 1600 numa foto de 864px | exit 1 | "cita 2 arquivo(s) que não existem: /galeria/acampamento-2025-1600.avif, …webp" |
| Sem manifest | **exit 0** | Aviso no log; /galeria com "Nenhuma foto por enquanto" e sem lightbox; listras no lugar das fotos na Home (6), em /sobre (1) e em /participe (1); 0 `<picture>` |

### Lighthouse 13.6.0, celular, build de produção
O build usou `NEXT_PUBLIC_SITE_MODE=production`, `NEXT_PUBLIC_SITE_URL=http://127.0.0.1:4173` e o número fictício, servido pelo `design-ref/serve.mjs` (gzip e nomes de prefetch como em Linux).

| Rota | Perf. | Acess. | Boas práticas | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 100 | 100 | 100 | 100 | 0,9 s | 0 | 60 ms |
| `/sobre` | 100 | 100 | 100 | 100 | 0,8 s | 0 | 90 ms |
| `/historia` | 100 | 100 | 100 | 100 | 0,8 s | 0 | 50 ms |
| `/galeria` | **86** | 100 | 100 | **69** | 4,1 s | 0 | 80 ms |
| `/participe` | 100 | 100 | 100 | 100 | 0,8 s | 0 | 40 ms |
| `/privacidade` | 100 | 100 | 100 | 100 | 0,8 s | 0 | 30 ms |

Rodada final, depois das correções do subagente.

### axe-core 4.14.1
`design-ref/axe-check.mjs`: **0 violações** nas 20 rodadas.
- 6 rotas × 3 rodadas: 375px com `reduce`, 1280px com `reduce` e 1280px sem `reduce`, rolado até o fim (42 a 46 regras aprovadas por rodada);
- lightbox aberto, em 375px (17 regras aprovadas);
- menu do celular aberto, em 375px (46 regras aprovadas).

### Lint e tipos
`npm run lint` e `npx tsc --noEmit`: exit 0, sem avisos, depois de cada fase e no fim.

### Builds finais (só contagens; ordem: fictício, vazio e normal por último)
Contagens por página em `out/*.html` com `design-ref/count-build.sh`. `wa.me/55` é o botão do número; `wa.me/?text` é o compartilhar. Cada botão aparece duas vezes (HTML + payload RSC).

| Build | Exit | Página | h1 | h2 | `A CONFIRMAR` | `wa.me/55` | `wa.me/?text` | fictício | `<picture>` | robots |
|---|---|---|---|---|---|---|---|---|---|---|
| Fictício (`5533900000000`) | 0 | `/` | 1 | 5 | 0 | 4 | 1 | 4 | 6 | noindex, nofollow, noimageindex |
| | | `/sobre` | 1 | 4 | 0 | 2 | 1 | 2 | 1 | noindex, nofollow, noimageindex |
| | | `/historia` | 1 | 2 | 0 | 2 | 1 | 2 | 0 | noindex, nofollow |
| | | `/galeria` | 1 | 2 | 0 | 2 | **0** | 2 | 10 | noindex, nofollow, noimageindex |
| | | `/participe` | 1 | 3 | 0 | 2 | 1 | 2 | 1 | noindex, nofollow |
| | | `/privacidade` | 1 | 3 | 0 | 2 | 1 | 2 | 0 | noindex, nofollow |
| Vazio (`NEXT_PUBLIC_WHATSAPP=`) | 0 | `/` | 1 | 5 | 0 | **0** | 1 | 0 | 6 | igual |
| | | `/sobre` | 1 | 4 | 0 | **0** | 1 | 0 | 1 | igual |
| | | `/historia` | 1 | 2 | 0 | **0** | 1 | 0 | 0 | igual |
| | | `/galeria` | 1 | 2 | 0 | **0** | 0 | 0 | 10 | igual |
| | | `/participe` | 1 | **2** | 0 | **0** | 1 | 0 | 1 | igual |
| | | `/privacidade` | 1 | 3 | 0 | **0** | 1 | 0 | 0 | igual |
| Normal, demo (último) | 0 | `/` | 1 | 5 | 0 | 4 | 1 | **0** | 6 | igual |
| | | `/sobre` | 1 | 4 | 0 | 2 | 1 | **0** | 1 | igual |
| | | `/historia` | 1 | 2 | 0 | 2 | 1 | **0** | 0 | igual |
| | | `/galeria` | 1 | 2 | 0 | 2 | 0 | **0** | 10 | igual |
| | | `/participe` | 1 | 3 | 0 | 2 | 1 | **0** | 1 | igual |
| | | `/privacidade` | 1 | 3 | 0 | 2 | 1 | **0** | 0 | igual |

- **Nos três builds:**
  - 0 arquivos em `out/_next/static` contêm "ZodError" (o zod não vai para o navegador);
  - 58 fotos em `out/galeria/`;
  - robots.txt com `Disallow: /`;
  - sitemap vazio;
  - faixa "Versão de demonstração".
- **Vazio:**
  - "Quero participar" aparece 0 vezes;
  - /participe tem um h2 a menos (a seção de contato some);
  - /privacidade troca o botão por "fale com a diretoria do clube";
  - o aviso "não definido" sai 10 vezes no log.
- **Normal:**
  - nenhum aviso de WhatsApp, e o número fictício sumiu;
  - **o log avisa 10 vezes que `NEXT_PUBLIC_SITE_URL` não está definida.** Não li o `.env.local`; deduzi pelo aviso. Ação para você: pôr `NEXT_PUBLIC_SITE_URL` no `.env.local` e na Vercel. Sem ela, no modo demo, canonical e Open Graph apontam para o domínio de produção da Vercel (no build da Vercel) ou para localhost (no seu computador).
- **Produção sem URL** (`NEXT_PUBLIC_SITE_MODE=production NEXT_PUBLIC_SITE_URL=`): exit 1, com "NEXT_PUBLIC_SITE_URL ausente ou fora do formato".

### `design-ref/check.mjs` (build fictício e build vazio, os dois "Resultado: tudo certo", exit 0)
6 rotas × 4 larguras (320, 375, 768 e 1280px). Nas duas rodadas:

| Checagem | Resultado |
|---|---|
| Rolagem horizontal, h1 cabe, alvos < 44px, texto fora da tela, ids repetidos | 0 problemas |
| h2 ↔ `aria-labelledby`, `<time>` sem `datetime`, "A CONFIRMAR" no DOM | 0 problemas |
| Títulos de aba | 6 diferentes em 6 rotas, todos com "Machado Mineiro" |
| canonical = rota, `og:image` presente | 6 de 6 |
| `noimageindex` em /, /sobre e /galeria; /galeria `noindex, nofollow, noimageindex` | sim |
| JSON-LD | Só na Home, `NGO`, sem `sameAs` |
| Compartilhar no rodapé | Em 5 rotas; ausente na /galeria |
| Movimento sem `reduce` | Todas as entradas, polaroides e trechos da linha do tempo animando; estrelas, brilho, 8/8 brasas e 4/4 camadas de parallax na Home |
| Rolado até o fim | 0 elementos com opacity < 1 (entradas, cards e polaroides) |
| Com `reduce` | 0 elementos animando, 0 brasas visíveis, 0 com opacity < 1 |
| Navegação pelo cliente (links do rodapé) | Chega nas 5 rotas, com o título certo, sem recarregar |
| Erros de JS, console e HTTP | 0 (fora os 404 conhecidos do prefetch no Windows) |

**Lightbox só pelo teclado** (375px, 1280px e 320px com `reduce`), 20 checagens "ok" em cada rodada, 60 no total:
- Tab chega à 1ª miniatura (4 Tabs no celular, 8 no desktop);
- Enter abre, e o foco entra em "Fechar";
- o contador mostra "Foto 1 de 10" e o alt é o da miniatura;
- a página de trás não rola;
- botões com 44px ou mais; nada transborda; a foto carrega em AVIF, inteira na tela;
- a transição dura 0,2 s (e é desligada com `reduce`);
- → vai para a 2 e o aria-live anuncia o alt novo;
- ← duas vezes dá a volta até a 10;
- Tab chega em "Próxima" sem sair do lightbox; Enter dá a volta para a 1; Espaço vai para a 2;
- Esc fecha, e o foco volta à miniatura 2;
- reabre com Enter, com o foco em "Fechar"; Enter em "Fechar" fecha e devolve o foco.

**/galeria sem JavaScript:** as 10 miniaturas apontam para a maior WebP, e o clique abre a imagem (`/galeria/campori-governadorvaladares-2024-1600.webp`).

### Capturas
`design-ref/telas/`: home, sobre, historia, galeria, participe e privacidade, em 375 e 1280px. São do build fictício, com `reduce`, depois de rolar a página para carregar as fotos `lazy`.
- A pasta está dentro de `design-ref/`, que fica fora do Git (`.git/info/exclude`).
- As capturas mostram fotos de menores: **não as publique nem as mande para fora**. Apague depois de conferir, se preferir.

## 5. Achados do subagente

Revisou sem o meu contexto, só com o diff, os arquivos novos, o CLAUDE.md e o seu pedido.
- Não achou nada bloqueante.
- `npm run lint` e `npx tsc --noEmit` passaram.
- Durante a revisão, ele pegou o manifest no meio da quebra proposital (`../fora`) e conferiu que ele foi restaurado.
- O `tsc` dele atualizou o `tsconfig.tsbuildinfo` (está no `.gitignore`).

| # | Achado | Gravidade | O que fiz |
|---|---|---|---|
| 1 | Sem `NEXT_PUBLIC_SITE_URL`, canonical, OG, sitemap e o link de compartilhar apontam para localhost | importante | **Corrigido:** em produção, o build para; antes do localhost, tenta a URL da Vercel; o compartilhar usa `window.location.origin` com JS |
| 2 | "Ele não guarda dados de quem visita" afirma mais do que o código confirma | importante | **Corrigido:** "não pede dados de quem visita" |
| 3 | Lighthouse 95 não é possível na /galeria (SEO) nem em nenhuma rota no modo demo (o `noindex` derruba o SEO) | importante (decisão sua) | **Registrado.** Medi como o pedido manda (SEO em produção). A /galeria fica com 69 de propósito |
| 4 | 404 em inglês, com dois `<title>` e duas meta robots | menor | **Corrigido:** `app/not-found.tsx` em português. Continuam duas meta robots, ambas `noindex` (uma é injetada pelo Next) |
| 5 | A trava "originais fora do projeto" diferenciava maiúsculas no Windows | menor | **Corrigido:** `path.relative` |
| 6 | Falha no meio do script deixava `public/galeria/` pela metade | menor | **Corrigido:** apaga a pasta no `catch` |
| 7 | Comentários do `focus` diziam "fica no centro" (errado para `object-position`) | menor | **Corrigido** nos 4 arquivos, com o trecho visível de cada foto. O README explica |
| 8 | `pageOnly` no manifest e `crop` na entrada vão além do formato pedido | menor | **Sem mudança:** decisão registrada (seção 2.2) |
| 9 | O aria-live anunciava só "Foto N de M" | menor | **Corrigido:** o alt vai junto, em `sr-only`. Testado no `check.mjs` |
| 10 | Sem `showModal` (Safari < 15.4), o clique quebrava | menor | **Corrigido:** sem `<dialog>`, o link segue normal |
| 11 | O lightbox ampliava foto pequena (702px) | menor | **Corrigido:** `limitToNaturalSize` |
| 12 | Comentário do `--stagger` ignorava as 2 colunas do celular | menor | **Corrigido** |
| 13 | `check.mjs`: polaroide com opacity < 1 não reprovava; cabeçalho desatualizado | menor | **Corrigido** |
| 14 | O axe não cobria o lightbox aberto nem o menu aberto; nada testado sem `animation-timeline` | menor | **Corrigido** para os dois estados (0 violações). Navegador sem `animation-timeline`: **não testado** (não há Firefox nesta máquina) |
| 15 | URL malformada derrubava o `serve.mjs` e o `check.mjs` | menor | **Corrigido:** responde 400 |
| 16 | As capturas com fotos de menores ficam dentro do projeto | menor | **Sem mudança:** você pediu `design-ref/telas/`, que está fora do Git. Aviso na seção 4 |
| 17 | `https://exemplo.vercel.app` pode ser o site de outra pessoa | menor | **Corrigido:** `https://example.com` |
| 18 | README sem o aviso do histórico do Git e sem explicar `framing`/`focus` | menor | **Corrigido**, mais a nota de reiniciar o `npm run dev` |
| S1 | Suspeita: o 4:3 das fotos verticais corta gente | suspeita | **Conferido:** ninguém é cortado (seção 2.3). Eu tinha visto as originais |
| S2 | Rodapé sem `aria-current` | suspeita | **Sem mudança:** decisão registrada (seção 2.7) |
| S3 | Classes de padding conflitantes no "Participe" | suspeita | **Corrigido:** cada link recebe só o seu padding |
| S4 | O fade da foto no lightbox acaba antes de a foto chegar quando ela não está em cache | suspeita | **Sem mudança:** a foto aparece de uma vez nesse caso; resolver pediria JavaScript no evento `load` |
| S5 | Os botões do hero ficavam quase 1 s invisíveis | suspeita | **Corrigido:** passo de 100 ms (começam em 0,68 s) |
| S6 | `npm run fotos` com o dev aberto exige reiniciar o dev | suspeita | **Corrigido no README** |

Depois das correções, refiz tudo:
- lint e `tsc`;
- build de produção + Lighthouse nas 6 rotas + axe (20 rodadas);
- produção sem URL (exit 1);
- fictício + `check.mjs` + capturas;
- vazio + `check.mjs`;
- normal.

A EXIF e as quebras de manifest não dependem dessas mudanças e não foram refeitas.

## 6. `git status --short` e caminhos para o `git add`

```
 M .env.example
 M CLAUDE.md
 M README.md
 M app/globals.css
 M app/historia/page.tsx
 M app/layout.tsx
 M app/page.tsx
 M app/participe/page.tsx
 M app/sobre/page.tsx
 M components/home/activities-section.tsx
 M components/home/classes-section.tsx
 M components/home/club-facts-section.tsx
 M components/home/home-hero.tsx
 M components/home/night-sky.tsx
 M components/home/tripod-section.tsx
 M components/main-menu.tsx
 M components/page-intro.tsx
 M components/site-footer.tsx
 M components/site-header.tsx
 M components/whatsapp-link.tsx
 M lib/about-content.ts
 M lib/content-schemas.ts
 M lib/home-content.ts
 M lib/participate-content.ts
 M lib/site-config.ts
 M package-lock.json
 M package.json
?? app/galeria/
?? app/not-found.tsx
?? app/opengraph-image.tsx
?? app/privacidade/
?? app/robots.ts
?? app/sitemap.ts
?? components/page-photo.tsx
?? components/photo-gallery.tsx
?? components/photo-picture.tsx
?? components/polaroid.tsx
?? components/share-button.tsx
?? lib/club-facts.ts
?? lib/gallery-content.ts
?? lib/photo-manifest.ts
?? lib/photo-urls.ts
?? lib/privacy-content.ts
?? lib/seo.ts
?? public/galeria/
?? scripts/
?? vercel.json
```

HEAD continua em `e28e405`. `design-ref/` (planos, relatórios, ferramentas e capturas) está no `.git/info/exclude` e não aparece.

**Antes do `git add public/galeria/`:** abra as 10 fotos da galeria e a do portal em tamanho grande. Depois do commit, elas ficam no histórico do repositório, mesmo que sejam apagadas mais tarde.

Caminhos para o `git add` (são exatamente os do status acima):
```
git add .env.example CLAUDE.md README.md package.json package-lock.json vercel.json app/globals.css app/layout.tsx app/page.tsx app/not-found.tsx app/opengraph-image.tsx app/robots.ts app/sitemap.ts app/sobre app/historia app/galeria app/participe app/privacidade components/home/activities-section.tsx components/home/classes-section.tsx components/home/club-facts-section.tsx components/home/home-hero.tsx components/home/night-sky.tsx components/home/tripod-section.tsx components/main-menu.tsx components/page-intro.tsx components/page-photo.tsx components/photo-gallery.tsx components/photo-picture.tsx components/polaroid.tsx components/share-button.tsx components/site-footer.tsx components/site-header.tsx components/whatsapp-link.tsx lib/about-content.ts lib/club-facts.ts lib/content-schemas.ts lib/gallery-content.ts lib/home-content.ts lib/participate-content.ts lib/photo-manifest.ts lib/photo-urls.ts lib/privacy-content.ts lib/seo.ts lib/site-config.ts scripts public/galeria
```

## 7. Pendências para você
- **`NEXT_PUBLIC_SITE_URL`:** pôr no `.env.local` e na Vercel (seção 4).
- **19 perguntas** em `design-ref/perguntas-conteudo.md`. As mais urgentes para a apresentação:
  - a autorização de imagem vale para o site? (13 e 18);
  - a AML autoriza o emblema, que aparece na foto do portal de /participe? (14).
- **Imagem OG:** se "só com o brasão" queria dizer sem texto nenhum (seção 2.6).
- **Disallow da galeria:** manter `Disallow` + `noindex` (como o CLAUDE.md pede) ou ficar só com `noindex` + `X-Robots-Tag` (seção 2.6).
- **Performance da /galeria no celular:** está em 86 (seção 3). Se quiser chegar a 95, o próximo passo é comprimir o `app/icon.png`.

## 8. Conceitos para explicar numa entrevista

1. **O script de fotos: por que otimizar no build, e não no servidor.**
   - Com `output: "export"` não existe servidor para o `next/image` redimensionar fotos na hora. Por isso o `sharp` gera tudo antes, uma vez: 3 larguras × 2 formatos, sem ampliar.
   - **Orientação:** a foto do celular guarda os pixels "deitados" e uma etiqueta EXIF dizendo "gire 90°". O `metadata().width` é a largura antes de girar; o `metadata().autoOrient.width`, depois.
   - **Ordem das operações:** no sharp, a ordem entre girar e cortar muda o resultado. Duas passadas com pixels crus (girar → cortar e espelhar) garantem a ordem.
   - **Metadados:** o sharp não copia EXIF/GPS se o código não pedir. Conferi lendo a estrutura dos arquivos (blocos RIFF da WebP e itens da AVIF), não procurando bytes soltos, que deram um falso positivo.
   - **Contrato:** o manifest é o contrato entre o script e o site. O zod o confere no build, junto com a existência de cada arquivo, e um manifest errado nunca vai ao ar.
2. **Imagens responsivas e LCP.**
   - `<picture>` com `<source type="image/avif">` e um `<img>` com WebP: o navegador usa o primeiro formato que entende.
   - `srcset` lista as larguras reais (`480w, 960w`) e `sizes` diz quanto a imagem ocupa na tela; com os dois, o navegador escolhe a menor versão nítida para aquela tela e aquela densidade de pixels.
   - `width` e `height` reservam o espaço antes de carregar, por isso o CLS é 0.
   - O caso da /galeria:
     - `lazy` na maior imagem da primeira tela atrasa o LCP;
     - várias fotos `eager` disputam a banda;
     - o que mais ajudou foi diminuir o tamanho de cada miniatura (2 colunas no celular → versão de 480px).
   - O Lighthouse simula 4G lento a partir do que foi pedido antes do primeiro desenho da tela. Por isso o LCP medido (0,37 s) e o simulado (4 s) são tão diferentes.
3. **`<dialog>` nativo, melhoria progressiva e hidratação.**
   - **`showModal()`:** põe o `<dialog>` na camada de cima, deixa o resto da página inerte (nem clique nem Tab chegam lá), trata o Esc (evento `cancel` → `close`) e põe o foco no primeiro botão. Não precisa de biblioteca nem de "focus trap" escrito à mão.
   - **Foco:** a responsabilidade do código é devolver o foco à miniatura certa no evento `close`.
   - **Melhoria progressiva:** o Client Component é pré-renderizado em HTML. Sem JavaScript, cada miniatura é um link comum para a foto; com JavaScript, o `onClick` intercepta e abre o lightbox.
   - **Hidratação:** o primeiro render no navegador precisa ser igual ao HTML do build. O botão de compartilhar resolve isso com `useSyncExternalStore`: o valor de servidor ("sem JavaScript") vale na hidratação, e logo depois entra o valor real (`navigator.share` existe ou não).

