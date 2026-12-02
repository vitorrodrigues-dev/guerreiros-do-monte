# Prompt de execução: revisão de conteúdo do site (etapas 9 a 14)

Este arquivo complementa o `CLAUDE.md`, não o substitui: tudo que está lá continua valendo, e onde houver conflito o `CLAUDE.md` ganha.

---

## Papel

Aja como três pessoas ao mesmo tempo:

- **Designer sênior**: hierarquia visual, ritmo entre seções, uso do espaço. A paleta é a do `CLAUDE.md` e não muda.
- **UX writer sênior**: cada bloco de texto tem um trabalho a fazer. Frase curta, voz ativa, zero jargão de igreja sem explicação.
- **Analista de marketing**: o site não vende o clube. Ele desperta curiosidade e responde o que a pessoa realmente quer saber. Quem não é da região é encaminhado para "Encontre um clube", sem fricção.

Regra que vale acima das três: **nada que não esteja nos dados deste arquivo.** Se faltar informação, deixe um marcador visível no código e diga no fim da etapa. Não preencha com conhecimento geral.

---

## As exigências do Vitor, uma a uma

| Exigência | Onde |
|---|---|
| Manter a pegada verde e preto do brasão | Papel. Tokens não mudam |
| Mudar a linguagem e as informações | Etapas 10 a 13 |
| Agir como analista de marketing, sem vender o clube | Papel |
| Nada que não seja baseado nos dados | Papel e "Dados verificados" |
| Explicar o que são os ideais | Etapa 11 |
| Explicar o que é o lenço | Etapa 11, com diagrama |
| Explicar as bandeiras com diagrama | Etapa 11 |
| Explicar o emblema | Etapa 11, com diagrama |
| Por que o clube gosta tanto dos acampamentos | Etapa 10 |
| Onde se aprende os **tipos de fogueira** | Etapa 10 |
| Ordem Unida e nós e amarras | Etapa 10 |
| Rolagem horizontal automática de especialidades | Etapa 10 |
| Nem todas as especialidades, e que mude | Etapa 10: ordem sorteada no build |
| Cada especialidade na cor da sua área | Etapa 10 e tabela de áreas |
| Colocar o logo oficial completo | Etapa 9 |
| Tirar a faixa "Versão de demonstração" | Etapa 9 |
| Mexer na animação | Etapa 10 |
| Adicionar as fotos novas | Etapas 10 e 13. Todas liberadas pelo Vitor em 01/12/2026 |
| Tirar as dúvidas mais frequentes | Etapa 13 |
| Referenciar notícias do que os desbravadores fazem | Etapa 11 |
| Referenciar as fontes | Etapa 14 |
| Mandar para "Encontre um clube" quem é de fora | Papel, e já existe no site |
| Versículos sobre o tripé | Etapa 10, Lucas 2:52 |
| Imagens sem direitos autorais | Regra 5 |
| Hino dos Desbravadores | Etapa 11, link oficial sem a letra |
| Campori que reúne muita gente | Etapa 11, com o número correto |

---

## Regras inegociáveis

1. **Hino dos Desbravadores**: não reproduzir a letra. A letra está na página oficial de Símbolos e tem detentor declarado na partitura (UCB, 2005). Linkar a página oficial. Nada de letra, nem trecho.
2. **Bíblia**: usar só a Almeida Revista e Corrigida de 1911, que está em domínio público, e dizer a versão ao lado do versículo. ARA, NAA, NVI, NTLH e ACF são protegidas.
3. **Textos dos ideais**: Voto, Lei, Alvo, Lema, Objetivo e Voto de Fidelidade à Bíblia são copiados da página oficial de Símbolos, sem reescrever, com a fonte citada e link. Não parafrasear ideal.
4. **Fotos de menores**: o Vitor liberou o uso de todas as fotos do acervo no site. Continua valendo do `CLAUDE.md`: só foto de grupo, nenhuma foto individual de criança, nenhum nome em `alt`, legenda, nome de arquivo ou metadado, originais fora do repositório, nada de pessoas na imagem OG e galeria sempre `noindex`.
5. **Imagens de terceiros**: não usar nada cujo nome comece com `_NAO-USAR` ou `_REFERENCIA`. Se precisar de banco de imagem, só Unsplash, Pexels ou Pixabay, e nunca sugerindo que a pessoa da foto é do clube.
6. **Distintivos de especialidade**: não existem em arquivo utilizável. Os do manual são ícones pequenos dentro de páginas fotografadas e são insígnias oficiais de uma publicação com direitos. A faixa usa **nome e cor da área**, sem distintivo, até a AML fornecer os arquivos digitais.
7. **Números**: todo número de fonte externa aparece com a data da consulta. Os números institucionais antigos (160 países, 90.000 sedes, "1,5 milhão" ou "2 milhões") estão defasados e em conflito entre si: não usar.
8. **Movimento**: vale a regra do `CLAUDE.md` — só CSS, sem biblioteca e sem JavaScript de animação, tudo dentro de `prefers-reduced-motion: no-preference`. Interação de 150 a 250 ms; entrada e ambiente podem passar disso. Nenhuma informação existe só dentro de um elemento animado.
9. **Acessibilidade**: zero erro no axe e Lighthouse maior ou igual a 95.

