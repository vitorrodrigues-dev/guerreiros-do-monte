import {
  activityLessonsSchema,
  clubActivitiesSchema,
  heroCopySchema,
  pathfinderClassesSchema,
  tripodSchema,
} from "@/lib/content-schemas";

// Conteúdo da Home, validado com zod. O formato está em lib/content-schemas.ts. Cada bloco
// passa por schema.parse(): se um dado estiver fora do formato, o `next build` falha.
//
// Etapa 10 (revisão de conteúdo): subtítulo e parágrafo do hero, versículo do tripé e a parte
// de "O que rola no clube" que ensina. As especialidades vêm de lib/honor-areas.ts.
// /sobre usa pathfinderClasses (com as cores) na versão longa das classes.

// ---------- Hero ----------
//
// Subtítulo e parágrafo abaixo do título.
//
// Histórico: "Barraca, fogueira, trilha e lama." foi reprovada por soar rasa. Na etapa 10 entrou
// "Aqui se aprende fazendo.", também reprovada: serviria para qualquer clube do Brasil e não usa
// o nome Guerreiros do Monte, o ativo mais distintivo que o clube tem.
//
// DECIDIDO PELO VITOR EM 02/12/2026:
// - Subtítulo: "Ninguém sobe o monte sozinho." Parte do nome do clube; nenhum outro clube
//   poderia usar.
// - Parágrafo, versão 1 (no ar): união, serviço à comunidade, aprender, amizade com gente da
//   mesma idade e a fé fechando sozinha, com peso. Não repete "corpo, mente e fé", que o tripé
//   diz logo abaixo.
// - Versão 2 (não usada, registrada como alternativa):
//   "Toda barraca se arma em dupla, toda prova se vence em equipe, toda ação na comunidade
//   precisa de gente junta. É assim que se aprende, se faz amigo e se caminha com Deus. De 10 a
//   15 anos, em Machado Mineiro (MG), todo domingo."
//   Cada item é coletivo, então o parágrafo prova o subtítulo; mais longo para um hero.
//
// "todo domingo" está no texto escolhido pelo Vitor. Se o DIA da reunião mudar, muda aqui
// também (o README explica). "\u00a0" é espaço que não quebra linha: "(MG)" nunca fica sozinho
// no começo de uma linha.
export const heroCopy = heroCopySchema.parse({
  subtitle: "Ninguém sobe o monte sozinho.",
  paragraph:
    "Acampar, aprender um ofício novo, ajudar quem precisa na cidade, fazer amizade com gente da sua idade. E, no meio de tudo isso, caminhar com Deus. De 10 a 15 anos, em Machado Mineiro\u00a0(MG), todo domingo.",
});

// ---------- Tripé ----------
//
// Lucas 2:52 é o versículo-base oficial: a página de Símbolos dos Desbravadores o cita para
// explicar os três lados do triângulo do emblema.
//
// VERSÃO: só a Almeida Revista e Corrigida de 1911, que está em domínio público (ARA, NAA, NVI,
// NTLH e ACF são protegidas). Texto conferido em 02/12/2026 no arquivo do texto ORIGINAL de
// 1911 do bibliaalmeida.com (data/alm1911.json, Lucas, capítulo 2, versículo 52). Neste
// versículo, a grafia de 1911 é igual à atual: nada foi modernizado.
export const tripod = tripodSchema.parse({
  verse: {
    reference: "Lucas 2:52",
    text: "E crescia Jesus em sabedoria, e em estatura, e em graça para com Deus e os homens.",
    version: "Almeida Revista e Corrigida, 1911",
    source: {
      title: "Bíblia Almeida, revisão de 1911 (domínio público): Lucas 2",
      url: "https://bibliaalmeida.com/lucas/2/",
      consultedOn: "2026-12-02",
    },
  },
  verseLead: "As três frentes vêm de um versículo. É com ele que a página oficial dos Desbravadores explica os três lados do triângulo do emblema.",
  reading: "Sabedoria é o mental, estatura é o físico, graça para com Deus é o espiritual.",
  pillars: [
    {
      number: "01",
      name: "Físico",
      icon: "mountain-flag",
      verseWord: "estatura",
      description: "Trilha, acampamento, prova de campo e Ordem Unida. Corpo forte e disciplina.",
    },
    {
      number: "02",
      name: "Mental",
      icon: "compass-rose",
      verseWord: "sabedoria",
      description: "Caderno de classe, especialidades, primeiros socorros, nós e orientação.",
    },
    {
      number: "03",
      name: "Espiritual",
      icon: "flame",
      verseWord: "graça",
      description: "Bíblia, oração, louvor na fogueira e serviço à comunidade.",
    },
  ],
});

