# Etapa 3.5: novo visual da Home (relatório)

Base: commit `b9bc224`. Referência: `design-ref/home-acampamento.html`. Plano: `design-ref/plano-3-5.md`.
Situação: **implementado e verificado. Sem `git add`, commit nem push.** O `.env.local` não foi lido nem editado, e o número real não apareceu em nenhuma saída.

## Resumo
- A Home segue a estrutura e a aparência do mockup, de 320 a 1280px. Usa tokens do Tailwind 4, só Server Components, nenhum `'use client'` novo e nenhuma dependência nova.
- Lint e build passaram. Nos 3 builds (normal, fictício e vazio) as contagens bateram.
- O `check.mjs` passou nas 4 larguras, tanto no build fictício quanto no vazio:
  - sem rolagem horizontal;
  - nenhum alvo menor que 44px;
  - h1 dentro da tela;
  - animações certas com e sem `reduce`;
  - console e rede só com os 404 esperados.
- Uma pendência sua: **o `brasao-768.webp` não foi removido**, porque o mockup ainda aponta para ele (ver Dúvidas).

## 1. Arquivos

### Criados
| Arquivo | Para quê |
|---|---|
| `lib/home-content.ts` | Tripé, classes, especialidades e atividades em arrays `as const satisfies …`, mais o tipo `HomeIconName`. Comentário `[A CONFIRMAR]` nas idades das classes; comentário registrando que o Campori regional foi confirmado por você |
| `components/home/home-hero.tsx` | Hero: céu, brasão com brilho, rótulo, h1, slogan, texto e os 2 CTAs |
| `components/home/night-sky.tsx` | SVG decorativo: 16 estrelas (8 piscam, em dois tempos), 3 camadas de montanha e 4 barracas |
| `components/home/paper-texture.tsx` | Filtro `feTurbulence` com `filterId` por prop |
| `components/home/home-icons.tsx` | 9 ícones de traço do mockup, por nome. `aria-hidden`, cor por `currentColor` |
| `components/home/tripod-section.tsx` | Faixa de papel com bordas rasgadas e textura (`textura-papel-tripe`), mais os 3 cards |
| `components/home/classes-section.tsx` | Trilha Amigo → Guia (`<ol>`, idade em `sr-only`) e 6 distintivos de especialidade |
| `components/home/activities-section.tsx` | 6 cards com polaroide (`--tilt` + `rotate-(--tilt)`), fita decorativa e tags do tripé |
| `components/home/club-facts-section.tsx` | Ficha (`<dl>`) e o selo `role="img"`. Comentário `[A CONFIRMAR]` sobre o endereço |
| `components/home/closing-section.tsx` | Montanha de 2 camadas e a chamada final |
| `public/brasao-960.webp` | 960×867, 89,6 KB, WebP q82, com transparência e sem EXIF, ICC nem XMP. Gerado do PNG original, que continua fora do repo |
| `design-ref/check.mjs` | Verificação headless sem dependências (seção 4) |

### Alterados
| Arquivo | Mudança |
|---|---|
| `app/globals.css` | 7 cores novas; `--font-stencil`; `--text-hero`, `--text-section` e `--text-closing` (rem + vw); `--animate-twinkle` e `--animate-campfire` com keyframes; utilities `label-stencil`, `campfire-glow` e `photo-placeholder`; `.reveal-on-scroll` dentro de `@media (prefers-reduced-motion: no-preference)` + `@supports (animation-timeline: view())` |
| `app/layout.tsx` | `Saira_Stencil` (peso 400, `--font-saira-stencil`) e o peso 800 na Barlow Condensed |
| `app/page.tsx` | Virou o roteiro das 6 seções, com a lista de `[A CONFIRMAR]` em comentário |
| `components/whatsapp-link.tsx` | Texto "Quero participar" + `sr-only` " pelo WhatsApp"; prop `size` (`large` 56px, `extra-large` 60px). Return antecipado igual |
| `components/main-menu.tsx` | Só classes: `/participe` com borda e texto `cta` a partir de `md`. Estado, Esc e `usePathname` intocados |
| `components/section-dividers.tsx` | `MountainDivider` com 2 camadas e mais alto; `TornPaperEdge` novo; `DiagonalDivider` removido (sem uso) |

### Sem mudança
`site-header.tsx`, `site-footer.tsx`, `demo-banner.tsx`, `lib/site-config.ts`, `lib/navigation.ts`, `next.config.ts`, `package.json` e `CLAUDE.md`.

### `brasao-768.webp`: não removido
- `git grep` não acha nenhuma referência no código do site (nem a `DiagonalDivider`).
- Mas o mockup `design-ref/home-acampamento.html` aponta para `../public/brasao-768.webp` nas linhas 59, 98 e 270.
- Como a condição era "não for mais usado em **nenhum arquivo**", mantive o arquivo. Apagá-lo quebra as imagens do mockup quando ele é aberto no navegador. Ver Dúvidas.

