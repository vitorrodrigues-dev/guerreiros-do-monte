# Perguntas de conteúdo (todos os `[A CONFIRMAR]`)

Cada pergunta tem o arquivo onde a resposta entra. Hoje nenhuma delas aparece na tela: estão só em comentário, e o site não afirma nada sobre esses pontos.

## Diretoria

### Reuniões e local
1. **Onde é o ponto de encontro das reuniões?** Pode ser o endereço ou só um ponto de referência.
   - Entra em `components/home/club-facts-section.tsx`, `lib/participate-content.ts` (o link do mapa passa a apontar para o endereço) e `lib/about-content.ts`.
2. **As reuniões param nas férias e nos feriados?**
   - Entra em `lib/club-facts.ts` e `lib/participate-content.ts`.
   - Se pararem, a Home tem duas frases que dizem "todo domingo": `components/home/club-facts-section.tsx` e `components/home/home-hero.tsx`.

### Inscrição e custo (FAQ de /participe)
Todas entram em `lib/participate-content.ts`.

3. **Quanto custa?** Inscrição, mensalidade e acampamentos.
4. **Precisa de uniforme?** Quanto custa e quando é usado?
5. **Como é a inscrição?** Ficha, documentos e autorização dos responsáveis.
6. **Precisa ser adventista para participar?**
7. **Quem acompanha os desbravadores** nas reuniões e nas saídas? Precisa de autorização dos pais para acampar?

### O clube
8. **O que significa ser um clube "5 estrelas"?** Quais são os critérios da AML?
   - Entra em `lib/about-content.ts`.
9. **Qual é o nome por extenso do "SGC"?**
   - Entra em `lib/about-content.ts`. A sigla só vai para a tela quando puder ser explicada.
10. **Qual é o link da página do clube no portal clubes.adventistas.org?** O CLAUDE.md diz que ele entra em "Sobre".
    - Entra em `lib/about-content.ts`.
11. **O que é "clube remanescente"** no registro da uniformização de 2019?
    - Entra em `lib/history-content.ts`.
12. **Qual é o endereço do Instagram do clube?**
    - Entra em `lib/seo.ts`, no campo `sameAs` do JSON-LD.

### Fotos, emblema e privacidade
13. **A autorização de imagem do clube vale também para o site?** Hoje ela cobre o Instagram. Se não valer, as fotos saem: é só apagar `public/galeria/` e fazer o build (README).
    - Entra em `lib/privacy-content.ts` e `lib/participate-content.ts`.
14. **A AML autoriza o emblema oficial dos Desbravadores?** A foto de /participe mostra o portal do Campori com o emblema grande. Se não autorizar, troque a foto ou tire-a da página.
    - Entra em `lib/participate-content.ts` e `scripts/gallery-photos.json`.
15. **Quem é o responsável pelos dados do site** (o controlador, pela LGPD)? Qual e-mail de contato aparece na página de privacidade?
    - Entra em `lib/privacy-content.ts`.
16. **Em quanto tempo uma foto sai do site** depois do pedido de remoção?
    - Entra em `lib/privacy-content.ts`.
17. **Se o site ficar sem número de WhatsApp, por qual canal se pede a remoção de uma foto?** Hoje o texto diz "fale com a diretoria do clube".
    - Entra em `lib/privacy-content.ts`.

## Pais e responsáveis
18. **Vocês concordam que fotos de grupo dos filhos apareçam no site?** O site está fora do Google, sem nomes, só com fotos de grupo. É a mesma pergunta 13, mas a resposta vem de quem assina a autorização.
    - Entra em `lib/privacy-content.ts`.
    - Se alguém não concordar, a foto sai em `scripts/gallery-photos.json` e é preciso rodar `npm run fotos`.

## Desbravadores
19. **Alguém tem uma foto de grupo em volta da fogueira?** A polaroide "Fogueira" da Home usa hoje uma formação à noite, que é provisória.
    - A foto nova entra em `scripts/gallery-photos.json` (rodando `npm run fotos`) e o slug dela em `lib/home-content.ts`.

## Fica com o Vitor (não é conteúdo do clube)
- **Hospedagem:** o que a Vercel registra de cada acesso (IP, data) e por quanto tempo. Precisa conferir na documentação da Vercel antes de escrever em `lib/privacy-content.ts`.
