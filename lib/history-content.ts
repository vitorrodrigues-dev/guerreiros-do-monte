import { clubPortal, latestFiveStarYear } from "@/lib/club-facts";
import { historyContentSchema } from "@/lib/content-schemas";
import { camporiFacts } from "@/lib/movement-facts";
import { flagAndAnthem } from "@/lib/pathfinder-symbols";

// Linha do tempo de /historia (etapa 12): os marcos da seção "Linha do tempo" do CLAUDE.md,
// numa lista única, em ordem de data, com os Desbravadores e o clube.
//
// Um dado, um lugar: a bandeira (pathfinder-symbols.ts), o I Campori (movement-facts.ts), a
// fundação e o selo do clube (club-facts.ts) são lidos dos arquivos onde já estão.
// Por isso "Bergh" não se repete aqui: a grafia escolhida mora em pathfinder-symbols.ts.
//
// Regras do CLAUDE.md:
// - Nenhum nome de menor. Só entra nome de adulto com cargo público na igreja.
// - Em 1959, nunca "o primeiro": foram os primeiros clubes, em dois estados.
// - O site não anuncia o que o clube ainda não fez: marco só entra depois de acontecer.
//
// O schema confere: data que existe no calendário, ordem cronológica, o "Hoje" no fim,
// o ano do dateTime aparecendo no dateLabel e fonte em todo marco dos Desbravadores.
//
// [A CONFIRMAR] o que é "clube remanescente" no registro da uniformização de 2019
//   (pendência do CLAUDE.md; nada sobre isso aparece na tela).
// [A CONFIRMAR] fonte dos marcos de 2016, 2017 e 2019 do clube. O portal confirma só a data
//   da fundação; o resto veio do CLAUDE.md, sem documento apontado.
// [A CONFIRMAR] explicação curta de "Divisão Sul-Americana" e de "5 estrelas": nenhuma fonte
//   consultada define os dois termos.

// De onde vêm os marcos do movimento, menos a bandeira (que está na página de Símbolos).
// Cada marco foi conferido nesta página em 02/12/2026.
// [A CONFIRMAR] 1926: a página diz que quem criou o acampamento trabalhava em Michigan e que
//   ele foi no lago Town Line. Ela não diz em que estado fica o lago.
const originPage = {
  title: "Origem histórica – Desbravadores, portal adventistas.org",
  url: "https://www.adventistas.org/pt/desbravadores/origem-historica/",
  consultedOn: "2026-12-02",
};

const [firstCampori] = camporiFacts.editions;

export const historyContent = historyContentSchema.parse({
  intro: {
    label: "História",
    title: "Nossa história",
    lead: "Primeiro, como nasceram os Desbravadores. Depois, a partir de 2016, o caminho do Guerreiros do Monte, em Machado Mineiro.",
  },
  timeline: {
    title: "De 1926 até hoje",
    scopeLabels: {
      desbravadores: "Desbravadores",
      clube: "Guerreiros do Monte",
    },
    events: [
      {
        scope: "desbravadores",
        dateTime: "1926",
        dateLabel: "1926",
        text: "Primeiro acampamento de verão, em Michigan.",
        source: originPage,
      },
      {
        scope: "desbravadores",
        dateTime: flagAndAnthem.flag.designedIn,
        dateLabel: flagAndAnthem.flag.designedIn,
        text: `O ${flagAndAnthem.flag.designer} projeta a bandeira oficial dos Desbravadores.`,
        source: flagAndAnthem.source,
      },
      {
        scope: "desbravadores",
        dateTime: "1950",
        dateLabel: "1950",
        text: "O Clube de Desbravadores é oficializado no mundo inteiro pela Associação Geral da Igreja Adventista do Sétimo Dia.",
        source: originPage,
      },
      {
        scope: "desbravadores",
        dateTime: "1954",
        dateLabel: "1954",
        // A explicação de campori é a mesma de /sobre (lib/about-content.ts), encurtada.
        text: "Surge a ideia dos camporis, os grandes acampamentos que reúnem vários clubes.",
        source: originPage,
      },
      {
        scope: "desbravadores",
        dateTime: "1955-04-04",
        dateLabel: "4 de abril de 1955",
        text: "Primeiro clube sul-americano, na igreja de Miraflores, em Lima (Peru).",
        source: originPage,
      },
      {
        scope: "desbravadores",
        dateTime: "1959",
        dateLabel: "1959",
        text: "Os primeiros clubes do Brasil surgem em Santa Catarina e em São Paulo.",
        source: originPage,
      },
      {
        scope: "desbravadores",
        dateTime: "1961",
        dateLabel: "1961",
        text: "Ribeirão Preto recebe o lenço, as insígnias, o voto e a lei dos Desbravadores.",
        source: originPage,
      },
      {
        scope: "desbravadores",
        dateTime: firstCampori.startsOn,
        dateLabel: firstCampori.dateLabel,
        text: `I Campori da Divisão Sul-Americana, em ${firstCampori.place}.`,
        source: originPage,
      },
      {
        scope: "clube",
        dateTime: clubPortal.foundedOn,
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
        // "5 estrelas em 2025": é o que o portal oficial afirma (lib/club-facts.ts). Sem o
        // ano, "hoje 5 estrelas" afirmaria um resultado de 2026 que ninguém publicou.
        scope: "clube",
        dateLabel: "Hoje",
        text: `Clube 5 estrelas em ${latestFiveStarYear} na Associação Mineira Leste.`,
        source: clubPortal.source,
      },
    ],
    sourcesTitle: "De onde vêm estes marcos",
  },
});
