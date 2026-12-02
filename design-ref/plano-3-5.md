# Etapa 3.5: novo visual da Home (plano)

Base: commit `b9bc224`. Referência visual: `design-ref/home-acampamento.html`. Estado: **fase 1, esperando "pode seguir"**.

## Contexto
O mockup aprovado troca a Home da etapa 3 por um visual de acampamento: noite com estrelas e montanhas, faixa de papel, trilha de classes, polaroides e um selo. A estrutura e a aparência vêm do mockup. A marcação não: tudo é feito com tokens do Tailwind 4, classes utilitárias e Server Components legíveis. Os fatos do clube continuam limitados ao CLAUDE.md.

## O que conferi antes de planejar

| Item | O que encontrei | Consequência |
|---|---|---|
| Fonte do mockup | O catálogo do `next/font` instalado (`font-data.json`) **não tem "Saira Stencil One"**. Tem **"Saira Stencil"**, fonte variável (pesos 100 a 900, eixo `wdth`), exportada como **`Saira_Stencil`** | Uso `Saira_Stencil` com `weight: "400"` (o peso do mockup) e `subsets: ["latin"]` (dúvida 1) |
| Barlow Condensed | O mockup usa peso 800 nos títulos; hoje só carregamos o 700 | Acrescento `"800"` ao `weight` no layout |
| Variável vazia | O `@next/env` só usa o valor do `.env.local` quando a variável está `undefined`. Testei `NEXT_PUBLIC_WHATSAPP= node …` e o Node recebe uma string vazia | O build "vazio" fica de fato sem número |
| `design-ref/` | Está no `.git/info/exclude` | `plano-3-5.md`, `check.mjs` e `relatorio-3-5.md` não aparecem no `git status` |
| Brasão | O mockup mostra o brasão com até 480px CSS. Com o `brasao-768.webp`, isso dá densidade 1,6x, um pouco mole em tela retina. Estimei em memória um 960px em q82: 89,6 KB | Dúvida 4 |

## 1. Arquivos

### Novos
| Arquivo | Para quê |
|---|---|
| `lib/home-content.ts` | Arrays `as const`: tripé (3), classes (6), especialidades (6) e atividades (6), mais os tipos derivados. Comentário `[A CONFIRMAR]` nas idades das classes |
| `components/home/home-hero.tsx` | Hero: rótulo, h1, slogan, texto, os dois CTAs e o brasão com brilho |
| `components/home/night-sky.tsx` | SVG decorativo do hero: estrelas, 3 camadas de montanha e 4 barracas |
| `components/home/paper-texture.tsx` | Filtro `feTurbulence` da textura. **O id vem por prop** (`filterId`), para nunca repetir |
| `components/home/home-icons.tsx` | Ícones SVG (tripé e especialidades), escolhidos por nome. Todos `aria-hidden` |
| `components/home/tripod-section.tsx` | Faixa de papel com bordas rasgadas e os 3 cards do tripé |
| `components/home/classes-section.tsx` | Trilha Amigo → Guia (`<ol>`) e as especialidades (`<ul>` de distintivos) |
| `components/home/activities-section.tsx` | "O que rola no clube": 6 cards com polaroide-placeholder e tags |
| `components/home/club-facts-section.tsx` | Ficha (`<dl>`) e o selo 5 estrelas |
| `components/home/closing-section.tsx` | Chamada final com divisor de montanha |
| `design-ref/check.mjs` | Verificação no navegador headless, sem dependência (item 6) |
| `design-ref/relatorio-3-5.md` | Relatório final |

### Alterados
| Arquivo | Mudança |
|---|---|
| `app/globals.css` | Tokens novos, fontes, 3 tamanhos de título, animações e 4 classes de apoio (item 2) |
| `app/layout.tsx` | `Saira_Stencil` (peso 400) e o peso 800 na Barlow Condensed. Nada além disso |
| `app/page.tsx` | Fica só como roteiro: importa as seções na ordem do mockup |
| `components/whatsapp-link.tsx` | Texto "Quero participar", prop `size: "large" \| "extra-large"` e sufixo `sr-only` " pelo WhatsApp". **O return antecipado continua igual** |
| `components/main-menu.tsx` | Só classes: o link `/participe` ganha borda e texto `cta` a partir de `md`. Comportamento (estado, Esc, `usePathname`) intocado |
| `components/section-dividers.tsx` | `MountainDivider` ganha a camada de trás (`fill-surface/45`, como no mockup). Entra `TornPaperEdge` (`side: "top" \| "bottom"`). Sai `DiagonalDivider`, que deixa de ser usado |

