import type { CSSProperties } from "react";
import { SectionHeading, textLinkClassName } from "@/components/about/section-heading";
import { aboutContent } from "@/lib/about-content";
import { pathfinderClasses } from "@/lib/home-content";

// As classes de Amigo a Guia, na versão do /sobre (etapa 11): idade e cor oficial de cada uma
// (página "Classes" dos Desbravadores). A Home tem a trilha curta ("Suba de classe"); esta é a
// versão que aprofunda. Componentes diferentes: nenhum componente de conteúdo aparece nas duas.

// Amostra de cada cor: enfeite. O nome da cor está escrito ao lado, então a cor nunca carrega
// a informação sozinha.
const classColorSwatches: Record<(typeof pathfinderClasses)[number]["color"], string> = {
  azul: "#3B82F6",
  vermelho: "#EF4444",
  verde: "#22C55E",
  cinza: "#9CA3AF",
  roxo: "#A78BFA",
  amarelo: "#FACC15",
};

export function ClassesDetailSection() {
  const { classes } = aboutContent;

  return (
    <section aria-labelledby="titulo-classes-sobre" id="classes" className="scroll-mt-6 px-4 py-18">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label={classes.label} title={classes.title} titleId="titulo-classes-sobre" paragraphs={classes.paragraphs} />

        <ol role="list" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pathfinderClasses.map((pathfinderClass, index) => (
            <li
              key={pathfinderClass.name}
              style={{ "--stagger": index % 3, "--class-color": classColorSwatches[pathfinderClass.color] } as CSSProperties}
              className="reveal-on-scroll flex items-center gap-4 rounded-2xl border-2 border-border px-5 py-4"
            >
              <span
                aria-hidden="true"
                className="label-stencil flex size-14 flex-none items-center justify-center rounded-full border-4 border-(--class-color) text-2xl"
              >
                {pathfinderClass.age}
              </span>
              <div>
                <h3 className="font-display text-3xl leading-none font-extrabold uppercase">{pathfinderClass.name}</h3>
                <p className="mt-1 text-foreground-muted">
                  {pathfinderClass.age} anos · cor {pathfinderClass.color}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-6">
          <a href={classes.link.url} className={textLinkClassName}>
            {classes.link.text}
          </a>
        </p>
      </div>
    </section>
  );
}
