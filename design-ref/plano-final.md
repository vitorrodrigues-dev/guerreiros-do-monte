# Plano final: etapas 5, 6 e 7, animações e README

Base: commit `e28e405`, árvore limpa, bloqueios do `.claude/settings.local.json` conferidos.
Pedido: fechar o MVP numa sessão (exceções autorizadas ao CLAUDE.md listadas no pedido).

## Auditoria (feita)
- HEAD `e28e405`, `git status` vazio, `deny` com `.env.local`, `git add/commit/push/reset/checkout`.
- `public/galeria/` e `scripts/` não existem. `sharp` 0.35.5 já está em `node_modules` (vem do `next`).
- Originais (só leitura): 16 arquivos, nenhum com EXIF, XMP ou orientação. Larguras: a maioria 1280px; 3 verticais (864×1296, 960×1280, 960×1280); `unidadeMoriá.png` 702×475.
- Next 16.4.6: leitura de arquivo no build com `fs` síncrono é "valor previsível" (vira HTML no export). `robots.ts`/`sitemap.ts` são estáticos por padrão. `ImageResponse` aceita PNG/JPEG, fontes só ttf/otf/woff. JSON-LD num `<script>` comum, com `<` trocado por `<`.

## Fase 1: fotos e galeria
1. `npm i -D -E sharp@0.35.5`; `"fotos": "node scripts/otimizar-fotos.mjs"`.
2. `scripts/gallery-photos.json`: `{ source, slug, alt, mirror, pageOnly?, crop? }` na ordem pedida + a foto do portal (`pageOnly: true`).
   - `crop`: frações a tirar de cada lado, medidas na foto já orientada (só a da diretoria: chão).
3. `scripts/otimizar-fotos.mjs`, comentado para iniciante:
   - valida o JSON com zod; `source` só nome de arquivo (sem pasta);
   - apaga `public/galeria/` (caminho fixo, calculado a partir do próprio script);
   - 1ª passada: `autoOrient()` → pixels crus; 2ª: `extract` (corte) e `flop` (mirror); ordem garantida por passadas separadas;
   - larguras 480/960/1600 menores que a original + a própria largura original como maior versão quando < 1600 (nunca amplia);
   - AVIF e WebP sem metadados (padrão do sharp); blur 16px em WebP base64;
   - `manifest.json`: `{ slug, alt, width, height, widths, blurDataUrl, pageOnly }`.
4. Schema do manifest em `lib/content-schemas.ts` (strictObject, slug `^[a-z0-9]+(-[a-z0-9]+)*$`, ≤ 24 na galeria, sem mínimo, slugs únicos, widths crescentes ≤ 1600, blur `data:image/...;base64` sem aspas). Loader em `lib/gallery-manifest.ts` (fs síncrono, confere se cada arquivo existe). Sem manifest: galeria vazia e páginas com espaço reservado. Slug citado por página e ausente do manifest: build quebra.
5. `components/photo-picture.tsx` (sem estado): `<picture>` AVIF + WebP, srcset, sizes, width, height, blur, lazy.
6. `/galeria`: Server Component + `components/photo-gallery.tsx` (único `'use client'` novo da galeria): grade de links (sem JS abrem a maior WebP) + `<dialog>` com `showModal()`, fechar/anterior/próxima, setas, Esc, foco volta à miniatura da foto atual, alvos ≥ 44px, voltas em círculo.
7. Polaroides da Home com as 6 fotos pedidas. 4:3 com `object-position` quando ninguém sai cortado (acampamento, campori, Ordem Unida); proporção original nas largas (lama, rostos pintados, formação noturna). Foto em /sobre (gala no salão) e em /participe (portal).

## Fase 2: animações (só CSS)
- Hero: brasão e título em sequência; fogueira mais viva + brasas subindo; montanhas com parallax (`animation-timeline: scroll()`).
- Topo das páginas internas com entrada; cards em sequência (`animation-range` deslocado por índice); linha do tempo se desenhando; polaroides caindo; miniaturas e lightbox com transição.
- Entradas e ambiente até 900 ms; interação 150–250 ms. Tudo dentro de `prefers-reduced-motion: no-preference`; o que depende de rolagem fica dentro de `@supports (animation-timeline: view())`.

## Fase 3: SEO
- `lib/site-config.ts`: `siteUrl` de `NEXT_PUBLIC_SITE_URL` (placeholder no `.env.example`).
- `lib/seo.ts`: `buildPageMetadata()` (title curto + template, description, canonical, Open Graph, Twitter, robots por modo).
- `noimageindex` em páginas com foto de pessoas (Home, /sobre, /galeria), também em produção. /galeria sempre noindex, nofollow.
- `app/opengraph-image.tsx` (brasão, verde e preto), `app/sitemap.ts`, `app/robots.ts` (demo bloqueia tudo), JSON-LD `NGO` na Home (sem `sameAs`), `components/share-button.tsx` (`'use client'`), `vercel.json` com `X-Robots-Tag` em `/galeria(.*)`.

## Fase 4: /privacidade e acessibilidade
- /privacidade curta, só com o que o código confirma; remoção de foto pelo WhatsApp.
- Header: "Participe" sem quebrar em 768px; destaque do item atual mais claro. Rodapé: lista sem órfão em 768px.
- axe (`npx @axe-core/cli`) e Lighthouse (`npx lighthouse`) num servidor local que imita o build em Linux (nome certo dos arquivos de prefetch). SEO medido com `NEXT_PUBLIC_SITE_MODE=production`.

## Fase 5: README
- Trocar horário, número e fotos; publicar só com build em Linux.

## Verificação
- Lint + build no fim de cada fase. No fim: builds fictício, vazio e normal (demo); `check.mjs` nas 6 rotas (com teste de teclado do lightbox e sem JS); EXIF em `public/galeria`; manifest inválido derruba o build; capturas 375/1280 em `design-ref/telas/`; subagente sem contexto.

## Entrega
- `design-ref/relatorio-final.md` e `design-ref/perguntas-conteudo.md`.
- CLAUDE.md: só os trechos das exceções.