---

## Dados verificados

Consulta feita em 01/12/2026.

### O clube, no portal oficial
https://clubes.adventistas.org/br/aml/23335/guerreiros-do-monte/

- 29 membros, 22 na diretoria, 51 no total
- Fundação 27/02/2016, 11a Região DBV, Associação Mineira Leste
- Reunião principal: domingo, 08:30
- "Este Clube foi 05 Estrelas em: 2025"
- Endereço no portal: Rua Minas Gerais, 04 — Machado Mineiro, Águas Vermelhas/MG, 39990-000

O endereço já é público no portal. Ainda assim, confirmar com a diretoria antes de repetir no site.
Este link resolve a pendência do `CLAUDE.md` sobre a página do clube no portal entrar em "Sobre".

### Escala do movimento (painel https://clubes.adventistas.org/br)
- Mundo: 1.644.417 desbravadores em 65.971 clubes
- América do Sul: 349.541 desbravadores em 12.149 clubes
- Brasil: 276.223 desbravadores em 9.105 clubes
- Associação Mineira Leste: 2.521 desbravadores em 83 clubes
- Especialidades registradas na DSA: 7.158.194

O painel não mostra data de atualização. Citar como "dados do painel oficial, consultados em 01/12/2026".

### Os ideais: são seis
Alvo, Lema, Objetivo, Voto, Lei e Voto de Fidelidade à Bíblia.

O **Propósito não é ideal dos Desbravadores** — pertence ao Ministério Jovem. Errata oficial da OMD, de 17/11/2014, corrigindo a página 28 do Manual Administrativo:
https://www.adventistas.org/pt/desbravadores/manual-administrativo-de-desbravadores/

Textos oficiais em https://www.adventistas.org/pt/desbravadores/simbolos/ — copiar de lá.

### Emblema oficial: significados confirmados
Da página oficial de Símbolos. Pode ser usado como fato.

| Elemento | Significado |
|---|---|
| Triângulo invertido | A ordem inversa de importância ensinada por Jesus: quem está no alto deve ser o mais pronto a servir |
| Os três lados | A totalidade da Trindade e o tripé físico, mental e espiritual (Lucas 2:52) |
| Escudo | Deus como escudo do Seu povo (Gênesis 15:1) e o escudo da fé (Efésios 6:16) |
| Espada | A Bíblia (Efésios 6:17) |
| Vermelho | O sacrifício de Cristo (João 3:16; Romanos 12:1) |
| Amarelo | Excelência |
| Branco | Pureza (Apocalipse 3:5) |
| Azul | Lealdade |

Bandeira: projetada em 1948 pelo pastor Henry Berg. Hino: escrito em maio de 1949 pelo Pr. Henry Bergh e oficializado em 1952. A página oficial grafa o sobrenome das duas formas; escolher **Bergh** e manter.

### O lenço: separar oficial de tradição
O PDF do Regulamento de Uniformes (RUD) está fora do ar, então **não escrever medida, tecido nem código de emblema.**

Pode afirmar, como prática do movimento: o lenço é amarelo, traz o emblema bordado, é preso por um prendedor, é entregue na cerimônia de investidura e identifica o desbravador no mundo inteiro. O lenço de líder tem borda vermelha e tarjas das classes.

Marcar como **tradição do movimento, não norma publicada**: o triângulo lembrar a Trindade e o tripé da educação. Usar um rótulo visível nesse bloco.

### Campori
- O Campori sul-americano acontece a cada cinco anos.
- I Campori da DSA: Foz do Iguaçu, 28/12/1983 a 04/01/1984.
- V Campori, Barretos, janeiro de 2019: **quase 100 mil pessoas** nas duas edições (agência oficial, 25/01/2019).
- VI Campori "Sempre Desbravador", Barretos, janeiro de 2027: **previsão de 120 mil**.