**Sem mudança:** `site-header.tsx`, `site-footer.tsx`, `demo-banner.tsx`, `lib/site-config.ts`, `lib/navigation.ts`, `next.config.ts` e `package.json`. O header e o footer do mockup são diferentes dos atuais, mas estão fora do escopo, exceto o destaque do "Participe".

**Por que dividir em componentes:** cada seção aparece uma vez só. A divisão não é abstração, é leitura: o `page.tsx` vira um índice e cada arquivo cabe numa tela. Ícones e textura estão separados porque são SVG longo, que esconderia o conteúdo.

## 2. Tokens e CSS (`app/globals.css`)

### Cores novas (`@theme`)
| Token | Valor | Uso |
|---|---|---|
| `ember` | `#F7931E` | Laranja do brasão: brilho da fogueira e rótulos curtos (regra na dúvida 2) |
| `paper` | `#F2EBDD` | Fundo da faixa do tripé e moldura das polaroides |
| `paper-foreground` | `#2B3A2F` | Texto corrido sobre `paper`. Os títulos sobre `paper` usam `text-background` (`#0B0F0C`), que já existe |
| `background-raised` | `#101812` | Faixa "O que rola no clube" (dúvida 3) |
| `line` | `#1F2B23` | Linhas finas decorativas e listras da polaroide (dúvida 3) |
| `mountain-far` | `#0F2417` | Montanha do fundo no hero (dúvida 3) |
| `mountain-mid` | `#12341F` | Montanha do meio no hero (dúvida 3) |

As camadas de montanha se sobrepõem, então precisam de cor sólida: com opacidade, as cores somariam e ficariam mais claras que no mockup.

### Fontes (`@theme inline`)
- `--font-stencil: var(--font-saira-stencil)` gera a utility `font-stencil`, só para rótulos curtos.

### Tamanhos de título (`@theme`)
O mockup usa `clamp` com `cqw`. Aqui uso `vw`, que dá o mesmo resultado porque o container tem a largura da tela, e limites em `rem`, que respeitam o zoom:

| Token | Valor | Uso |
|---|---|---|
| `--text-hero` | `clamp(3.625rem, 12.5vw, 8.75rem)` | h1 |
| `--text-section` | `clamp(2.75rem, 8vw, 5.25rem)` | h2 das seções |
| `--text-closing` | `clamp(3rem, 9vw, 6rem)` | h2 da chamada final |

Os demais tamanhos usam a escala normal do Tailwind, com breakpoints.

### Animações
Todas ficam dentro de `prefers-reduced-motion: no-preference`, via variante `motion-safe:` ou `@media`:
- `--animate-twinkle` (estrelas, 2,4s, alternando) e `--animate-campfire` (brilho, 2,6s), com os `@keyframes` dentro do `@theme`. No markup: `motion-safe:animate-twinkle`.
- `.reveal-on-scroll` (entrada ao rolar): fica em `@media (prefers-reduced-motion: no-preference) { @supports (animation-timeline: view()) { … } }`, com `animation-range: entry 0% entry 45%`. Navegador sem suporte mostra tudo parado e visível.
- Polaroide: `transition-transform duration-200 motion-safe:hover:rotate-0 motion-safe:hover:-translate-y-1.5`. A inclinação de cada card vem de uma variável CSS (`--tilt`) com `rotate-(--tilt)`.
- A regra global de `prefers-reduced-motion: reduce` que já existe continua valendo.

### Classes de apoio
São 4, porque o efeito não cabe bem numa utility:
- `label-stencil`: fonte stencil, caixa alta, `letter-spacing: .06em`.
- `campfire-glow`: gradiente radial de `ember`, feito com `color-mix` do token.
- `photo-placeholder`: listras com `line` sobre `background-raised`.
- `reveal-on-scroll`: a entrada ao rolar descrita acima.

