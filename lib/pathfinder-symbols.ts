import { emblemSchema, flagAndAnthemSchema, pathfinderIdealsSchema, scarfSchema } from "@/lib/content-schemas";

// Os símbolos dos Desbravadores (etapa 9): ideais, emblema, bandeira, hino e lenço.
// Formato em lib/content-schemas.ts. Usados em /sobre (etapa 11).

// Página oficial de Símbolos, de onde vêm os ideais, os significados do emblema, a bandeira
// e o hino.
const symbolsPage = {
  title: "Símbolos – Desbravadores, portal adventistas.org",
  url: "https://www.adventistas.org/pt/desbravadores/simbolos/",
  consultedOn: "2026-12-01",
};

// Os seis ideais. TEXTO OFICIAL, COPIADO DA PÁGINA DE SÍMBOLOS SEM REESCREVER: nada de
// paráfrase, nem para "melhorar" a frase. Os comentários de cada ideal que vêm logo abaixo
// dele na página oficial não entram aqui; só o ideal em si. Pontuação também é a da fonte
// (a Lei termina cada linha com ponto e vírgula).
//
// O Propósito NÃO é ideal dos Desbravadores: pertence ao Ministério Jovem. A errata oficial
// de 17/11/2014 corrigiu a página 28 do Manual Administrativo, que o listava.
export const pathfinderIdeals = pathfinderIdealsSchema.parse({
  source: symbolsPage,
  ideals: [
    {
      name: "Voto",
      format: "text",
      text: "Pela graça de Deus serei puro, bondoso e leal; guardarei a Lei do Desbravador, serei servo de Deus e amigo de todos.",
    },
    {
      name: "Lei",
      format: "list",
      intro: "A lei do Desbravador ordena-me:",
      lines: [
        "Observar a devoção matinal;",
        "Cumprir fielmente a parte que me corresponde;",
        "Cuidar de meu corpo;",
        "Manter a consciência limpa;",
        "Ser cortês e obediente;",
        "Andar com reverência na casa de Deus;",
        "Ter sempre um cântico no coração;",
        "Ir aonde Deus mandar.",
      ],
    },
    {
      name: "Alvo",
      format: "text",
      text: "A mensagem do advento a todo o mundo em minha geração.",
    },
    {
      name: "Lema",
      format: "text",
      text: "O amor de Cristo me motiva.",
    },
    {
      name: "Objetivo",
      format: "text",
      text: "Salvar do pecado e guiar no serviço.",
    },
    {
      name: "Voto de Fidelidade à Bíblia",
      format: "text",
      text: "Prometo fidelidade à Bíblia, à sua mensagem de um Salvador crucificado, ressurreto e prestes a vir, doador de vida e liberdade a todos que nEle creem.",
    },
  ],
  purposeNote: {
    text: "O Propósito não é um ideal dos Desbravadores: ele pertence ao Ministério Jovem. A correção está na errata oficial de 17 de novembro de 2014 ao Manual Administrativo.",
    source: {
      title: "Manual Administrativo de Desbravadores, com a errata de 17/11/2014",
      url: "https://www.adventistas.org/pt/desbravadores/manual-administrativo-de-desbravadores/",
      publishedOn: "2014-11-17",
      consultedOn: "2026-12-01",
    },
  },
});

// O emblema oficial: o que cada parte significa, pela página de Símbolos. Pode ser usado como
// fato. As referências bíblicas são as que a própria página cita.
export const emblem = emblemSchema.parse({
  source: symbolsPage,
  parts: [
    {
      part: "Triângulo invertido",
      kind: "forma",
      meaning:
        "A ordem inversa de importância ensinada por Jesus: quem está no alto deve ser o mais pronto a servir.",
      references: [],
    },
    {
      part: "Três lados",
      kind: "forma",
      meaning: "A totalidade da Trindade e o tripé físico, mental e espiritual.",
      references: ["Lucas 2:52"],
    },
    {
      part: "Escudo",
      kind: "forma",
      meaning: "Deus como escudo do Seu povo, e o escudo da fé.",
      references: ["Gênesis 15:1", "Efésios 6:16"],
    },
    {
      part: "Espada",
      kind: "forma",
      meaning: "A Bíblia.",
      references: ["Efésios 6:17"],
    },
    {
      part: "Vermelho",
      kind: "cor",
      meaning: "O sacrifício de Cristo.",
      references: ["João 3:16", "Romanos 12:1"],
    },
    { part: "Amarelo", kind: "cor", meaning: "Excelência.", references: [] },
    { part: "Branco", kind: "cor", meaning: "Pureza.", references: ["Apocalipse 3:5"] },
    { part: "Azul", kind: "cor", meaning: "Lealdade.", references: [] },
  ],
});

// Bandeira e hino. A página oficial grafa o sobrenome de duas formas ("Berg" na bandeira e
// "Bergh" no hino). Escolha da revisão de conteúdo: "Bergh", sempre.
//
// HINO: nunca a letra, nem um trecho. A letra está na página oficial, e a partitura declara
// detentor de direitos (UCB, 2005). No site, só a história e o link da página oficial.
export const flagAndAnthem = flagAndAnthemSchema.parse({
  source: symbolsPage,
  flag: { designedIn: "1948", designer: "pastor Henry Bergh" },
  anthem: {
    writtenIn: "1949-05",
    writtenInLabel: "maio de 1949",
    author: "pastor Henry Bergh",
    officializedIn: "1952",
  },
});

// O lenço. Separa o que se pode afirmar como prática do movimento do que é tradição.
// Sem medida, tecido nem código de emblema: o PDF do Regulamento de Uniformes (RUD) estava
// fora do ar em 01/12/2026.
// [A CONFIRMAR] foto do lenço: precisa ser refeita pelo clube, só o objeto, sem ninguém.
//   Até lá, /sobre usa o esquema ilustrativo (design-ref/lenco-diagrama.svg).
export const scarf = scarfSchema.parse({
  // diagramNumber: o número que aponta para este item no esquema do lenço, em /sobre.
  practices: [
    { text: "É amarelo.", diagramNumber: 1 },
    { text: "Traz o emblema bordado.", diagramNumber: 2 },
    { text: "É preso por um prendedor.", diagramNumber: 3 },
    { text: "É entregue na cerimônia de investidura." },
    { text: "Identifica o desbravador no mundo inteiro." },
  ],
  leaderScarf: "O lenço de líder tem borda vermelha e tarjas das classes.",
  tradition: {
    label: "Tradição, não norma publicada",
    items: ["O triângulo do lenço lembra a Trindade e o tripé da educação."],
  },
});
