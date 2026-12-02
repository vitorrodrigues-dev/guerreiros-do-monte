import { impactCasesSchema } from "@/lib/content-schemas";

// O que os desbravadores fazem fora do clube (etapa 9). Formato em lib/content-schemas.ts.
// Usado em /sobre (etapa 11), no bloco "O barulho que os desbravadores fazem".
//
// Regra: cada caso aparece no site com o link da notícia. Os links vieram da revisão de
// conteúdo ("Links das fontes"), conferidos pelo Vitor em 01/12/2026.
const consultedOn = "2026-12-01";

export const impactCases = impactCasesSchema.parse([
  {
    title: "Campori Gaúcho 2025",
    place: "Gravataí (RS)",
    dateTime: "2025",
    dateLabel: "2025",
    text: "208 clubes arrecadaram 3 mil quilos de alimentos e 500 kits de higiene para cinco ONGs.",
    source: {
      title: "Notícias Adventistas: arrecadação no Campori Gaúcho 2025",
      url: "https://noticias.adventistas.org/pt/desbravadores-arrecadam-3-toneladas-de-alimentos-e-500-kits-de-higiene-para-familias-em-vulnerabilidade/",
      consultedOn,
    },
  },
  {
    title: "Arrecadação em Marialva",
    place: "Marialva (PR)",
    dateTime: "2021-07",
    dateLabel: "julho de 2021",
    text: "Um clube arrecadou 5 mil quilos de alimentos num fim de semana, o equivalente a 125 cestas básicas.",
    source: {
      title: "Notícias Adventistas: arrecadação em Marialva",
      url: "https://noticias.adventistas.org/pt/noticia/adolescente/desbravadores-arrecadam-5-toneladas-de-alimentos-no-fim-de-semana/",
      consultedOn,
    },
  },
  {
    title: "VII Campori da Missão Nordeste",
    place: "Parnamirim (RN)",
    text: "Mais de 5 mil adolescentes doaram três toneladas de alimentos.",
    source: {
      title: "Notícias Adventistas: VII Campori da Missão Nordeste",
      url: "https://noticias.adventistas.org/pt/acampamento-reune-mais-de-cinco-mil-desbravadores/",
      consultedOn,
    },
  },
  {
    title: "Homenagem em Canoas",
    place: "Canoas (RS)",
    dateTime: "2024",
    dateLabel: "2024",
    text: "Depois das enchentes de 2024, a Câmara Municipal oficializou os dias municipais dos Desbravadores e dos Aventureiros e homenageou os clubes pela atuação durante as cheias.",
    source: {
      title: "Notícias Adventistas: Câmara de Canoas oficializa os dias municipais",
      url: "https://noticias.adventistas.org/pt/camara-de-canoas-oficializa-dias-municipais-dos-desbravadores-e-aventureiros-e-homenageia-clubes/",
      consultedOn,
    },
  },
  {
    title: "Vida por Vidas",
    place: "América do Sul",
    dateTime: "2005",
    dateLabel: "desde 2005",
    // "Dado do próprio projeto": o número vem do Vida por Vidas, não de fonte independente.
    // Até 01/12/2026 o site dizia 300 mil. A página antiga (vidaporvidas.com/pt/historia) agora
    // leva para esta, que diz: "Em 2025 o projeto Vida por Vidas completa 20 anos de existência e
    // já soma mais de 1 milhão e 200 mil doadores em oito países da América do Sul".
    text: "Campanha de doação de sangue criada em 2005. Segundo o próprio projeto, já soma mais de 1 milhão e 200 mil doadores em oito países da América do Sul.",
    source: {
      title: "Vida por Vidas, portal adventistas.org",
      url: "https://www.adventistas.org/pt/jovens/vida-por-vidas/",
      consultedOn: "2026-12-02",
    },
  },
]);
