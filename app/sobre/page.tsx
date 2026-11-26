import type { Metadata } from "next";
import Link from "next/link";
import { FiveStarSeal } from "@/components/five-star-seal";
import { ClassesSection } from "@/components/home/classes-section";
import { ClosingSection } from "@/components/home/closing-section";
import { HomeIcon } from "@/components/home/home-icons";
import { PaperTexture } from "@/components/home/paper-texture";
import { PageIntro } from "@/components/page-intro";
import { PagePhoto } from "@/components/page-photo";
import { Polaroid, polaroidTilts } from "@/components/polaroid";
import { TornPaperEdge } from "@/components/section-dividers";
import { aboutContent } from "@/lib/about-content";
import { tripodPillars } from "@/lib/home-content";
import { buildPageMetadata } from "@/lib/seo";

// Título curto: o sufixo "| Guerreiros do Monte – Desbravadores de Machado Mineiro" vem do
// title.template do layout. A foto de grupo pede noimageindex (lib/seo.ts).
export const metadata: Metadata = buildPageMetadata({
  title: "Sobre o clube",
  description: aboutContent.intro.lead,
  path: "/sobre",
  hasPhotosOfPeople: true,
});

// /sobre. Server Component: vira HTML no build, sem JavaScript de página.
// Textos em lib/about-content.ts (validados com zod). Sem emblema oficial dos Desbravadores:
// o único desenho de marca aqui é o selo 5 estrelas do próprio clube.
// As classes (Amigo a Guia) e a chamada final são as mesmas seções da Home.
export default function AboutPage() {
  return (
    <>
      <PageIntro titleId="titulo-sobre" intro={aboutContent.intro} />
      <ClubSection />
      <PathfindersSection />
      <ClassesSection />
      <ClosingSection />
    </>
  );
}

// Link de texto: 44px de altura (inline-flex + min-h-11) e sublinhado, para não
// depender só da cor. Foreground sobre background: 17,65:1.
const textLinkClassName =
  "inline-flex min-h-11 items-center text-foreground underline underline-offset-4";

// O clube: fundação, associação e reuniões, e o selo 5 estrelas no painel verde.
// Mesmo desenho da ficha da Home: borda, cantos de 20px e painel surface.
function ClubSection() {
  const { club } = aboutContent;

  return (
    // overflow-x-clip: a polaroide gira ao cair e passaria da borda da tela (rolagem lateral).
    <section aria-labelledby="titulo-clube" className="overflow-x-clip px-4 pt-10 pb-18">
      <div className="reveal-on-scroll mx-auto grid max-w-6xl overflow-hidden rounded-[1.25rem] border-2 border-border md:grid-cols-[1.2fr_0.8fr]">
        <div className="px-6 py-7">
          <p className="label-stencil text-sm text-ember">{club.label}</p>
          <h2
            id="titulo-clube"
            className="mt-2 font-display text-4xl leading-none font-extrabold uppercase md:text-5xl lg:text-6xl"
          >
            {club.title}
          </h2>
          {club.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4 max-w-[52ch] text-foreground-muted">
              {paragraph}
            </p>
          ))}
          <p className="mt-3">
            <Link href="/historia" className={textLinkClassName}>
              {club.historyLinkText}
            </Link>
          </p>
        </div>

        {/* Sobre surface: texto secundário 5,84:1. Nada de ember em texto aqui (3,97:1). */}
        <div className="flex flex-col items-center justify-center gap-6 bg-surface px-6 py-10 text-center">
          <FiveStarSeal />
          <p className="max-w-[34ch] text-foreground-muted">{club.sealCaption}</p>
        </div>
      </div>

      {/* Foto de grupo do clube, numa polaroide (o alt descreve a cena). */}
      <div className="mx-auto mt-14 max-w-3xl px-2">
        <Polaroid tilt={polaroidTilts[0]}>
          <PagePhoto reference={club.photo} sizes="(min-width: 50rem) 46rem, calc(100vw - 3.25rem)" />
        </Polaroid>
      </div>
    </section>
  );
}

// O que são os Desbravadores, na faixa de papel (mesmo visual do tripé da Home).
// Sobre paper: títulos em text-background (16,27:1), texto em paper-foreground (10,12:1)
// e rótulo em surface (7,68:1). Ember e accent nunca entram aqui (reprovam sobre paper).
// Sem links nesta faixa: o anel de foco accent teria 1,47:1 sobre paper.
function PathfindersSection() {
  const { pathfinders } = aboutContent;

  return (
    <>
      <TornPaperEdge side="top" />

      <section
        aria-labelledby="titulo-desbravadores"
        className="relative bg-paper px-4 pt-14 pb-19 text-background"
      >
        <PaperTexture filterId="textura-papel-sobre" />

        <div className="relative mx-auto max-w-6xl">
          <p className="label-stencil text-sm text-surface">{pathfinders.label}</p>
          <h2
            id="titulo-desbravadores"
            className="mt-2 font-display text-4xl leading-none font-extrabold text-balance uppercase md:text-5xl lg:text-6xl"
          >
            {pathfinders.title}
          </h2>
          {pathfinders.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-3.5 max-w-[58ch] text-paper-foreground">
              {paragraph}
            </p>
          ))}

          {/* As três frentes do tripé, em versão compacta (os cards grandes estão na Home).
              role="list": sem marcador (list-style: none, do preflight do Tailwind), o Safari
              com VoiceOver deixa de anunciar a lista. O role devolve a semântica. */}
          <ul role="list" className="mt-9 grid gap-7 md:grid-cols-3 md:gap-8">
            {tripodPillars.map((pillar) => (
              <li key={pillar.name} className="reveal-on-scroll border-t-2 border-dashed border-surface/50 pt-5">
                <HomeIcon name={pillar.icon} className="size-10 text-surface" />
                <h3 className="mt-3 font-display text-3xl leading-none font-extrabold uppercase">
                  {pillar.name}
                </h3>
                <p className="mt-2 text-paper-foreground">{pillar.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TornPaperEdge side="bottom" />
    </>
  );
}