## 3. Seções (ordem do mockup) e conteúdo

| # | Seção (id do h2) | Estrutura | Conteúdo |
|---|---|---|---|
| 1 | Hero (`titulo-home`, **h1**) | `overflow-hidden`; `NightSky` ocupando a seção inteira (`absolute inset-0 size-full`, `xMidYMax slice`). No mobile o brasão vem primeiro; a partir de `md` são 2 colunas | Rótulo "Clube de Desbravadores · 10 a 15 anos"; h1 "Guerreiros do Monte" em dois `span` block com `{" "}` entre eles; slogan e texto do mockup; CTAs |
| 2 | Tripé (`titulo-tripe`) | `TornPaperEdge` em cima e embaixo; fundo `paper` + `PaperTexture filterId="textura-papel-tripe"`; 3 `article` de fundo `surface` com contorno tracejado | Textos do mockup. h3: Físico, Mental, Espiritual |
| 3 | Classes (`titulo-classes`) | `<ol>`: vertical com borda tracejada à esquerda no mobile, horizontal a partir de `md`. "Guia" em `cta`. Depois o h3 "E as especialidades" e um `<ul>` com 3 colunas (6 a partir de `md`) | Idades 10 a 15, como no mockup. O círculo com a idade é `aria-hidden`, com o texto `sr-only` ", 10 anos" |
| 4 | Atividades (`titulo-atividades`) | Fundo `background-raised`; 1, 2 ou 3 colunas; polaroide com fita (`bg-cta/60`, `aria-hidden`) e placeholder "Aqui vai: …"; tags num `<ul>` | 6 cards do mockup (dúvida 5 sobre o Campori) |
| 5 | Ficha (`titulo-ficha`) | Card com `border-2 border-border`; `<dl>` + painel `surface` com o selo | Horário, "Localidade", Fundação, Associação |
| 6 | Chamada (`titulo-chamada`) | `MountainDivider` (2 camadas) + fundo `surface` | h2 "Tem de 10 a 15 anos? Seu lugar é aqui." em dois `span` com `{" "}`; texto com links para Participe e "Encontre um clube"; CTA |

### Selo 5 estrelas
- O círculo inteiro é `<div role="img" aria-label="Selo: clube 5 estrelas">`. Os filhos de um `role="img"` são apresentacionais, então o leitor de tela anuncia o selo uma vez só.
- As estrelas (SVG) também levam `aria-hidden`.

### CTAs
| CTA | Destino | Tamanho e estilo | Sem número |
|---|---|---|---|
| "Quero participar" (hero) | `WhatsappLink size="large"` | `min-h-14` | Some |
| "Sou pai, mãe ou responsável" (hero) | `next/link` → `/participe` | `min-h-14`, `border-2 border-border`, `bg-background/60` | Fica (a rota chega na etapa 4) |
| "Quero participar" (chamada) | `WhatsappLink size="extra-large"` | `min-h-15` (60px) | Some |

Na chamada, os links "Participe" e "Encontre um clube" ficam no texto, com `inline-flex min-h-11`. **Sem número, a chamada mostra só esses dois links**, como você pediu.

### Fatos e "[A CONFIRMAR]"
- O texto do mockup é mantido: é conteúdo geral sobre Desbravadores, não fato do clube.
- **Fatos do clube** (todos do CLAUDE.md): 10 a 15 anos, domingos das 8h30 às 11h, Machado Mineiro (MG), fundação em 27/02/2016 na IASD de Machado Mineiro, Associação Mineira Leste, clube 5 estrelas.
- O endereço do ponto de encontro e a confirmação das idades das classes ficam **só em comentário** `// [A CONFIRMAR]`, que não chega ao HTML. A verificação conta isso.
- Rótulo "Localidade" em vez do "Local" do mockup, como decidimos na etapa 3: o CLAUDE.md dá a localidade do clube, não o local das reuniões.
- Nenhuma seção de Campori Sul-Americano nem de eventos futuros.

## 4. Contraste (WCAG, calculado por script)
AA exige 4,5:1 para texto normal e 3:1 para texto grande (≥ 24px, ou ≥ 18,66px em negrito) e para bordas de componentes.

