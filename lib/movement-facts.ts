import {
  camporiFactsSchema,
  fiveStarClubsSchema,
  movementScaleSchema,
  southAmericanDivisionSchema,
} from "@/lib/content-schemas";
import { officialPages } from "@/lib/official-pages";

// Escala do movimento e Campori (etapa 9). Formato em lib/content-schemas.ts.
// Usados em /sobre (etapa 11): "O que é o Clube de Desbravadores" e o bloco do Campori.
//
// Regra da revisão de conteúdo: todo número de fonte externa aparece com a data da consulta.
// Os números institucionais antigos (160 países, 90.000 sedes, "1,5 milhão", "2 milhões")
// estão defasados e em conflito entre si: NÃO entram no site.

// Painel do portal oficial dos clubes. Citar como "dados do painel oficial, consultados em
// 01/12/2026". Em 02/12/2026 o painel mostrava "Dados atualizados em 02/12/2026" e números um
// pouco diferentes: ele muda todo dia, e por isso a data da consulta vai sempre junto.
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

// O mesmo painel, consultado em 02/12/2026, para os dois dados abaixo.
const panelOnDecember2 = { ...movementScale.source, consultedOn: "2026-12-02" };

// Divisão Sul-Americana. Texto do Vitor (02/12/2026). Os oito países são os da tabela
// "Desbravadores por Países", na página "Estatísticas - Divisão Sul-Americana".
export const southAmericanDivision = southAmericanDivisionSchema.parse({
  explanation: "a região da Igreja Adventista que reúne oito países da América do Sul",
  countries: ["Argentina", "Bolívia", "Brasil", "Chile", "Equador", "Paraguai", "Peru", "Uruguai"],
  source: panelOnDecember2,
});

// Clubes de desbravadores 5 estrelas, na tabela "Estatísticas de Desbravadores" do painel
// ("Clubes 5 Estrelas em 2025: 4.855"). A conta não inclui os clubes de Aventureiros.
// A explicação resume a página de regras do portal (officialPages.starRules). "Acima de 800
// pontos" é a frase da página. "Anual": o portal dá a classificação por ano.
export const fiveStarClubs = fiveStarClubsSchema.parse({
  year: 2025,
  pathfinderClubs: 4_855,
  source: panelOnDecember2,
  explanation:
    "É um reconhecimento anual que avalia a organização do clube (secretaria e tesouraria) no sistema oficial da igreja. São 5 estrelas acima de 800 pontos.",
  rulesSource: officialPages.starRules,
});

// Campori sul-americano (o da Divisão Sul-Americana, DSA).
// NUNCA escrever que 120 mil já participaram: o VI Campori ainda não aconteceu, e 120 mil é
// previsão. O schema recusa público "informado" para evento depois da data da consulta.
//
// O número do V Campori ("quase 100 mil, somando as duas edições") vem da agência oficial em
// espanhol. A cobertura em português do mesmo Campori, para quem quiser ler mais:
// https://noticias.adventistas.org/pt/noticia/eventos/apos-cinco-anos-desbravadores-sul-americanos-voltam-a-lotar-arena-em-barretos/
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
          title: "Noticias Adventistas (agência oficial, em espanhol): V Campori Sul-Americano",
          url: "https://noticias.adventistas.org/es/noticia/eventos/mas-de-cuatro-mil-conquistadores-de-argentina-participaron-del-campori-sudamericano/",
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
          title: "Notícias Adventistas: VI Campori Sul-Americano será em 2027",
          url: "https://noticias.adventistas.org/pt/vi-campori-sul-americano-de-desbravadores-sera-em-2027/",
          consultedOn: "2026-12-01",
        },
      },
    },
  ],
});
