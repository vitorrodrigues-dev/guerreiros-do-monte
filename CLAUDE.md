# Site Guerreiros do Monte: especificação do MVP

## Contexto
- Clube de Desbravadores Guerreiros do Monte, em Machado Mineiro (distrito de Águas Vermelhas/MG), Associação Mineira Leste (USeB). Público de 10 a 15 anos. Reuniões aos domingos, das 8h30 às 11h.
- O clube foi 5 estrelas em 2025 (é o que o portal oficial afirma) e tem cadastro atualizado no SGC e no clubes.adventistas.org.
- Autor: Vitor, estudante de ADS na FIAP, aprendendo Next.js, React e TypeScript. JavaScript e front-end são território novo para ele.
- Objetivos: requisito acadêmico e portfólio no GitHub. O site é uma versão de demonstração apresentada à diretoria. Se for aprovado, vira o site oficial do clube.
- Repositório no GitHub pessoal do Vitor (vitorrodrigues-dev).

## Decisões fechadas
- Next.js (App Router) + TypeScript + Tailwind v4, com `output: 'export'` (site estático, sem back-end no MVP).
- Conteúdo em MDX/JSON no repositório, validado com zod. Sem CMS no MVP.
- Imagens pré-otimizadas por script com sharp (480/960/1600, AVIF + WebP, sem EXIF/GPS) e um `manifest.json` com largura, altura e blur. `images.unoptimized: true`.
- Hospedagem na Vercel Hobby. O site deve continuar exportável, para migrar para Cloudflare Pages ou GitHub Pages se preciso.
- Contato no MVP: botão de WhatsApp (`wa.me`) com o número do Vitor, só para demonstração. O número fica em variável de ambiente (`NEXT_PUBLIC_WHATSAPP`), em `.env.local` (fora do Git) e nas env vars da Vercel. Nunca hardcoded e nunca commitado. Se aprovado, troca para o número do diretor sem mexer no código.
- `.env.example` só com placeholders; nunca copiar de `.env.local`.
- "Encontre um clube" aponta para clubes.adventistas.org. A página do próprio clube no portal entra como link em "Sobre".
- O brasão próprio do clube é o elemento principal. Emblema oficial dos Desbravadores no rodapé (`public/emblema-desbravadores-256.webp`, etapa 9) e, como explicação, no diagrama e na foto da seção do emblema em `/sobre` (etapa 11, decidido pelo Vitor em 02/12/2026). A AML autorizou o uso do emblema em 02/12/2026.
- O site não anuncia o que o clube ainda não fez: eventos entram depois de acontecerem. O Campori de 2027 aparece só como parte do movimento, com a previsão atribuída à fonte, sem dar a entender que o clube estará lá (regra do Vitor, 02/12/2026).
- Fase 2: formulário (Server Action + Resend + Turnstile, sem banco), Keystatic e domínio próprio.

## Modo demonstração (até a diretoria aprovar)
- O site continua sendo uma demonstração até a diretoria aprovar, mas isso não aparece mais na tela: a faixa "Versão de demonstração" saiu na etapa 9 (revisão de conteúdo).
- A indexação tem uma flag própria, `ALLOW_INDEXING`, lida só no build (sem o prefixo `NEXT_PUBLIC_`, não vai para o navegador). Só o valor exato `true` libera. Ausente ou qualquer outro valor: o site inteiro fica `noindex, nofollow`, o robots bloqueia tudo e o sitemap sai vazio.
- Ligada na Vercel a partir do deploy de 02/12/2026 (ALLOW_INDEXING=true), com a autorização da diretoria. Com `true`, `NEXT_PUBLIC_SITE_URL` passa a ser obrigatória (o build para sem ela).
- A `/galeria` fica fora do índice mesmo com `ALLOW_INDEXING=true`.
- `NEXT_PUBLIC_SITE_MODE` não é mais usada. Se ainda estiver definida, o build avisa.

