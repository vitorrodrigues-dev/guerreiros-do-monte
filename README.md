# Guerreiros do Monte – Desbravadores de Machado Mineiro

Site do Clube de Desbravadores Guerreiros do Monte, de Machado Mineiro (Águas Vermelhas/MG).
Feito com Next.js (App Router), TypeScript e Tailwind CSS. É um site estático
(`output: "export"`): o build gera a pasta `out/` com HTML, CSS, JS e imagens prontos, sem
servidor nem banco de dados.

## Rodar no computador

Precisa do Node.js 24.

```bash
npm install
cp .env.example .env.local   # depois, preencha o .env.local (ele nunca vai para o Git)
npm run dev                  # abre em http://localhost:3000
```

Antes de publicar qualquer mudança:

```bash
npm run lint
npm run build
```

O build confere o conteúdo com zod. Se um texto, uma data ou o manifest das fotos estiver
fora do formato, ele para com uma mensagem dizendo o que está errado e onde.

## Variáveis de ambiente

Ficam no `.env.local` (no computador) e nas Environment Variables do projeto na Vercel.
O `.env.example` mostra o formato, só com valores de exemplo.

| Variável | Para quê | Se faltar |
|---|---|---|
| `NEXT_PUBLIC_WHATSAPP` | Número dos botões de WhatsApp: só dígitos, `55` + DDD + número | Os botões somem e o build avisa |
| `ALLOW_INDEXING` | `true` libera o site para os buscadores. Qualquer outro valor deixa tudo fora do índice | Site fora do índice (o padrão até a diretoria aprovar) |
| `NEXT_PUBLIC_SITE_URL` | Endereço público, com `https` e sem barra no fim | URLs absolutas saem com `http://localhost:3000` e o build avisa. Com `ALLOW_INDEXING=true`, o build para |

`ALLOW_INDEXING` não tem o prefixo `NEXT_PUBLIC_` porque só o build precisa dela. Variável
com `NEXT_PUBLIC_` é copiada para o JavaScript que vai para o navegador.

`NEXT_PUBLIC_SITE_MODE` não existe mais (etapa 9): a faixa "Versão de demonstração" saiu do
site e a indexação ganhou a flag própria. Se ela ainda estiver no `.env.local` ou na Vercel,
o build avisa; pode apagar.

## Como trocar o horário das reuniões

1. Abra `lib/club-facts.ts` e mude o dia e o horário. É o único lugar com o horário: a ficha
   da Home, o texto de /sobre e a ficha de /participe leem dali.
   - `dateTime` é para a máquina, sempre `HH:MM` (ex.: `"08:30"`).
   - `label` é o que aparece na tela (ex.: `"8h30"`).
2. Só se o **dia** mudar: duas frases da Home citam "todo domingo" por extenso. Uma é o título
   da ficha, em `components/home/club-facts-section.tsx`. A outra é o parágrafo do topo, em
   `lib/home-content.ts` (`heroCopy`).
3. Rode `npm run build`. Se o horário de fim ficar antes do começo, o build avisa.

## Se um dia houver mensalidade

Hoje o clube não tem mensalidade fixa, e o FAQ de /participe diz isso. Se mudar, abra
`lib/club-facts.ts` e troque o `null` de `clubFees` pelo texto que deve aparecer, como
`"R$ 00 por mês"`. O FAQ muda sozinho.

## Fontes

A página /fontes lista as fontes do site. Ela lê os mesmos arquivos de dados das outras páginas.

- Páginas oficiais: `lib/official-pages.ts`. Se um endereço mudar, troque só ali.
- Números: `lib/movement-facts.ts` e `lib/club-facts.ts`.
- Notícias: `lib/impact-cases.ts`.

Cada fonte tem `consultedOn`, o dia em que alguém abriu a página e conferiu. Mude essa data só
depois de conferir de novo. Uma fonte nova também entra em `lib/sources-content.ts`.

## Testes

Precisam do Chrome instalado. Rode depois do `npm run build`:

```bash
node design-ref/check.mjs        # telas, foco do teclado, animações, lightbox e fontes
node design-ref/exif-check.mjs   # nenhuma foto com dados escondidos (GPS, câmera)
```

Para o axe (acessibilidade), deixe o servidor aberto num terminal e rode o teste em outro:

```bash
node design-ref/serve.mjs
npx --yes -p @axe-core/cli -c "node design-ref/axe-check.mjs http://127.0.0.1:4173"
```

A pasta `design-ref/` também guarda o documento que guiou as etapas 9 a 14
(`revisao-conteudo.md`) e os relatórios. As capturas de tela (`design-ref/telas/`) ficam fora do
Git, porque mostram fotos de pessoas que não passaram pelo `npm run fotos`.