**Nunca escrever que 120 mil já participaram.** É previsão de um evento que ainda não aconteceu.

### Impacto: casos com fonte
1. Campori Gaúcho 2025, Gravataí: 208 clubes arrecadaram 3 mil quilos de alimentos e 500 kits de higiene para cinco ONGs.
2. Marialva (PR), julho de 2021: um clube arrecadou 5 mil quilos de alimentos num fim de semana, o equivalente a 125 cestas básicas.
3. VII Campori da Missão Nordeste, Parnamirim (RN): mais de 5 mil adolescentes doaram três toneladas de alimentos.
4. Canoas (RS), depois das enchentes de 2024: a Câmara Municipal oficializou os dias municipais dos Desbravadores e Aventureiros e homenageou os clubes pela atuação durante as cheias.
5. Vida por Vidas: campanha de doação de sangue criada em 2005. O número de doadores foi corrigido em 02/12/2026: a página do projeto passou a registrar mais de 1 milhão e 200 mil, e não os 300 mil que esta lista trazia. Usar sempre o número que está no site do projeto, com a data da consulta (dado do próprio projeto).

Cada caso no site leva o link da notícia. Links na seção "Links das fontes", abaixo.

### Links das fontes

Resolve os `[A CONFIRMAR]` deixados na etapa 9. Todos conferidos em 01/12/2026.

**Casos de impacto, na ordem da lista acima**
1. Campori Gaúcho 2025, Gravataí: https://noticias.adventistas.org/pt/desbravadores-arrecadam-3-toneladas-de-alimentos-e-500-kits-de-higiene-para-familias-em-vulnerabilidade/
2. Marialva (PR), julho de 2021: https://noticias.adventistas.org/pt/noticia/adolescente/desbravadores-arrecadam-5-toneladas-de-alimentos-no-fim-de-semana/
3. VII Campori da Missão Nordeste, Parnamirim (RN): https://noticias.adventistas.org/pt/acampamento-reune-mais-de-cinco-mil-desbravadores/
4. Canoas (RS), depois das enchentes de 2024: https://noticias.adventistas.org/pt/camara-de-canoas-oficializa-dias-municipais-dos-desbravadores-e-aventureiros-e-homenageia-clubes/
5. Vida por Vidas: https://vidaporvidas.com/pt/historia

**Campori**
- "Quase 100 mil pessoas" no V Campori de 2019, somando as duas edições — agência oficial em espanhol, 25/01/2019: https://noticias.adventistas.org/es/noticia/eventos/mas-de-cuatro-mil-conquistadores-de-argentina-participaron-del-campori-sudamericano/
- Cobertura em português do V Campori: https://noticias.adventistas.org/pt/noticia/eventos/apos-cinco-anos-desbravadores-sul-americanos-voltam-a-lotar-arena-em-barretos/
- Previsão de 120 mil para o VI Campori, janeiro de 2027: https://noticias.adventistas.org/pt/vi-campori-sul-americano-de-desbravadores-sera-em-2027/

**Oficiais**
- Ideais, emblema, bandeira e hino: https://www.adventistas.org/pt/desbravadores/simbolos/
- Errata que tira o Propósito dos ideais (OMD, 17/11/2014): https://www.adventistas.org/pt/desbravadores/manual-administrativo-de-desbravadores/
- Origem histórica, com os marcos de 1926 a 1984: https://www.adventistas.org/pt/desbravadores/origem-historica/
- "Meninos e meninas de qualquer fé religiosa podem participar": https://www.adventistas.org/pt/desbravadores/quem-somos/
- Painel com os números do movimento: https://clubes.adventistas.org/br
- Associação Mineira Leste: https://clubes.adventistas.org/br/useb/aml/
- Página do clube no portal: https://clubes.adventistas.org/br/aml/23335/guerreiros-do-monte/
- Instagram do clube, confirmado pelo Vitor em 02/12/2026, para o `sameAs` do JSON-LD: https://www.instagram.com/guerreirosdomontedbv/
- Fornecedores oficiais de uniforme: https://clubes.adventistas.org/br/suppliers/
- Manual Administrativo, de onde vêm as proteções do FAQ de segurança (ficha de saúde, autorização de saída, seguro anual, normas de caminhada e acampamento): http://deptos.adventistas.org.s3.us-east-1.amazonaws.com/desbravadores/ManualAdministrativoDesbravadores.pdf