## Rotas
- `/`: hero com brasão, o que é o clube, local e horário, CTA de WhatsApp e link "Encontre um clube".
- `/sobre`: "o que é ser Desbravador" (etapa 11). O clube (selo 5 estrelas de 2025 e link da página no portal), o movimento em números e o Campori, as classes por idade e cor (Amigo a Guia), os seis ideais, o emblema, o lenço, bandeira e bandeirim (com diagramas em SVG), os casos de impacto e o hino (sem a letra). A Home provoca, o Sobre aprofunda: nenhum componente de conteúdo aparece nas duas.
- `/historia`: uma linha do tempo única que intercala os marcos dos Desbravadores e os do clube (ver abaixo).
- `/galeria`: até 24 fotos de grupo, curadas (pode ter menos de 12), com lightbox em `<dialog>` nativo. Sempre `noindex`.
- `/participe`: como participar, FAQ para pais (idade, custo, uniforme, segurança, religião) e link para o mapa (sem iframe).
- `/fontes`: as fontes do site, com link e data da consulta (etapa 14). Montada a partir dos arquivos de dados, em `lib/sources-content.ts`. O `design-ref/check.mjs` confere que todo link de fonte do site está nela.
- `/privacidade`: política curta e canal para pedir a remoção de uma foto.

## Linha do tempo (conteúdo)
- 1926: primeiro acampamento de verão, no Lago Town Line, em Michigan. (etapas 9 e 13)
- 1948: o pastor Henry Bergh projeta a bandeira oficial. Grafia "Bergh", sempre. (etapa 9)
- 1950: o Clube de Desbravadores é oficializado mundialmente pela Associação Geral.
- 1954: surge a ideia dos camporis. (etapa 9)
- 1955: primeiro clube sul-americano, em 4 de abril, na igreja de Miraflores, em Lima (Peru).
- 1959: os primeiros clubes do Brasil surgem em Santa Catarina e em São Paulo. Não usar "o primeiro".
- 1961: Ribeirão Preto recebe o lenço, as insígnias, o voto e a lei. (etapa 9)
- 28/12/1983 a 04/01/1984: I Campori da Divisão Sul-Americana, em Foz do Iguaçu. (etapa 9)
- 27/02/2016: fundação dos Guerreiros do Monte na IASD de Machado Mineiro, com apoio inicial do Clube Anjos da Fronteira (Divisa Alegre).
- Jan/2017: o clube retoma as atividades com apoio dos Calebes de Lenço.
- 29/06/2019: primeira uniformização, com batismo de desbravadores e presença do Clube Anjos da Fronteira e do pastor departamental de Desbravadores da AML, Agton Alves.
- Hoje: clube 5 estrelas em 2025 na Associação Mineira Leste.

Nenhum nome de menor na linha do tempo. Nomes de adultos com cargo público na igreja podem entrar.

Todo marco dos Desbravadores tem fonte (etapa 12): o zod exige, e a página lista as fontes embaixo da linha do tempo, com a data da consulta. Os marcos do clube de 2016, 2017 e 2019 vêm do registro do próprio clube, identificado assim na página (etapa 13). Dois fios: verde para os Desbravadores, laranja para o clube, sempre com o rótulo em texto.

## Regras inegociáveis (fotos de menores)
- Só fotos de grupo. Nenhuma foto individual de criança ou adolescente.
- A autorização de imagem foi estendida para o site pela diretoria em 02/12/2026. As outras regras desta seção continuam valendo: só fotos de grupo, nenhum nome de menor em alt, legenda, arquivo ou metadado, e nenhuma foto de pessoas na imagem OG.
- Fotos originais nunca vão para o repositório. Só as versões processadas pelo script, que entram no repositório (privado).
- Nenhum nome de criança no `alt`, em legenda, em nome de arquivo ou em metadado. O `alt` descreve a cena.
- Nada de foto de pessoas na imagem OG: só o brasão.
- A galeria fica sempre fora do índice: `noindex` na página, `Disallow: /galeria/` no robots (com barra: bloqueia as fotos e deixa o buscador ler o `noindex` da página) e `X-Robots-Tag` na página e nas fotos.

