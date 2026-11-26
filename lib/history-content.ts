import { historyContentSchema } from "@/lib/content-schemas";

// Linha do tempo de /historia: só os marcos da seção "Linha do tempo" do CLAUDE.md,
// numa lista única que intercala os Desbravadores e o clube.
//
// Regras do CLAUDE.md:
// - Nenhum nome de menor. Só entra nome de adulto com cargo público na igreja.
// - Em 1959, nunca "o primeiro": foram os primeiros clubes, em dois estados.
//
// O schema confere: data que existe no calendário, ordem cronológica, o "Hoje" no fim
// e o ano do dateTime aparecendo no dateLabel.
//
// [A CONFIRMAR] o que é "clube remanescente" no registro da uniformização de 2019
//   (pendência do CLAUDE.md; nada sobre isso aparece na tela).
export const historyContent = historyContentSchema.parse({
  intro: {
    label: "História",
    title: "Nossa história",
    lead: "Os marcos dos Desbravadores no mundo, intercalados com os do Guerreiros do Monte, em Machado Mineiro.",
  },
  timeline: {
    title: "De 1950 até hoje",
    scopeLabels: {
      desbravadores: "Desbravadores",
      clube: "Guerreiros do Monte",
    },
    events: [
      {
        scope: "desbravadores",
        dateTime: "1950",
        dateLabel: "1950",
        text: "O Clube de Desbravadores é oficializado mundialmente pela Associação Geral.",
      },
      {
        scope: "desbravadores",
        dateTime: "1955-04-04",
        dateLabel: "4 de abril de 1955",
        text: "Primeiro clube sul-americano, na igreja de Miraflores, em Lima (Peru).",
      },
      {
        scope: "desbravadores",
        dateTime: "1959",
        dateLabel: "1959",
        text: "Os primeiros clubes do Brasil surgem em Santa Catarina e em São Paulo.",
      },
      {
        scope: "clube",
        dateTime: "2016-02-27",
        dateLabel: "27 de fevereiro de 2016",
        text: "Fundação dos Guerreiros do Monte na Igreja Adventista do Sétimo Dia de Machado Mineiro, com apoio inicial do Clube Anjos da Fronteira, de Divisa Alegre.",
      },
      {
        scope: "clube",
        dateTime: "2017-01",
        dateLabel: "Janeiro de 2017",
        text: "O clube retoma as atividades, com apoio dos Calebes de Lenço.",
      },
      {
        scope: "clube",
        dateTime: "2019-06-29",
        dateLabel: "29 de junho de 2019",
        text: "Primeira uniformização, com batismo de desbravadores e presença do Clube Anjos da Fronteira e do pastor departamental de Desbravadores da Associação Mineira Leste, Agton Alves.",
      },
      {
        // Sem dateTime: "Hoje" não é uma data, então a página não usa <time> aqui.
        scope: "clube",
        dateLabel: "Hoje",
        text: "Clube 5 estrelas na Associação Mineira Leste.",
      },
    ],
  },
});