**Sem link, não inventar**
- Manual de Especialidades da DSA, edição 2025: o PDF veio por arquivo, não por URL pública confirmada. Citar como "Manual de Especialidades, Ministério de Desbravadores, Divisão Sul-Americana, edição 2025", sem link.
- Peças do uniforme de gala: camisa cáqui, calça ou saia verde, cinto com fivela, lenço com prendedor, tiras com o nome e o nome do clube, faixa de especialidades e boné opcional. **Isso vem de lojas e de material de clube, não do RUD**, que estava fora do ar. Publicar com a ressalva de que a referência oficial é o Regulamento de Uniformes da DSA, ou esperar o PDF voltar.


### Regra do Vitor sobre o Campori de 2027

O clube vai pela primeira vez ao Campori Sul-Americano em janeiro de 2027, na etapa Alfa. O Vitor já definiu que **o site não anuncia o que o clube ainda não fez**: eventos entram depois de acontecerem.

Então o Campori pode ser explicado como parte do movimento, com os números das edições passadas e a previsão de 2027 atribuída à fonte. O que não pode é o site dizer ou dar a entender que o Guerreiros do Monte estará lá.

### Versículo do tripé
Lucas 2:52 é o versículo-base oficial, citado pelo Manual para explicar os três lados do triângulo. Usar a Almeida Revista e Corrigida de 1911 e identificar a versão. Leitura: sabedoria é o mental, estatura é o físico, graça diante de Deus é o espiritual.

### Áreas de especialidade e cores
Do sumário do Manual de Especialidades da DSA, edição 2025 (518 especialidades e 16 mestrados):

| Sigla | Área | Cor no manual |
|---|---|---|
| AD | ADRA | lilás |
| HM | Artes e Habilidades Manuais | verde-azulado |
| AA | Atividades Agrícolas | marrom |
| AM | Atividades Missionárias e Comunitárias | azul |
| EB | Ensinos Bíblicos | azul claro |
| AP | Atividades Profissionais | laranja-avermelhado |
| AR | Atividades Recreativas | verde |
| CS | Ciência e Saúde | roxo |
| EN | Estudos da Natureza | cinza |
| HD | Habilidades Domésticas | amarelo |
| ME | Mestrados | cinza claro |

Cores lidas de uma digitalização, então são aproximadas. Virar tokens novos em `app/globals.css`, cada um ajustado até passar no contraste sobre o fundo em que for usado, pela mesma régua que o `CLAUDE.md` aplica ao ember. Não existe área "animais": especialidades de animais ficam em Estudos da Natureza.

### Nomes de especialidade confirmados
Extraídos por OCR do manual de 2025. **Usar só estes.** Não inventar nome de especialidade: elas têm nome exato e um nome errado é visível para qualquer desbravador.

| Área | Nomes |
|---|---|
| Artes e Habilidades Manuais | Bordado em ponto cruz, Cerâmica, Decoupage, Lettering, Quilling – avançado |
| Atividades Agrícolas | Avicultura, Floricultura |
| Ensinos Bíblicos | Apocalipse |
| Atividades Profissionais | Magistério, Produção de vídeo, Pintura de paredes interiores, Corte e costura – avançado |
| Atividades Recreativas | Pioneirias, Liderança campestre, Cubo mágico |
| Habilidades Domésticas | Orçamento familiar, Comidas típicas, Congelamento de alimentos, Técnicas de lavanderia |
| Mestrados | Mestrado em ciência e tecnologia |

São 20 nomes em 7 das 11 áreas. ADRA, Atividades Missionárias, Ciência e Saúde e Estudos da Natureza ainda não têm nome confirmado. Montar o arquivo de dados preparado para receber mais nomes depois, com `area` e `nome` por item.

### Acervo de fotos novas
Liberadas pelo Vitor em 01/12/2026. Estão em `Downloads\Mobile Devices`, já renomeadas, e precisam ser copiadas para a mesma pasta das originais que o `npm run fotos` recebe. Entram em `scripts/gallery-photos.json` com `source`, `slug`, `alt` e, quando não forem para a galeria, `pageOnly: true`.

