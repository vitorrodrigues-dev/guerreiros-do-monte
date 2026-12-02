import { SectionHeading } from "@/components/about/section-heading";
import { PagePhoto } from "@/components/page-photo";
import { Polaroid, polaroidTilts } from "@/components/polaroid";
import { aboutContent } from "@/lib/about-content";
import { scarf } from "@/lib/pathfinder-symbols";

// O lenço (etapa 11), separando o que é prática do movimento do que é tradição.
// Dados em lib/pathfinder-symbols.ts. Sem medida, tecido nem código de emblema: o Regulamento
// de Uniformes estava fora do ar em 01/12/2026.
//
// SEM DESENHO (correção de 02/12/2026): o lenço é um objeto real, e objeto real usa foto ou arte
// oficial, nunca um desenho feito à mão. Não existe foto utilizável ainda (a baixada da internet
// é proibida); o clube vai tirar uma, só do objeto. Até lá, as listas explicam tudo sozinhas.
// Com a foto em aboutContent.scarf.photo, ela aparece ao lado das listas (a partir de md).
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

        <div
          className={`mt-12 grid items-start gap-12 md:gap-14 ${content.photo ? "md:grid-cols-[minmax(0,24rem)_1fr]" : ""}`}
        >
          {content.photo && (
            <div className="mx-auto w-full max-w-md px-2">
              <Polaroid tilt={polaroidTilts[1]}>
                <PagePhoto reference={content.photo} sizes="(min-width: 48rem) 24rem, calc(100vw - 3.25rem)" />
              </Polaroid>
            </div>
          )}

          {/* Sem foto: as três partes lado a lado a partir de lg. Com foto: empilhadas ao lado dela. */}
          {/* items-start: a caixa da tradição fica do tamanho do texto dela, sem esticar até a
              altura da coluna mais longa. */}
          <div className={`grid items-start gap-9 ${content.photo ? "" : "lg:grid-cols-3 lg:gap-10"}`}>
            <div className="reveal-on-scroll">
              <h3 className="font-display text-3xl leading-none font-extrabold uppercase">{content.practicesTitle}</h3>
              <ul className="mt-4 grid list-disc gap-1.5 pl-5 text-foreground-muted marker:text-accent">
                {scarf.practices.map((practice) => (
                  <li key={practice}>{practice}</li>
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