| Texto | Fundo | Razão | Onde | Resultado |
|---|---|---|---|---|
| ember | background | 8,41:1 | rótulos do hero, classes e ficha | AA |
| ember | background-raised | 7,88:1 | rótulo de "O que rola" | AA |
| ember | mountain-far | 7,12:1 | pior caso do rótulo do hero sobre a montanha | AA |
| ember | mountain-mid | 5,95:1 | — | AA |
| ember | surface | 3,97:1 | — | **só texto grande** (não vou usar) |
| ember | paper | 1,94:1 | — | **reprova: nunca usar** |
| paper-foreground | paper | 10,12:1 | texto do tripé | AA |
| background | paper | 16,27:1 | h2 do tripé | AA |
| surface | paper | 7,68:1 | rótulo do tripé | AA |
| foreground | surface | 8,33:1 | cards do tripé, chamada | AA |
| foreground-muted | surface | 5,84:1 | texto dos cards e da chamada | AA |
| accent | surface | 5,23:1 | números 01/02/03 | AA |
| cta | surface | 5,95:1 | selo, "Seu lugar é aqui." | AA |
| cta | background | 12,61:1 | slogan, "Guia", "Participe" no menu | AA |
| preto | cta | 13,71:1 | botões "Quero participar" | AA |
| foreground / foreground-muted / accent | background | 17,65 / 12,37 / 11,08:1 | nomes das classes, textos, rótulos `dt` | AA |
| foreground / foreground-muted / accent | background-raised | 16,53 / 11,59 / 10,38:1 | cards e tags de "O que rola" | AA |
| foreground / foreground-muted | mountain-far | 14,94 / 10,47:1 | hero sobre a montanha | AA |
| foreground / foreground-muted | mountain-mid | 12,50 / 8,76:1 | hero sobre a montanha | AA |
| foreground | `#0F2A19` (background/60 sobre surface) | 14,06:1 | botão "Sou pai, mãe…" sobre a montanha da frente | AA |
| paper | line / background-raised | 12,40 / 15,24:1 | "Aqui vai: …" nas listras | AA |
| accent | paper | 1,47:1 | — | **reprova: nunca usar** |

**Sem exigência de contraste:** contornos tracejados, fita, linhas e montanhas são decorativos. A borda `border` dá 3,24:1 sobre o background, mas o botão "Sou pai…" é identificado pelo próprio texto.

## 5. Acessibilidade e layout
- **Headings:** um único h1, no hero. Cada seção tem `<section aria-labelledby>` com o seu h2. Os cards são `article` com h3. A página não cria outro `<main>`.
- **Peso dos títulos:** `font-extrabold uppercase leading-none` explícito em cada heading (o preflight zera o peso).
- **SVG decorativos:** `aria-hidden="true"` e `focusable="false"`. O único id de SVG é o do filtro de textura (`textura-papel-tripe`). A verificação conta ids duplicados no DOM.
- **Brasão:** continua com `alt=""` (decisão da etapa 3; o mockup tem alt descritivo). Continua com `loading="eager"` e `fetchPriority="high"`.
- **Alvos de toque:** CTAs de 56 e 60px; links de texto, menu e footer com 44px ou mais.
- **Largura:** nada de `w-screen` nem `100vw` em largura. `vw` só aparece dentro de `clamp()` em `font-size`, o que não cria rolagem.
  - O hero e a seção do brilho têm `overflow-hidden`, porque o brilho ultrapassa o brasão de propósito.
  - **Risco:** o `overflow-hidden` também esconderia um h1 largo demais. Por isso a verificação também procura **texto fora da tela**, além de comparar scrollWidth com clientWidth.
  - O h1 tem mínimo de 58px, como no mockup. Se "GUERREIROS" não couber em 320px, reduzo o mínimo e anoto no relatório.
- **Container:** `max-w-6xl px-4`, alinhado com o header e o footer atuais. O mockup usa 1180px.

## 6. Verificação (fase 2)
Cada comando fora da lista permitida espera a sua aprovação. O número real nunca é impresso.

