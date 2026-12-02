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

// De onde veio um dado (etapa 9). Regra da revisão de conteúdo: todo número de fonte externa
// aparece com a data da consulta, e toda afirmação tem origem. A página de fontes (etapa 14)
// lista estes objetos.
// - url null: o link existe, mas ainda não foi passado para o projeto. O arquivo de dados
//   marca [A CONFIRMAR] ao lado, e a tela não pode mostrar o dado sem a fonte.
// - publishedOn: só para notícia ou documento com data de publicação conhecida.
const sourceSchema = z.strictObject({
  title: displayText,
  url: httpsUrl.nullable(),
  publishedOn: z.iso.date().optional(),
  consultedOn: z.iso.date(),
});
export type Source = z.infer<typeof sourceSchema>;

// A mesma fonte, quando o link é obrigatório (páginas oficiais que já foram consultadas).
const sourceWithUrlSchema = sourceSchema.extend({ url: httpsUrl });

// Páginas oficiais citadas em mais de um arquivo (lib/official-pages.ts).
export const officialPagesSchema = z.strictObject({
  symbols: sourceWithUrlSchema,
  originHistory: sourceWithUrlSchema,
  whoWeAre: sourceWithUrlSchema,
  classes: sourceWithUrlSchema,
  manual: sourceWithUrlSchema,
  suppliers: sourceWithUrlSchema,
  starRules: sourceWithUrlSchema,
});

// Referência bíblica no formato "Livro capítulo:versículo": "Lucas 2:52", "Gênesis 15:1",
// "Apocalipse 14:6-14". O livro pode começar com número ("1 Coríntios 13:4").
const bibleReference = z
  .string()
  .regex(/^([1-3] )?[A-ZÀ-Ú][a-zà-ú]+ \d+:\d+(-\d+)?$/, 'use "Livro capítulo:versículo", como "Lucas 2:52"');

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
const homeIconNameSchema = z.enum(["mountain-flag", "compass-rose", "flame", "knot", "tent", "flag"]);
export type HomeIconName = z.infer<typeof homeIconNameSchema>;

// Subtítulo e parágrafo do hero (etapa 10). O subtítulo é grande, em caixa alta: curto.
export const heroCopySchema = z.strictObject({
  subtitle: displayText.max(60),
  paragraph: displayText.max(220),
});

// As três frentes do tripé. As tags das atividades só aceitam esses valores.
const pillarNameSchema = z.enum(["Físico", "Mental", "Espiritual"]);

// O tripé: o versículo-base (Lucas 2:52) e as três frentes, cada uma ligada a uma palavra
// do versículo (sabedoria = mental, estatura = físico, graça = espiritual).
export const tripodSchema = z
  .strictObject({
    verse: z.strictObject({
      reference: bibleReference,
      text: displayText,
      // A versão aparece ao lado do versículo (regra da revisão de conteúdo). Só a Almeida
      // Revista e Corrigida de 1911, que está em domínio público.
      version: displayText.regex(/1911/, "a versão é a Almeida de 1911"),
      source: sourceWithUrlSchema,
    }),
    // Frase que apresenta o versículo e a leitura das três palavras, logo abaixo dele.
    verseLead: displayText,
    reading: displayText,
    pillars: z
      .array(
        z.strictObject({
          number: z.string().regex(/^\d{2}$/, "use dois dígitos, como 01"),
          name: pillarNameSchema,
          icon: homeIconNameSchema,
          // A palavra do versículo que corresponde a esta frente.
          verseWord: displayText,
          description: displayText,
        }),
      )
      .length(3),
  })
  // Cada palavra destacada precisa estar mesmo no versículo, como está escrita: a página
  // marca a palavra dentro do texto, e uma palavra que não existe ali sumiria sem aviso.
  .refine((tripod) => tripod.pillars.every((pillar) => tripod.verse.text.includes(pillar.verseWord)), {
    message: "cada verseWord precisa aparecer no texto do versículo",
    path: ["pillars"],
  });