| Arquivo | O que é | Onde serve melhor |
|---|---|---|
| `brasao-clube-e-emblema-oficial.jpg` | Brasão do clube bordado ao lado do emblema oficial, sem pessoas | Abre a seção do emblema, etapa 11. `pageOnly` |
| `fogueira-noturna-2026.jpg` | Fogueira acesa, sem pessoas | Substitui a foto provisória de "Fogueira" |
| `barracas-acampamento-mata-2026.jpg` | Barracas entre árvores, sem pessoas | Bloco de acampamento, etapa 10 |
| `emblema-oficial-desbravadores.webp` | Emblema oficial em arte vetorial | Rodapé e seção do emblema |
| `plenaria-noturna-campori-2024.jpg` | Multidão de lenço amarelo numa plenária | Escala do movimento, bloco de Campori |
| `portal-bambu-campori-2024.jpg` | Mesmo portal da `portal-governadorvaldares1-2024.jpeg` que já existe, com cinco pessoas na frente | Galeria. **Não usar em nós e amarras** |
| `grupo-onibus-campori-2024.jpg` | Foto de grupo do clube | Galeria |
| `prova-de-campo-lama-grupo-2026.jpg` | Grupo grande na lama | Provas de campo |
| `prova-de-campo-lama-rio-2026.jpg` | Grupo menor na lama, no rio | Galeria |
| `grupo-rostos-pintados-2026.jpg` | Grupo com pintura no rosto | Gincanas |

**Proibidos:** `_NAO-USAR-lenco-baixado-da-internet.jpg` e `_REFERENCIA-infografico-clube-himalaia.webp`.

**Repetição já conferida em 01/12/2026, comparando as fotos:**

- `grupo-rostos-pintados.jpeg` (antiga) e `grupo-rostos-pintados-2026.jpg` (nova) **não são repetidas**: eventos diferentes. A antiga é uma selfie de grupo grande no mato, com bandeirins; é a mais forte para "Gincanas". A nova é um grupo menor numa trilha e serve para a galeria.
- `portal-governadorvaldares1-2024.jpeg` (antiga) e `portal-bambu-campori-2024.jpg` (nova) **são a mesma cena**, do mesmo campori. A antiga não tem ninguém na frente e mostra a estrutura inteira, as amarras, a bandeira do clube e a montanha ao fundo. **Para o bloco de nós e amarras, usar a antiga**, que hoje só aparece em `/participe`. A nova fica para a galeria, ou fora.

---

## Etapas

Uma etapa por vez, com commit no fim de cada uma. Antes de gerar código, explicar em poucas linhas o que vai fazer. No fim de cada etapa, listar 2 ou 3 conceitos que o Vitor precisa saber explicar numa entrevista.

### Etapa 9 — Camada de dados e correções factuais
- Levar todo o conteúdo novo para arquivos de dados validados com zod, não para dentro dos componentes: ideais, significados do emblema, áreas e especialidades, casos de impacto, FAQ, linha do tempo.
- Separar a faixa "Versão de demonstração" do `noindex`, que hoje dependem da mesma flag `NEXT_PUBLIC_SITE_MODE`. **Tirar a faixa.** O `noindex` e o bloqueio no robots ficam numa flag própria e continuam ligados até a etapa de deploy. Atualizar a seção "Modo demonstração" do `CLAUDE.md`.
- Colocar o emblema oficial no rodapé, com o arquivo do acervo.
- Acrescentar ao JSON-LD o `sameAs` com o Instagram do clube e a página dele no portal.
- Criar os tokens de cor das 11 áreas em `app/globals.css`, cada um conferido no contraste.

**Já verificado em 01/12/2026, não refazer:** `app/robots.ts` já usa `Disallow: /galeria/` com barra, e o único `eslint-disable` de `app/opengraph-image.tsx` está em uso legítimo, com justificativa, na linha do `<img>` do `ImageResponse`. As duas correções que o `status-mvp` listava como pendentes já foram feitas.

### Etapa 10 — Home
- **Reescrever o subtítulo do hero e o parágrafo abaixo dele.** Entregar três opções com raciocínio curto de cada uma. A versão atual, "Barraca, fogueira, trilha e lama", foi reprovada por soar rasa demais para o que o clube é.
- Manter intactos: a animação da logo e do fundo, a tarja "Clube de Desbravadores · 10 a 15 anos" e o título.
- **Tripé**: acrescentar Lucas 2:52 (ARC 1911, versão identificada) e a leitura das três palavras, ligando sabedoria ao mental, estatura ao físico e graça ao espiritual.
- **Especialidades**: trocar a lista de seis nomes por uma faixa de rolagem horizontal contínua, com os nomes confirmados, cada um na cor da sua área.
  - A animação é **só CSS**, por `transform` num container duplicado, como manda a regra 8. Nada de JavaScript movendo a faixa.
  - A ordem é **sorteada no build**, dentro do Server Component, e não a cada carregamento no navegador: o site é `output: 'export'`, então sorteio no cliente exigiria JavaScript e causaria diferença entre o HTML servido e o renderizado. Cada build gera uma ordem nova, que é o efeito de "nunca parecer a mesma" sem quebrar a regra de movimento.
  - Parar no hover e no foco, e não animar com `prefers-reduced-motion`.
  - A lista inteira acessível por teclado e por leitor de tela fora da animação.
  - Acima da faixa, a frase de contexto: 518 especialidades em 11 áreas.
