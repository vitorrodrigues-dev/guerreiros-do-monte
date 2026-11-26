import type { Metadata } from "next";
import { ClosingSection } from "@/components/home/closing-section";
import { PageIntro } from "@/components/page-intro";
import type { TimelineEvent } from "@/lib/content-schemas";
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

// Cor de cada tipo de marco. A diferença não fica só na cor: cada item também tem
// o rótulo em texto ("Desbravadores" ou "Guerreiros do Monte").
// Rótulos sobre background: accent 11,08:1 e ember 8,41:1 (regra do ember: rótulo curto).
const scopeClassNames: Record<TimelineEvent["scope"], { label: string; marker: string }> = {
  desbravadores: { label: "text-accent", marker: "border-accent bg-background" },
  clube: { label: "text-ember", marker: "border-ember bg-ember" },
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
              // timeline-step: ao rolar, um traço verde cobre a linha tracejada deste marco,
              // de cima para baixo, e a linha do tempo "se desenha" (globals.css).
              <li
                key={event.dateLabel}
                className="timeline-step reveal-on-scroll relative ml-2.5 border-l-2 border-dashed border-border pb-11 pl-8 last:border-transparent last:pb-0"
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
      </div>
    </section>
  );
}
