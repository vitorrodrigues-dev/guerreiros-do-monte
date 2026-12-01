import { latestFiveStarYear, meetingSchedule } from "@/lib/club-facts";
import { aboutContentSchema } from "@/lib/content-schemas";

// Textos de /sobre. Formato em lib/content-schemas.ts; o parse quebra o build se algo
// estiver fora do formato.
//
// Só fatos que o CLAUDE.md afirma. Para explicar os Desbravadores, os textos já aprovados
// na Home (tripé, classes, especialidades) e os marcos de 1950 e 1959 da linha do tempo.
// As classes vêm de lib/home-content.ts (a página reutiliza a seção da Home).
//
// Fica de fora até a diretoria confirmar (só em comentário, nunca na tela):
// O link da página do próprio clube no portal já existe (clubPortal, em lib/club-facts.ts,
// etapa 9) e entra nesta página na etapa 11, junto com o selo de 5 estrelas de 2025.
// [A CONFIRMAR] o que significa ser um clube "5 estrelas" (critérios da AML).
// [A CONFIRMAR] nome por extenso do "SGC". O CLAUDE.md diz que o cadastro está atualizado
//   no SGC e no clubes.adventistas.org; a sigla só entra na tela quando puder ser explicada.
// [A CONFIRMAR] endereço do ponto de encontro das reuniões.
// [A CONFIRMAR] se as reuniões param em férias e feriados (por isso "aos domingos", e não
//   "todo domingo").
export const aboutContent = aboutContentSchema.parse({
  intro: {
    label: "Sobre o clube",
    title: "Quem somos",
    // "Para quem tem", e não "adolescentes": aos 10 e 11 anos a pessoa ainda é criança (ECA).
    lead: "O Guerreiros do Monte é um Clube de Desbravadores de Machado Mineiro, distrito de Águas Vermelhas (MG), para quem tem de 10 a 15 anos.",
  },
  club: {
    label: "O clube",
    title: "Guerreiros do Monte",
    paragraphs: [
      "O clube foi fundado em 27 de fevereiro de 2016, na Igreja Adventista do Sétimo Dia de Machado Mineiro, e faz parte da Associação Mineira Leste.",
      // Dia e horário: lib/club-facts.ts.
      `As reuniões são ${meetingSchedule.dayInSentence}, das ${meetingSchedule.start.label} às ${meetingSchedule.end.label}.`,
    ],
    historyLinkText: "Veja a história do clube",
    // O ano vem do portal oficial (lib/club-facts.ts): "Este Clube foi 05 Estrelas em: 2025".
    sealCaption: `Clube 5 estrelas em ${latestFiveStarYear} na Associação Mineira Leste, com cadastro atualizado.`,
    // Foto de grupo em uniforme de gala (manifest). Já é 4:3: aparece inteira.
    photo: { slug: "grupo-gala-salao", framing: "original" },
  },
  pathfinders: {
    label: "Desbravadores",
    title: "O que são os Desbravadores",
    paragraphs: [
      "O Clube de Desbravadores foi oficializado mundialmente em 1950, pela Associação Geral. No Brasil, os primeiros clubes surgiram em 1959, em Santa Catarina e em São Paulo.",
      "Desbravador cresce em três frentes: no corpo, na mente e na fé.",
    ],
  },
});
