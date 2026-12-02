import type { CSSProperties } from "react";
import { pathfinderClasses } from "@/lib/home-content";

// Progressão: a trilha de classes (Amigo a Guia). Também aparece em /sobre.
// As idades têm fonte oficial (ver lib/home-content.ts).
// Etapa 10: as especialidades saíram daqui e viraram a faixa da HonorsSection, só na Home.
// Os seis nomes que ficavam aqui não estavam na lista de nomes confirmados do manual.
export function ClassesSection() {
  return (
    <section aria-labelledby="titulo-classes" className="px-4 py-18">
      <div className="mx-auto max-w-6xl">
        <p className="reveal-on-scroll reveal-from-start label-stencil text-sm text-ember">Progressão</p>
        <h2
          id="titulo-classes"
          className="reveal-on-scroll reveal-wipe mt-2 font-display text-section font-extrabold uppercase"
        >
          Suba de classe
        </h2>
        <p className="reveal-on-scroll mt-3 max-w-[48ch] text-foreground-muted">
          Cada idade tem sua classe e seu caderno de requisitos. Do primeiro acampamento até guiar
          os mais novos.
        </p>

        {/* Trilha: no mobile desce na vertical, com a linha tracejada à esquerda;
            a partir de md vira uma linha horizontal, com a linha tracejada em cima.
            role="list": sem marcador (list-style: none, do
            preflight do Tailwind), o Safari com VoiceOver deixa de anunciar a lista. */}
        {/* Cada classe entra em sequência ao rolar (--stagger = posição na trilha). */}
        <ol role="list" className="mt-11 grid md:grid-cols-6">
          {pathfinderClasses.map((pathfinderClass, index) => {
            // Guia é a última classe: destaque em amarelo, como no mockup.
            const isLastClass = pathfinderClass.name === "Guia";
            const ageCircleColors = isLastClass
              ? "border-cta bg-cta text-cta-foreground"
              : "border-accent bg-surface text-foreground";

            return (
              <li
                key={pathfinderClass.name}
                style={{ "--stagger": index } as CSSProperties}
                className="reveal-on-scroll ml-8 flex items-center gap-4 border-l-2 border-dashed border-border py-3 pl-7 md:ml-0 md:grid md:justify-items-center md:gap-2.5 md:border-t-2 md:border-l-0 md:py-0 md:pr-2 md:pl-2 md:text-center"
              >
                {/* O círculo com a idade é só visual: a idade é lida no texto sr-only abaixo. */}
                <span
                  aria-hidden="true"
                  className={`label-stencil -ml-15.5 flex size-16 flex-none items-center justify-center rounded-full border-2 text-2xl md:-mt-8 md:ml-0 ${ageCircleColors}`}
                >
                  {pathfinderClass.age}
                </span>
                <span
                  className={`font-display text-2xl leading-none font-bold uppercase ${isLastClass ? "text-cta" : ""}`}
                >
                  {pathfinderClass.name}
                  <span className="sr-only">, {pathfinderClass.age} anos</span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
