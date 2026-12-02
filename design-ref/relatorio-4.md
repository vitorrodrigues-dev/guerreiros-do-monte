# Etapa 4: /sobre, /historia e /participe (relatório)

Base: commit `25ee69c`. Plano: `design-ref/plano-4.md`.

Situação: **implementado e verificado. Sem `git add`, commit nem push.**
- O `.env.local` não foi lido nem editado, e o número real não apareceu em nenhuma saída.
- O CLAUDE.md não foi alterado.
- A única dependência nova é `zod` 4.6.7.

## 1. Decisões que tomei sozinho

### Conteúdo e zod
| Tema | Decisão | Por quê |
|---|---|---|
| Formato do conteúdo | TS, não JSON | O `[A CONFIRMAR]` tem de ficar em comentário, e JSON não aceita comentário |
| Organização | `lib/content-schemas.ts` (só schemas e tipos `z.infer`) + um `lib/*-content.ts` por página (só dados, passados por `schema.parse(...)`) | Separa o formato dos dados. O `home-content.ts` foi migrado no lugar, sem mudar de caminho |
| Objetos | `z.strictObject` em todos | O `z.object` apaga chave desconhecida em silêncio: um `dateTme` digitado errado passaria e a data sumiria (achado do subagente) |
| Regras além do tipo | data que existe (`z.iso.date()`), ano ou mês por regex, `HH:MM`, URL só `https`, texto não vazio, rótulo ≤ 40 caracteres (regra do ember), pergunta terminando em "?", 6 classes de 10 a 15 anos, 3 frentes do tripé, linha do tempo em ordem com o "Hoje" no fim, ano do `dateTime` presente no `dateLabel` | São erros que o TypeScript não pega |
| Checagem no editor | Não usei `satisfies z.input<…>` | Mantém os arquivos de conteúdo simples. O erro aparece no build, não enquanto você digita |
| Idade das classes | Saiu do `[A CONFIRMAR]`. A fonte oficial está citada em `lib/home-content.ts` | A página "Classes" do portal adventistas.org diz "Amigo (10 anos – azul) … Guia (15 anos – amarelo)" ([link](https://www.adventistas.org/pt/desbravadores/classes/), publicada em 23/04/2013) |
| Faixa etária | "para quem tem de 10 a 15 anos", e não "adolescentes" | Pelo ECA, aos 10 e 11 anos a pessoa ainda é criança (achado do subagente) |

### Páginas
| Tema | Decisão |
|---|---|
| Título por página | `metadata.title` com o texto inteiro ("Sobre o clube \| Guerreiros do Monte – Desbravadores de Machado Mineiro"). O `title.template` no layout é da etapa 6. Há uma nota em cada página: na etapa 6, o title vira só "Sobre o clube" |
| Topo das páginas | `components/page-intro.tsx`: rótulo ember, o único h1 (`text-section`) e o texto de abertura, mais a serra `MountainRidge` (3 camadas) em `section-dividers.tsx` |
| Selo 5 estrelas | Extraído para `components/five-star-seal.tsx`, sem mudar o desenho. A Home e o /sobre usam o mesmo componente |
| /sobre | Intro → "O clube" (ficha com borda + painel surface com o selo) → "O que são os Desbravadores" (faixa de papel, tripé compacto) → `ClassesSection` da Home (reutilizada) → chamada final da Home (reutilizada) |
| /sobre, textos | Só fatos do CLAUDE.md, textos já aprovados na Home e os marcos de 1950 e 1959. "Associação Geral" ficou como no CLAUDE.md, sem expandir |
| /sobre, link do portal | Sem link. O link da página do clube é `[A CONFIRMAR]`, e um link para a raiz do portal ao lado de "cadastro atualizado" sugeriria que leva ao clube (achado do subagente) |
| /historia | Só os 7 marcos do CLAUDE.md, num `<ol role="list">` único que intercala os dois tipos |
| /historia, rótulos e cores | Cada marco tem o rótulo em texto ("Desbravadores" em accent, "Guerreiros do Monte" em ember), além da cor da bolinha. O último marco fica em amarelo, como o Guia |
| /historia, "Hoje" | Fica sem `<time>`, porque não tem data de máquina. Inventar uma (o dia do build, por exemplo) afirmaria algo que o CLAUDE.md não diz |
| /historia, textos | 1955: "Primeiro clube sul-americano…" (frase nominal, sem "o primeiro" literal). 1959: "Os primeiros clubes do Brasil surgem…", como no CLAUDE.md |
| /participe | Intro → "Idade, horário e localidade" (ficha com `<time>` + link do mapa; painel "Mora em outra cidade?") → FAQ com `<details>` → contato por WhatsApp |
| Mapa | Link de texto para a busca "Machado Mineiro, Águas Vermelhas - MG" no Google Maps (formato `api=1`). Não usa iframe nem script. Aponta para a localidade, porque o endereço é `[A CONFIRMAR]` |
| FAQ exibido | Idade (CLAUDE.md + fonte das classes) e "O clube é ligado a alguma igreja?" (fundação na IASD, AML e a frente espiritual da Home) |
| FAQ, fotos | Tirei a pergunta "O site publica foto do meu filho?". O site ainda não tem fotos, a autorização para o site depende da diretoria e o tema é da etapa 7 (achado do subagente). Custo, uniforme, segurança nas atividades e "precisa ser adventista?" ficaram só em comentário |
| Contato | O `WhatsappLink` não mudou. Em /participe, a seção de contato (h2 + texto + botão) só aparece com número válido. Sem número, um texto sobre WhatsApp ficaria sem botão |
| `<summary>` | 56px de altura, pergunta em texto, sem heading dentro (heading em `summary` perde a semântica). Ícone +/× decorativo, que gira só com `motion-safe` |
| `role="list"` | Nas listas novas e nas duas da `ClassesSection`. Com `list-style: none` (preflight do Tailwind), o Safari com VoiceOver deixa de anunciar a lista |
| Tamanho dos h2 novos | `text-4xl md:text-5xl lg:text-6xl`, como o h2 da ficha da Home. O `text-section` com 44px deixaria "DESBRAVADORES" no limite em 320px |
| Regra do ember | Ember em texto só sobre background e background-raised. Na faixa de papel: rótulo surface, texto paper-foreground e nenhum elemento focável (o anel accent daria 1,47:1 sobre paper) |
| Seções de cada página | Ficam dentro do próprio `page.tsx`, porque cada uma aparece uma vez só |

### Mudanças na Home (pequenas)
- **Chamada final:** "idade, custo, uniforme e segurança em Participe" virou "perguntas e respostas em Participe". Custo e uniforme não têm resposta, e o texto antigo prometia isso.
- **Selo:** usa o componente extraído.
- **Comentários:** saíram os "/participe chega na etapa 4"; a lista de `[A CONFIRMAR]` em `app/page.tsx` foi atualizada.
- **Classes:** `role="list"` nas duas listas.
- **Ícones:** `HomeIconName` vem de `z.infer`.

### `design-ref/check.mjs`
Agora o script:
- roda em `/`, `/sobre`, `/historia` e `/participe`;
- mede `<summary>` como alvo;
- confere h2 ↔ `aria-labelledby`, título da aba (com "Machado Mineiro" e diferente por rota), "A CONFIRMAR" no HTML, `<time>` sem `datetime` e se o `<details>` abre e fecha;
- testa a navegação pelo cliente (Home → /sobre → /historia → /participe pelos links do footer);
- grava capturas só se `SCREENSHOT_DIR` estiver definido;
- de um host externo, imprime só o nome do host (antes, o caminho de uma URL `wa.me` com erro sairia na tela).

## 2. O que falhou ou não foi testado

### Falhou e foi resolvido
1. **`check.mjs`, 1ª execução: 76 falhas.** Todas eram 404 de `/sobre/__next.sobre.__PAGE__.txt`, `/historia/…` e `/participe/…`.
   - **Causa, achada no código do Next 16.4.6:** o export grava o arquivo de prefetch do segmento com `path.relative`, que no Windows devolve `\`. Depois, `convertSegmentPathToStaticExportFilename` só troca `/` por `.`. O arquivo sai como `out/sobre/__next.sobre/__PAGE__.txt` (pasta), mas o navegador pede `__next.sobre.__PAGE__.txt`.
   - **Só acontece com build no Windows.** Num build em Linux (a Vercel faz o próprio build), o nome sai certo. A Home não é afetada.
   - **Efeito:** só o prefetch falha. A navegação funciona: o teste de navegação pelo cliente chega nas 3 rotas, com o título certo, sem recarregar a página.
   - **O que fiz:** não mexi no Next nem no build. O `check.mjs` classifica esse 404 como "conhecido" **só se** a variante com pasta existir no `out/`, e mostra a contagem em toda rodada. Qualquer outro 404 continua sendo falha.
   - **Risco:** se um dia o `out/` gerado no Windows for publicado direto (Cloudflare Pages, GitHub Pages), o prefetch quebra em produção. Sugestão para o README da etapa 8: publicar só com build em Linux ou CI.
2. **Revisão do subagente:** 4 achados importantes, todos corrigidos (seção 5).

### Não testado
- Se o Google Maps encontra "Machado Mineiro, Águas Vermelhas - MG". O link é de site externo e não o abri.
- Leitor de tela real (NVDA ou VoiceOver). Conferi a estrutura pelo DOM: headings, `aria-labelledby`, `<details>` e `<time>`.
- Safari e Firefox: só rodei o Chrome headless.
- Contraste por script: as combinações novas são todas da tabela da etapa 3.5. O `check.mjs` não mede contraste nem a regra do ember; a conferência foi manual.
- Lighthouse e axe (etapa 7).

### Fora do meu controle, já existia
- O build avisa "Failed to find font override values for font `Saira Stencil`". Vem do `next/font` no `layout.tsx`, que não mudou.

### Observações visuais (não corrigidas)
- **Menu:** em /participe, o link "Participe" fica com texto `accent` (estado `aria-current`) dentro da borda amarela de destaque. Isso vem do `main-menu.tsx` da etapa 3.5 e só aparece agora que a rota existe.
- **"todo domingo" na Home:** aparece no hero e no h2 da ficha. São textos do mockup aprovado. Nas páginas novas usei "aos domingos", porque as férias e os feriados são `[A CONFIRMAR]`.

## 3. `[A CONFIRMAR]` (só em comentário; 0 ocorrências no `out/`)
| Item | Onde |
|---|---|
| Endereço do ponto de encontro (por isso "Localidade" e o mapa da localidade) | `club-facts-section.tsx`, `about-content.ts`, `participate-content.ts`, `app/page.tsx` |
| Se as reuniões param em férias e feriados | `about-content.ts`, `participate-content.ts`, `app/page.tsx` |
| O que significa ser clube "5 estrelas" | `about-content.ts`, `app/page.tsx` |
| Link da página do próprio clube no portal (o CLAUDE.md diz que entra em "Sobre") | `about-content.ts` |
| Nome por extenso do "SGC" (a sigla saiu da tela até poder ser explicada) | `about-content.ts` |
| O que é "clube remanescente" na uniformização de 2019 | `history-content.ts` |
| FAQ: quanto custa (inscrição, mensalidade, acampamentos) | `participate-content.ts` |
| FAQ: uniforme (precisa? quanto custa? quando usa?) | `participate-content.ts` |
| FAQ: quem acompanha nas reuniões e saídas; autorização para acampar | `participate-content.ts` |
| FAQ: o site publica foto do meu filho? (vai para /privacidade, etapa 7) | `participate-content.ts` |
| FAQ: precisa ser adventista? | `participate-content.ts` |
| FAQ: como é a inscrição (ficha, documentos, autorização) | `participate-content.ts` |

A idade de cada classe **saiu** da lista: tem fonte oficial citada.

## 4. Resultados da verificação
Todos os resultados abaixo são da rodada final, depois das correções do subagente.

### Lint
`npm run lint`: exit 0, sem avisos (antes e depois das correções).

### Builds
Contagens com `grep -o … | wc -l` em cada `out/*.html`.

| Build | Exit | Página | `<h1` | `<h2` | `A CONFIRMAR` | `wa.me/` | número fictício | `<details` | `<time` | `<title>` |
|---|---|---|---|---|---|---|---|---|---|---|
| Fictício (`5533900000000`) | 0 | `/` | 1 | 5 | 0 | 4 | 4 | 0 | 3 | 1 |
| | | `/sobre` | 1 | 4 | 0 | 2 | 2 | 0 | 0 | 1 |
| | | `/historia` | 1 | 2 | 0 | 2 | 2 | 0 | 6 | 1 |
| | | `/participe` | 1 | 3 | 0 | 2 | 2 | 2 | 2 | 1 |
| Vazio (`NEXT_PUBLIC_WHATSAPP=`) | 0 | `/` | 1 | 5 | 0 | **0** | 0 | 0 | 3 | 1 |
| | | `/sobre` | 1 | 4 | 0 | **0** | 0 | 0 | 0 | 1 |
| | | `/historia` | 1 | 2 | 0 | **0** | 0 | 0 | 6 | 1 |
| | | `/participe` | 1 | **2** | 0 | **0** | 0 | 2 | 2 | 1 |
| Normal (último) | 0 | `/` | 1 | 5 | 0 | 4 | **0** | 0 | 3 | 1 |
| | | `/sobre` | 1 | 4 | 0 | 2 | **0** | 0 | 0 | 1 |
| | | `/historia` | 1 | 2 | 0 | 2 | **0** | 0 | 6 | 1 |
| | | `/participe` | 1 | 3 | 0 | 2 | **0** | 2 | 2 | 1 |

- **`wa.me/`:** cada botão aparece duas vezes, no HTML e no payload RSC.
- **Build vazio:** "Quero participar" sai 0 vezes nas 4 páginas, e `id="titulo-contato"` também 0 (por isso /participe tem um h2 a menos). O aviso "não definido" aparece 6 vezes no log.
- **Build normal:** nenhum aviso de WhatsApp no log, e o número fictício sumiu, ou seja, o `out/` voltou ao normal.
- **`A CONFIRMAR`:** 0 em todo o `out/`, nos três builds.
- **zod fora do navegador:** 0 arquivos em `out/_next/static` contêm "ZodError" ou "zod", nos três builds.

### Quebras propositais (as duas desfeitas editando o arquivo e conferidas com Grep)
| Quebra | Resultado |
|---|---|
| `dateTime: "2016-02-30"` em `history-content.ts` | Build exit 1. O TypeScript passou ("Finished TypeScript"). Falha em "Collecting page data" com `ZodError` "Invalid ISO date", caminho `timeline.events[3].dateTime` |
| `dateTme: "2019-06-29"` (chave com erro de digitação), depois do `strictObject` | Build exit 1. O TypeScript passou. `ZodError` `unrecognized_keys`: "Unrecognized key: \"dateTme\"" |

### `design-ref/check.mjs`
Chrome headless, 4 rotas × 4 larguras. Rodou nos builds fictício e vazio, antes e depois das correções, sempre com "Resultado: tudo certo" e exit 0.

| Checagem (todas as rotas e larguras) | Fictício | Vazio |
|---|---|---|
| Rolagem horizontal (`scrollWidth` = `clientWidth`) | nenhuma | nenhuma |
| h1 por página / cabe na tela | 1 / sim | 1 / sim |
| Alvos menores que 44px | 0 | 0 |
| Texto fora da tela (com `<details>` abertos) | 0 | 0 |
| ids repetidos | 0 | 0 |
| h2 sem `section` rotulada / `aria-labelledby` quebrado | 0 / 0 | 0 / 0 |
| "A CONFIRMAR" no DOM / `<time>` sem `datetime` | 0 / 0 | 0 / 0 |
| `<details>` abre e fecha com clique (/participe) | sim | sim |
| Títulos de aba diferentes | 4 em 4 | 4 em 4 |
| Navegação pelo cliente até /sobre, /historia e /participe | chega, título certo, sem recarregar | igual |
| Erros de JS, avisos de console, HTTP inesperado | 0 | 0 |

**Alvos medidos por rota (320 / 375 / 768 / 1280px):**

| Rota | Fictício | Vazio |
|---|---|---|
| `/` | 13 / 13 / 17 / 17 | 11 / 11 / 15 / 15 |
| `/sobre` | 12 / 12 / 16 / 16 | 11 / 11 / 15 / 15 |
| `/historia` | 11 / 11 / 15 / 15 | 10 / 10 / 14 / 14 |
| `/participe` | 13 / 13 / 17 / 17 | 12 / 12 / 16 / 16 |

**Movimento:**
- Home: 8/16 estrelas e 1/1 brilho animados sem `reduce`; 0/16 e 0/1 com `reduce`.
- `.reveal-on-scroll` com opacity < 1 depois de rolar até o fim e com `reduce`: 0/12 na Home, 0/6 no /sobre, 0/7 no /historia e 0/1 no /participe.

**404 à parte (não contam como falha):**
- `/galeria`: esperado, é da etapa 5.
- Os de prefetch de segmento: conhecidos (seção 2).

### Capturas (minha conferência visual)
- Build fictício, 375 e 1280px, com `reduce`.
- Ficam fora do repositório, em `C:\Users\rodri\AppData\Local\Temp\claude\f8a8badc0cf00ffe\eee35d25-34e8-4308-8bd6-d1702a50193e\scratchpad\visual-4b\` (versão final; `visual-4\` é a anterior às correções).
- As 3 páginas seguem a linguagem da Home.

## 5. Achados do subagente
O subagente revisou sem o meu contexto, só lendo o diff, os arquivos novos, o CLAUDE.md e o seu pedido. Ele também rodou `npm run lint` e `tsc --noEmit`, os dois sem erro. **Não encontrou nada bloqueante.**

| # | Achado | Gravidade | O que fiz |
|---|---|---|---|
| 1 | FAQ das fotos afirmava "só foto de grupo" num site que ainda não tem fotos, com autorização pendente e tema da etapa 7 | importante | **Corrigido:** a pergunta saiu e virou `[A CONFIRMAR]` |
| 2 | Texto de abertura de /participe prometia "onde são as reuniões" (o endereço é `[A CONFIRMAR]`) | importante | **Corrigido:** "o dia, o horário e a localidade". O h2 virou "Idade, horário e localidade" |
| 3 | `z.object` aceita chave digitada errado em campo opcional sem falhar | importante | **Corrigido:** `z.strictObject` em tudo. Provado com a 2ª quebra proposital |
| 4 | "adolescentes de 10 a 15 anos" (aos 10 e 11 anos é criança, pelo ECA) | importante | **Corrigido:** "para quem tem de 10 a 15 anos" |
| 5 | "Fale direto com o clube" (no demo, o número é o seu) | menor | **Corrigido:** "Mande a sua dúvida pelo WhatsApp." |
| 6 | "todo domingo" afirma mais que o CLAUDE.md | menor | **Corrigido nas páginas novas** ("aos domingos"). Na Home ficou, porque é texto aprovado (seção 2) |
| 7 | Sigla "SGC" sem explicação; link para a raiz do portal parecendo levar ao clube | menor | **Corrigido:** as duas coisas saíram da tela e viraram `[A CONFIRMAR]` |
| 8 | "Uma linha do tempo só" (linguagem de especificação na tela) | menor | **Corrigido:** "Os marcos dos Desbravadores no mundo, intercalados com os do Guerreiros do Monte…" |
| 9a | O 404 conhecido é real num `out/` gerado no Windows | menor | **Registrado** (seção 2 + sugestão para o README da etapa 8) |
| 9b | O `check.mjs` poderia imprimir o caminho de uma URL `wa.me` | menor | **Corrigido:** de host externo, só sai o nome do host |
| 9c | O `check.mjs` não mede contraste nem a regra do ember | menor | **Registrado** (seção 2) |
| 10 | `<ol>`/`<ul>` sem marcador perdem a semântica no Safari com VoiceOver | menor | **Corrigido:** `role="list"` nas listas novas e nas da `ClassesSection` |
| 11 | O destaque do "Hoje" usa o índice, e não `dateTime === undefined` | menor | **Sem mudança:** o comentário fala em "último marco", e o schema já impede marco com data depois do "Hoje" |
| 12 | Horário, faixa etária e fundação escritos em vários arquivos | menor | **Adiado** para a etapa 8 (README "como trocar horário"): um `clubFacts` validado e usado também pela Home |
| 13 | Títulos inteiros vão duplicar o sufixo quando vier o `title.template` | menor | **Corrigido:** nota em cada página para a etapa 6 |
| 14 | Exports sem uso (`PillarName` e schemas internos) | menor | **Corrigido:** tirados |
| 15 | Comentários desatualizados (`navigation.ts`, `home-content.ts`, plano) | menor | **Corrigido** |
| 16a | A mesma classe de link de texto em 3 arquivos | menor | **Sem mudança:** cada arquivo fica legível sozinho. Candidato para a revisão de acessibilidade da etapa 7 |
| 16b | Tamanhos de h2 diferentes entre as seções novas | menor | **Corrigido:** todos `text-4xl md:text-5xl lg:text-6xl` |

Depois das correções, refiz tudo: lint, 2ª quebra, build fictício + `check.mjs`, build vazio + `check.mjs` e build normal (seção 4).

## 6. `git status --short` e caminhos para o `git add`
```
 M app/page.tsx
 M components/home/classes-section.tsx
 M components/home/closing-section.tsx
 M components/home/club-facts-section.tsx
 M components/home/home-hero.tsx
 M components/home/home-icons.tsx
 M components/section-dividers.tsx
 M lib/home-content.ts
 M lib/navigation.ts
 M package-lock.json
 M package.json
?? app/historia/
?? app/participe/
?? app/sobre/
?? components/five-star-seal.tsx
?? components/page-intro.tsx
?? lib/about-content.ts
?? lib/content-schemas.ts
?? lib/history-content.ts
?? lib/participate-content.ts
```
HEAD continua em `25ee69c`. `design-ref/` (plano, relatório, `check.mjs`) está no `.git/info/exclude` e não aparece.

Caminhos para o `git add` (são exatamente os do status acima):
```
git add app/page.tsx app/sobre app/historia app/participe components/five-star-seal.tsx components/page-intro.tsx components/section-dividers.tsx components/home/classes-section.tsx components/home/closing-section.tsx components/home/club-facts-section.tsx components/home/home-hero.tsx components/home/home-icons.tsx lib/content-schemas.ts lib/home-content.ts lib/about-content.ts lib/history-content.ts lib/participate-content.ts lib/navigation.ts package.json package-lock.json
```

## 7. Conceitos para explicar numa entrevista
1. **Validação em tempo de execução contra tipos em tempo de compilação.**
   - O TypeScript some depois da compilação e só conhece tipos: para ele, `"2016-02-30"` é uma string válida. O zod roda de verdade e confere valores (data que existe, URL `https`, ordem cronológica).
   - Como o site é estático, "tempo de execução" aqui é o build. O `.parse()` roda quando o Next carrega a página para gerar o HTML, e um `ZodError` derruba o build antes de publicar. Foi o que aconteceu nas duas quebras propositais, com o TypeScript passando antes.
   - Com `z.infer`, o tipo sai do próprio schema, então os dois nunca ficam diferentes.
   - **Detalhe que vale citar:** o `z.object` apaga chaves desconhecidas em silêncio, e o `z.strictObject` as recusa.
2. **Server Components e o que vai para o navegador.**
   - As três páginas são Server Components: o conteúdo, o zod e os schemas rodam só no build.
   - O navegador recebe HTML pronto mais o payload RSC do que foi renderizado. Por isso "ZodError" não aparece em nenhum arquivo de `_next/static`, e as perguntas em `[A CONFIRMAR]` (que estão em comentário) não chegam ao HTML.
   - O `<details>` nativo dá o "abre e fecha" do FAQ sem `'use client'` nem JavaScript.
   - O que decide se a seção de contato aparece (`siteConfig.whatsappNumber`) também é resolvido no build.
3. **HTML semântico como contrato de acessibilidade.**
   - `<ol>`, porque a ordem da linha do tempo importa. `<time dateTime="1955-04-04">`, para a máquina ler a data que o humano lê como "4 de abril de 1955".
   - Um h1 por página e cada `<section>` rotulada pelo seu h2 (`aria-labelledby`): é por esses títulos que o leitor de tela navega.
   - Pergunta como texto no `<summary>`, sem heading dentro.
   - `role="list"` quando o CSS tira o marcador da lista, porque o Safari deixa de anunciá-la como lista.
   - A diferença entre os marcos não depende só da cor: cada um tem um rótulo em texto.
