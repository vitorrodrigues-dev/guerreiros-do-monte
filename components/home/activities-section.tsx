import type { CSSProperties } from "react";
import { PagePhoto } from "@/components/page-photo";
import { Polaroid, polaroidTilts } from "@/components/polaroid";
import { clubActivities } from "@/lib/home-content";

// Largura da foto dentro da polaroide (para o navegador escolher a versão no srcset):
// 3 colunas a partir de md, 1 coluna no celular; menos a moldura de papel (2 × 10px).
const activityPhotoSizes = "(min-width: 74rem) 21.5rem, (min-width: 48rem) calc(33vw - 3rem), calc(100vw - 3.25rem)";

// "O que rola no clube": seis atividades, cada uma com polaroide, tags do tripé e texto.
export function ActivitiesSection() {
  return (
    // overflow-x-clip: as polaroides giram ao cair e passariam da borda da tela.
    <section
      aria-labelledby="titulo-atividades"
      className="overflow-x-clip border-t border-line bg-background-raised px-4 pt-18 pb-22"
    >
      <div className="mx-auto max-w-6xl">
        <p className="label-stencil text-sm text-ember">Campo de provas</p>
        <h2 id="titulo-atividades" className="mt-2 font-display text-section font-extrabold uppercase">
          O que rola no clube
        </h2>
        <p className="mt-3 max-w-[46ch] text-foreground-muted">
          Uma parte é zoeira, outra é coisa séria. As duas ensinam.
        </p>

        <div className="mt-12 grid gap-11 md:grid-cols-3 md:gap-x-7 md:gap-y-13">
          {clubActivities.map((activity, index) => (
            // --stagger: posição na linha de 3 (0, 1, 2). A entrada ao rolar começa um pouco
            // depois em cada card da linha, e eles chegam em sequência (globals.css).
            <article
              key={activity.title}
              style={{ "--stagger": index % 3 } as CSSProperties}
              className="reveal-on-scroll"
            >
              <Polaroid tilt={polaroidTilts[index % polaroidTilts.length]}>
                <PagePhoto reference={activity.photo} sizes={activityPhotoSizes} />
              </Polaroid>

              <ul aria-label="Frentes do tripé" className="mt-5 flex flex-wrap gap-1.5">
                {activity.pillars.map((pillar) => (
                  <li
                    key={pillar}
                    className="rounded-full border-[1.5px] border-accent px-2.5 py-0.75 text-xs font-bold tracking-widest text-accent uppercase"
                  >
                    {pillar}
                  </li>
                ))}
              </ul>

              <h3 className="mt-3 font-display text-4xl leading-none font-extrabold uppercase">
                {activity.title}
              </h3>
              <p className="mt-1 text-foreground-muted">{activity.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
