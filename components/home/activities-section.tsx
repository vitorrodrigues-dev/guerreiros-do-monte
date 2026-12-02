import type { CSSProperties } from "react";
import { HomeIcon } from "@/components/home/home-icons";
import { PagePhoto } from "@/components/page-photo";
import { Polaroid, polaroidTilts } from "@/components/polaroid";
import { activityLessons, clubActivities } from "@/lib/home-content";

// Largura da foto dentro da polaroide (para o navegador escolher a versão no srcset), menos a
// moldura de papel (2 × 10px).
// Blocos que ensinam: 2 colunas a partir de md, 1 coluna no celular.
const lessonPhotoSizes = "(min-width: 74rem) 33rem, (min-width: 48rem) calc(50vw - 4rem), calc(100vw - 3.25rem)";
// Cards: 3 colunas a partir de md, 1 coluna no celular.
const cardPhotoSizes = "(min-width: 74rem) 21.5rem, (min-width: 48rem) calc(33vw - 3rem), calc(100vw - 3.25rem)";

// "O que rola no clube" (etapa 10), em duas partes:
// 1. Blocos que ensinam: Acampamento, Fogueira, Nós e amarras e Ordem Unida. Foto e texto lado a
//    lado a partir de md, alternando o lado da foto. O texto entra como uma cortina que abre a
//    partir do lado oposto ao da foto (reveal-from-start / reveal-from-end, em globals.css).
// 2. Cards curtos: Campori, Provas de campo e Gincanas.
// Textos em lib/home-content.ts.
export function ActivitiesSection() {
  return (
    // overflow-x-clip: as polaroides giram ao cair e passariam da borda da tela (rolagem lateral).
    <section
      aria-labelledby="titulo-atividades"
      className="overflow-x-clip border-t border-line bg-background-raised px-4 pt-18 pb-22"
    >
      <div className="mx-auto max-w-6xl">
        <p className="reveal-on-scroll reveal-from-start label-stencil text-sm text-ember">Campo de provas</p>
        <h2
          id="titulo-atividades"
          className="reveal-on-scroll reveal-wipe mt-2 font-display text-section font-extrabold uppercase"
        >
          O que rola no clube
        </h2>
        <p className="reveal-on-scroll mt-3 max-w-[46ch] text-foreground-muted">
          Uma parte é zoeira, outra é coisa séria. As duas ensinam.
        </p>

        <div className="mt-14 grid gap-18 md:gap-24">
          {activityLessons.map((lesson, index) => {
            // Foto à esquerda nos blocos pares (0, 2) e à direita nos ímpares, a partir de md.
            const photoOnRight = index % 2 === 1;

            return (
              <article
                key={lesson.title}
                className="grid items-center gap-9 md:grid-cols-2 md:gap-14"
              >
                <div className={`px-2 ${photoOnRight ? "md:order-last" : ""}`}>
                  <Polaroid tilt={polaroidTilts[index % polaroidTilts.length]}>
                    <PagePhoto reference={lesson.photo} sizes={lessonPhotoSizes} />
                  </Polaroid>
                </div>

                <div className={`reveal-on-scroll ${photoOnRight ? "reveal-from-start" : "reveal-from-end"}`}>
                  <div className="flex items-center gap-3">
                    <HomeIcon name={lesson.icon} className="size-10 flex-none text-cta" />
                    <h3 className="font-display text-4xl leading-none font-extrabold uppercase md:text-5xl">
                      {lesson.title}
                    </h3>
                  </div>
                  <PillarTags pillars={lesson.pillars} />
                  {lesson.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-3 max-w-[52ch] text-foreground-muted">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Os cards: rótulo de divisão e três colunas a partir de md. */}
        <div className="mt-22 border-t border-line pt-12">
          <p className="reveal-on-scroll reveal-from-start label-stencil text-sm text-ember">E tem mais</p>

          <div className="mt-9 grid gap-11 md:grid-cols-3 md:gap-x-7">
            {clubActivities.map((activity, index) => (
              // --stagger: posição na linha (0, 1, 2). A entrada ao rolar começa um pouco depois
              // em cada card da linha, e eles chegam em sequência (globals.css).
              <article
                key={activity.title}
                style={{ "--stagger": index } as CSSProperties}
                className="reveal-on-scroll"
              >
                <Polaroid tilt={polaroidTilts[(index + activityLessons.length) % polaroidTilts.length]}>
                  <PagePhoto reference={activity.photo} sizes={cardPhotoSizes} />
                </Polaroid>
                <PillarTags pillars={activity.pillars} />
                <h3 className="mt-3 font-display text-4xl leading-none font-extrabold uppercase">
                  {activity.title}
                </h3>
                <p className="mt-1 text-foreground-muted">{activity.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Tags das frentes do tripé que a atividade trabalha. Accent sobre background-raised: 10,4:1.
function PillarTags({ pillars }: { pillars: string[] }) {
  return (
    <ul aria-label="Frentes do tripé" className="mt-5 flex flex-wrap gap-1.5">
      {pillars.map((pillar) => (
        <li
          key={pillar}
          className="rounded-full border-[1.5px] border-accent px-2.5 py-0.75 text-xs font-bold tracking-widest text-accent uppercase"
        >
          {pillar}
        </li>
      ))}
    </ul>
  );
}
