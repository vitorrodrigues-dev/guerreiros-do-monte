import * as z from "zod";

// Formato de todo o conteúdo do site (etapa 4). Aqui só tem a "forma" dos dados;
// os textos ficam nos arquivos lib/*-content.ts, que passam cada dado por schema.parse().
//
// Por que zod, se já existe TypeScript?
// - O TypeScript confere tipos (string, number), mas não confere valores: para ele,
//   "2016-02-30" é uma string como outra qualquer.
// - O zod confere valores quando o código roda. Como o site é estático, isso acontece
//   no build: um dado inválido gera um ZodError e o `next build` falha antes de publicar.
// - Os tipos usados pelos componentes saem daqui com z.infer, então schema e tipo nunca
//   ficam diferentes um do outro.
//
// z.strictObject, e não z.object: o z.object apaga em silêncio as chaves que não conhece.
// Com ele, um erro de digitação num campo opcional ("dateTme" no lugar de "dateTime")
// passaria no build e a data sumiria da página. O strictObject recusa a chave desconhecida.

// ---------- peças comuns ----------

// Texto que aparece na tela: nunca vazio nem só com espaços.
// .trim() tira os espaços das pontas antes de medir.
const displayText = z.string().trim().min(1);

// Rótulo curto em estêncil (label-stencil). A regra do ember (CLAUDE.md) só permite
// rótulos curtos, então o limite fica no próprio formato.
const shortLabel = displayText.max(40);

// Topo das páginas internas (components/page-intro.tsx): rótulo, h1 e texto de abertura.
const pageIntroSchema = z.strictObject({
  label: shortLabel,
  title: displayText,
  lead: displayText,
});
export type PageIntroContent = z.infer<typeof pageIntroSchema>;

// Horário no formato de <time dateTime>, só horas e minutos: "08:30".
const clockTime = z.iso.time({ precision: -1 });

// Link externo: só https.
const httpsUrl = z.url({ protocol: /^https$/ });

// ---------- Home (lib/home-content.ts) ----------

// Nomes dos ícones desenhados em components/home/home-icons.tsx.
const homeIconNameSchema = z.enum([
  "mountain-flag",
  "compass-rose",
  "flame",
  "knot",
  "first-aid",
  "tent",
  "compass",
  "moon-star",
  "monitor",
]);
export type HomeIconName = z.infer<typeof homeIconNameSchema>;

// As três frentes do tripé. As tags das atividades só aceitam esses valores.
const pillarNameSchema = z.enum(["Físico", "Mental", "Espiritual"]);

export const tripodPillarsSchema = z
  .array(
    z.strictObject({
      number: z.string().regex(/^\d{2}$/, "use dois dígitos, como 01"),
      name: pillarNameSchema,
      icon: homeIconNameSchema,
      description: displayText,
    }),
  )
  .length(3);

// Classes regulares, de Amigo a Guia: seis, cada uma com uma idade de 10 a 15
// (a faixa do clube, no CLAUDE.md).
export const pathfinderClassesSchema = z
  .array(
    z.strictObject({
      name: displayText,
      age: z.int().min(10).max(15),
    }),
  )
  .length(6);

export const featuredHonorsSchema = z
  .array(
    z.strictObject({
      name: displayText,
      icon: homeIconNameSchema,
    }),
  )
  .min(1);

export const clubActivitiesSchema = z
  .array(
    z.strictObject({
      title: displayText,
      pillars: z.array(pillarNameSchema).min(1),
      photoCaption: displayText,
      description: displayText,
    }),
  )
  .min(1);

// ---------- /sobre (lib/about-content.ts) ----------

// Uma seção de texto: rótulo, h2 e parágrafos.
const textSectionSchema = z.strictObject({
  label: shortLabel,
  title: displayText,
  paragraphs: z.array(displayText).min(1),
});