## Como trocar o número do WhatsApp

O número **nunca** fica no código.

1. No computador, troque o valor de `NEXT_PUBLIC_WHATSAPP` no `.env.local`.
2. Na Vercel: Settings → Environment Variables → `NEXT_PUBLIC_WHATSAPP` → novo valor.
3. Faça um novo deploy (Deployments → Redeploy). O número entra no HTML durante o build, por
   isso a troca só vale depois de um build novo.

## Como trocar as fotos

Regras (CLAUDE.md, inegociáveis):
- só fotos de grupo, nunca foto individual de criança ou adolescente;
- nenhum nome no `alt`, no `slug` ou no nome do arquivo;
- as fotos originais nunca entram no repositório; só as versões geradas pelo script.

Passo a passo:

1. Deixe as originais numa pasta **fora** do projeto. O script recusa uma pasta de dentro do
   projeto.
2. Edite `scripts/gallery-photos.json`. Cada foto tem:
   - `source`: nome do arquivo original, sem pasta;
   - `slug`: nome dos arquivos gerados, com letras minúsculas sem acento, números e hífen;
   - `alt`: descrição da cena, sem nome de ninguém;
   - `mirror`: `true` espelha a foto na horizontal (selfie com texto ao contrário);
   - `pageOnly` (opcional): `true` para foto que aparece só numa página, fora da galeria;
   - `crop` (opcional): quanto cortar de cada lado, em fração. Ex.: `{ "bottom": 0.25 }`.

   A ordem da lista é a ordem da galeria. São no máximo 24 fotos na galeria.
3. Rode o script (as aspas protegem caminhos com espaço):
   ```bash
   npm run fotos -- "C:\caminho\da\pasta\das\originais"
   ```
   Ele apaga `public/galeria/` e gera tudo de novo: 480, 960 e 1600px (sem ampliar a original),
   em AVIF e WebP, sem EXIF nem GPS, e o `public/galeria/manifest.json`.
4. Fotos usadas em páginas são citadas pelo `slug`:
   - polaroides da Home: `lib/home-content.ts`;
   - /sobre: `lib/about-content.ts`;
   - /participe: `lib/participate-content.ts`.

   Cada uma tem um `framing`:
   - `"original"`: a foto inteira, na proporção dela;
   - `"4:3"`: recorte 4:3, com `focus` no formato `"X% Y%"` (a posição do recorte, como o
     `object-position` do CSS). Na vertical, `0%` mostra o topo da foto, `100%` mostra a base e
     `50%` mostra o meio. Use `"4:3"` só quando o recorte não corta ninguém.

   Se um `slug` citado não existir no manifest, o build quebra e diz qual é.
5. `npm run build` e confira as páginas. Com o `npm run dev` aberto, reinicie o dev depois de
   `npm run fotos`: o manifest é lido uma vez, quando o servidor sobe.

**Para tirar todas as fotos do site** (por exemplo, se a autorização de imagem não vier):
apague a pasta `public/galeria/` e faça o build. A galeria mostra "Nenhuma foto por enquanto"
e as polaroides voltam a ser listras, sem foto.

Atenção: apagar a pasta tira as fotos do site, **não do histórico do Git**. As versões
antigas continuam nos commits anteriores do repositório. Se uma foto precisar sumir também
de lá, é preciso reescrever o histórico, o que é bem mais trabalhoso. Por isso, confira cada
foto **antes** do commit.

## Publicar

- **Publique só com build feito em Linux.** A Vercel faz o próprio build em Linux, então
  basta enviar o código para o GitHub e deixar a Vercel construir.
- **Não publique uma pasta `out/` gerada no Windows.** No Next 16.4.6, o export no Windows
  grava errado os arquivos de prefetch das rotas. Ele cria `out/sobre/__next.sobre/__PAGE__.txt`
  quando o navegador pede `out/sobre/__next.sobre.__PAGE__.txt`. As páginas funcionam, mas
  cada link dispara um erro 404 no console. Em Linux, o nome sai certo.
- O `vercel.json` manda dois cabeçalhos:
  - `X-Robots-Tag: noindex, nofollow, noimageindex` em `/galeria` e nas fotos;
  - `Content-Type: image/png` na imagem de compartilhamento (`/opengraph-image`, que sai sem
    extensão no export).

  Se um dia o site sair da Vercel (Cloudflare Pages ou GitHub Pages), esses cabeçalhos
  precisam ser recriados no outro serviço.
- **Liberar o site para o Google (só com o aval da diretoria):** na Vercel, defina
  `ALLOW_INDEXING=true` e `NEXT_PUBLIC_SITE_URL` com o endereço final, e faça um novo deploy.
  A galeria continua fora do Google mesmo assim.