- **O que rola no clube**: acrescentar as fotos novas e uma parte explicando o que é cada coisa, com texto que ensina e não legenda de card:
  - **Ordem Unida**: o que é, de onde vem o comando, por que disciplina em conjunto é treino e não militarismo.
  - **Nós e amarras**: para que servem na prática, do estender uma corda a levantar uma estrutura de bambu como a do portal. Usar a foto `portal-governadorvaldares1-2024.jpeg`, que já existe e mostra a estrutura sem ninguém na frente.
  - **Fogueira**: explicar que existem **tipos de fogueira**, cada um com uma função — a de cozinhar não é a mesma de iluminar ou de aquecer — e que isso é conteúdo de especialidade, não improviso.
  - **Acampamento**: por que o clube dá tanto peso a ele. É onde nó, fogueira, ordem unida e convivência saem do papel ao mesmo tempo, e onde o desbravador descobre do que dá conta sozinho.
- **Animação das seções abaixo do hero**: hoje ficam paradas demais perto do topo. O `CLAUDE.md` já autoriza entrada ao rolar com `animation-timeline: view()` dentro de `@supports`, e entradas de até 900 ms. Usar isso, sem JavaScript.

**A decidir com o Vitor antes de executar:** ele disse que gostou da animação da logo e do fundo e depois disse que "de animação não tá bom". A leitura adotada aqui é que o hero fica e o problema é o resto da página. Se for o contrário, perguntar antes de mexer no hero.

### Etapa 11 — `/sobre` vira "o que é ser Desbravador"
Hoje o Sobre repete a home: a seção do tripé e o bloco inteiro de progressão e especialidades são os mesmos componentes. **Isso acaba aqui.** A home provoca, o Sobre aprofunda. Nenhum componente de conteúdo aparece nas duas.

O Sobre passa a ter:
- O que é o Clube de Desbravadores, com a escala em números e a data da consulta.
- **Os seis ideais**, com o texto oficial copiado da fonte, e a observação de que o Propósito não é ideal, com o link da errata.
- **O lenço**, com diagrama, separando oficial de tradição.
- **O emblema**, com diagrama apontando triângulo, escudo, espada e as quatro cores, usando os significados oficiais da tabela.
- **O bandeirim e a bandeira**, com diagrama, explicando que cada unidade tem nome, bandeirim e grito próprios. Sem medidas, porque o RUD não abriu.
- **O barulho que os desbravadores fazem**, com os casos de impacto e o link de cada notícia.
- **O hino**, em uma caixa curta: a história de 1949, a oficialização em 1952 e o link para a página oficial. Sem letra.
- O link da página do clube no portal e o selo de 5 estrelas de 2025.
- As classes de Amigo a Guia continuam aqui, porque o `CLAUDE.md` as coloca nesta rota. O que sai da duplicação é a repetição do tripé e do bloco de especialidades da home.

Diagramas em SVG inline, feitos à mão, com `<title>` e `<desc>`, legíveis no fundo escuro e com texto real e não imagem.

### Etapa 12 — `/historia`
- Ampliar a linha do tempo com os marcos confirmados: 1926 (primeiro acampamento de verão em Michigan), 1948 (bandeira), 1950 (oficialização mundial), 1954 (surge a ideia dos camporis), 1955 (Miraflores, Lima), 1959 (Santa Catarina e São Paulo), 1961 (Ribeirão Preto recebe lenço, insígnias, voto e lei), 1983-84 (I Campori da DSA em Foz do Iguaçu).
- Manter intercalado com os marcos do clube, que não mudam: 2016, 2017, 2019 e hoje.
- Distinguir visualmente os dois fios, como já é feito.
- Nenhum nome de menor. Nomes de adultos com cargo na igreja podem entrar.

