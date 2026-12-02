import type { CSSProperties } from "react";
import { MountainRidge } from "@/components/section-dividers";
import type { PageIntroContent } from "@/lib/content-schemas";

type PageIntroProps = {
  // id do h1. A seção usa esse id no aria-labelledby.
  titleId: string;
  intro: PageIntroContent;
};

// Ordem de entrada (--order) de cada parte do topo: cada uma começa 100 ms depois da anterior.
const enterOrder = (order: number) => ({ "--order": order }) as CSSProperties;

// Topo das páginas internas (/sobre, /historia, /galeria, /participe, /privacidade): rótulo,
// o único h1 da página, o texto de abertura e a serra de montanhas embaixo. É a versão curta
// do hero da Home. As partes entram em sequência ao carregar (.enter-on-load em globals.css).
// Ember no rótulo: texto pequeno sobre background (8,41:1), como na Home.
export function PageIntro({ titleId, intro }: PageIntroProps) {
  return (
    <section aria-labelledby={titleId}>
      {/* max-w-296 = os 72rem (max-w-6xl) das seções + as duas margens de 1rem (px-4), que aqui
          ficam do lado de dentro. Com max-w-6xl, o título ficava 16px à direita das seções.
          Cabeçalho, rodapé, hero da Home e faixa de especialidades seguem a mesma conta. */}
      <div className="mx-auto max-w-296 px-4 pt-12 pb-8 md:pt-20 md:pb-12">
        <p style={enterOrder(0)} className="enter-on-load label-stencil text-sm text-ember">
          {intro.label}
        </p>
        <h1
          id={titleId}
          style={enterOrder(1)}
          className="enter-on-load mt-3 font-display text-section font-extrabold text-balance uppercase"
        >
          {intro.title}
        </h1>
        <p style={enterOrder(2)} className="enter-on-load mt-4 max-w-[46ch] text-foreground-muted md:text-xl">
          {intro.lead}
        </p>
      </div>

      <div style={enterOrder(3)} className="enter-on-load">
        <MountainRidge />
      </div>
    </section>
  );
}
