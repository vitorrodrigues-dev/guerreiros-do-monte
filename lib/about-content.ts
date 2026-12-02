import { clubPortal, latestFiveStarYear, meetingSchedule } from "@/lib/club-facts";
import { aboutContentSchema } from "@/lib/content-schemas";
import { formatInteger, formatShortDate } from "@/lib/format";
import { camporiFacts, fiveStarClubs, movementScale } from "@/lib/movement-facts";
import { officialPages } from "@/lib/official-pages";
import { flagAndAnthem } from "@/lib/pathfinder-symbols";

// Textos de /sobre, "o que é ser Desbravador" (etapa 11). Formato em lib/content-schemas.ts;
// o parse quebra o build se algo estiver fora do formato.
//
// A Home provoca, o Sobre aprofunda: nenhum componente de conteúdo aparece nas duas páginas.
// Os FATOS (datas, números, textos oficiais) vêm dos arquivos de dados e entram aqui por
// template string, para cada fato existir num lugar só:
// - o clube no portal: lib/club-facts.ts;
// - escala do movimento e Campori: lib/movement-facts.ts;
// - ideais, emblema, bandeira, hino e lenço: lib/pathfinder-symbols.ts;
// - casos de impacto: lib/impact-cases.ts;
// - classes e cores: lib/home-content.ts.
//
// Fica de fora até a diretoria confirmar (só em comentário, nunca na tela):
// "5 estrelas": explicado em fiveStarClubs (lib/movement-facts.ts), com as regras do portal.
// SGC: Sistema de Gerenciamento de Clubes (página de regras do portal). A tela diz "sistema
//   oficial da igreja", sem a sigla.
// [A CONFIRMAR] endereço do ponto de encontro das reuniões (o portal mostra o da igreja, mas
//   ele só entra depois que a diretoria confirmar).
// [A CONFIRMAR] se as reuniões param em férias e feriados (por isso "aos domingos", e não
//   "todo domingo").

const consultedOn = formatShortDate(movementScale.source.consultedOn);
const [firstCampori, fifthCampori, sixthCampori] = camporiFacts.editions;

