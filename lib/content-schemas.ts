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

// ---------- Horário das reuniões (lib/club-facts.ts) ----------

// Um lugar só para o dia e o horário: a ficha da Home, /sobre e /participe leem daqui.
export const meetingScheduleSchema = z
  .strictObject({
    // Como aparece sozinho, na ficha: "Domingos".
    dayLabel: displayText,
    // Como aparece no meio de uma frase: "aos domingos".
    dayInSentence: displayText,
    // dateTime vai no <time> (para a máquina); label é o que aparece na tela.
    start: z.strictObject({ dateTime: clockTime, label: displayText }),
    end: z.strictObject({ dateTime: clockTime, label: displayText }),
  })
  // "08:30" < "11:00" funciona como texto porque os dois têm o mesmo formato HH:MM.
  .refine((schedule) => schedule.start.dateTime < schedule.end.dateTime, {
    message: "o fim da reunião precisa ser depois do começo",
    path: ["end"],
  });

// ---------- Fotos (public/galeria/manifest.json, gerado por scripts/otimizar-fotos.mjs) ----------

// slug: vira nome de arquivo e URL ("acampamento-2025-480.avif"). Só letras minúsculas sem
// acento, números e hífen entre palavras. Sem "/", "." nem espaço: não sai da pasta e não
// precisa de escape em URL. O script confere o mesmo formato na entrada.
export const photoSlugSchema = z
  .string()
  .max(60)
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "só letras minúsculas sem acento, números e hífen entre palavras");

// Maior largura que o script gera (CLAUDE.md: 480, 960 e 1600, sem ampliar a original).
const largestPhotoWidth = 1600;
const photoWidth = z.int().min(1).max(largestPhotoWidth);

// No máximo 24 fotos na /galeria (CLAUDE.md). Sem mínimo: pode ter menos de 12.
const maxGalleryPhotos = 24;

// Miniatura borrada embutida como texto. Só base64 (letras, números, "+", "/" e "=" no fim):
// sem aspas nem parênteses, então ela entra com segurança no url("...") do CSS.
// O limite de tamanho impede embutir uma foto inteira no HTML por engano.
const blurDataUrl = z
  .string()
  .max(4000)
  .regex(/^data:image\/(webp|avif|png|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/, "data URL de imagem em base64");

// true se cada número for maior que o anterior (larguras em ordem, sem repetir).
function isStrictlyAscending(numbers: number[]) {
  return numbers.every((value, index) => index === 0 || value > numbers[index - 1]);
}

const manifestPhotoSchema = z
  .strictObject({
    slug: photoSlugSchema,
    // O alt descreve a cena, sem nome de ninguém (CLAUDE.md).
    alt: displayText.max(200),
    // Medidas da maior versão gerada.
    width: photoWidth,
    height: z.int().min(1).max(4000),
    // Larguras que existem de verdade em public/galeria/ (de 1 a 3, em ordem crescente).
    widths: z.array(photoWidth).min(1).max(3),
    blurDataUrl,
    // true: foto usada só numa página (ex.: /participe), fora da /galeria.
    pageOnly: z.boolean(),
  })
  .refine((photo) => isStrictlyAscending(photo.widths), {
    message: "widths precisa estar em ordem crescente, sem repetir",
    path: ["widths"],
  })
  .refine((photo) => photo.widths.at(-1) === photo.width, {
    message: "width precisa ser a maior largura de widths",
    path: ["width"],
  });
export type ManifestPhoto = z.infer<typeof manifestPhotoSchema>;

export const photoManifestSchema = z
  .array(manifestPhotoSchema)
  .refine((photos) => new Set(photos.map((photo) => photo.slug)).size === photos.length, {
    message: "slug repetido no manifest",
  })
  .refine((photos) => photos.filter((photo) => !photo.pageOnly).length <= maxGalleryPhotos, {
    message: `no máximo ${maxGalleryPhotos} fotos na galeria`,
  });

// Posição do recorte (CSS object-position), em %: "horizontal vertical", como "50% 66%".
// Não é "o ponto que fica no centro". Na vertical: 0% encosta o topo da foto no topo da
// moldura (mostra a parte de cima), 100% encosta a base na base (mostra a parte de baixo) e
// 50% centraliza. Ex.: numa foto 2:3 recortada em 4:3, "50% 66%" mostra de 33% a 83% da altura.
const objectPosition = z.string().regex(/^\d{1,3}% \d{1,3}%$/, 'use "X% Y%", como "50% 66%"');

// Foto citada por uma página (polaroides da Home, /sobre e /participe).
// - "4:3": recorte 4:3, posicionado por focus. Só quando o recorte não corta ninguém.
// - "original": a foto inteira, na proporção dela.
const pagePhotoSchema = z.discriminatedUnion("framing", [
  z.strictObject({ slug: photoSlugSchema, framing: z.literal("4:3"), focus: objectPosition }),
  z.strictObject({ slug: photoSlugSchema, framing: z.literal("original") }),
]);
export type PagePhotoReference = z.infer<typeof pagePhotoSchema>;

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
      photo: pagePhotoSchema,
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
    photo: pagePhotoSchema,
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

// ---------- /galeria (lib/gallery-content.ts) ----------

export const galleryContentSchema = z.strictObject({
  intro: pageIntroSchema,
  photos: z.strictObject({
    title: displayText,
    hint: displayText,
    removalText: displayText,
    removalLinkText: displayText,
  }),
  // Sem manifest (ou com a galeria vazia): a página continua no ar, com este aviso.
  empty: z.strictObject({
    title: displayText,
    text: displayText,
    linkText: displayText,
  }),
});

// ---------- /privacidade (lib/privacy-content.ts) ----------

export const privacyContentSchema = z.strictObject({
  intro: pageIntroSchema,
  // Cada seção: um h2 e uma lista de frases curtas.
  sections: z
    .array(
      z.strictObject({
        title: displayText,
        items: z.array(displayText).min(1),
      }),
    )
    .min(1),
  removal: z.strictObject({
    title: displayText,
    text: displayText,
    // Sem número de WhatsApp válido, o botão some e entra este texto no lugar.
    textWithoutWhatsapp: displayText,
  }),
});

export const participateContentSchema = z.strictObject({
  intro: pageIntroSchema,
  basics: z.strictObject({
    label: shortLabel,
    title: displayText,
    age: z.strictObject({ term: shortLabel, text: displayText }),
    // O dia e o horário vêm de lib/club-facts.ts.
    meetings: z.strictObject({ term: shortLabel }),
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
    photo: pagePhotoSchema,
  }),
  contact: z.strictObject({
    title: displayText,
    text: displayText,
  }),
});
