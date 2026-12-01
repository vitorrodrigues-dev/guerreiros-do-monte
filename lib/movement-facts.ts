import { camporiFactsSchema, movementScaleSchema } from "@/lib/content-schemas";

// Escala do movimento e Campori (etapa 9). Formato em lib/content-schemas.ts.
// Usados em /sobre (etapa 11): "O que é o Clube de Desbravadores" e o bloco do Campori.
//
// Regra da revisão de conteúdo: todo número de fonte externa aparece com a data da consulta.
// Os números institucionais antigos (160 países, 90.000 sedes, "1,5 milhão", "2 milhões")
// estão defasados e em conflito entre si: NÃO entram no site.

// Painel do portal oficial dos clubes. O painel não mostra data de atualização: citar como
// "dados do painel oficial, consultados em 01/12/2026".
// Ordem: do maior recorte para o menor. O schema confere que nenhum número cresce.
export const movementScale = movementScaleSchema.parse({
  source: {
    title: "Painel do portal oficial dos Clubes de Desbravadores",
    url: "https://clubes.adventistas.org/br",
    consultedOn: "2026-12-01",
  },
  counts: [
    { scope: "Mundo", pathfinders: 1_644_417, clubs: 65_971 },
    { scope: "América do Sul", pathfinders: 349_541, clubs: 12_149 },
    { scope: "Brasil", pathfinders: 276_223, clubs: 9_105 },
    { scope: "Associação Mineira Leste", pathfinders: 2_521, clubs: 83 },
  ],
  honorsRegisteredInSouthAmerica: 7_158_194,
});

// Campori sul-americano (o da Divisão Sul-Americana, DSA).
// NUNCA escrever que 120 mil já participaram: o VI Campori ainda não aconteceu, e 120 mil é
// previsão. O schema recusa público "informado" para evento depois da data da consulta.
//
// [A CONFIRMAR] link da notícia da agência oficial de 25/01/2019 sobre o V Campori (está no
//   documento do projeto no Claude, que não foi passado para o repositório).
// [A CONFIRMAR] fonte da previsão de 120 mil para o VI Campori (link da página ou do boletim
//   oficial do evento).
export const camporiFacts = camporiFactsSchema.parse({
  intervalYears: 5,
  consultedOn: "2026-12-01",
  editions: [
    {
      edition: 1,
      place: "Foz do Iguaçu",
      startsOn: "1983-12-28",
      dateLabel: "28 de dezembro de 1983 a 4 de janeiro de 1984",
    },
    {
      edition: 5,
      place: "Barretos",
      startsOn: "2019-01",
      dateLabel: "janeiro de 2019",
      attendance: {
        kind: "reported",
        count: 100_000,
        label: "quase 100 mil pessoas, somando as duas edições",
        source: {
          title: "Agência oficial de notícias adventista",
          url: null,
          publishedOn: "2019-01-25",
          consultedOn: "2026-12-01",
        },
      },
    },
    {
      edition: 6,
      name: "Sempre Desbravador",
      place: "Barretos",
      startsOn: "2027-01",
      dateLabel: "janeiro de 2027",
      attendance: {
        kind: "forecast",
        count: 120_000,
        label: "previsão de 120 mil pessoas",
        source: {
          title: "Previsão oficial do VI Campori da DSA",
          url: null,
          consultedOn: "2026-12-01",
        },
      },
    },
  ],
});