// Classes regulares, de Amigo a Guia: seis, cada uma com uma idade de 10 a 15
// (a faixa do clube, no CLAUDE.md) e a cor oficial da classe (página "Classes").
export const pathfinderClassesSchema = z
  .array(
    z.strictObject({
      name: displayText,
      age: z.int().min(10).max(15),
      color: z.enum(["azul", "vermelho", "verde", "cinza", "roxo", "amarelo"]),
    }),
  )
  .length(6);

// "O que rola no clube", parte que ensina (etapa 10): cada bloco explica o que a coisa é e
// para que serve, em até três parágrafos curtos. Não é legenda de card.
export const activityLessonsSchema = z
  .array(
    z.strictObject({
      title: displayText,
      icon: homeIconNameSchema,
      pillars: z.array(pillarNameSchema).min(1),
      photo: pagePhotoSchema,
      paragraphs: z.array(displayText).min(1).max(3),
    }),
  )
  .min(1);

// "O que rola no clube", cards: atividade, foto e uma frase.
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

// Link de texto: o que aparece na tela e o endereço.
const textLinkSchema = z.strictObject({ text: displayText, url: httpsUrl });

// /sobre, "o que é ser Desbravador" (etapa 11). Os FATOS vêm dos arquivos de dados (club-facts,
// movement-facts, pathfinder-symbols, impact-cases, home-content); aqui ficam os textos da
// página que costuram esses fatos.
export const aboutContentSchema = z.strictObject({
  intro: pageIntroSchema,
  // Índice "Nesta página", logo depois do topo.
  contentsTitle: shortLabel,
  club: textSectionSchema.extend({
    historyLinkText: displayText,
    portalLinkText: displayText,
    sealCaption: displayText,
    sealLinkText: displayText,
    photo: pagePhotoSchema,
  }),
  movement: textSectionSchema.extend({
    scaleTitle: displayText,
    scaleNote: displayText,
    scaleLinkText: displayText,
    honorsRegisteredLabel: displayText,
    photo: pagePhotoSchema,
    campori: z.strictObject({ title: displayText, paragraphs: z.array(displayText).min(1) }),
  }),
  ideals: textSectionSchema.extend({
    sourceLinkText: displayText,
    purposeLinkText: displayText,
  }),
  emblem: textSectionSchema.extend({
    photo: pagePhotoSchema,
    shapesTitle: displayText,
    colorsTitle: displayText,
    sourceLinkText: displayText,
  }),
  scarf: textSectionSchema.extend({
    practicesTitle: displayText,
    leaderTitle: displayText,
    // Foto do lenço, só o objeto, sem ninguém: o clube ainda vai tirar. Enquanto não existir,
    // fica de fora, sem espaço reservado; o esquema do lenço explica a peça.
    photo: pagePhotoSchema.optional(),
  }),
  flags: textSectionSchema.extend({
    photo: pagePhotoSchema,
    // Esquema "do movimento à unidade" (caixas e setas): três níveis, de cima para baixo. A seta
    // que chega a um nível tem rótulo; o primeiro nível não tem seta chegando.
    scheme: z
      .array(
        z.strictObject({
          arrowLabel: displayText.optional(),
          label: shortLabel,
          title: displayText,
          detail: displayText.optional(),
          traits: z.array(displayText).min(1).optional(),
        }),
      )
      .length(3)
      .refine((levels) => levels.every((level, index) => (index === 0) === (level.arrowLabel === undefined)), {
        message: "só o primeiro nível fica sem rótulo de seta",
      }),
  }),
  impact: textSectionSchema.extend({ linkText: displayText }),
  anthem: textSectionSchema.extend({ link: textLinkSchema }),
  classes: textSectionSchema.extend({ link: textLinkSchema }),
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
    // De onde veio o marco (etapa 12). A página lista as fontes embaixo da linha do tempo.
    // Marco do clube sem fonte externa: vem do registro do próprio clube (timeline.clubRecord).
    sources: z.array(sourceWithUrlSchema).default([]),
  })
  // Os dois campos de data têm de concordar: o ano de dateTime aparece no dateLabel.
  .refine((event) => event.dateTime === undefined || event.dateLabel.includes(event.dateTime.slice(0, 4)), {
    message: "dateLabel precisa mostrar o mesmo ano de dateTime",
    path: ["dateLabel"],
  })
  // Marco do movimento vem de fora do clube: sem fonte, não entra.
  .refine((event) => event.scope === "clube" || event.sources.length > 0, {
    message: "marco dos Desbravadores precisa de fonte",
    path: ["sources"],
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
    sourcesTitle: displayText,
    // Fonte dos marcos do clube que não têm fonte externa. Sem link: é registro interno.
    clubRecord: z.strictObject({ title: displayText, note: displayText }),
  }),
});