### Etapa 13 — `/galeria` e `/participe`
- Galeria: entram as fotos novas que não forem repetidas das atuais. O `CLAUDE.md` pede até 24 fotos curadas e permite menos de 12, então **curadoria vem antes de quantidade**: melhor 14 boas do que 16 com duas quase iguais.
- Participe: completar o FAQ. Hoje só tem idade e igreja. Entram **custo, uniforme e segurança**:
  - **Custo**: não existe taxa nacional; cada clube define. Deixar o valor do Guerreiros do Monte como marcador a preencher, e dizer que acampamentos e camporis são cobrados à parte.
  - **Uniforme**: listar as peças do uniforme de gala e dizer que o portal oficial tem lista de fornecedores. Faixa de preço de mercado entre R$ 300 e R$ 400, com a data da consulta. Dizer que quem está visitando não precisa de uniforme.
  - **Segurança**: ficha de saúde, autorização de saída assinada, seguro anual e as normas de caminhada e acampamento, todos previstos no Manual Administrativo. Convidar os pais a conhecer a diretoria.
- Reforçar na resposta sobre religião o que a fonte oficial diz: meninos e meninas de qualquer fé podem participar.

### Etapa 14 — Fechamento
- Página ou bloco de fontes, listando o que foi usado e com link.
- Revisar que todo número tem data e toda afirmação tem origem.
- Rodar `design-ref/axe-check.mjs` e o Lighthouse nas seis rotas, no desktop e no celular. Atacar o 86 de performance da `/galeria` no celular.
- Conferir o foco de teclado nos diagramas e na faixa de especialidades.
- Atualizar o README e o `CLAUDE.md`.

---

---

## Ajustes pedidos depois da etapa 10 (02/12/2026)

A etapa 10 está aprovada no geral. Três ajustes.

### 1. Hero: trocar o subtítulo e o parágrafo, de novo

A opção A da etapa 10 ("Aqui se aprende fazendo") foi reprovada pelo Vitor. O diagnóstico: a frase serviria para qualquer clube do Brasil e não usa o nome **Guerreiros do Monte**, que é o ativo mais distintivo que o clube tem. O título diz o nome e o subtítulo não faz nada com ele.

**Decidido pelo Vitor em 02/12/2026: o subtítulo é "Ninguém sobe o monte sozinho."** Ele parte do nome do clube, que é o ativo mais distintivo que existe aqui, e nenhum outro clube poderia usar.

O parágrafo precisa carregar união, servir a comunidade, aprender, socializar com gente da mesma idade e a conexão com Deus — **sem repetir "corpo, mente e fé"**, que a seção do tripé já diz logo abaixo. Duas versões; a 1 foi a escolhida:

**Versão 1 — ESCOLHIDA pelo Vitor em 02/12/2026. É esta que vai para o ar.**
"Acampar, aprender um ofício novo, ajudar quem precisa na cidade, fazer amizade com gente da sua idade. E, no meio de tudo isso, caminhar com Deus. De 10 a 15 anos, em Machado Mineiro (MG), todo domingo."
A fé fecha o parágrafo sozinha, com peso, em vez de virar o quinto item de uma lista.

**Versão 2, não usada. Fica registrada como alternativa.**
"Toda barraca se arma em dupla, toda prova se vence em equipe, toda ação na comunidade precisa de gente junta. É assim que se aprende, se faz amigo e se caminha com Deus. De 10 a 15 anos, em Machado Mineiro (MG), todo domingo."
Cada item é coletivo por natureza, então o parágrafo prova o subtítulo. Mais longo para um hero.

Deixar as duas versões anotadas em `lib/home-content.ts`, como já foi feito com as anteriores, para a troca ser uma linha.

### 2. Distintivos na faixa de especialidades

O Vitor gostou da faixa e quer o distintivo de cada especialidade junto do nome. **Não dá pelo manual**: os distintivos de lá são ícones pequenos dentro de páginas fotografadas, com sombra e o espiral do caderno por cima, e são insígnias oficiais de uma publicação com direitos.

O caminho é pedir os arquivos digitais à AML, junto do pedido de autorização do emblema. Enquanto isso, **a faixa fica como está**, com a bolinha na cor da área.

Deixar o componente preparado para receber uma imagem opcional por item (`distintivo?: string`), de modo que, se os arquivos chegarem, a troca seja só preencher os dados — sem refazer a faixa. Não criar placeholder visual nenhum enquanto não houver arquivo.

### 3. Dois pontos de texto da etapa 10

