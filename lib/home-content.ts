// Conteúdo repetitivo da Home (etapa 3.5). Validação com zod fica para a etapa 4.
//
// "as const": o TypeScript trata cada texto como valor fixo (ex.: "Físico", não string),
// e os tipos abaixo saem dos próprios dados.
// "satisfies": confere o formato de cada item sem perder esses valores fixos.
//
// Os textos são os do mockup aprovado (design-ref/home-acampamento.html) e falam dos
// Desbravadores em geral. Fatos do clube ficam só no que o CLAUDE.md afirma.

// Nomes dos ícones desenhados em components/home/home-icons.tsx.
export type HomeIconName =
  | "mountain-flag"
  | "compass-rose"
  | "flame"
  | "knot"
  | "first-aid"
  | "tent"
  | "compass"
  | "moon-star"
  | "monitor";

type TripodPillar = {
  number: string;
  name: string;
  icon: HomeIconName;
  description: string;
};

// O tripé do desbravador: as três frentes que o clube trabalha.
export const tripodPillars = [
  {
    number: "01",
    name: "Físico",
    icon: "mountain-flag",
    description: "Trilha, acampamento, prova de campo e Ordem Unida. Corpo forte e disciplina.",
  },
  {
    number: "02",
    name: "Mental",
    icon: "compass-rose",
    description: "Caderno de classe, especialidades, primeiros socorros, nós e orientação.",
  },
  {
    number: "03",
    name: "Espiritual",
    icon: "flame",
    description: "Bíblia, oração, louvor na fogueira e serviço à comunidade.",
  },
] as const satisfies readonly TripodPillar[];

// "Físico" | "Mental" | "Espiritual": as tags das atividades só aceitam esses valores.
export type PillarName = (typeof tripodPillars)[number]["name"];

// Classes por idade, de Amigo a Guia.
// [A CONFIRMAR] idade de cada classe. O mockup usa uma classe por idade, de 10 a 15 anos.
export const pathfinderClasses = [
  { name: "Amigo", age: 10 },
  { name: "Companheiro", age: 11 },
  { name: "Pesquisador", age: 12 },
  { name: "Pioneiro", age: 13 },
  { name: "Excursionista", age: 14 },
  { name: "Guia", age: 15 },
] as const satisfies readonly { name: string; age: number }[];

// Algumas especialidades de exemplo (cada uma vira um distintivo na faixa).
export const featuredHonors = [
  { name: "Nós e Amarras", icon: "knot" },
  { name: "Primeiros Socorros", icon: "first-aid" },
  { name: "Arte de Acampar", icon: "tent" },
  { name: "Orientação", icon: "compass" },
  { name: "Astronomia", icon: "moon-star" },
  { name: "Computação", icon: "monitor" },
] as const satisfies readonly { name: string; icon: HomeIconName }[];

type ClubActivity = {
  title: string;
  pillars: readonly PillarName[];
  photoCaption: string;
  description: string;
};

// "O que rola no clube". photoCaption é o texto do espaço reservado até a foto real chegar.
export const clubActivities = [
  {
    title: "Acampamentos",
    pillars: ["Físico", "Espiritual"],
    photoCaption: "Aqui vai: o grupo montando as barracas",
    description: "Dois, três dias de barraca, comida na fogueira e céu cheio de estrela.",
  },
  {
    title: "Campori",
    pillars: ["Físico", "Mental", "Espiritual"],
    // Participação do clube em Campori regional: confirmada pelo Vitor (etapa 3.5).
    photoCaption: "Aqui vai: o clube no Campori regional",
    description:
      "O acampamentão: clubes de todo canto, provas que valem ponto e uma multidão de lenço no pescoço.",
  },
  {
    title: "Ordem Unida",
    pillars: ["Físico", "Mental"],
    photoCaption: "Aqui vai: o pelotão em formação",
    description: "Comando, postura e o pelotão inteiro num passo só. Aqui é coisa séria.",
  },
  {
    title: "Provas de campo",
    pillars: ["Físico"],
    photoCaption: "Aqui vai: a turma na lama, numa prova",
    description: "Lama, obstáculo e trabalho em equipe. Ninguém termina sozinho.",
  },
  {
    title: "Gincanas",
    pillars: ["Físico", "Mental"],
    photoCaption: "Aqui vai: uma gincana no domingo",
    description: "Desbravador também é zoeira: jogo, desafio por unidade e muita risada.",
  },
  {
    title: "Fogueira",
    pillars: ["Espiritual"],
    photoCaption: "Aqui vai: a roda em volta da fogueira",
    description: "A noite fecha com a turma em volta do fogo: louvor, história e uma palavra.",
  },
] as const satisfies readonly ClubActivity[];