// ---------- Classes ----------
//
// Classes regulares, de Amigo a Guia, com a idade e a cor de cada uma.
// Fonte das idades: página "Classes" dos Desbravadores no portal adventistas.org
// (https://www.adventistas.org/pt/desbravadores/classes/, publicada em 23/04/2013):
// "Amigo (10 anos – azul), Companheiro (11 anos – vermelho), Pesquisador (12 anos – verde),
// Pioneiro (13 anos – cinza), Excursionista (14 anos – roxo) e Guia (15 anos – amarelo)".
export const pathfinderClasses = pathfinderClassesSchema.parse([
  { name: "Amigo", age: 10, color: "azul" },
  { name: "Companheiro", age: 11, color: "vermelho" },
  { name: "Pesquisador", age: 12, color: "verde" },
  { name: "Pioneiro", age: 13, color: "cinza" },
  { name: "Excursionista", age: 14, color: "roxo" },
  { name: "Guia", age: 15, color: "amarelo" },
]);

// ---------- O que rola no clube ----------
//
// Enquadramento das fotos (regra: nenhuma pessoa cortada):
// - "4:3" com focus: a foto cabe no recorte 4:3 sem cortar ninguém; focus é a posição do
//   recorte (CSS object-position: na vertical, 0% mostra o topo da foto e 100% a base).
// - "original": a foto inteira, na proporção dela.
//
// Parte que ensina (etapa 10). Só afirma o que a revisão de conteúdo traz; quando um bloco
// usa outra fonte, ela está no comentário do bloco.
export const activityLessons = activityLessonsSchema.parse([
  {
    title: "Acampamento",
    icon: "tent",
    pillars: ["Físico", "Mental", "Espiritual"],
    // Barracas entre árvores, sem pessoas em destaque. Foto vertical: o recorte 4:3 desce até
    // as barracas (mostra de 37% a 93% da altura) e corta só copa de árvore.
    photo: { slug: "barracas-acampamento-mata-2026", framing: "4:3", focus: "50% 85%" },
    paragraphs: [
      "Por que o clube dá tanto peso ao acampamento? Porque é lá que nó, fogueira, Ordem Unida e convivência saem do papel ao mesmo tempo: o nó segura a barraca, a fogueira cozinha o jantar e a turma se organiza em forma.",
      "São dias dividindo espaço, comida e tarefa, longe da rotina. É onde o desbravador descobre do que dá conta sozinho.",
    ],
  },
  {
    title: "Fogueira",
    icon: "flame",
    pillars: ["Mental", "Espiritual"],
    // Fogueira acesa à noite, sem pessoas. Substitui a foto provisória (formação noturna).
    // Foto vertical: o recorte 4:3 mostra de 20% a 76% da altura, com folga acima da ponta da
    // chama (que fica a 24%) e a lenha da base.
    photo: { slug: "fogueira-noturna-2026", framing: "4:3", focus: "50% 45%" },
    paragraphs: [
      "Fogueira não é tudo igual. Existem tipos de fogueira, e cada um tem uma função: a de cozinhar não é a mesma de iluminar, e nenhuma das duas é a de aquecer.",
      "Saber qual armar, e como, é conteúdo de especialidade, com requisito e prática. Não é improviso.",
      "E quando a noite chega, é em volta dela que a turma se reúne para o louvor, uma história e uma palavra.",
    ],
  },
  {
    title: "Nós e amarras",
    icon: "knot",
    pillars: ["Mental", "Físico"],
    // O portal de bambu sem ninguém na frente (a foto mais nova do mesmo portal tem pessoas e
    // fica fora deste bloco). Recorte 4:3 perto do topo (de 7% a 63% da altura): a estrutura,
    // as amarras e a bandeira ficam; o gramado de baixo sai.
    // O evento foi confirmado pelo Vitor em 02/12/2026: VIII Campori da Associação Mineira
    // Leste, em Governador Valadares (MG), de 14 a 17 de novembro de 2024, no Parque de
    // Exposições. (Antes, o ano vinha só do nome do arquivo da foto.)
    photo: { slug: "portal-governadorvaldares1-2024", framing: "4:3", focus: "50% 15%" },
    paragraphs: [
      "Nó é ferramenta, não enfeite. Serve para estender uma corda e prender o que não pode soltar.",
      "A amarra é o passo seguinte: unir varas com corda até elas aguentarem peso juntas. É assim que se levanta uma estrutura de bambu como o portal da foto, com a bandeira do clube, no VIII Campori da Associação Mineira Leste, em Governador Valadares (MG), em novembro de 2024.",
    ],
  },
  {
    title: "Ordem Unida",
    icon: "flag",
    pillars: ["Físico", "Mental"],
    // Foto vertical: o recorte 4:3 mostra de 35% a 91% da altura, onde está a formação
    // inteira (sai o teto da quadra).
    // "De onde vem o comando": quem dá o comando (confirmado pelo Vitor em 02/12/2026), e não
    // a origem histórica da prática.
    // "Sem símbolo nem estampa militar" nos uniformes de atividades: página oficial de Símbolos
    // (https://www.adventistas.org/pt/desbravadores/simbolos/, seção "Uniforme").
    photo: { slug: "clube-em-forma-original", framing: "4:3", focus: "50% 80%" },
    paragraphs: [
      "Ordem Unida é o grupo se movendo como um só: entrar em forma, marchar, parar e virar juntos, a partir de um comando de voz.",
      "O comando vem de quem está à frente da formação, e a turma inteira responde ao mesmo tempo. Por isso se treina: um passo fora do tempo aparece na hora.",
      "É treino de atenção, postura e trabalho em conjunto, não militarismo. As próprias orientações oficiais pedem que os uniformes de atividades não tenham símbolo nem estampa militar.",
    ],
  },
]);