## SEO
- Template de título: `%s | Guerreiros do Monte – Desbravadores de Machado Mineiro`. Sempre citar Machado Mineiro, porque existem outros clubes com o mesmo nome.
- `metadata` com `metadataBase`, Open Graph, `twitter: summary_large_image` e `canonical`.
- Imagem OG gerada com `app/opengraph-image.tsx` (`next/og`): card verde e preto com o brasão.
- `app/sitemap.ts` e `app/robots.ts`, os dois respeitando a flag `ALLOW_INDEXING`.
- JSON-LD `Organization`/`NGO` com `foundingDate` 2016-02-27, `parentOrganization` (AML), `sameAs` (página do clube no portal oficial e Instagram) e `addressLocality` "Machado Mineiro". Nunca `LocalBusiness`.
- Compartilhamento com `navigator.share`, com fallback para `wa.me/?text=` e "copiar link". Nenhum widget de terceiros.

## Design
- Cores (tokens em `app/globals.css`): fundo `#0B0F0C`, texto `#F5F5F0`, texto secundário `#C9D1CA`, superfície `#14532D`, acento `#4ADE80`, CTA `#FACC15` com texto preto, borda `#4B6B53`.
- Visual de acampamento (etapa 3.5): `ember #F7931E` (laranja do brasão), `paper #F2EBDD` (fundo claro) com texto `paper-foreground #2B3A2F`, `background-raised #101812`, `line #1F2B23`, `mountain-far #0F2417` e `mountain-mid #12341F`.
- Cores das 11 áreas de especialidade (etapa 9): `area-ad`, `area-hm`, `area-aa`, `area-am`, `area-eb`, `area-ap`, `area-ar`, `area-cs`, `area-en`, `area-hd`, `area-me` (sufixo = sigla da área). Texto sobre background e background-raised (todas ≥ 7,08:1) ou fundo com texto background por cima. Nunca texto pequeno sobre surface, nunca sobre paper. O nome da área sempre junto, em texto. Ficam num bloco `@theme static`: o Tailwind só emite variável de tema que encontra escrita no código, e a faixa de especialidades monta o nome em tempo de execução (`var(--color-area-${sigla})`).
- Regra do ember: decorativo e rótulos curtos. Texto pequeno só sobre background, background-raised e as montanhas do hero (≥ 5,9:1). Sobre surface, só texto grande (3,97:1). Sobre paper, nunca (1,94:1). Accent também nunca sobre paper (1,47:1).
- Não usar `#008000` como texto sobre preto: o contraste reprova no AA.
- Fontes via `next/font`: Source Sans 3 no corpo (16 a 18px, `line-height` 1,6); Barlow Condensed 700/800 nos títulos; Saira Stencil 400 (export `Saira_Stencil`) só em rótulos curtos, em caixa alta.
- Títulos grandes com tokens fluidos (`text-hero`, `text-section`, `text-closing`): `clamp(mín, rem + vw, máx)`, para acompanhar o zoom.
- Diagramas (correção de 02/12/2026): objeto real usa a arte oficial ou uma foto; só relação abstrata vira desenho à mão. Nunca redesenhar insígnia com arte oficial (emblema, bandeira, distintivo) em SVG. O lenço, que não tem arte oficial, usa o esquema ilustrativo pronto de `design-ref/lenco-diagrama.svg`, convertido em componente (`components/about/scarf-diagram.tsx`), revisão de 02/12/2026. Números de chamada ficam fora da imagem, em volta, com linha de chamada curta, nunca por cima do desenho; o texto de cada número vai numa lista em HTML ao lado. Esquema de relação (caixas e setas) em HTML, com texto de verdade. A arte do emblema em `/sobre` é `public/emblema-desbravadores-720.webp`, gerada do arquivo do acervo.
- Elementos gráficos entre seções: silhueta da montanha do brasão, borda de papel rasgado e textura de papel (filtro SVG com id único em cada uso). Nada de kit de UI pronto.
- Largura: o conteúdo tem 72rem. Nas seções, `px-4` por fora e `max-w-6xl` por dentro; onde as margens ficam na mesma caixa (cabeçalho, rodapé, topo das páginas, hero), `max-w-296` (72rem + 2rem). Assim, os títulos alinham (etapa 14).
- Cantos: `rounded-xl` (12px) em botões e links, `rounded-2xl` (16px) em cards, 20px na ficha do clube, `rounded-full` em círculos e tags.
- Movimento só em CSS e só com `prefers-reduced-motion: no-preference`: transições de interação de 150 a 250 ms em `opacity`/`transform`; animações de entrada e de ambiente podem passar de 250 ms (entradas até 900 ms): estrelas piscando, brilho da fogueira e entrada ao rolar com `animation-timeline: view()` dentro de `@supports`. Sem biblioteca nem JavaScript de animação.
- Entrada ao rolar (etapa 10): sempre a classe `reveal-on-scroll`, mais uma variante quando o desenho muda (`reveal-from-start`, `reveal-from-end`, `reveal-wipe`, `reveal-rise`). Assim toda entrada é conferida pelo `design-ref/check.mjs`.
- Faixa de especialidades da Home (etapa 10): anda só com `transform` num container com a lista duplicada; ordem sorteada no build (Server Component). Para no hover, no foco e com o checkbox "Pausar a faixa" (WCAG 2.2.2: movimento automático com mais de 5 s precisa de pausa). Com `reduce`, vira grade parada. A lista completa fica num `<details>`, fora da animação.
- Mobile-first. Sem rolagem horizontal de 320 a 1280px. Meta: Lighthouse ≥ 95 e zero erro no axe.

