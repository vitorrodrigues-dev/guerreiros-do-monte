import type { CSSProperties, ReactNode } from "react";

// Inclinações das polaroides (valores do mockup da Home). Quem usa escolhe pelo índice,
// com "%" para repetir a lista quando houver mais fotos que inclinações.
export const polaroidTilts = [
  { photo: "-1.6deg", tape: "-4deg" },
  { photo: "1.4deg", tape: "3deg" },
  { photo: "-0.8deg", tape: "-2deg" },
  { photo: "1.8deg", tape: "4deg" },
  { photo: "-1.9deg", tape: "-3deg" },
  { photo: "1.1deg", tape: "2deg" },
] as const;

export type PolaroidTilt = (typeof polaroidTilts)[number];

type PolaroidProps = {
  tilt: PolaroidTilt;
  children: ReactNode;
  // "self": endireita no hover da própria polaroide (Home, /sobre, /participe).
  // "parent-link": endireita no hover e no foco do link que a envolve (miniaturas da
  // /galeria). O link leva a classe group/polaroid.
  straightenOn?: "self" | "parent-link";
  // "compact": moldura e fita menores no celular (miniaturas da /galeria, em 2 colunas).
  size?: "regular" | "compact";
};

// Moldura de papel e fita adesiva de cada tamanho. O compacto volta ao normal a partir de sm.
const sizeClassNames = {
  regular: { frame: "px-2.5 pt-2.5 pb-3.5", tape: "-top-2.75 h-6 w-23" },
  compact: {
    frame: "px-1.5 pt-1.5 pb-2.5 sm:px-2.5 sm:pt-2.5 sm:pb-3.5",
    tape: "-top-2 h-4 w-14 sm:-top-2.75 sm:h-6 sm:w-23",
  },
} as const;

// Endireitar e subir um pouco: transição de interação, 200 ms, só com movimento permitido.
const straightenClassNames = {
  self: "motion-safe:hover:-translate-y-1.5 motion-safe:hover:rotate-0",
  "parent-link":
    "motion-safe:group-hover/polaroid:-translate-y-1.5 motion-safe:group-hover/polaroid:rotate-0 motion-safe:group-focus-visible/polaroid:-translate-y-1.5 motion-safe:group-focus-visible/polaroid:rotate-0",
} as const;

// Moldura de polaroide: papel claro, inclinada, com uma fita adesiva em cima.
// A inclinação chega pela variável CSS --tilt, lida pela classe rotate-(--tilt). Uma classe
// de hover consegue sobrescrever a variável; um style={{ rotate }} direto não deixaria.
// .polaroid-drop (globals.css): a polaroide "cai no lugar" quando entra na tela.
export function Polaroid({ tilt, children, straightenOn = "self", size = "regular" }: PolaroidProps) {
  return (
    <div
      style={{ "--tilt": tilt.photo } as CSSProperties}
      className={`polaroid-drop relative rotate-(--tilt) rounded bg-paper ${sizeClassNames[size].frame} shadow-[0_12px_26px_rgb(0_0_0/0.5)] motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out ${straightenClassNames[straightenOn]}`}
    >
      {/* Fita adesiva segurando a foto. Decorativa. */}
      <span
        aria-hidden="true"
        style={{ "--tilt": tilt.tape } as CSSProperties}
        className={`absolute left-1/2 z-10 -translate-x-1/2 rotate-(--tilt) bg-cta/60 ${sizeClassNames[size].tape}`}
      />
      {children}
    </div>
  );
}
