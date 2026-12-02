# Etapa 4: /sobre, /historia e /participe (plano)

Base: commit `25ee69c`, árvore limpa. Estado: **sigo sem esperar aprovação** (pedido do Vitor). Revisão única no fim, em `design-ref/relatorio-4.md`.

## Auditoria
| Item | Resultado |
|---|---|
| HEAD | `25ee69c` |
| Árvore de trabalho | limpa (`git status --short` vazio) |
| `.claude/settings.local.json` | nega `Read`/`Edit` do `.env.local` e `git add`, `commit`, `push`, `reset`, `checkout` |
| `design-ref/` | no `.git/info/exclude`: plano, relatório e `check.mjs` não aparecem no `git status` |
| zod | não instalado. Última versão: 4.6.7, de 12/10/2026 (mais de um mês) |
| Next instalado | 16.4.6. Li `metadata-and-og-images.md`, `generate-metadata.md` (title, template) e `page.md` |

## Fonte oficial para a idade das classes
A página "Classes" dos Desbravadores no portal adventistas.org diz: "Classes Regulares: Amigo (10 anos – azul), Companheiro (11 anos – vermelho), Pesquisador (12 anos – verde), Pioneiro (13 anos – cinza), Excursionista (14 anos – roxo) e Guia (15 anos – amarelo)."
- URL: https://www.adventistas.org/pt/desbravadores/classes/ (publicada em 23/04/2013).
- A página não diz se a idade é mínima ou exata.
- Com isso, as idades deixam de ser `[A CONFIRMAR]`. A fonte vai em comentário no conteúdo e no relatório, não na tela.

## 1. Arquivos

### Novos
| Arquivo | Para quê |
|---|---|
| `lib/content-schemas.ts` | Todos os schemas zod do conteúdo e os tipos por `z.infer`. Só o formato, sem dados |
| `lib/about-content.ts` | Textos de /sobre, validados com `.parse()` |
| `lib/history-content.ts` | Linha do tempo (só a do CLAUDE.md), validada |
| `lib/participate-content.ts` | Como participar, FAQ e link do mapa, validados. Perguntas sem resposta ficam só em comentário `[A CONFIRMAR]` |
| `app/sobre/page.tsx` | Intro, o clube + selo, o que são os Desbravadores (faixa de papel), classes (seção da Home reutilizada) e chamada final (reutilizada) |
| `app/historia/page.tsx` | Intro e a linha do tempo em `<ol>` com `<time dateTime>`, mais a chamada final |
| `app/participe/page.tsx` | Intro, "quem, quando e onde" (ficha + link do mapa), FAQ com `<details>` e contato por WhatsApp |
| `components/page-intro.tsx` | Topo das páginas internas: rótulo, h1, texto e silhueta de montanha. Usado pelas 3 páginas |
| `components/five-star-seal.tsx` | O selo 5 estrelas, extraído de `club-facts-section.tsx` (agora usado na Home e em /sobre) |

### Alterados
| Arquivo | Mudança |
|---|---|
| `lib/home-content.ts` | Migração: `as const satisfies` sai e entra `schema.parse(...)`. Idades com fonte oficial |
| `components/home/home-icons.tsx` | `HomeIconName` passa a vir de `lib/content-schemas.ts` (`z.infer`) |
| `components/home/club-facts-section.tsx` | Usa o `FiveStarSeal` extraído |
| `components/home/closing-section.tsx` | O texto prometia "custo, uniforme" em Participe, mas essas respostas não existem (ver decisões) |
| `components/home/home-hero.tsx` | Só o comentário "/participe chega na etapa 4" |
| `components/section-dividers.tsx` | `MountainRidge`: três camadas (duas de montanha e os morros na cor do fundo) para o pé do `PageIntro` |
| `app/page.tsx` | Lista de `[A CONFIRMAR]` atualizada |
| `package.json`, `package-lock.json` | `zod` 4.6.7 (versão exata, como `next` e `react`) |
| `design-ref/check.mjs` | Roda em `/`, `/sobre`, `/historia` e `/participe`; mede `<summary>`; confere h2 ↔ `aria-labelledby`, título por página e ausência de "A CONFIRMAR" no HTML |

**Sem mudança:** `CLAUDE.md`, `app/layout.tsx`, `lib/site-config.ts`, `lib/navigation.ts`, header, footer, menu, `next.config.ts`.

## 2. Decisões

### Conteúdo e zod
- **TS, não JSON.** O `[A CONFIRMAR]` precisa ficar em comentário, e JSON não aceita comentário.
- **Schemas separados dos dados.** `content-schemas.ts` descreve o formato; cada `*-content.ts` é só dado passado por `schema.parse(...)`.
- **Dado inválido quebra o build.** O `.parse()` roda quando o módulo é carregado. No `next build`, isso acontece ao pré-renderizar a página, e um `ZodError` interrompe o build.
- **Regras que o TypeScript sozinho não pega:**
  - data ISO válida (`z.iso.date()`, que recusa 30/02);
  - ano ou mês por regex;
  - horário `HH:MM`;
  - URL só `https`;
  - texto nunca vazio;
  - rótulo curto (máx. 40 caracteres, pela regra do ember);
  - pergunta do FAQ terminando em "?";
  - linha do tempo em ordem cronológica, com o "Hoje" no fim;
  - o rótulo da data contendo o ano do `dateTime`.
- **Tipos por `z.infer`**, exportados do arquivo de schemas. Nenhum tipo escrito à mão para o conteúdo.
- **zod só no build.** Só Server Components importam o conteúdo, então o zod não vai para o JavaScript do navegador. Vou conferir isso no `out/_next/static`.

