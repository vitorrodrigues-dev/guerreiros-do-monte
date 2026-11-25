import type { CSSProperties } from "react";
import { clubActivities } from "@/lib/home-content";

// Inclinação de cada polaroide e da fita, na ordem dos cards (valores do mockup).
// O "%" no uso repete a lista se um dia houver mais atividades que inclinações.
const photoTilts = [
  { photo: "-1.6deg", tape: "-4deg" },
  { photo: "1.4deg", tape: "3deg" },
  { photo: "-0.8deg", tape: "-2deg" },
  { photo: "1.8deg", tape: "4deg" },
  { photo: "-1.9deg", tape: "-3deg" },
  { photo: "1.1deg", tape: "2deg" },
] as const;

// "O que rola no clube": seis atividades, cada uma com polaroide, tags do tripé e texto.
export function ActivitiesSection() {
  return (
    <section
      aria-labelledby="titulo-atividades"
      className="border-t border-line bg-background-raised px-4 pt-18 pb-22"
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
            <article key={activity.title} className="reveal-on-scroll">
              <Polaroid caption={activity.photoCaption} tilt={photoTilts[index % photoTilts.length]} />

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

type PolaroidProps = {
  caption: string;
  tilt: (typeof photoTilts)[number];
};

// Polaroide com espaço reservado para a foto ("Aqui vai: ...").
// Fica inclinada; no hover endireita e sobe um pouco, só com movimento permitido (motion-safe).
// A inclinação chega pela variável CSS --tilt, lida pela classe rotate-(--tilt).
// Uma classe de hover consegue sobrescrever a variável; um style={{ rotate }} direto não deixaria.
function Polaroid({ caption, tilt }: PolaroidProps) {
  return (
    <div
      style={{ "--tilt": tilt.photo } as CSSProperties}
      className="relative rotate-(--tilt) rounded bg-paper px-2.5 pt-2.5 pb-3.5 shadow-[0_12px_26px_rgb(0_0_0/0.5)] transition-transform duration-200 ease-out motion-safe:hover:-translate-y-1.5 motion-safe:hover:rotate-0"
    >
      {/* Fita adesiva segurando a foto. Decorativa. */}
      <span
        aria-hidden="true"
        style={{ "--tilt": tilt.tape } as CSSProperties}
        className="absolute -top-2.75 left-1/2 h-6 w-23 -translate-x-1/2 rotate-(--tilt) bg-cta/60"
      />
      <div className="photo-placeholder flex aspect-4/3 items-center justify-center p-4.5 text-center">
        <span className="label-stencil text-xs leading-normal text-paper">{caption}</span>
      </div>
    </div>
  );
}