1. `npm run lint`
2. `npm run build` (com o `.env.local` normal)
3. `NEXT_PUBLIC_WHATSAPP=5533900000000 npm run build`
4. `NEXT_PUBLIC_WHATSAPP= npm run build`
5. **Contagens em cada um dos três builds** (só `grep -o … | wc -l`, sem mostrar linhas):

   | Contagem | Normal | Fictício | Vazio |
   |---|---|---|---|
   | `<h1` | 1 | 1 | 1 |
   | `A CONFIRMAR` | 0 | 0 | 0 |
   | `wa.me/` | 4 | 4 | **0** |

   O 4 vem de 2 CTAs, cada um no HTML e no payload RSC. Também confiro o aviso "não definido" no log do build vazio.
6. **`design-ref/check.mjs`**, um script só e sem dependência:
   - Sobe um servidor estático para o `out/` em `127.0.0.1`, numa porta livre.
   - Abre o Chrome headless com um perfil temporário e fala com ele por CDP, pelo WebSocket nativo do Node 24.
   - Emula 320, 375, 768 e 1280px (`mobile: true` abaixo de 768).
   - Mede, em cada largura:
     - scrollWidth contra clientWidth;
     - alvos visíveis menores que 44px;
     - texto fora da tela;
     - ids duplicados;
     - contagem de h1;
     - erros e avisos de console e de rede.
   - Os 404 de `/sobre`, `/historia`, `/galeria` e `/participe` (rotas das próximas etapas, buscadas pelo prefetch dos links) aparecem separados, como "esperados".
   - Nunca imprime `href`.
   - Encerra o Chrome e o servidor no final.
   - Rodo esse script **sobre o build fictício e sobre o build vazio**. Assim nada do número real é servido e eu confiro o layout sem os CTAs.
7. `npm run build` normal de novo no final, para o `out/` não ficar com número fictício, e repito as contagens.
8. Gravo `design-ref/relatorio-3-5.md` com os arquivos mudados, as decisões, a tabela de contraste, o resultado de cada verificação, as dúvidas e os conceitos de entrevista.
9. Sem `git add`, commit nem push. Não leio nem edito o `.env.local`.

**Não está incluído:** capturas de tela, já que você vai comparar com o mockup no DevTools. Se quiser, o `check.mjs` também grava PNGs.

## 7. Dúvidas
Para cada uma, digo o que faço se você só disser "pode seguir".

1. **Fonte:** `Saira_Stencil` com peso 400, no lugar de "Saira Stencil One", que não existe no catálogo instalado. É a mesma família, agora variável. → **Uso `Saira_Stencil` 400.**
2. **Ember em texto pequeno:** o mockup usa ember nos rótulos de 15px. A sua regra diz "só decorativo e texto grande". Sobre os fundos escuros onde esses rótulos ficam, o contraste é 7,1 a 8,4:1. → **Proponho fixar a regra assim: ember em texto pequeno só sobre background, background-raised e as montanhas (≥ 5,9:1); nunca sobre surface nem paper.** Se preferir a regra estrita, troco esses rótulos para `accent`.
3. **Tokens extras:** `background-raised`, `line`, `mountain-far` e `mountain-mid`, com os hex do mockup, além dos 3 que você listou. A alternativa é usar opacidade sobre `surface`, mas as camadas somam e clareiam. → **Crio os 4.**
4. **Brasão no hero:** (a) limitar a 384px (`lg:w-96`), menor que os 480px do mockup; ou (b) gerar `brasao-960.webp` (≈ 90 KB) com o mesmo fluxo da etapa 3: gero no scratchpad, mostro e só adoto depois do seu ok. → **Faço (b) e paro para você aprovar o arquivo.**
5. **Polaroide do Campori:** "Aqui vai: o clube no Campori regional" afirma que o clube foi a um Campori regional, e isso não está no CLAUDE.md. → **Troco por "Aqui vai: uma foto de Campori".**
6. **CLAUDE.md:** a seção Design não cita Saira, ember, paper, bordas rasgadas nem cantos de 16 a 20px (fala em `rounded-xl`). → **Não edito o CLAUDE.md nesta etapa.** Listo a diferença no relatório.
7. **Peso 800 da Barlow:** acrescenta um arquivo de fonte (~20 a 30 KB). → **Acrescento**, porque o mockup usa esse peso em todos os títulos.
