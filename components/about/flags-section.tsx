import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/about/section-heading";
import { PagePhoto } from "@/components/page-photo";
import { Polaroid, polaroidTilts } from "@/components/polaroid";
import { aboutContent } from "@/lib/about-content";

// Bandeira e bandeirim (etapa 11): do movimento à unidade. Sem medidas: o Regulamento de
// Uniformes estava fora do ar em 01/12/2026.
//
// ESQUEMA DE CAIXAS E SETAS (correção de 02/12/2026): aqui o desenho cabe porque o conteúdo é
// uma RELAÇÃO (movimento → clube → unidades), não um objeto. Nenhuma bandeira é desenhada: o
// desenho da bandeira oficial não entra enquanto o Regulamento estiver fora do ar.
// Feito em HTML, e não em SVG: o texto das caixas é texto de verdade, quebra linha no celular e
// acompanha o zoom. É uma lista ordenada (<ol>), então o leitor de tela lê os níveis em ordem,
// com o rótulo de cada seta ("reúne os clubes", "se divide em") antes do nível a que ela chega.
export function FlagsSection() {
  const { flags: content } = aboutContent;

  return (
    <section aria-labelledby="titulo-bandeiras" id="bandeira" className="scroll-mt-6 overflow-x-clip px-4 py-18">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label={content.label} title={content.title} titleId="titulo-bandeiras" paragraphs={content.paragraphs} />

        <div className="mt-12 grid items-start gap-12 md:grid-cols-[minmax(0,26rem)_1fr] md:gap-14">
          <ol role="list" className="grid">
            {content.scheme.map((level, index) => {
              // O último nível (as unidades) aparece como uma pilha de caixas: são várias.
              const isStack = level.traits !== undefined;

              return (
                <li key={level.label} style={{ "--stagger": index } as CSSProperties} className="reveal-on-scroll">
                  {level.arrowLabel && (
                    <div className="flex items-center gap-3 py-1.5 pl-6">
                      <svg
                        aria-hidden="true"
                        focusable="false"
                        viewBox="0 0 24 48"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-12 w-6 flex-none text-accent"
                      >
                        <path d="M12 3v40" />
                        <path d="M5 35l7 8 7-8" />
                      </svg>
                      <span className="text-foreground-muted italic">{level.arrowLabel}</span>
                    </div>
                  )}

                  <div className="relative isolate">
                    {/* A pilha: duas bordas deslocadas atrás da caixa. Enfeite. */}
                    {isStack && (
                      <>
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 -z-10 translate-x-3 translate-y-3 rounded-2xl border-2 border-border bg-background"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 -z-10 translate-x-1.5 translate-y-1.5 rounded-2xl border-2 border-border bg-background"
                        />
                      </>
                    )}
                    <div
                      className={`rounded-2xl border-2 bg-background px-5 py-4 ${isStack ? "border-accent" : "border-border"}`}
                    >
                      <p className="label-stencil text-sm text-ember">{level.label}</p>
                      <p className="mt-1 font-display text-3xl leading-none font-extrabold uppercase">{level.title}</p>
                      {level.detail && <p className="mt-2 text-foreground-muted">{level.detail}</p>}
                      {level.traits && (
                        <ul role="list" className="mt-3 flex flex-wrap gap-2">
                          {level.traits.map((trait) => (
                            <li
                              key={trait}
                              className="rounded-full border-[1.5px] border-accent px-3 py-1 text-sm font-semibold text-accent"
                            >
                              {trait}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Uma unidade do clube, em uniforme de gala. */}
          <div className="mx-auto w-full max-w-xl px-2 md:mt-4">
            <Polaroid tilt={polaroidTilts[3]}>
              <PagePhoto reference={content.photo} sizes="(min-width: 64rem) 34rem, (min-width: 48rem) 50vw, calc(100vw - 3.25rem)" />
            </Polaroid>
          </div>
        </div>
      </div>
    </section>
  );
}