## 2. Decisões

| Tema | Decisão |
|---|---|
| Fonte stencil | `Saira_Stencil` com peso 400. O catálogo do `next/font` não tem "Saira Stencil One" (dúvida 1 do plano) |
| Ember | Texto pequeno só sobre background, background-raised e montanhas; nunca sobre surface (texto pequeno) nem paper. Regra registrada em comentário no `globals.css` (dúvida 2) |
| Tokens extras | `background-raised`, `line`, `mountain-far` e `mountain-mid`, com os hex do mockup (dúvida 3) |
| Brasão | `brasao-960.webp` no hero; até 480px CSS = densidade 2x (dúvida 4) |
| Polaroide do Campori | Mantido "Aqui vai: o clube no Campori regional", fato confirmado por você (dúvida 5) |
| CLAUDE.md | Não editado; texto proposto na seção 6 (dúvida 6) |
| Barlow | Peso 800 acrescentado (dúvida 7) |
| Títulos fluidos | `clamp(min, rem + vw, max)`, como você corrigiu: a parte em rem acompanha o zoom (WCAG 1.4.4) |
| Outros tamanhos | Arredondados para a escala do Tailwind, com diferença de até 4px para o mockup: rótulos 15→14px, h3 dos cards 40→36px, nomes das classes 26→24px, selo 26→24px, legenda da foto 13→12px. Os 3 títulos grandes seguem os tokens fluidos |
| Container | `max-w-6xl px-4` (1152px), alinhado com o header e o footer atuais. O mockup usa 1180px |
| Alt do brasão | `alt=""`, como na etapa 3 (o mockup tem alt descritivo). O nome está no h1 ao lado |
| Rótulo da ficha | "Localidade", não o "Local" do mockup: a localidade é do clube, não o endereço da reunião |
| CTA de WhatsApp | O nome acessível é "Quero participar pelo WhatsApp" e começa pelo texto visível (WCAG 2.5.3) |
| Textos com quebra | Em h1 e h2 de duas linhas, cada linha é um `span` block com `{" "}` entre eles, para o `textContent` não colar as palavras |
| Inclinação das polaroides | Variável CSS `--tilt` + `rotate-(--tilt)`, e não `style={{ rotate }}`. O estilo inline venceria a classe `motion-safe:hover:rotate-0` |
| Hero | `overflow-hidden` porque o brilho passa do brasão de propósito. O `check.mjs` confere à parte que o h1 e os textos ficam dentro da tela, porque o corte esconderia um estouro |
| Header e footer | Os do mockup são diferentes dos atuais, mas ficaram fora do escopo, exceto o destaque do "Participe" |

## 3. Contraste (WCAG, calculado por script)
AA exige 4,5:1 para texto normal e 3:1 para texto grande e para bordas de componentes.

| Texto | Fundo | Razão | Uso | Resultado |
|---|---|---|---|---|
| ember | background | 8,41:1 | rótulos (hero, classes, ficha) | AA |
| ember | background-raised | 7,88:1 | rótulo de "O que rola" | AA |
| ember | mountain-far | 7,12:1 | rótulo do hero sobre a montanha (pior caso) | AA |
| ember | mountain-mid | 5,95:1 | — | AA |
| ember | surface | 3,97:1 | não usado | só texto grande |
| ember | paper | 1,94:1 | não usado | reprova |
| paper-foreground | paper | 10,12:1 | texto do tripé | AA |
| background | paper | 16,27:1 | h2 do tripé | AA |
| surface | paper | 7,68:1 | rótulo do tripé | AA |
| foreground | surface | 8,33:1 | cards do tripé, chamada | AA |
| foreground-muted | surface | 5,84:1 | textos dos cards e da chamada | AA |
| accent | surface | 5,23:1 | números 01/02/03 | AA |
| cta | surface | 5,95:1 | selo, "Seu lugar é aqui." | AA |
| cta | background | 12,61:1 | slogan, "Guia", "Participe" no menu | AA |
| preto | cta | 13,71:1 | botões "Quero participar" | AA |
| foreground / muted / accent | background | 17,65 / 12,37 / 11,08:1 | classes, textos, rótulos `dt` | AA |
| foreground / muted / accent | background-raised | 16,53 / 11,59 / 10,38:1 | cards e tags de "O que rola" | AA |
| foreground / muted | mountain-far | 14,94 / 10,47:1 | hero | AA |
| foreground / muted | mountain-mid | 12,50 / 8,76:1 | hero | AA |
| foreground | `#0F2A19` (background/60 sobre surface) | 14,06:1 | botão "Sou pai, mãe…" | AA |
| paper | line / background-raised | 12,40 / 15,24:1 | "Aqui vai: …" | AA |
| accent | paper | 1,47:1 | não usado | reprova |

