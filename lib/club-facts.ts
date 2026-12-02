import { clubFeesSchema, clubPortalSchema, clubProfilesSchema, meetingScheduleSchema } from "@/lib/content-schemas";

// Dia e horário das reuniões (CLAUDE.md: domingos, das 8h30 às 11h).
// É o ÚNICO lugar para trocar o horário: a ficha da Home (club-facts-section.tsx), o texto
// de /sobre (lib/about-content.ts) e a ficha de /participe leem daqui.
// Dois textos da Home citam "todo domingo" por extenso: o h2 da ficha (club-facts-section.tsx,
// frase do mockup aprovado) e o parágrafo do hero (lib/home-content.ts, texto escolhido pelo
// Vitor). Se o DIA mudar, os dois também mudam (o README explica).
//
// [A CONFIRMAR] se as reuniões param em férias e feriados.
export const meetingSchedule = meetingScheduleSchema.parse({
  dayLabel: "Domingos",
  dayInSentence: "aos domingos",
  start: { dateTime: "08:30", label: "8h30" },
  end: { dateTime: "11:00", label: "11h" },
});

// O clube no portal oficial dos clubes (etapa 9). Consulta de 01/12/2026.
// Resolve a pendência do CLAUDE.md sobre a página do clube no portal: o link entra em /sobre
// (etapa 11) e já está no sameAs do JSON-LD (lib/seo.ts).
// No portal, a reunião principal é "domingo, 08:30": bate com meetingSchedule acima.
//
// [A CONFIRMAR] endereço da igreja. O portal mostra o endereço, mas ele só entra no site
// depois que a diretoria confirmar (revisão de conteúdo). Por isso ele não está aqui.
export const clubPortal = clubPortalSchema.parse({
  source: {
    title: "Guerreiros do Monte no portal oficial dos Clubes de Desbravadores",
    url: "https://clubes.adventistas.org/br/aml/23335/guerreiros-do-monte/",
    consultedOn: "2026-12-01",
  },
  foundedOn: "2016-02-27",
  association: "Associação Mineira Leste",
  pathfinderRegion: 11,
  fiveStarYears: [2025],
  headcount: { members: 29, leadership: 22, total: 51 },
});

// Quanto o clube cobra (etapa 13). Usado no FAQ de /participe.
// [A CONFIRMAR] valor da mensalidade, com a diretoria. Para publicar, troque null pelo texto
//   que deve aparecer, como "R$ 00 por mês". Com null, o FAQ diz que a diretoria informa.
export const clubFees = clubFeesSchema.parse({
  monthlyLabel: null,
});

// Perfis do clube em outros sites. Instagram confirmado pelo Vitor em 02/12/2026.
export const clubProfiles = clubProfilesSchema.parse({
  instagram: "https://www.instagram.com/guerreirosdomontedbv/",
});

// Ano mais recente em que o clube foi 5 estrelas (o selo mostra este ano).
export const latestFiveStarYear = clubPortal.fiveStarYears[clubPortal.fiveStarYears.length - 1];
