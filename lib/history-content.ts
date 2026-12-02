import { clubPortal, latestFiveStarYear } from "@/lib/club-facts";
import { historyContentSchema } from "@/lib/content-schemas";
import { formatInteger, formatShortDate } from "@/lib/format";
import { camporiFacts, fiveStarClubs, southAmericanDivision } from "@/lib/movement-facts";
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
//
// Decidido pelo Vitor em 02/12/2026:
// - 2016, 2017 e 2019 vêm do registro do próprio clube (clubRecord, no fim do arquivo);
// - "5 estrelas": o site diz que é anual e quantos clubes têm, sem explicar o critério.

// De onde vêm os marcos do movimento, menos a bandeira (que está na página de Símbolos).
// Cada marco foi conferido nesta página em 02/12/2026.
const originPage = {
  title: "Origem histórica – Desbravadores, portal adventistas.org",
  url: "https://www.adventistas.org/pt/desbravadores/origem-historica/",
  consultedOn: "2026-12-02",
};

// 1926: a página "Origem histórica" cita o lago Town Line, mas não diz o estado. Esta diz:
// "Townline Lake near Lakeview, Michigan" (conferida em 02/12/2026).
const firstCampArticle = {
  title: "Revista Outlook, em inglês: Pueblo Mountain Park, Colorado, in Adventist History",
  url: "https://outlookmag.org/pueblo-mountain-park-colorado-in-adventist-history/",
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
        text: "Primeiro acampamento de verão, no Lago Town Line, em Michigan.",
        sources: [originPage, firstCampArticle],
      },
      {
        scope: "desbravadores",
        dateTime: flagAndAnthem.flag.designedIn,
        dateLabel: flagAndAnthem.flag.designedIn,
        text: `O ${flagAndAnthem.flag.designer} projeta a bandeira oficial dos Desbravadores.`,
        sources: [flagAndAnthem.source],
      },
      {
        scope: "desbravadores",
        dateTime: "1950",
        dateLabel: "1950",
        text: "O Clube de Desbravadores é oficializado no mundo inteiro pela Associação Geral da Igreja Adventista do Sétimo Dia.",
        sources: [originPage],
      },
      {
        scope: "desbravadores",
        dateTime: "1954",
        dateLabel: "1954",
        // A explicação de campori é a mesma de /sobre (lib/about-content.ts), encurtada.
        text: "Surge a ideia dos camporis, os grandes acampamentos que reúnem vários clubes.",
        sources: [originPage],
      },
      {
        scope: "desbravadores",
        dateTime: "1955-04-04",
        dateLabel: "4 de abril de 1955",
        text: "Primeiro clube sul-americano, na igreja de Miraflores, em Lima (Peru).",
        sources: [originPage],
      },
      {
        scope: "desbravadores",
        dateTime: "1959",
        dateLabel: "1959",
        text: "Os primeiros clubes do Brasil surgem em Santa Catarina e em São Paulo.",
        sources: [originPage],
      },
      {
        scope: "desbravadores",
        dateTime: "1961",
        dateLabel: "1961",
        text: "Ribeirão Preto recebe o lenço, as insígnias, o voto e a lei dos Desbravadores.",
        sources: [originPage],
      },
      {
        scope: "desbravadores",
        dateTime: firstCampori.startsOn,
        dateLabel: firstCampori.dateLabel,
        text: `I Campori da Divisão Sul-Americana, ${southAmericanDivision.explanation}. Foi em ${firstCampori.place}.`,
        sources: [originPage, southAmericanDivision.source],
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
        // Número de fonte externa: sempre com a data da consulta.
        text: `Clube 5 estrelas em ${latestFiveStarYear} na Associação Mineira Leste. O reconhecimento é anual. O painel oficial registra ${formatInteger(fiveStarClubs.pathfinderClubs)} clubes de desbravadores nessa condição em ${fiveStarClubs.year} (consulta em ${formatShortDate(fiveStarClubs.source.consultedOn)}).`,
        sources: [clubPortal.source, fiveStarClubs.source],
      },
    ],
    sourcesTitle: "De onde vêm estes marcos",
    clubRecord: {
      title: "Registro do próprio clube",
      note: "A data da fundação, em 2016, também está no portal oficial.",
    },
  },
});
