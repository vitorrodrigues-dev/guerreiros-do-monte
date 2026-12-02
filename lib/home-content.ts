import { meetingSchedule } from "@/lib/club-facts";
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
// /sobre também usa tripodPillars e, pela ClassesSection, pathfinderClasses.

// ---------- Hero ----------
//
// Subtítulo e parágrafo abaixo do título. A versão anterior ("Barraca, fogueira, trilha e
// lama.") foi reprovada por soar rasa. Três opções foram entregues na etapa 10; a escolhida
// é a A. As outras ficam aqui para troca rápida:
//
// A (no ar) "Aqui se aprende fazendo." Responde o que a pessoa quer saber (o que se faz lá)
//   com verbos concretos, e "a fogueira certa" desperta a curiosidade que o bloco Fogueira,
//   mais abaixo, responde. Não promete nada e não usa número.
//
// B "Descubra do que você dá conta."
//   "Acampamento, nó, fogueira e Ordem Unida: cada desafio mostra um pouco mais. Corpo, mente
//   e fé, em Machado Mineiro (MG), aos domingos."
//   Fala direto com quem tem de 10 a 15 anos e usa a ideia do acampamento. Risco: soa mais
//   como convite, mais perto de "vender" o clube.
//
// C "Um clube daqui, um movimento do mundo."
//   "Aos domingos, em Machado Mineiro (MG), para quem tem de 10 a 15 anos. Parte de um
//   movimento com mais de 1,6 milhão de desbravadores (painel oficial, 1º/12/2026)."
//   Dá credibilidade aos pais. Risco: número no hero exige a data ao lado e pesa; e escala do
//   movimento é assunto do /sobre ("a Home provoca, o Sobre aprofunda").
//
// " " é espaço que não quebra linha: "(MG)" nunca fica sozinho no começo de uma linha.
// O dia vem de lib/club-facts.ts ("aos domingos"), e não "todo domingo": ainda não se sabe se
// as reuniões param em férias e feriados.
export const heroCopy = heroCopySchema.parse({
  subtitle: "Aqui se aprende fazendo.",
  paragraph: `Montar barraca, acender a fogueira certa, dar um nó que aguenta peso. Corpo, mente e fé, treinados juntos, em Machado Mineiro (MG), ${meetingSchedule.dayInSentence}.`,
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

// As três frentes, para quem só precisa delas (/sobre usa a versão compacta).
export const tripodPillars = tripod.pillars;

// ---------- Classes ----------
//
// Classes regulares, de Amigo a Guia, com a idade de cada uma.
// Fonte das idades: página "Classes" dos Desbravadores no portal adventistas.org
// (https://www.adventistas.org/pt/desbravadores/classes/, publicada em 23/04/2013):
// "Amigo (10 anos – azul), Companheiro (11 anos – vermelho), Pesquisador (12 anos – verde),
// Pioneiro (13 anos – cinza), Excursionista (14 anos – roxo) e Guia (15 anos – amarelo)".
export const pathfinderClasses = pathfinderClassesSchema.parse([
  { name: "Amigo", age: 10 },
  { name: "Companheiro", age: 11 },
  { name: "Pesquisador", age: 12 },
  { name: "Pioneiro", age: 13 },
  { name: "Excursionista", age: 14 },
  { name: "Guia", age: 15 },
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
    photo: { slug: "portal-governadorvaldares1-2024", framing: "4:3", focus: "50% 15%" },
    paragraphs: [
      "Nó é ferramenta, não enfeite. Serve para estender uma corda e prender o que não pode soltar.",
      "A amarra é o passo seguinte: unir varas com corda até elas aguentarem peso juntas. É assim que se levanta uma estrutura de bambu como o portal da foto, com a bandeira do clube, num Campori de 2024.",
    ],
  },
  {
    title: "Ordem Unida",
    icon: "flag",
    pillars: ["Físico", "Mental"],
    // Foto vertical: o recorte 4:3 mostra de 35% a 91% da altura, onde está a formação
    // inteira (sai o teto da quadra).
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