## design-ref/
- Versionada desde a etapa 14: o documento da revisão, os relatórios, os testes e o esquema do lenço.
- `design-ref/telas/` fica fora do Git: são capturas com fotos de pessoas que não passaram pelo script.

## Como trabalhar comigo (regras para o assistente)
- Uma etapa por vez, com um commit no fim de cada uma. Exceção autorizada pelo Vitor: as etapas 5, 6 e 7 foram feitas numa sessão só.
- Antes de gerar código, explique em poucas linhas o que vai fazer e por quê.
- Prefira Server Components. Use `'use client'` só onde há interação (lightbox, botão de compartilhar) e justifique cada uso.
- Código legível acima de código esperto, com nomes explícitos e sem abstração antecipada.
- No fim de cada etapa, liste 2 ou 3 conceitos que o Vitor precisa saber explicar numa entrevista.
- Na etapa 5 (script sharp) e na etapa 6 (metadata/SEO), o assistente escreve o código, por exceção autorizada pelo Vitor, que revisa.

## Etapas
1. Scaffold (`create-next-app` com TS, Tailwind e App Router), `output: 'export'`, ESLint, `.env.example` e repositório no GitHub.
2. Tokens de design, fontes, layout, header/nav mobile, footer e faixa de demo.
3. Home.
4. `/sobre`, `/historia` e `/participe`, com conteúdo em MDX/JSON + zod.
5. Script sharp, manifest e `/galeria` com `<dialog>`.
6. SEO: metadata, OG, sitemap, robots e JSON-LD, todos respeitando o modo demo.
7. `/privacidade`, revisão de acessibilidade e Lighthouse.
8. Deploy na Vercel e README com "como trocar horário, número e fotos".

## Pendências
- Revisão de conteúdo (etapas 9 a 14): `design-ref/revisao-conteudo.md`. Os dados de referência ficam em arquivos validados com zod (`lib/club-facts.ts`, `lib/movement-facts.ts`, `lib/pathfinder-symbols.ts`, `lib/honor-areas.ts`, `lib/impact-cases.ts`, `lib/official-pages.ts`), cada um com a fonte e a data da consulta. Etapas 9 a 14 concluídas em 02/12/2026.
- Brasão em alta resolução: o ideal é o arquivo original de quem desenhou. Se só houver foto, vetorizar antes de usar.
- Na apresentação à diretoria: decidir o número de WhatsApp oficial. Pedir à AML os distintivos de especialidade em arquivo digital: a faixa da Home já aceita um `badge` por especialidade (`lib/honor-areas.ts`).
- Confirmar o que é "clube remanescente" no registro da uniformização de 2019.
- Onde `design-ref/revisao-conteudo.md` e este arquivo divergem, vale este. Decisões do Vitor depois daquele documento (02/12/2026): o clube não tem mensalidade fixa; "5 estrelas" é explicado numa linha, com as regras do portal; a foto `grupo-rostos-pintados-2026` entrou na galeria com a autorização do responsável pela criança de colo.
- Vida por Vidas: o site e `design-ref/revisao-conteudo.md` dizem "mais de 1 milhão e 200 mil doadores" (corrigido em 02/12/2026, etapa 14). Usar sempre o número que está na página do projeto, com a data da consulta.
