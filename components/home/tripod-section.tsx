import type { CSSProperties } from "react";
import { HomeIcon } from "@/components/home/home-icons";
import { PaperTexture } from "@/components/home/paper-texture";
import { TornPaperEdge } from "@/components/section-dividers";
import { tripodPillars } from "@/lib/home-content";

// Faixa de papel com o tripé do desbravador (físico, mental e espiritual).
// Sobre paper: títulos em text-background (16,27:1) e texto em paper-foreground (10,12:1).
// Ember e accent nunca entram aqui (reprovam sobre paper).
export function TripodSection() {
  return (
    <>
      <TornPaperEdge side="top" />

      <section aria-labelledby="titulo-tripe" className="relative bg-paper px-4 pt-14 pb-19 text-background">
        <PaperTexture filterId="textura-papel-tripe" />

        <div className="relative mx-auto max-w-6xl">
          <p className="label-stencil text-sm text-surface">O tripé do desbravador</p>
          <h2 id="titulo-tripe" className="mt-2 font-display text-section font-extrabold uppercase">
            <span className="block">Físico, mental</span>{" "}
            <span className="block">e espiritual</span>
          </h2>
          <p className="mt-3.5 max-w-[46ch] text-paper-foreground">
            Tem brincadeira e tem coisa séria. Tudo no clube trabalha as três frentes ao mesmo
            tempo: quem entra criança sai mais forte, mais preparado e mais firme na fé.
          </p>

          <div className="mt-9 grid gap-5 md:grid-cols-3 md:gap-6">
            {/* --stagger: os três cards chegam em sequência ao rolar (globals.css). */}
            {tripodPillars.map((pillar, index) => (
              <article
                key={pillar.name}
                style={{ "--stagger": index } as CSSProperties}
                className="reveal-on-scroll rounded-2xl bg-surface px-6 pt-6.5 pb-7 text-foreground outline-2 -outline-offset-9 outline-foreground/45 outline-dashed"
              >
                <div className="flex items-center justify-between">
                  <HomeIcon name={pillar.icon} className="size-11 text-cta" />
                  <span className="label-stencil text-3xl text-accent">{pillar.number}</span>
                </div>
                <h3 className="mt-4.5 font-display text-4xl leading-none font-extrabold uppercase">
                  {pillar.name}
                </h3>
                <p className="mt-2 text-foreground-muted">{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TornPaperEdge side="bottom" />
    </>
  );
}