export const aboutContentSchema = z.strictObject({
  intro: pageIntroSchema,
  club: textSectionSchema.extend({
    historyLinkText: displayText,
    sealCaption: displayText,
  }),
  pathfinders: textSectionSchema,
});

// ---------- /historia (lib/history-content.ts) ----------

// Data de máquina para <time dateTime>. O HTML aceita ano ("1950"), ano e mês
// ("2017-01") ou data completa ("2016-02-27"). z.iso.date() confere se o dia existe:
// recusa "2016-02-30".
const timelineDateTime = z.union([
  z.iso.date(),
  z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "ano e mês, como 2017-01"),
  z.string().regex(/^\d{4}$/, "só o ano, como 1950"),
]);

const timelineEventSchema = z
  .strictObject({
    // "desbravadores": marco dos Desbravadores no mundo. "clube": marco do Guerreiros do Monte.
    scope: z.enum(["desbravadores", "clube"]),
    // Opcional só para o "Hoje", que não tem uma data para a máquina ler.
    dateTime: timelineDateTime.optional(),
    // O que aparece na tela: "27 de fevereiro de 2016", "Hoje".
    dateLabel: displayText,
    text: displayText,
  })
  // Os dois campos de data têm de concordar: o ano de dateTime aparece no dateLabel.
  .refine((event) => event.dateTime === undefined || event.dateLabel.includes(event.dateTime.slice(0, 4)), {
    message: "dateLabel precisa mostrar o mesmo ano de dateTime",
    path: ["dateLabel"],
  });
export type TimelineEvent = z.infer<typeof timelineEventSchema>;

// Ordem cronológica, com os marcos sem data (o "Hoje") no fim.
// Datas ISO podem ser comparadas como texto: "1959" < "2016-02-27" < "2017-01".
function isChronological(events: TimelineEvent[]) {
  let previousDateTime = "";
  let passedUndatedEvent = false;

  for (const event of events) {
    if (event.dateTime === undefined) {
      passedUndatedEvent = true;
      continue;
    }
    // Um marco com data depois do "Hoje", ou uma data que volta no tempo.
    if (passedUndatedEvent || event.dateTime < previousDateTime) {
      return false;
    }
    previousDateTime = event.dateTime;
  }
  return true;
}

export const historyContentSchema = z.strictObject({
  intro: pageIntroSchema,
  timeline: z.strictObject({
    title: displayText,
    // Rótulo de texto de cada tipo de marco: a diferença não fica só na cor.
    scopeLabels: z.strictObject({
      desbravadores: shortLabel,
      clube: shortLabel,
    }),
    events: z.array(timelineEventSchema).min(1).refine(isChronological, {
      message: "os marcos precisam estar em ordem cronológica, com o 'Hoje' no fim",
    }),
  }),
});

// ---------- /participe (lib/participate-content.ts) ----------

// Pergunta e resposta do FAQ. Só entra aqui pergunta COM resposta.
const faqItemSchema = z.strictObject({
  question: displayText.endsWith("?"),
  answer: z.array(displayText).min(1),
});

export const participateContentSchema = z.strictObject({
  intro: pageIntroSchema,
  basics: z.strictObject({
    label: shortLabel,
    title: displayText,
    age: z.strictObject({ term: shortLabel, text: displayText }),
    meetings: z.strictObject({
      term: shortLabel,
      dayText: displayText,
      start: z.strictObject({ dateTime: clockTime, label: displayText }),
      end: z.strictObject({ dateTime: clockTime, label: displayText }),
    }),
    locality: z.strictObject({
      term: shortLabel,
      text: displayText,
      mapLinkText: displayText,
      mapUrl: httpsUrl,
    }),
    otherCityQuestion: displayText,
    findAClubLinkText: displayText,
  }),
  faq: z.strictObject({
    label: shortLabel,
    title: displayText,
    items: z.array(faqItemSchema).min(1),
  }),
  contact: z.strictObject({
    title: displayText,
    text: displayText,
  }),
});
