import { impactCasesSchema } from "@/lib/content-schemas";

// O que os desbravadores fazem fora do clube (etapa 9). Formato em lib/content-schemas.ts.
// Usado em /sobre (etapa 11), no bloco "O barulho que os desbravadores fazem".
//
// Regra: cada caso aparece no site com o link da notícia. Caso com source.url null ainda não
// pode ir para a tela; a etapa 11 mostra só os casos com link.
//
// [A CONFIRMAR] link da notícia de cada caso. Os links completos estão no documento do
//   projeto no Claude, que não foi passado para o repositório. Nenhum link foi buscado por
//   conta própria, para não citar uma notícia diferente da que o Vitor conferiu.
const consultedOn = "2026-12-01";

export const impactCases = impactCasesSchema.parse([
  {
    title: "Campori Gaúcho 2025",
    place: "Gravataí (RS)",
    dateTime: "2025",
    dateLabel: "2025",
    text: "208 clubes arrecadaram 3 mil quilos de alimentos e 500 kits de higiene para cinco ONGs.",
    source: { title: "Notícia sobre o Campori Gaúcho 2025", url: null, consultedOn },
  },
  {
    title: "Arrecadação em Marialva",
    place: "Marialva (PR)",
    dateTime: "2021-07",
    dateLabel: "julho de 2021",
    text: "Um clube arrecadou 5 mil quilos de alimentos num fim de semana, o equivalente a 125 cestas básicas.",
    source: { title: "Notícia sobre a arrecadação em Marialva", url: null, consultedOn },
  },
  {
    title: "VII Campori da Missão Nordeste",
    place: "Parnamirim (RN)",
    text: "Mais de 5 mil adolescentes doaram três toneladas de alimentos.",
    source: { title: "Notícia sobre o VII Campori da Missão Nordeste", url: null, consultedOn },
  },
  {
    title: "Homenagem em Canoas",
    place: "Canoas (RS)",
    dateTime: "2024",
    dateLabel: "2024",
    text: "Depois das enchentes de 2024, a Câmara Municipal oficializou os dias municipais dos Desbravadores e dos Aventureiros e homenageou os clubes pela atuação durante as cheias.",
    source: { title: "Notícia sobre a homenagem da Câmara de Canoas", url: null, consultedOn },
  },
  {
    title: "Vida por Vidas",
    place: "América do Sul",
    dateTime: "2005",
    dateLabel: "desde 2005",
    // "Dado do próprio projeto": o número vem do Vida por Vidas, não de fonte independente.
    text: "Campanha de doação de sangue criada em 2005. Segundo o próprio projeto, já reuniu mais de 300 mil doadores em oito países da América do Sul.",
    source: { title: "Projeto Vida por Vidas", url: null, consultedOn },
  },
]);
