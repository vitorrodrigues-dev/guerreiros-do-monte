# Relatório: as duas autorizações (diretoria e AML)

02/12/2026. Base: commit `ee4c248`, com a árvore limpa no início. Sem `git add`, commit, push, reset, checkout nem deploy.
Não li nem editei o `.env.local`, e o número do WhatsApp não apareceu em nenhuma saída.

**Resultado: só comentários e CLAUDE.md mudaram. Lint e build passaram. Nenhum texto da tela mudou.**

## 1. O que mudou

**CLAUDE.md (as quatro trocas, com o seu texto)**

| Linha | Seção | Agora diz |
|---|---|---|
| 18 | Decisões fechadas | A AML autorizou o uso do emblema em 02/12/2026 |
| 25 | Modo demonstração | Indexação ligada na Vercel a partir do deploy de 02/12/2026 |
| 58 | Regras inegociáveis | A diretoria estendeu a autorização de imagem para o site em 02/12/2026 |
| 114 | Pendências | Sobram o número de WhatsApp oficial e os distintivos |

**Código (só comentários)**

| Lugar | O que mudou |
|---|---|
| `components/site-footer.tsx:18` | Emblema autorizado pela AML. Saiu "se não vier, apagar" |
| `components/about/emblem-section.tsx:13` | Emblema autorizado pela AML. Saiu "se não vier, esta seção perde o diagrama e a foto" |
| `lib/privacy-content.ts:16` | Fotos autorizadas pela diretoria. A linha saiu da lista "fica de fora até alguém confirmar", porque já está confirmada |
| `lib/participate-content.ts:17-20` | FAQ: virou "PERGUNTA LIBERADA, resposta a ser escrita pelo Vitor". A resposta não foi escrita |
| `lib/participate-content.ts:135-136` | Foto do portal: emblema autorizado pela AML. O recorte e o motivo da foto continuam no comentário |
| `lib/photo-manifest.ts:9-10` | **Sexto lugar, achado na auditoria.** Dizia "se a autorização de imagem não vier". Agora registra a autorização da diretoria e continua explicando como tirar todas as fotos |

O sexto lugar não tem "A CONFIRMAR" nem "AML" no texto. Achei com uma busca por "autoriza".

**Confira:** no FAQ, troquei o marcador `[A CONFIRMAR]` por `[PERGUNTA LIBERADA, ...]`. Por isso, uma busca por "A CONFIRMAR" não acha mais essa pergunta. Para achar, busque "PERGUNTA LIBERADA".

## 2. O que continua [A CONFIRMAR]

Eram 29 linhas com "A CONFIRMAR" em `app/`, `components/` e `lib/`. Agora são 24, todas com o mesmo texto de antes. As 5 que saíram são as dos cinco pontos.

| Assunto | Onde |
|---|---|
| Endereço do ponto de encontro | `app/page.tsx:32`, `club-facts-section.tsx:6`, `about-content.ts:24`, `club-facts.ts:23`, `participate-content.ts:22` (e a nota da linha 29) |
| Férias e feriados | `app/page.tsx:33`, `about-content.ts:26`, `club-facts.ts:10`, `participate-content.ts:24` |
| "Clube remanescente" | `history-content.ts:23` |
| Distintivos digitais da AML | `honor-areas.ts:24` |
| Controlador da LGPD e e-mail | `privacy-content.ts:19` |
| Registros da Vercel | `privacy-content.ts:20` (e a nota da linha 33) |
| Prazo de remoção de foto | `privacy-content.ts:21` |
| Inscrição | `participate-content.ts:21` |
| Foto do lenço | `about-content.ts:121`, `pathfinder-symbols.ts:129` |

Dois estão abertos e não estavam na sua lista. Também não toquei neles:
- nomes de especialidades de quatro áreas (`honor-areas.ts:21`);
- canal de remoção se o site ficar sem WhatsApp (`privacy-content.ts:22`).

As outras 3 linhas só citam o marcador: `app/privacidade/page.tsx:17`, `closing-section.tsx:28` e `content-schemas.ts:46`.

## 3. Textos da tela que eu sugiro e NÃO mudei

**FAQ de /participe (o principal).** Rascunho, só com o que o site já confirma:

> **O site publica foto do meu filho?**
> O site publica só fotos de grupo, e o seu filho pode aparecer numa delas. A diretoria do clube autorizou o uso das fotos neste site.
> Nenhum nome aparece no texto que descreve as fotos nem no nome dos arquivos, e a galeria fica fora dos buscadores.
> Se quiser tirar uma foto, veja como pedir na página de privacidade.

- O rascunho não promete prazo de remoção nem fala da ficha de inscrição, porque os dois continuam abertos.
- O link das respostas do FAQ só aceita endereço `https`. Para levar a `/privacidade` com um clique, é preciso mexer no código. Sem isso, a frase fica só em texto.

**/privacidade, seção "Fotos" (opcional).** Acrescentar: "A diretoria do clube autorizou a publicação das fotos neste site."

No emblema (rodapé, `/sobre` e `/participe`), não sugiro mudar nada. Nenhum texto da tela dizia que a autorização estava pendente.

## 4. Antes do deploy

