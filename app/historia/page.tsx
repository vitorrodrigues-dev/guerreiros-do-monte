import type { Metadata } from "next";
import { textLinkClassName } from "@/components/about/section-heading";
import { ClosingSection } from "@/components/home/closing-section";
import { PageIntro } from "@/components/page-intro";
import type { TimelineEvent } from "@/lib/content-schemas";
import { formatShortDate, joinWithAnd } from "@/lib/format";
import { historyContent } from "@/lib/history-content";
import { buildPageMetadata } from "@/lib/seo";

// Título curto: o sufixo vem do title.template do layout (lib/seo.ts).
export const metadata: Metadata = buildPageMetadata({
  title: "História",
  description: historyContent.intro.lead,
  path: "/historia",
});

// /historia. Server Component: vira HTML no build, sem JavaScript de página.
// Só a linha do tempo do CLAUDE.md, em lib/history-content.ts (validada com zod).
export default function HistoryPage() {
  return (
    <>
      <PageIntro titleId="titulo-historia" intro={historyContent.intro} />
      <TimelineSection />
      <ClosingSection />
    </>
  );
}

// Os dois fios da linha do tempo: verde e bolinha vazada para os Desbravadores, laranja e
// bolinha cheia para o clube. A diferença não fica só na cor: cada item também tem o rótulo
// em texto ("Desbravadores" ou "Guerreiros do Monte").
// Rótulos sobre background: accent 11,08:1 e ember 8,41:1 (regra do ember: rótulo curto).
// thread: a linha tracejada (visível até sem animação) e, em --timeline-thread, a cor do traço
// que a cobre ao rolar (.timeline-step em globals.css).
const scopeClassNames: Record<TimelineEvent["scope"], { label: string; marker: string; thread: string }> = {
  desbravadores: {
    label: "text-accent",
    marker: "border-accent bg-background",
    thread: "border-accent/50 [--timeline-thread:var(--color-accent)]",
  },
  clube: {
    label: "text-ember",
    marker: "border-ember bg-ember",
    thread: "border-ember/50 [--timeline-thread:var(--color-ember)]",
  },
};

// Linha do tempo única: os marcos dos Desbravadores e os do clube, intercalados, num <ol>
// (a ordem importa). Cada data de máquina vai num <time dateTime>.
function TimelineSection() {
  const { timeline } = historyContent;

  return (
    <section aria-labelledby="titulo-linha-do-tempo" className="px-4 pt-10 pb-20">
      <div className="mx-auto max-w-6xl">
        <h2
          id="titulo-linha-do-tempo"
          className="font-display text-4xl leading-none font-extrabold uppercase md:text-5xl lg:text-6xl"
        >
          {timeline.title}
        </h2>

        {/* role="list": sem marcador (list-style: none, do preflight do Tailwind), o Safari
            com VoiceOver deixa de anunciar a lista. O role devolve a semântica. */}
        <ol role="list" className="mt-10 max-w-3xl">
          {timeline.events.map((event, index) => {
            // O último marco ("Hoje") é o ponto de chegada: destaque em amarelo, como o Guia
            // na trilha de classes da Home. Amarelo (cta) sobre background: 12,61:1.
            const isLastEvent = index === timeline.events.length - 1;
            const markerClassName = isLastEvent ? "border-cta bg-cta" : scopeClassNames[event.scope].marker;

            return (
              // timeline-step: ao rolar, um traço cheio, na cor do fio, cobre a linha tracejada
              // deste marco, de cima para baixo, e a linha do tempo "se desenha" (globals.css).
              <li
                key={event.dateLabel}
                className={`timeline-step reveal-on-scroll reveal-rise relative ml-2.5 border-l-2 border-dashed pb-11 pl-8 last:border-transparent last:pb-0 ${scopeClassNames[event.scope].thread}`}
              >
                {/* Bolinha sobre a linha tracejada. Decorativa: o tipo do marco está no rótulo.
                    timeline-marker: cresce quando o marco entra na tela. */}
                <span
                  aria-hidden="true"
                  className={`timeline-marker absolute top-0.5 -left-2.75 z-10 size-5 rounded-full border-[3px] ${markerClassName}`}
                />

                <p className={`label-stencil text-sm ${scopeClassNames[event.scope].label}`}>
                  {timeline.scopeLabels[event.scope]}
                </p>

                <p
                  className={`mt-1 font-display text-3xl leading-none font-extrabold uppercase md:text-4xl ${isLastEvent ? "text-cta" : ""}`}
                >
                  {/* "Hoje" não tem data de máquina: sai como texto, sem <time>. */}
                  {event.dateTime === undefined ? (
                    event.dateLabel
                  ) : (
                    <time dateTime={event.dateTime}>{event.dateLabel}</time>
                  )}
                </p>

                <p className="mt-2 max-w-[60ch] text-foreground-muted">{event.text}</p>
              </li>
            );
          })}
        </ol>

        <TimelineSources />
      </div>
    </section>
  );
}

// De onde vêm os marcos: cada fonte uma vez, com os marcos que saíram dela e a data da consulta.
function TimelineSources() {
  const { timeline } = historyContent;
  const sources = groupEventsBySource(timeline.events);
  // Marcos sem fonte externa: pelo schema, só podem ser do clube.
  const clubRecordYears = timeline.events.filter((event) => event.sources.length === 0).map(eventYear);

  return (
    <div className="reveal-on-scroll mt-14 max-w-3xl border-t border-line pt-8">
      <h3 className="font-display text-3xl leading-none font-extrabold uppercase">{timeline.sourcesTitle}</h3>
      <ul role="list" className="mt-4 grid gap-3 text-sm text-foreground-muted">
        {sources.map(({ source, years }) => (
          <li key={source.url}>
            <a href={source.url} className={textLinkClassName}>
              {source.title}
            </a>
            <p>
              Vale para: {joinWithAnd(years)}. Consulta em {formatShortDate(source.consultedOn)}.
            </p>
          </li>
        ))}
        {/* Registro interno: sem link. Mesma altura dos links acima (min-h-11). */}
        <li>
          <p className="flex min-h-11 items-center font-semibold text-foreground">{timeline.clubRecord.title}</p>
          <p>
            Vale para: {joinWithAnd(clubRecordYears)}. {timeline.clubRecord.note}
          </p>
        </li>
      </ul>
    </div>
  );
}

// O ano do marco. O "Hoje", que não tem data de máquina, entra pelo rótulo.
function eventYear(event: TimelineEvent) {
  return event.dateTime === undefined ? event.dateLabel : event.dateTime.slice(0, 4);
}

// Junta os marcos que têm a mesma fonte, na ordem em que aparecem na linha do tempo.
// Um marco com duas fontes aparece nas duas.
function groupEventsBySource(events: TimelineEvent[]) {
  const groups = new Map<string, { source: TimelineEvent["sources"][number]; years: string[] }>();

  for (const event of events) {
    for (const source of event.sources) {
      const group = groups.get(source.url);
      if (group) {
        group.years.push(eventYear(event));
      } else {
        groups.set(source.url, { source, years: [eventYear(event)] });
      }
    }
  }
  return [...groups.values()];
}
