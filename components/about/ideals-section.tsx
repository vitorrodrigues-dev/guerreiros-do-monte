import type { CSSProperties } from "react";
import { paperTextLinkClassName, SectionHeading } from "@/components/about/section-heading";
import { PaperTexture } from "@/components/home/paper-texture";
import { TornPaperEdge } from "@/components/section-dividers";
import { aboutContent } from "@/lib/about-content";
import { pathfinderIdeals } from "@/lib/pathfinder-symbols";

// Os seis ideais (etapa 11), na faixa de papel. TEXTO OFICIAL, copiado da página de Símbolos sem
// reescrever (lib/pathfinder-symbols.ts): esta seção só desenha, nunca edita o texto.
// Cada ideal vai num <blockquote> com cite apontando para a fonte: é citação literal.
//
// Sobre paper: títulos em text-background (16,27:1), texto em paper-foreground (10,12:1),
// rótulo em surface (7,68:1). Os cards são surface, com texto foreground (8,33:1).
// Links aqui usam paperTextLinkClassName: anel de foco em surface, porque o accent some sobre
// paper (1,47:1).
export function IdealsSection() {
  const { ideals: content } = aboutContent;
  const { ideals, source, purposeNote } = pathfinderIdeals;

  return (
    <>
      <TornPaperEdge side="top" />

      <section aria-labelledby="titulo-ideais" id="ideais" className="relative scroll-mt-6 bg-paper px-4 pt-14 pb-19 text-background">
        <PaperTexture filterId="textura-papel-ideais" />

        <div className="relative mx-auto max-w-6xl">
          <SectionHeading
            label={content.label}
            title={content.title}
            titleId="titulo-ideais"
            paragraphs={content.paragraphs}
            tone="paper"
          />

          <ul role="list" className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ideals.map((ideal, index) => (
              <li
                key={ideal.name}
                style={{ "--stagger": index % 3 } as CSSProperties}
                className="reveal-on-scroll rounded-2xl bg-surface px-6 pt-6 pb-7 text-foreground"
              >
                <h3 className="font-display text-3xl leading-none font-extrabold uppercase">{ideal.name}</h3>
                <blockquote cite={source.url} className="mt-3">
                  {ideal.format === "text" ? (
                    <p className="text-lg leading-snug">“{ideal.text}”</p>
                  ) : (
                    <>
                      <p className="text-lg leading-snug">{ideal.intro}</p>
                      <ol role="list" className="mt-2 grid gap-1 text-foreground-muted">
                        {ideal.lines.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ol>
                    </>
                  )}
                </blockquote>
              </li>
            ))}
          </ul>

          <p className="mt-6">
            <a href={source.url} className={paperTextLinkClassName}>
              {content.sourceLinkText}
            </a>
          </p>

          {/* O Propósito não é ideal dos Desbravadores: a errata oficial corrigiu o Manual. */}
          <div className="reveal-on-scroll mt-8 max-w-3xl border-l-4 border-surface pl-5">
            <p className="text-paper-foreground">{purposeNote.text}</p>
            <p>
              <a href={purposeNote.source.url} className={paperTextLinkClassName}>
                {content.purposeLinkText}
              </a>
            </p>
          </div>
        </div>
      </section>

      <TornPaperEdge side="bottom" />
    </>
  );
}