export const aboutContent = aboutContentSchema.parse({
  intro: {
    label: "Sobre",
    title: "O que é ser Desbravador",
    // "Para quem tem", e não "adolescentes": aos 10 e 11 anos a pessoa ainda é criança (ECA).
    lead: "O Guerreiros do Monte é um Clube de Desbravadores de Machado Mineiro, distrito de Águas Vermelhas (MG), para quem tem de 10 a 15 anos. Aqui está o que isso quer dizer: o movimento, os ideais, os símbolos e o que os desbravadores fazem por aí.",
  },
  contentsTitle: "Nesta página",

  club: {
    label: "O clube",
    title: "Guerreiros do Monte",
    paragraphs: [
      "O clube foi fundado em 27 de fevereiro de 2016, na Igreja Adventista do Sétimo Dia de Machado Mineiro, e faz parte da Associação Mineira Leste.",
      // Dia e horário: lib/club-facts.ts.
      `As reuniões são ${meetingSchedule.dayInSentence}, das ${meetingSchedule.start.label} às ${meetingSchedule.end.label}.`,
      // Contagem do portal, com a data da consulta (número de fonte externa).
      `No portal oficial dos clubes, em ${formatShortDate(clubPortal.source.consultedOn)}, o clube tinha ${clubPortal.headcount.members} membros e ${clubPortal.headcount.leadership} pessoas na diretoria.`,
    ],
    historyLinkText: "Veja a história do clube",
    portalLinkText: "Ver o clube no portal oficial",
    // O ano vem do portal oficial (lib/club-facts.ts): "Este Clube foi 05 Estrelas em: 2025".
    sealCaption: `Clube 5 estrelas em ${latestFiveStarYear} na Associação Mineira Leste, com cadastro atualizado. ${fiveStarClubs.explanation}`,
    sealLinkText: `Ver as regras no portal (consulta em ${formatShortDate(fiveStarClubs.rulesSource.consultedOn)})`,
    // Foto de grupo em uniforme de gala (manifest). Já é 4:3: aparece inteira.
    photo: { slug: "grupo-gala-salao", framing: "original" },
  },

  movement: {
    label: "O movimento",
    title: "O que é o Clube de Desbravadores",
    paragraphs: [
      "É um movimento ligado à Igreja Adventista do Sétimo Dia, para quem tem de 10 a 15 anos. Foi oficializado no mundo inteiro em 1950, pela Associação Geral. No Brasil, os primeiros clubes surgiram em 1959, em Santa Catarina e em São Paulo.",
      "Cada clube é local, como o Guerreiros do Monte. Somados, os clubes dão os números abaixo.",
    ],
    scaleTitle: "Em números",
    // O painel muda todo dia: por isso a data da consulta vai junto.
    scaleNote: `Dados do painel oficial dos Clubes de Desbravadores, consultados em ${consultedOn}.`,
    scaleLinkText: "Ver o painel oficial",
    // "Especialidades registradas na DSA", no painel. DSA = Divisão Sul-Americana.
    honorsRegisteredLabel: "Especialidades registradas na América do Sul",
    // Multidão de lenço amarelo numa plenária (foto de grupo, sem nenhum rosto em destaque).
    // Sem legenda de evento: a foto ilustra a escala do movimento.
    photo: { slug: "plenaria-noturna-campori-2024", framing: "original" },
    campori: {
      title: "Campori",
      // Regra do Vitor: o site não anuncia o que o clube ainda não fez. O Campori entra como
      // parte do movimento, com as edições passadas e a previsão de 2027 atribuída à fonte.
      // NADA aqui pode dizer ou dar a entender que o Guerreiros do Monte estará lá.
      // E nunca escrever que 120 mil já participaram: é previsão (o schema também confere).
      paragraphs: [
        `É o grande acampamento do movimento na América do Sul, com clubes de vários países, e acontece a cada ${camporiFacts.intervalYears} anos. O primeiro foi em ${firstCampori.place}, de ${firstCampori.dateLabel}.`,
        `O V Campori, em ${fifthCampori.place}, em ${fifthCampori.dateLabel}, reuniu ${fifthCampori.attendance?.label}, segundo a agência oficial de notícias.`,
        `O VI Campori, “${sixthCampori.name}”, está marcado para ${sixthCampori.dateLabel}, também em ${sixthCampori.place}. A agência oficial fala em ${sixthCampori.attendance?.label}.`,
      ],
    },
  },

  ideals: {
    label: "Ideais",
    title: "Os seis ideais",
    paragraphs: [
      "São seis, e o texto de cada um é oficial: está aqui exatamente como na página de Símbolos dos Desbravadores, sem mudar uma palavra.",
    ],
    sourceLinkText: "Ver os ideais na página oficial de Símbolos",
    purposeLinkText: "Ver o Manual Administrativo e a errata",
  },

  emblem: {
    label: "Emblema",
    title: "O emblema, parte por parte",
    paragraphs: [
      "O triângulo invertido é o símbolo oficial do Clube de Desbravadores no mundo inteiro. Cada parte dele tem um significado, explicado na página oficial de Símbolos.",
    ],
    // Brasão do clube estampado em tecido, ao lado do emblema oficial bordado. Sem pessoas.
    photo: { slug: "brasao-clube-e-emblema-oficial", framing: "original" },
    shapesTitle: "As formas",
    colorsTitle: "As cores",
    sourceLinkText: "Ver os significados na página oficial de Símbolos",
  },

  scarf: {
    label: "Lenço",
    title: "O lenço amarelo",
    paragraphs: [
      "Abaixo, o que se pode afirmar como prática do movimento. Medidas, tecido e detalhes do bordado estão no Regulamento de Uniformes da Divisão Sul-Americana, que estava fora do ar em 1º/12/2026; por isso não aparecem aqui.",
    ],
    practicesTitle: "O que todo lenço tem",
    leaderTitle: "O lenço de líder",
    // [A CONFIRMAR] foto do lenço, que o clube vai tirar (só o objeto, sem ninguém). Quando ela
    // chegar: entrar em scripts/gallery-photos.json com pageOnly e um slug sem nome de ninguém,
    // rodar npm run fotos e preencher aqui: photo: { slug: "...", framing: "original" }.
    // Por ora ela aparece embaixo do esquema do lenço; se fica ao lado do desenho ou no lugar
    // dele, decide-se quando a foto existir.
  },

  flags: {
    label: "Bandeira e bandeirim",
    title: "Do movimento à unidade",
    // Bandeira: página oficial de Símbolos ("Cada cor da bandeira representa uma
    // característica dos Desbravadores", remetendo às cores do emblema). Sem medidas: estão
    // no Regulamento de Uniformes, fora do ar em 01/12/2026.
    paragraphs: [
      `A bandeira oficial dos Desbravadores foi projetada em ${flagAndAnthem.flag.designedIn} pelo ${flagAndAnthem.flag.designer}. Cada cor dela representa uma característica dos Desbravadores, com os mesmos significados das cores do emblema.`,
    ],
    // O esquema mostra a ORGANIZAÇÃO, não o desenho de nenhuma bandeira: o desenho e as medidas
    // da bandeira oficial estão no Regulamento de Uniformes, fora do ar em 01/12/2026.
    scheme: [
      {
        label: "Movimento",
        title: "Clube de Desbravadores",
        detail: `Bandeira oficial, projetada em ${flagAndAnthem.flag.designedIn} pelo ${flagAndAnthem.flag.designer}.`,
      },
      {
        arrowLabel: "reúne os clubes",
        label: "Clube",
        title: "Guerreiros do Monte",
        detail: "Um dos clubes da Associação Mineira Leste.",
      },
      {
        arrowLabel: "se divide em",
        label: "Unidades",
        title: "Cada unidade tem",
        traits: ["Nome", "Bandeirim, a bandeira da unidade", "Grito"],
      },
    ],
    // Uma unidade do clube em uniforme de gala, com as faixas de especialidades (foto de grupo).
    photo: { slug: "unidade-moria", framing: "original" },
  },

  impact: {
    label: "Impacto",
    title: "O barulho que os desbravadores fazem",
    paragraphs: ["Clube de Desbravadores também é serviço. Alguns casos que viraram notícia:"],
    linkText: "Ler a notícia",
  },

  anthem: {
    label: "Hino",
    title: "O hino dos Desbravadores",
    // História: página oficial de Símbolos. A LETRA NÃO ENTRA, nem um trecho: a partitura
    // declara detentor de direitos. Só o link da página oficial.
    paragraphs: [
      `Em ${flagAndAnthem.anthem.writtenInLabel}, o ${flagAndAnthem.anthem.author} dirigia pensando num cântico para os Desbravadores. Parou o carro para escrever a letra e foi pensando na melodia pelo caminho, mesmo sem ser músico.`,
      `A comissão de música dos Arautos do Rei aprovou o hino sem nenhuma alteração, e ele foi oficializado em ${flagAndAnthem.anthem.officializedIn}.`,
    ],
    link: {
      text: "Ler a letra na página oficial de Símbolos",
      url: officialPages.symbols.url,
    },
  },

  classes: {
    label: "Classes",
    title: "De Amigo a Guia",
    paragraphs: [
      "Cada idade tem a sua classe, com um caderno de requisitos, e cada classe tem uma cor. São as tarjas dessas classes que aparecem no lenço de líder.",
    ],
    // Fonte das idades e das cores: página "Classes" dos Desbravadores (ver lib/home-content.ts).
    link: {
      text: "Ver as classes na página oficial",
      url: officialPages.classes.url,
    },
  },
});

// Números da escala, já formatados para a tela ("1.644.417").
export const movementScaleRows = movementScale.counts.map((count) => ({
  scope: count.scope,
  pathfinders: formatInteger(count.pathfinders),
  clubs: formatInteger(count.clubs),
}));
export const honorsRegisteredInSouthAmerica = formatInteger(movementScale.honorsRegisteredInSouthAmerica);
