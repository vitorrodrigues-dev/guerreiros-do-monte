import { meetingScheduleSchema } from "@/lib/content-schemas";

// Dia e horário das reuniões (CLAUDE.md: domingos, das 8h30 às 11h).
// É o ÚNICO lugar para trocar o horário: a ficha da Home (club-facts-section.tsx), o texto
// de /sobre (lib/about-content.ts) e a ficha de /participe leem daqui.
// Dois textos da Home são frases do mockup aprovado e citam "todo domingo" por extenso:
// o h2 da ficha (club-facts-section.tsx) e o texto do hero (home-hero.tsx). Se o DIA mudar,
// eles também mudam (o README explica).
//
// [A CONFIRMAR] se as reuniões param em férias e feriados.
export const meetingSchedule = meetingScheduleSchema.parse({
  dayLabel: "Domingos",
  dayInSentence: "aos domingos",
  start: { dateTime: "08:30", label: "8h30" },
  end: { dateTime: "11:00", label: "11h" },
});
