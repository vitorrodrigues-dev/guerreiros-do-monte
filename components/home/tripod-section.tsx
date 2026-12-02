import type { CSSProperties, ReactNode } from "react";
import { HomeIcon } from "@/components/home/home-icons";
import { PaperTexture } from "@/components/home/paper-texture";
import { TornPaperEdge } from "@/components/section-dividers";
import { tripod } from "@/lib/home-content";

// Faixa de papel com o tripé do desbravador (físico, mental e espiritual) e o versículo-base,
// Lucas 2:52 (etapa 10). Textos em lib/home-content.ts.
// Sobre paper: títulos e versículo em text-background (16,27:1), texto em paper-foreground
// (10,12:1) e rótulos em surface (7,68:1). Ember e accent nunca entram aqui (reprovam sobre
// paper). Dentro dos cards (surface), a palavra do versículo vai em cta (5,95:1).
export function TripodSection() {
  const { verse, verseLead, reading, pillars } = tripod;

  return (
    <>
      <TornPaperEdge side="top" />

      <section aria-labelledby="titulo-tripe" className="relative bg-paper px-4 pt-14 pb-19 text-background">
        <PaperTexture filterId="textura-papel-tripe" />

        <div className="relative mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-end lg:gap-14">
            <div>
              <p className="reveal-on-scroll reveal-from-start label-stencil text-sm text-surface">
                O tripé do desbravador
              </p>
              <h2
                id="titulo-tripe"
                className="reveal-on-scroll reveal-wipe mt-2 font-display text-section font-extrabold uppercase"
              >
                <span className="block">Físico, mental</span>{" "}
                <span className="block">e espiritual</span>
              </h2>
              <p className="reveal-on-scroll mt-3.5 max-w-[46ch] text-paper-foreground">
                Tem brincadeira e tem coisa séria. Tudo no clube trabalha as três frentes ao mesmo
                tempo: quem entra criança sai mais forte, mais preparado e mais firme na fé.
              </p>
            </div>

            {/* O versículo, com a versão ao lado (regra da revisão de conteúdo). As três
                palavras ficam em <mark>: destacadas pelo peso e por um traço de marca-texto, não
                só pela cor. A leitura logo abaixo diz, em texto, o que cada uma significa. */}
            <figure className="reveal-on-scroll border-l-4 border-surface pl-5 md:pl-7">
              <p className="max-w-[52ch] text-paper-foreground">{verseLead}</p>
              <blockquote className="mt-4 font-display text-3xl leading-tight font-bold md:text-4xl">
                <p>“{highlightWords(verse.text, pillars.map((pillar) => pillar.verseWord))}”</p>
              </blockquote>
              <figcaption className="mt-3 text-sm font-semibold text-surface">
                {verse.reference} · {verse.version}
              </figcaption>
              <p className="mt-4 max-w-[52ch] text-paper-foreground">{reading}</p>
            </figure>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3 md:gap-6">
            {/* --stagger: os três cards chegam em sequência ao rolar (globals.css). */}
            {pillars.map((pillar, index) => (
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
                {/* A palavra de Lucas 2:52 que corresponde a esta frente. */}
                <p className="mt-2 label-stencil text-sm text-cta">
                  <span className="sr-only">Em Lucas 2:52: </span>“{pillar.verseWord}”
                </p>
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

// Divide o texto do versículo e envolve cada palavra da lista num <mark>.
// Ex.: "em sabedoria, e em estatura" → ["em ", <mark>sabedoria</mark>, ", e em ", <mark>estatura</mark>].
// O schema (tripodSchema) garante que cada palavra existe no texto.
function highlightWords(text: string, words: string[]): ReactNode[] {
  // Expressão com as palavras entre parênteses: o split devolve também os pedaços que casaram.
  // \b não serve aqui: em JavaScript ele não reconhece letra acentuada ("graça") como letra.
  const pattern = new RegExp(`(${words.join("|")})`);

  return text.split(pattern).map((piece, index) =>
    words.includes(piece) ? (
      <mark key={index} className="verse-mark bg-transparent font-extrabold text-background">
        {piece}
      </mark>
    ) : (
      piece
    ),
  );
}