// Cards: atividade, foto e uma frase (textos do mockup aprovado).
export const clubActivities = clubActivitiesSchema.parse([
  {
    title: "Campori",
    pillars: ["Físico", "Mental", "Espiritual"],
    // Participação do clube em Campori regional: confirmada pelo Vitor (etapa 3.5).
    // A foto já é 4:3: nada é recortado.
    photo: { slug: "campori-governadorvaladares-2024", framing: "4:3", focus: "50% 50%" },
    description:
      "O acampamentão: clubes de todo canto, provas que valem ponto e uma multidão de lenço no pescoço.",
  },
  {
    title: "Provas de campo",
    pillars: ["Físico"],
    // Foto nova (etapa 10): o grupo grande na lama. Já é 4:3: aparece inteira.
    photo: { slug: "prova-de-campo-lama-grupo-2026", framing: "original" },
    description: "Lama, obstáculo e trabalho em equipe. Ninguém termina sozinho.",
  },
  {
    title: "Gincanas",
    pillars: ["Físico", "Mental"],
    // A foto antiga, de grupo grande com bandeirins: a mais forte para Gincanas (revisão de
    // conteúdo). A nova, de rostos pintados numa trilha, fica para a galeria (etapa 13).
    photo: { slug: "grupo-rostos-pintados", framing: "original" },
    description: "Desbravador também é zoeira: jogo, desafio por unidade e muita risada.",
  },
]);
