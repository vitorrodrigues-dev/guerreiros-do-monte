import {
  clubActivitiesSchema,
  featuredHonorsSchema,
  pathfinderClassesSchema,
  tripodPillarsSchema,
} from "@/lib/content-schemas";

// Conteúdo repetitivo da Home (etapa 3.5), validado com zod (etapa 4).
// O formato está em lib/content-schemas.ts. Cada lista passa por schema.parse():
// se um dado estiver fora do formato, o parse lança um erro e o `next build` falha.
//
// Os textos são os do mockup aprovado (design-ref/home-acampamento.html) e falam dos
// Desbravadores em geral. Fatos do clube ficam só no que o CLAUDE.md afirma.
// /sobre também usa tripodPillars e, pela ClassesSection, pathfinderClasses e featuredHonors.

// O tripé do desbravador: as três frentes que o clube trabalha.
export const tripodPillars = tripodPillarsSchema.parse([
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
]);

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

// Algumas especialidades de exemplo (cada uma vira um distintivo na faixa).
export const featuredHonors = featuredHonorsSchema.parse([
  { name: "Nós e Amarras", icon: "knot" },
  { name: "Primeiros Socorros", icon: "first-aid" },
  { name: "Arte de Acampar", icon: "tent" },
  { name: "Orientação", icon: "compass" },
  { name: "Astronomia", icon: "moon-star" },
  { name: "Computação", icon: "monitor" },
]);

// "O que rola no clube": cada atividade com a foto da polaroide (slug do manifest).
// Enquadramento (regra: nenhuma pessoa cortada):
// - "4:3" com focus: a foto cabe no recorte 4:3 sem cortar ninguém; focus é a posição do
//   recorte (CSS object-position: na vertical, 0% mostra o topo da foto e 100% a base).
//   Conferido foto a foto na etapa 5.
// - "original": as fotos largas (lama, rostos pintados, formação noturna) perderiam gente
//   nas laterais em 4:3, então ficam na proporção delas.
export const clubActivities = clubActivitiesSchema.parse([
  {
    title: "Acampamentos",
    pillars: ["Físico", "Espiritual"],
    // Foto vertical: o recorte 4:3 mostra de 33% a 83% da altura, onde está o grupo inteiro
    // (os coqueiros de cima e parte do chão saem).
    photo: { slug: "acampamento-2025", framing: "4:3", focus: "50% 66%" },
    description: "Dois, três dias de barraca, comida na fogueira e céu cheio de estrela.",
  },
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
    title: "Ordem Unida",
    pillars: ["Físico", "Mental"],
    // Foto vertical: o recorte 4:3 mostra de 35% a 91% da altura, onde está a formação
    // inteira (sai o teto da quadra).
    photo: { slug: "clube-em-forma-original", framing: "4:3", focus: "50% 80%" },
    description: "Comando, postura e o pelotão inteiro num passo só. Aqui é coisa séria.",
  },
  {
    title: "Provas de campo",
    pillars: ["Físico"],
    photo: { slug: "atividade-na-lama", framing: "original" },
    description: "Lama, obstáculo e trabalho em equipe. Ninguém termina sozinho.",
  },
  {
    title: "Gincanas",
    pillars: ["Físico", "Mental"],
    photo: { slug: "grupo-rostos-pintados", framing: "original" },
    description: "Desbravador também é zoeira: jogo, desafio por unidade e muita risada.",
  },
  {
    title: "Fogueira",
    pillars: ["Espiritual"],
    // [A CONFIRMAR] foto da fogueira: esta (formação à noite) é provisória, escolhida pelo Vitor.
    photo: { slug: "formacao-noturna", framing: "original" },
    description: "A noite fecha com a turma em volta do fogo: louvor, história e uma palavra.",
  },
]);
