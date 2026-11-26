import type { CSSProperties } from "react";

// Céu noturno do hero: estrelas, três camadas de montanha e quatro barracas (a partir de md).
// Decorativo (aria-hidden). Ocupa a seção inteira: "xMidYMax slice" cobre toda a área,
// corta o que sobra nas laterais e mantém as montanhas sempre embaixo.

type Star = {
  x: number;
  y: number;
  radius: number;
  // Estrelas paradas podem ser mais apagadas. As que piscam ficam com opacidade cheia.
  opacity?: number;
  // "early" e "late": as que piscam alternam entre dois tempos, para não piscarem juntas.
  twinkle?: "early" | "late";
};

// Posições do mockup (grade de 1440×800).
const stars: readonly Star[] = [
  { x: 80, y: 60, radius: 1.5, twinkle: "early" },
  { x: 210, y: 140, radius: 1, opacity: 0.5 },
  { x: 330, y: 40, radius: 1.7, twinkle: "late" },
  { x: 460, y: 110, radius: 1, opacity: 0.5 },
  { x: 560, y: 30, radius: 1.3, twinkle: "early" },
  { x: 690, y: 160, radius: 1, opacity: 0.4 },
  { x: 780, y: 70, radius: 1.6, twinkle: "late" },
  { x: 900, y: 20, radius: 1, opacity: 0.5 },
  { x: 1010, y: 120, radius: 1.4, twinkle: "early" },
  { x: 1120, y: 50, radius: 1, opacity: 0.5 },
  { x: 1240, y: 150, radius: 1.7, twinkle: "late" },
  { x: 1360, y: 80, radius: 1.1, opacity: 0.6 },
  { x: 150, y: 250, radius: 1, opacity: 0.4 },
  { x: 620, y: 240, radius: 1.2, twinkle: "early" },
  { x: 1300, y: 260, radius: 1, opacity: 0.4 },
  { x: 40, y: 190, radius: 1.3, twinkle: "late" },
];

// motion-safe: só pisca com prefers-reduced-motion: no-preference.
const twinkleClassNames = {
  early: "motion-safe:animate-twinkle",
  late: "motion-safe:animate-twinkle [animation-delay:1.2s]",
} as const;

// Parallax ao rolar (.parallax-layer em globals.css): quanto cada camada desce enquanto a
// página rola a primeira tela. O céu desce mais e a montanha da frente quase nada, então o
// fundo parece mais longe. Valores em unidades do viewBox (o SVG é escalado com a tela).
const parallaxShift = (shift: number) => ({ "--parallax-shift": `${shift}px` }) as CSSProperties;

export function NightSky() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 size-full"
    >
      <g style={parallaxShift(220)} className="parallax-layer fill-foreground">
        {stars.map((star) => (
          <circle
            key={`${star.x}-${star.y}`}
            cx={star.x}
            cy={star.y}
            r={star.radius}
            opacity={star.opacity}
            className={star.twinkle ? twinkleClassNames[star.twinkle] : undefined}
          />
        ))}
      </g>

      {/* Montanhas: do fundo (mais escura) para a frente (surface). */}
      <path
        style={parallaxShift(150)}
        className="parallax-layer fill-mountain-far"
        d="M0 800V470L140 400L260 450L420 330L560 420L700 300L860 410L1000 340L1160 430L1300 360L1440 420V800Z"
      />
      <path
        style={parallaxShift(90)}
        className="parallax-layer fill-mountain-mid"
        d="M0 800V560L120 520L240 560L380 470L520 540L640 500L760 560L900 480L1040 550L1200 500L1320 540L1440 510V800Z"
      />
      {/* A montanha da frente e as barracas descem juntas. */}
      <g style={parallaxShift(40)} className="parallax-layer">
        <path
          className="fill-surface"
          d="M0 800V660L150 630L300 670L460 610L620 660L760 640L920 680L1080 620L1240 670L1440 640V800Z"
        />

        {/* Barracas: dois pares, os dois na metade direita, embaixo do brasão. Nunca do lado
            esquerdo: a partir de md, ali fica a coluna do texto e dos botões (um par na esquerda
            aparecia atrás do "Quero participar" em 1024 e 1280px). Abaixo de md o texto ocupa a
            largura toda, com os botões embaixo, na altura das barracas: lá elas somem
            (max-md:hidden). Com o parallax, as barracas descem, para longe do texto. */}
        <g className="fill-background max-md:hidden">
          <path d="M920 690L965 630L1010 690Z" />
          <path d="M985 695L1020 648L1055 695Z" />
          <path d="M1180 690L1230 622L1280 690Z" />
          <path d="M1255 696L1292 646L1329 696Z" />
        </g>
      </g>
    </svg>
  );
}