- **Autorização dos pais.** O registro é da diretoria. A pergunta 18 de `design-ref/perguntas-conteudo.md`, feita aos responsáveis, continua sem resposta no repositório. Se o que eles assinaram só fala do Instagram, as fotos dos filhos vão para o site sem a concordância deles. Vale conferir o que está escrito na ficha.
- **A pergunta 18 tem uma frase vencida.** Ela diz "o site está fora do Google". Com `ALLOW_INDEXING=true`, isso só vale para a galeria e as fotos. Corrija antes de mostrar aos pais.
- **O número é o seu.** Com a indexação ligada, o seu WhatsApp fica em páginas que o Google mostra, até a diretoria decidir o número oficial.
- **`ALLOW_INDEXING`.** O `relatorio-pre-deploy.md` (seção 6) manda usar `false` na Vercel. O CLAUDE.md agora diz `true`. Com `true`, `NEXT_PUBLIC_SITE_URL` é obrigatória: sem ela, o build para.
- **A data do deploy.** O CLAUDE.md:25 já afirma que o deploy é de 02/12/2026. Se sair em outro dia, corrija a data.

## 5. Textos vencidos fora do pedido (não mudei)

| Onde | O que diz |
|---|---|
| `CLAUDE.md:7`, `:15`, `:22`, `:23` | "Demonstração", "se for aprovado", "até a diretoria aprovar" |
| `README.md:36` | "o padrão até a diretoria aprovar" |
| `README.md:144` | "se a autorização de imagem não vier" |
| `README.md:168` | "só com o aval da diretoria" |
| `lib/site-config.ts:17` | "Continua desligado até a etapa de deploy". Fala da indexação, não das duas autorizações |
| `lib/honor-areas.ts:25` | "pedido junto com a autorização do emblema". Você pediu para não tocar |
| `components/site-footer.tsx:13` | "só aqui no rodapé". O emblema também está em `/sobre` (já era assim) |
| `.env.example:8` | Ainda fala da diretoria aprovar o site (achado do subagente; não abri o arquivo) |
| `design-ref/perguntas-conteudo.md`, perguntas 13 e 14 | As duas autorizações, já respondidas |
| `design-ref/revisao-conteudo.md:339`, `:391`, `:392` | Autorização do emblema e aval da diretoria como pendentes (achado do subagente) |

## 6. Lint, build e comparação do `out/`

| Verificação | Resultado |
|---|---|
| `npm run lint` | Passou, sem avisos |
| `npm run build` | Passou, com os mesmos 3 avisos do relatório pré-deploy |
| Linhas alteradas em `.ts` e `.tsx` fora de comentário | 0 |
| "A CONFIRMAR" nas 7 páginas do `out/` | 0 |
| Páginas `.html` idênticas antes e depois | 8 de 9 |
| `index.html` (Home) | Mudou só a ordem. São os mesmos textos e os mesmos `alt` |
| `eslint.config.mjs`, `next.config.ts`, `package.json` e `package-lock.json` | Sem mudança |

- **Por que a Home muda:** a faixa de especialidades é sorteada a cada build. Fiz dois builds antes de editar, e a Home já saía diferente entre eles. Três arquivos `.txt` da Home mudam pelo mesmo motivo.
- **Como comparei:** pelo hash de cada um dos 188 arquivos, sem contar o código que o Next sorteia a cada build.
- **Número fictício:** nos builds da comparação usei `5533900000000`, para o número real não entrar na conta. No fim, rodei o `npm run build` normal, que é o que está no `out/`.

Nada falhou e nenhum comando foi bloqueado. Não rodei `check.mjs`, `axe-check.mjs` nem Lighthouse, porque não estavam no pedido.

## 7. Achados do subagente

Nenhum erro. Ele confirmou que só comentários e CLAUDE.md mudaram, que as quatro trocas são exatas e que nenhum [A CONFIRMAR] aberto foi tocado.

| Achado | Decisão |
|---|---|
| `photo-manifest.ts`: a frase ligava mal as ideias | Corrigido |
| `photo-manifest.ts`: "autorizou as fotos" parecia aprovar foto por foto | Corrigido: "estendeu a autorização de imagem" |
| `participate-content.ts`: dois-pontos estranhos no comentário do portal | Corrigido |
| FAQ: o marcador novo não aparece na busca por "A CONFIRMAR" | Mantido. Você decide (seção 1) |
| `honor-areas.ts:25` envelheceu | Mantido: você pediu para não tocar |
| Textos vencidos fora do pedido | Listados na seção 5 |

As três correções vieram depois da revisão dele. Refiz o lint, o build e a comparação, com o mesmo resultado.

## 8. Git

`git status --short`:

```
 M CLAUDE.md
 M components/about/emblem-section.tsx
 M components/site-footer.tsx
 M lib/participate-content.ts
 M lib/photo-manifest.ts
 M lib/privacy-content.ts
?? design-ref/relatorio-autorizacoes.md
```

Para você rodar:

```
git add CLAUDE.md components/about/emblem-section.tsx components/site-footer.tsx lib/participate-content.ts lib/photo-manifest.ts lib/privacy-content.ts design-ref/relatorio-autorizacoes.md
```