- **"num Campori de 2024"**, no bloco de nós e amarras: esse dado saiu do nome do arquivo da foto, não de uma fonte. Confirmar o ano e o evento com o Vitor antes de manter. Se não confirmar, tirar a referência e deixar só a descrição da estrutura.
- **Ordem Unida, "de onde vem o comando"**: foi lido como quem dá o comando, "vem de quem está à frente da formação". Confirmar com o Vitor se era isso ou se ele queria a origem da prática.

---

## Correção dos diagramas da etapa 11 (02/12/2026)

Os três diagramas do `/sobre` saíram ruins. **A culpa é da instrução, não da execução:** este documento dizia "diagramas em SVG inline, feitos à mão", e isso foi aplicado também ao emblema e ao lenço, que são objetos reais com forma definida. Desenhar à mão uma insígnia oficial é refazer mal uma arte que já existe.

### A regra que passa a valer

**Objeto real usa a arte oficial ou uma foto. Só relação abstrata vira desenho à mão.**

Nunca redesenhar emblema, lenço, bandeira ou distintivo em SVG. Números de chamada ficam **fora** da imagem, em volta, com linha de chamada curta — nunca por cima do desenho.

### O que está errado hoje

- **Emblema**: o escudo virou uma forma arredondada com um entalhe no topo; a espada é um traço fino que atravessa e sai do escudo dos dois lados; os números 3, 4, 6, 7 e 8 estão empilhados em cima do desenho e o 2 flutua numa linha tracejada solta.
- **Lenço**: três objetos soltos, sem relação de escala — um triângulo amarelo grande e vazio, um retângulo vertical com um anel, e um terceiro triângulo para o lenço de líder maior que o emblema do primeiro.
- **Bandeira e bandeirim**: mesmo padrão.

### O que fazer em cada um

**Emblema.** Trocar o SVG desenhado pela arte real, que já está no acervo: `emblema-oficial-desbravadores.webp`. Os oito números vão em volta da imagem, com linha de chamada, apontando para triângulo, três lados, escudo, espada e as quatro cores. A lista em HTML ao lado continua como está, que essa parte ficou boa.

**Lenço — revisto em 02/12/2026: o desenho volta.** A regra acima vale para insígnia com arte oficial, como o emblema. O lenço é caso diferente: não existe uma arte oficial dele para reproduzir, então um esquema de como ele é não é cópia de insígnia, é ilustração. O problema da primeira versão era o desenho, não a ideia — eram três objetos soltos, sem relação de escala.

O desenho já está pronto e conferido em `design-ref/lenco-diagrama.svg`. **Usar esse arquivo como está**, convertido em componente React inline (não como `<img>`, para herdar as cores e o foco). Ele segue o enquadramento que as fotos de lenço usam: o pano aberto, ponta para baixo, as duas pontas de cima enroladas em faixa passando pelo prendedor, e o emblema bordado no centro.

Os três números já estão no SVG e casam com a lista: 1 é o amarelo, 2 o emblema bordado, 3 o prendedor. Manter o `<title>` e o `<desc>` que já vêm no arquivo.

O lenço de líder continua só em texto, como está. Quando o clube tirar a foto do lenço de verdade, ela entra ao lado do desenho ou no lugar dele — a decisão fica para quando a foto existir.

**Bandeira e bandeirim.** Aqui o desenho cabe, porque o conteúdo é uma relação, não um objeto: movimento → clube → unidades, cada unidade com nome, bandeirim e grito. Refazer como esquema de caixas e setas rotuladas, sem tentar desenhar a bandeira em si. O desenho da bandeira oficial não entra enquanto o RUD estiver fora do ar.

### Conferir também

- A foto do brasão no topo da seção do emblema está cortada no topo. Ajustar o enquadramento.
- Aplicar a mesma régua a qualquer diagrama das etapas seguintes.

## O que ainda falta e não pode ser inventado

- Nomes de especialidade das áreas ADRA, Atividades Missionárias, Ciência e Saúde e Estudos da Natureza.
- Os distintivos de especialidade em arquivo digital, que só a AML pode fornecer.
- O PDF do RUD, com as medidas do lenço, do bandeirim e da bandeira. O repositório oficial estava fora do ar em 01/12/2026.
- O valor da mensalidade do Guerreiros do Monte.
- A autorização da AML para o emblema e a confirmação do número de WhatsApp oficial, que saem na apresentação à diretoria.
- O aval da diretoria para o site sair do `noindex` e ir ao ar publicamente.
- A foto do lenço, que precisa ser refeita pelo clube: só o objeto, sem ninguém.
