import type { CSSProperties } from "react";
import { SectionHeading, textLinkClassName } from "@/components/about/section-heading";
import { aboutContent } from "@/lib/about-content";
import { formatShortDate, joinWithAnd } from "@/lib/format";
import { impactCases } from "@/lib/impact-cases";

// "O barulho que os desbravadores fazem" (etapa 11): os casos de impacto, cada um com o link da
// notícia. Dados em lib/impact-cases.ts. Regra: caso sem link não aparece.
export function ImpactSection() {
  const { impact } = aboutContent;
  const casesWithSource = impactCases.filter((item) => item.source.url !== null);
  // Cada data de consulta uma vez só.
  const consultedOn = joinWithAnd([...new Set(casesWithSource.map((item) => formatShortDate(item.source.consultedOn)))]);

  return (
    <section
      aria-labelledby="titulo-impacto"
      id="impacto"
      className="scroll-mt-6 border-t border-line bg-background-raised px-4 py-18"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading label={impact.label} title={impact.title} titleId="titulo-impacto" paragraphs={impact.paragraphs} />

        <ul role="list" className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {casesWithSource.map((item, index) => (
            <li
              key={item.title}
              style={{ "--stagger": index % 3 } as CSSProperties}
              className="reveal-on-scroll flex flex-col rounded-2xl border-2 border-border bg-background px-5 pt-5 pb-3"
            >
              <h3 className="font-display text-3xl leading-none font-extrabold uppercase">{item.title}</h3>
              <p className="mt-2 text-sm font-semibold text-accent">
                {item.place}
                {item.dateTime && item.dateLabel && (
                  <>
                    {" · "}
                    <time dateTime={item.dateTime}>{item.dateLabel}</time>
                  </>
                )}
              </p>
              <p className="mt-3 flex-1 text-foreground-muted">{item.text}</p>
              {/* O nome do caso vai no link (sr-only): cinco links "Ler a notícia" iguais não
                  diriam nada a quem navega pela lista de links do leitor de tela. */}
              <a href={item.source.url ?? undefined} className={`${textLinkClassName} mt-2`}>
                {impact.linkText}
                <span className="sr-only">: {item.title}</span>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm text-foreground-muted">Números das notícias, consultadas em {consultedOn}.</p>
      </div>
    </section>
  );
}