**Decorativos, sem exigência:** contornos tracejados, fita, linhas, montanhas e estrelas. A borda `border` dá 3,24:1 sobre o fundo; o botão "Sou pai…" é identificado pelo próprio texto.

## 4. Verificações

### Lint
`npm run lint`: exit 0, sem avisos.

### Builds (contagens com `grep -o … | wc -l` no `out/index.html`)
| Build | Exit | `<h1` | `A CONFIRMAR` | `wa.me/` | Outras |
|---|---|---|---|---|---|
| Normal (`.env.local`) | 0 | 1 | 0 | 4 | — |
| Fictício (`5533900000000`) | 0 | 1 | 0 | 4 | todos os 4 são `wa.me/5533900000000` |
| Vazio (`NEXT_PUBLIC_WHATSAPP=`) | 0 | 1 | 0 | **0** | "Quero participar" 0; "Sou pai, mãe ou responsável" 2; aviso "não definido" 3× no log |
| Normal final | 0 | 1 | 0 | 4 | 0 do número fictício, ou seja, o `out/` voltou ao normal |

O 4 vem de 2 CTAs, cada um no HTML e no payload RSC embutido.

**CSS gerado:** confirmei a presença dos 7 tokens novos, de `--text-hero`, `animation-timeline:view()`, dos keyframes `twinkle`, `campfire` e `reveal-on-scroll`, de `prefers-reduced-motion:no-preference` e de `--font-saira-stencil`.

### `design-ref/check.mjs`
Chrome 158 headless, emulando dispositivo: `mobile` abaixo de 768px.

**Build fictício**
| Largura | scrollWidth / clientWidth | h1 (fonte) | cabe | Alvos (< 44px) | Texto fora | ids repetidos | links wa.me |
|---|---|---|---|---|---|---|---|
| 320 | 320 / 320 | 288×110 (58px) | sim | 13 (0) | 0 | 0 | 2 |
| 375 | 375 / 375 | 343×117 (61,5px) | sim | 13 (0) | 0 | 0 | 2 |
| 768 | 753 / 753 | 448×192 (100,8px) | sim | 17 (0) | 0 | 0 | 2 |
| 1280 | 1265 / 1265 | 622×266 (140px) | sim | 17 (0) | 0 | 0 | 2 |

**Build vazio:** os mesmos resultados de layout, com 11, 11, 15 e 15 alvos (os 2 CTAs de WhatsApp a menos), 0 links wa.me e todos os alvos com 44px ou mais.

**Movimento (iguais nas 4 larguras e nos 2 builds)**
| Situação | Estrelas animadas | Brilho animado | `.reveal-on-scroll` com opacity < 1 |
|---|---|---|---|
| Sem `reduce`, no topo | 8/16 (as 8 que devem piscar) | 1/1 | — |
| Sem `reduce`, rolado até o fim | — | — | **0/12** |
| Com `reduce` emulado | **0/16** (`animation-name: none`) | **0/1** | **0/12** |

`animation-timeline: view()` é suportado no Chrome 158.

**Console e rede:** 0 erros de JS, 0 avisos de console e nenhum HTTP com erro inesperado. Os únicos 404 são os esperados, do prefetch das rotas que ainda não existem (`/galeria`, `/historia`, `/participe`, `/sobre`): 5 por largura no mobile e 8 no desktop, onde o menu visível dispara mais prefetch.

**Resultado:** "tudo certo", exit 0 nas duas rodadas. O script apagou o próprio perfil temporário e não deixou processo do Chrome.

### Conferência visual (minha)
- Tirei capturas de 375 e 1280px no build fictício, com `reduce` emulado para os blocos com entrada ao rolar aparecerem.
- Ficam no scratchpad da sessão, fora do repo: `C:\Users\rodri\AppData\Local\Temp\claude\f8a8badc0cf00ffe\4ebb78ef-4c46-4a04-85d9-59f88e382e3b\scratchpad\visual-35\`.
- As seções seguem o mockup.

**Observações visuais (não corrigidas)**
1. **Chamada final, 375px:** "Tem de 10 a 15 / anos?" deixa "anos?" sozinho. Sugestão: `text-balance` no `h2#titulo-chamada`.
2. **Ficha, 375px:** "Domingos, 8h30 às / 11h" deixa "11h" sozinho. Sugestão: `&nbsp;` entre "às" e "11h".
3. **Footer, 768px:** "Participe" desce para a segunda linha. Já acontecia na etapa 2; o footer está fora do escopo.
4. **IDE:** o Tailwind IntelliSense sugere trocar `-translate-y-[200%]` por `translate-y-[-200%]` no skip link do `layout.tsx` (etapa 2). Não mexi.