// ---------- /participe (lib/participate-content.ts) ----------

// Pergunta e resposta do FAQ. Só entra aqui pergunta COM resposta.
// link (opcional): a fonte oficial da resposta, mostrada depois dos parágrafos.
const faqItemSchema = z.strictObject({
  question: displayText.endsWith("?"),
  answer: z.array(displayText).min(1),
  link: z.strictObject({ text: displayText, url: httpsUrl }).optional(),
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

// ---------- /fontes (lib/sources-content.ts) ----------

// Uma fonte e para que ela serve no site. sources: a mesma página, uma vez por data de consulta.
const listedSourceSchema = z.strictObject({
  usedFor: displayText,
  sources: z
    .array(sourceSchema)
    .min(1)
    .refine((sources) => sources.every((source) => source.url === sources[0].url), {
      message: "um item junta consultas da MESMA página",
    }),
});
export type ListedSource = z.infer<typeof listedSourceSchema>;

export const sourcesContentSchema = z.strictObject({
  intro: pageIntroSchema,
  groups: z
    .array(z.strictObject({ title: displayText, items: z.array(listedSourceSchema).min(1) }))
    .min(1)
    .refine(
      (groups) => {
        const urls = groups.flatMap((group) => group.items.map((item) => item.sources[0].url)).filter((url) => url !== null);
        return new Set(urls).size === urls.length;
      },
      { message: "a mesma página aparece em dois itens" },
    ),
  withoutLink: z.strictObject({
    title: displayText,
    items: z.array(z.strictObject({ title: displayText, note: displayText })).min(1),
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

// =========================================================================================
// DADOS DE REFERÊNCIA (etapa 9)
//
// Fatos verificados em 01/12/2026 (design-ref/revisao-conteudo.md, "Dados verificados").
// Cada arquivo de dados guarda a fonte junto com o fato. As páginas das etapas 10 a 13 só
// leem estes dados: nenhum texto de referência fica escrito dentro de componente.
// =========================================================================================

// ---------- O clube no portal oficial (lib/club-facts.ts) ----------

export const clubPortalSchema = z.strictObject({
  source: sourceWithUrlSchema,
  foundedOn: z.iso.date(),
  association: displayText,
  // "11a Região DBV" no portal: guardado só o número.
  pathfinderRegion: z.int().min(1),
  // Anos em que o clube foi 5 estrelas, em ordem crescente. O portal diz:
  // "Este Clube foi 05 Estrelas em: 2025".
  fiveStarYears: z
    .array(z.int().min(2016))
    .min(1)
    .refine(isStrictlyAscending, { message: "anos em ordem crescente, sem repetir" }),
  // Contagem do portal na data da consulta: membros, diretoria e total.
  headcount: z
    .strictObject({
      members: z.int().min(0),
      leadership: z.int().min(0),
      total: z.int().min(1),
    })
    .refine((count) => count.members + count.leadership === count.total, {
      message: "members + leadership precisa dar o total",
      path: ["total"],
    }),
});

// Quanto o clube cobra por mês. null: não existe mensalidade fixa.
export const clubFeesSchema = z.strictObject({
  // Como aparece na tela: "R$ 00 por mês".
  monthlyLabel: displayText.startsWith("R$ ").nullable(),
});

// Perfis do próprio clube em outros sites (entram no sameAs do JSON-LD).
export const clubProfilesSchema = z.strictObject({
  instagram: httpsUrl.refine((url) => new URL(url).hostname === "www.instagram.com", {
    message: "o endereço precisa ser de www.instagram.com",
  }),
});

// ---------- Escala do movimento e Campori (lib/movement-facts.ts) ----------

const movementCountSchema = z.strictObject({
  // "Mundo", "América do Sul", "Brasil", "Associação Mineira Leste".
  scope: displayText,
  pathfinders: z.int().positive(),
  clubs: z.int().positive(),
});

// Cada recorte está dentro do anterior (Mundo > América do Sul > Brasil > AML), então os
// números nunca podem crescer de um item para o seguinte. Pega número trocado de linha.
function eachCountFitsInPrevious(counts: z.infer<typeof movementCountSchema>[]) {
  return counts.every(
    (count, index) =>
      index === 0 ||
      (count.pathfinders <= counts[index - 1].pathfinders && count.clubs <= counts[index - 1].clubs),
  );
}

export const movementScaleSchema = z.strictObject({
  source: sourceWithUrlSchema,
  counts: z.array(movementCountSchema).min(1).refine(eachCountFitsInPrevious, {
    message: "do maior recorte para o menor: nenhum número pode crescer de um item para o seguinte",
  }),
  // "Especialidades registradas na DSA" no painel.
  honorsRegisteredInSouthAmerica: z.int().positive(),
});

// O que é a Divisão Sul-Americana. O texto fala em oito países, e a lista tem de ter oito.
export const southAmericanDivisionSchema = z.strictObject({
  explanation: displayText.includes("oito países"),
  countries: z.array(displayText).length(8),
  source: sourceWithUrlSchema,
});

// Quantos clubes de desbravadores foram 5 estrelas num ano, no painel oficial.
export const fiveStarClubsSchema = z.strictObject({
  year: z.int().min(2016),
  pathfinderClubs: z.int().positive(),
  source: sourceWithUrlSchema,
  // O que é ser 5 estrelas, e a página com as regras.
  explanation: displayText,
  rulesSource: sourceWithUrlSchema,
});

// Público de um Campori. "reported": número de um evento que já aconteceu.
// "forecast": previsão de um evento que ainda não aconteceu. A regra da revisão de conteúdo
// ("nunca escrever que 120 mil já participaram") vira validação: a previsão precisa dizer
// "previsão" no texto e só vale para Campori depois da data da consulta (ver camporiFactsSchema).
const camporiAttendanceSchema = z.discriminatedUnion("kind", [
  z.strictObject({
    kind: z.literal("reported"),
    count: z.int().positive(),
    label: displayText,
    source: sourceSchema,
  }),
  z.strictObject({
    kind: z.literal("forecast"),
    count: z.int().positive(),
    label: displayText.regex(/previsão/i, 'previsão precisa dizer "previsão" no texto'),
    source: sourceSchema,
  }),
]);

const yearMonth = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "ano e mês, como 2019-01");

const camporiEditionSchema = z.strictObject({
  // Número da edição sul-americana (I, V, VI): guardado como inteiro.
  edition: z.int().min(1),
  name: displayText.optional(),
  place: displayText,
  // Começo do evento, para a máquina: data completa ou ano e mês. ISO compara como texto.
  startsOn: z.union([z.iso.date(), yearMonth]),
  dateLabel: displayText,
  attendance: camporiAttendanceSchema.optional(),
});

export const camporiFactsSchema = z
  .strictObject({
    // "O Campori sul-americano acontece a cada cinco anos."
    intervalYears: z.int().positive(),
    editions: z.array(camporiEditionSchema).min(1),
    consultedOn: z.iso.date(),
  })
  .refine(
    (facts) =>
      facts.editions.every((edition) => {
        if (edition.attendance === undefined) {
          return true;
        }
        // "2027-01" > "2026-12-01": comparação de texto, que funciona com datas ISO.
        const isFuture = edition.startsOn > facts.consultedOn;
        // Público só como previsão no futuro, e só como número informado no passado.
        return edition.attendance.kind === "forecast" ? isFuture : !isFuture;
      }),
    {
      message: "Campori futuro só pode ter público de previsão; Campori passado, só público informado",
      path: ["editions"],
    },
  );

// ---------- Ideais, emblema, bandeira, hino e lenço (lib/pathfinder-symbols.ts) ----------

// Os seis ideais, na ordem da página oficial de Símbolos. O Propósito NÃO é um deles:
// pertence ao Ministério Jovem (errata oficial de 17/11/2014).
const idealNames = ["Voto", "Lei", "Alvo", "Lema", "Objetivo", "Voto de Fidelidade à Bíblia"] as const;

// O texto oficial é copiado da fonte, sem reescrever. A Lei é uma lista com abertura;
// os outros são uma frase só.
const idealSchema = z.discriminatedUnion("format", [
  z.strictObject({ name: z.enum(idealNames), format: z.literal("text"), text: displayText }),
  z.strictObject({
    name: z.enum(idealNames),
    format: z.literal("list"),
    intro: displayText,
    lines: z.array(displayText).min(1),
  }),
]);
export type PathfinderIdeal = z.infer<typeof idealSchema>;

export const pathfinderIdealsSchema = z.strictObject({
  source: sourceWithUrlSchema,
  ideals: z
    .array(idealSchema)
    .refine((ideals) => ideals.map((ideal) => ideal.name).join("|") === idealNames.join("|"), {
      message: `os ideais são exatamente estes seis, nesta ordem: ${idealNames.join(", ")}`,
    }),
  // Observação de que o Propósito não é ideal, com o link da errata.
  purposeNote: z.strictObject({ text: displayText, source: sourceWithUrlSchema }),
});

// Cada parte do emblema e o que ela significa, pela página oficial de Símbolos.
const emblemPartSchema = z.strictObject({
  part: displayText,
  kind: z.enum(["forma", "cor"]),
  meaning: displayText,
  references: z.array(bibleReference),
});
export type EmblemPart = z.infer<typeof emblemPartSchema>;

export const emblemSchema = z.strictObject({
  source: sourceWithUrlSchema,
  parts: z
    .array(emblemPartSchema)
    .refine((parts) => new Set(parts.map((item) => item.part)).size === parts.length, {
      message: "parte do emblema repetida",
    })
    .refine((parts) => parts.filter((item) => item.kind === "cor").length === 4, {
      message: "o emblema tem quatro cores: vermelho, amarelo, branco e azul",
    }),
});

// Bandeira e hino. O hino entra só com a história e o link oficial: NUNCA a letra, nem um
// trecho (a partitura declara detentor de direitos). Por isso não existe campo para a letra.
export const flagAndAnthemSchema = z.strictObject({
  source: sourceWithUrlSchema,
  flag: z.strictObject({
    designedIn: z.string().regex(/^\d{4}$/, "só o ano, como 1948"),
    designer: displayText,
  }),
  anthem: z.strictObject({
    // "1949-05": maio de 1949, para <time dateTime>.
    writtenIn: yearMonth,
    writtenInLabel: displayText,
    author: displayText,
    officializedIn: z.string().regex(/^\d{4}$/, "só o ano, como 1952"),
  }),
});

// O lenço, separando o que é prática do movimento do que é tradição. Sem medida, tecido nem
// código de emblema: o Regulamento de Uniformes (RUD) estava fora do ar em 01/12/2026.
export const scarfSchema = z.strictObject({
  // diagramNumber: o número do esquema do lenço (components/about/scarf-diagram.tsx) que aponta
  // para este item. O esquema tem 1 (amarelo), 2 (emblema bordado) e 3 (prendedor): cada um
  // precisa estar em exatamente um item, senão o número do desenho fica sem explicação.
  practices: z
    .array(z.strictObject({ text: displayText, diagramNumber: z.int().min(1).max(3).optional() }))
    .min(1)
    .refine(
      (practices) =>
        [1, 2, 3].every((number) => practices.filter((practice) => practice.diagramNumber === number).length === 1),
      { message: "os números 1, 2 e 3 do esquema do lenço precisam aparecer uma vez cada" },
    ),
  leaderScarf: displayText,
  // O rótulo aparece na tela, para ninguém ler tradição como norma publicada.
  tradition: z.strictObject({ label: shortLabel, items: z.array(displayText).min(1) }),
});

// ---------- Áreas e especialidades (lib/honor-areas.ts) ----------

// Siglas das 11 áreas do Manual de Especialidades da DSA (edição 2025). Cada uma tem um token
// de cor em app/globals.css: --color-area-ad, --color-area-hm etc. (sigla em minúsculas).
export const honorAreaCodes = ["AD", "HM", "AA", "AM", "EB", "AP", "AR", "CS", "EN", "HD", "ME"] as const;
const honorAreaCodeSchema = z.enum(honorAreaCodes);
export type HonorAreaCode = z.infer<typeof honorAreaCodeSchema>;

const honorAreaSchema = z.strictObject({
  code: honorAreaCodeSchema,
  name: displayText,
  // Como a cor aparece no manual ("lilás", "marrom"). A cor da tela é o token, ajustado para
  // passar no contraste; esta é só a referência.
  manualColor: displayText,
});

// Uma especialidade: só nomes confirmados no manual. Nome errado é visível para qualquer
// desbravador, então nada de nome "de cabeça".
// badge (opcional): o DISTINTIVO da especialidade, um arquivo em public/distintivos/ (ex.:
// "/distintivos/ceramica.webp"). Só entra quando a AML fornecer os arquivos digitais: os do
// manual são ícones fotografados e têm direitos. Sem badge, a faixa mostra a bolinha na cor da
// área. O formato aceita só esse caminho, sem "..", para o arquivo nunca vir de fora da pasta.
const honorSchema = z.strictObject({
  area: honorAreaCodeSchema,
  name: displayText,
  badge: z
    .string()
    .regex(/^\/distintivos\/[a-z0-9]+(-[a-z0-9]+)*\.(webp|avif|png|svg)$/, 'use "/distintivos/nome-do-arquivo.webp"')
    .optional(),
});
export type Honor = z.infer<typeof honorSchema>;

export const honorCatalogSchema = z
  .strictObject({
    source: sourceSchema,
    edition: z.int().min(2000),
    honorCount: z.int().positive(),
    masterCount: z.int().positive(),
    areas: z.array(honorAreaSchema),
    honors: z.array(honorSchema).min(1),
  })
  // Todas as 11 áreas, cada uma uma vez só.
  .refine(
    (catalog) =>
      catalog.areas.length === honorAreaCodes.length &&
      new Set(catalog.areas.map((area) => area.code)).size === honorAreaCodes.length,
    {
      message: `as áreas são exatamente as ${honorAreaCodes.length} siglas do manual, sem repetir`,
      path: ["areas"],
    },
  )
  .refine((catalog) => new Set(catalog.honors.map((honor) => honor.name)).size === catalog.honors.length, {
    message: "especialidade repetida",
    path: ["honors"],
  });

// ---------- Casos de impacto (lib/impact-cases.ts) ----------

// O que os desbravadores fizeram, com a notícia de cada caso.
export const impactCasesSchema = z
  .array(
    z.strictObject({
      title: displayText,
      place: displayText,
      // Ano ou data, quando a fonte diz. Nem todo caso tem data na fonte.
      dateTime: timelineDateTime.optional(),
      dateLabel: displayText.optional(),
      text: displayText,
      source: sourceSchema,
    }),
  )
  .min(1)
  .refine((cases) => cases.every((item) => (item.dateTime === undefined) === (item.dateLabel === undefined)), {
    message: "dateTime e dateLabel andam juntos: os dois ou nenhum",
  });
