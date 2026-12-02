import { LegendNumber } from "@/components/about/diagram-parts";
import { ScarfDiagram } from "@/components/about/scarf-diagram";
import { SectionHeading } from "@/components/about/section-heading";
import { PagePhoto } from "@/components/page-photo";
import { Polaroid, polaroidTilts } from "@/components/polaroid";
import { aboutContent } from "@/lib/about-content";
import { scarf } from "@/lib/pathfinder-symbols";

// O lenço (etapa 11), separando o que é prática do movimento do que é tradição.
// Dados em lib/pathfinder-symbols.ts. Sem medida, tecido nem código de emblema: o Regulamento
// de Uniformes estava fora do ar em 01/12/2026.
//
// Esquema (revisão de 02/12/2026): o desenho pronto de design-ref/lenco-diagrama.svg, em
// components/about/scarf-diagram.tsx. Os números dele (1 amarelo, 2 emblema bordado,
// 3 prendedor) aparecem nos itens da lista "O que todo lenço tem" (diagramNumber).
// O lenço de líder continua só em texto.
//
// Foto do lenço: quando o clube tirar (só o objeto, sem ninguém), entra em
// aboutContent.scarf.photo e aparece embaixo do esquema. Se ela deve ficar ao lado do desenho
// ou no lugar dele, decide-se quando a foto existir.
export function ScarfSection() {
  const { scarf: content } = aboutContent;

  return (
    <section
      aria-labelledby="titulo-lenco"
      id="lenco"
      className="scroll-mt-6 overflow-x-clip border-t border-line bg-background-raised px-4 py-18"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading label={content.label} title={content.title} titleId="titulo-lenco" paragraphs={content.paragraphs} />

        <div className="mt-12 grid items-start gap-12 md:grid-cols-[minmax(0,24rem)_1fr] md:gap-14 lg:grid-cols-[minmax(0,28rem)_1fr]">
          <div className="grid gap-10">
            <div className="reveal-on-scroll">
              <ScarfDiagram />
            </div>
            {content.photo && (
              <div className="mx-auto w-full max-w-md px-2">
                <Polaroid tilt={polaroidTilts[1]}>
                  <PagePhoto reference={content.photo} sizes="(min-width: 64rem) 28rem, (min-width: 48rem) 24rem, calc(100vw - 3.25rem)" />
                </Polaroid>
              </div>
            )}
          </div>

          <div className="grid items-start gap-9">
            <div className="reveal-on-scroll">
              <h3 className="font-display text-3xl leading-none font-extrabold uppercase">{content.practicesTitle}</h3>
              {/* Os itens com número correspondem aos números do esquema; os outros levam um
                  traço no lugar do número, para o texto ficar alinhado. */}
              <ul role="list" className="mt-4 grid gap-2.5">
                {scarf.practices.map((practice) => (
                  <li key={practice.text} className="flex items-start gap-3">
                    {practice.diagramNumber ? (
                      <LegendNumber number={practice.diagramNumber} />
                    ) : (
                      <span aria-hidden="true" className="mt-0.5 flex size-7 flex-none items-center justify-center">
                        <span className="h-0.5 w-3 rounded-full bg-accent" />
                      </span>
                    )}
                    <span className="pt-0.5 text-foreground-muted">{practice.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal-on-scroll">
              <h3 className="font-display text-3xl leading-none font-extrabold uppercase">{content.leaderTitle}</h3>
              <p className="mt-4 text-foreground-muted">{scarf.leaderScarf}</p>
            </div>

            {/* Tradição: com rótulo visível, para ninguém ler como norma publicada. Borda
                tracejada e o rótulo em texto: a diferença não fica só na cor. */}
            <aside
              aria-label={scarf.tradition.label}
              className="reveal-on-scroll rounded-2xl border-2 border-dashed border-border px-5 py-4"
            >
              <p className="label-stencil text-sm text-ember">{scarf.tradition.label}</p>
              {scarf.tradition.items.map((item) => (
                <p key={item} className="mt-2 text-foreground-muted">
                  {item}
                </p>
              ))}
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