### Páginas
- **Título por página:** `export const metadata = { title: "… | Guerreiros do Monte – Desbravadores de Machado Mineiro" }`, com o texto inteiro em cada página. O `title.template` no layout é SEO, ou seja, etapa 6, que o Vitor escreve.
- **/historia:**
  - só os 7 marcos do CLAUDE.md, num `<ol>` único que intercala Desbravadores e clube;
  - cada item tem um rótulo de texto ("Desbravadores" ou "Guerreiros do Monte"), além da cor;
  - `dateTime`: `1950`, `1955-04-04`, `1959`, `2016-02-27`, `2017-01`, `2019-06-29`;
  - o "Hoje" não tem data de máquina, então vai sem `<time>`. Inventar uma data afirmaria algo que o CLAUDE.md não diz;
  - 1955 fica como "Primeiro clube sul-americano…", frase nominal, sem o "o";
  - 1959 fica "Os primeiros clubes do Brasil surgem…", como no CLAUDE.md, sem "o primeiro";
  - o único nome próprio de pessoa é o do pastor Agton Alves (adulto com cargo).
- **/sobre:**
  - fatos do CLAUDE.md: fundação, AML, 10 a 15 anos, domingos das 8h30 às 11h, 5 estrelas, cadastro no SGC e no portal;
  - para explicar os Desbravadores, só textos já aprovados na Home (tripé, classes, especialidades) mais 1950 e 1959;
  - sem emblema oficial;
  - a seção de classes é a `ClassesSection` da Home, reutilizada: mesma trilha, sem duplicar código;
  - o link "Encontre um clube" vai para o portal; o link da página do clube no portal fica `[A CONFIRMAR]`.
- **/participe:**
  - "Quem, quando e onde": idade, reuniões com `<time>` e localidade, com link de texto para o mapa (Google Maps, busca pela localidade, sem iframe);
  - FAQ com `<details>`;
  - perguntas sem resposta no CLAUDE.md não aparecem.
- **FAQ exibido:**
  - idade (CLAUDE.md + fonte oficial das classes);
  - segurança, recortada para as fotos ("Regras inegociáveis" do CLAUDE.md);
  - religião, recortada para "o clube é ligado a uma igreja?" (fundação na IASD, AML, frente espiritual da Home).
- **FAQ escondido (`[A CONFIRMAR]`):** custo, uniforme, segurança nas atividades, se precisa ser adventista e como é a inscrição.
- **WhatsApp:** o `WhatsappLink` continua igual. Em /participe, a seção de contato (h2 + texto + botão) só aparece com número válido. Sem número, um texto como "fale com o clube pelo WhatsApp" ficaria sem botão.
- **Home, chamada final:** o texto atual diz "idade, custo, uniforme e segurança em Participe". Custo e uniforme não terão resposta, então troco por "perguntas e respostas em Participe". É a única mudança de texto na Home.
- **Visual:**
  - fundo escuro, faixa de papel com bordas rasgadas e textura (id único), faixa `background-raised` com `border-line`, ficha com borda e painel `surface`, e `MountainDivider` + `surface` no fim;
  - rótulos em estêncil, `rounded-xl`/`rounded-2xl`/20px, como a Home;
  - h1 com `text-section`;
  - h2 das seções novas com `text-4xl md:text-5xl`, e não `text-section`: com 44px, "DESBRAVADORES" fica perto do limite em 320px.
- **Regra do ember:**
  - rótulos ember só sobre `background` e `background-raised`;
  - na faixa de papel, rótulo em `surface` e texto em `paper-foreground`;
  - nenhum link na faixa de papel, porque o anel de foco `accent` reprova sobre `paper` (1,47:1).
- **Acessibilidade:**
  - um h1 (no `PageIntro`);
  - toda seção é `<section aria-labelledby>` com o seu h2;
  - `<summary>` com 56px de altura e sem heading dentro (heading dentro de `summary` perde a semântica em leitores de tela);
  - ícone +/× decorativo, que gira só com `motion-safe`;
  - links de texto com `inline-flex min-h-11`.
- **Só Server Components.** Nenhum `'use client'` novo. O `<details>` é nativo e não precisa de JS.
- **Seções das páginas** ficam dentro de cada `page.tsx`, porque cada uma aparece uma vez só. A Home foi dividida por ter 6 seções grandes.

## 3. Riscos
| Risco | Mitigação |
|---|---|
| Horário e faixa etária escritos em vários lugares (Home e páginas novas) | Fica registrado no relatório. Centralizar faz sentido na etapa 8 (README "como trocar horário") |
| O Maps pode não achar "Machado Mineiro" | Não testo o Google Maps (site externo). Fica no relatório como não testado |
| A página oficial das classes é de 2013 | Citada com data. A diretoria pode confirmar |
| Palavra longa estourando 320px | h2 menores e `check.mjs` medindo texto fora da tela e rolagem horizontal |
| zod no bundle do cliente | Busca por `ZodError` em `out/_next/static` |
| Build quebrado deixa `out/` velho | O build normal final regera tudo, e as contagens finais são feitas nele |

## 4. Verificação
1. `npm run lint`.
2. Builds: fictício (`5533900000000`), vazio e, por último, normal. Só contagens por página (`<h1`, `A CONFIRMAR`, `wa.me/`, `<details`, `<time`, `<title>`). O número real nunca é impresso.
3. `check.mjs` nas 4 rotas, sobre o build fictício e o vazio.
4. Quebra proposital: data `2016-02-30` em `history-content.ts`, o build tem que falhar, depois desfaço editando o arquivo.
5. Um subagente sem o meu contexto revisa o diff e os arquivos novos contra o CLAUDE.md e o pedido. Corrijo o que proceder e verifico de novo.
6. Relatório em `design-ref/relatorio-4.md`.