## 5. Dúvidas
1. **`brasao-768.webp`:** só o mockup ainda aponta para ele. Escolha uma opção:
   - (a) remover o arquivo e aceitar as imagens quebradas no mockup;
   - (b) trocar os 3 caminhos do mockup para `brasao-960.webp` e remover o 768;
   - (c) manter o 768 até o mockup ser aposentado.
   
   Recomendo (b).
2. **Idades das classes:** 10 a 15, uma por classe, como no mockup. Continuam `[A CONFIRMAR]` em comentário.
3. **Pendências `[A CONFIRMAR]`, só em comentário:**
   - endereço do ponto de encontro;
   - pausa nas férias e feriados;
   - o que significa "5 estrelas" (vai para `/sobre`).
4. As duas quebras de linha das observações 1 e 2: corrijo se você quiser.

## 6. Texto proposto para a seção "Design" do CLAUDE.md
Para você aplicar antes da etapa 4, substituindo a seção atual:

```markdown
## Design
- Cores (tokens em `app/globals.css`): fundo `#0B0F0C`, texto `#F5F5F0`, texto secundário `#C9D1CA`, superfície `#14532D`, acento `#4ADE80`, CTA `#FACC15` com texto preto, borda `#4B6B53`.
- Visual de acampamento (etapa 3.5): `ember #F7931E` (laranja do brasão), `paper #F2EBDD` (fundo claro) com texto `paper-foreground #2B3A2F`, `background-raised #101812`, `line #1F2B23`, `mountain-far #0F2417` e `mountain-mid #12341F`.
- Regra do ember: decorativo e rótulos curtos. Texto pequeno só sobre background, background-raised e as montanhas do hero (≥ 5,9:1). Sobre surface, só texto grande (3,97:1). Sobre paper, nunca (1,94:1). Accent também nunca sobre paper (1,47:1).
- Não usar `#008000` como texto sobre preto: o contraste reprova no AA.
- Fontes via `next/font`: Source Sans 3 no corpo (16 a 18px, `line-height` 1,6); Barlow Condensed 700/800 nos títulos; Saira Stencil 400 (export `Saira_Stencil`) só em rótulos curtos, em caixa alta.
- Títulos grandes com tokens fluidos (`text-hero`, `text-section`, `text-closing`): `clamp(mín, rem + vw, máx)`, para acompanhar o zoom.
- Elementos gráficos entre seções: silhueta da montanha do brasão, borda de papel rasgado e textura de papel (filtro SVG com id único em cada uso). Nada de kit de UI pronto.
- Cantos: `rounded-xl` (12px) em botões e links, `rounded-2xl` (16px) em cards, 20px na ficha do clube, `rounded-full` em círculos e tags.
- Movimento só em CSS e só com `prefers-reduced-motion: no-preference`: transições de 150 a 250 ms em `opacity`/`transform`, estrelas piscando, brilho da fogueira e entrada ao rolar com `animation-timeline: view()` dentro de `@supports`. Sem biblioteca nem JavaScript de animação.
- Mobile-first. Sem rolagem horizontal de 320 a 1280px. Meta: Lighthouse ≥ 95 e zero erro no axe.
```

## 7. Conceitos para explicar numa entrevista
1. **`as const` + `satisfies`.** O `as const` congela os textos como valores fixos: o tipo é `"Físico"`, não `string`. O `satisfies` confere o formato de cada item sem perder isso. Com os dois, o tipo `PillarName` sai dos próprios dados, e uma tag errada numa atividade vira erro de compilação.
2. **Animação controlada pela rolagem como melhoria progressiva.** A entrada ao rolar usa `animation-timeline: view()`, sem JavaScript. Ela só vale dentro de `@supports` e de `prefers-reduced-motion: no-preference`. Sem suporte ou com movimento reduzido, o conteúdo aparece parado e visível, e a verificação confere isso nos dois casos.
3. **Variável CSS para um valor por item.** A inclinação de cada polaroide vai em `--tilt`, lida pela classe `rotate-(--tilt)`. Um `style={{ rotate }}` inline venceria qualquer classe e impediria o hover de endireitar a foto. Com a variável, a regra continua no CSS, e o estado de hover consegue sobrescrevê-la.

## 8. `git status --short`
```
 M app/globals.css
 M app/layout.tsx
 M app/page.tsx
 M components/main-menu.tsx
 M components/section-dividers.tsx
 M components/whatsapp-link.tsx
?? components/home/
?? lib/home-content.ts
?? public/brasao-960.webp
```
`design-ref/` está no `.git/info/exclude`, por isso `check.mjs`, `plano-3-5.md` e este relatório não aparecem.
