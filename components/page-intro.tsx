import { MountainRidge } from "@/components/section-dividers";
import type { PageIntroContent } from "@/lib/content-schemas";

type PageIntroProps = {
  // id do h1. A seção usa esse id no aria-labelledby.
  titleId: string;
  intro: PageIntroContent;
};

// Topo das páginas internas (/sobre, /historia, /participe): rótulo, o único h1 da página,
// o texto de abertura e a serra de montanhas embaixo. É a versão curta do hero da Home.
// Ember no rótulo: texto pequeno sobre background (8,41:1), como na Home.
export function PageIntro({ titleId, intro }: PageIntroProps) {
  return (
    <section aria-labelledby={titleId}>
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-8 md:pt-20 md:pb-12">
        <p className="label-stencil text-sm text-ember">{intro.label}</p>
        <h1 id={titleId} className="mt-3 font-display text-section font-extrabold text-balance uppercase">
          {intro.title}
        </h1>
        <p className="mt-4 max-w-[46ch] text-foreground-muted md:text-xl">{intro.lead}</p>
      </div>

      <MountainRidge />
    </section>
  );
}
