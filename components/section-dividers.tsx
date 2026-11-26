// Divisores decorativos entre seções. Server Components: SVG puro, sem JavaScript.
//
// Regras comuns:
// - aria-hidden e focusable="false": o leitor de tela e o Tab ignoram o desenho.
// - w-full (100% do <main>) em vez de w-screen/100vw: o 100vw inclui a barra de rolagem
//   no Windows e criaria rolagem horizontal.
// - preserveAspectRatio="none": o desenho estica para a largura toda, em qualquer tela.
// - Cores só dos tokens.

// Silhueta de montanhas antes da chamada final (faixa verde, surface).
// Duas camadas: a de trás, translúcida, e a da frente, com o pico central mais alto, como no brasão.
// -mb-px: sobrepõe 1px à faixa de baixo para não aparecer uma linha fina entre os dois.
export function MountainDivider() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className="-mb-px block h-11 w-full md:h-16 lg:h-24"
    >
      <path
        className="fill-surface/45"
        d="M0 120 L0 70 L150 90 L300 40 L420 74 L560 22 L700 70 L860 30 L1000 78 L1160 36 L1300 72 L1440 50 L1440 120 Z"
      />
      <path
        className="fill-surface"
        d="M0 120 L0 92 L120 74 L210 86 L360 48 L450 66 L560 36 L640 52 L720 6 L800 46 L880 30 L990 62 L1100 44 L1220 80 L1330 68 L1440 90 L1440 120 Z"
      />
    </svg>
  );
}

// Serra no pé do topo das páginas internas (PageIntro), lembrando as montanhas do hero da Home.
// Três camadas: mountain-far atrás, mountain-mid no meio e, na frente, morros na cor do
// fundo (background), que emendam sem linha com a seção de baixo.
export function MountainRidge() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className="-mb-px block h-14 w-full md:h-24"
    >
      <path
        className="fill-mountain-far"
        d="M0 120 L0 64 L140 40 L260 58 L420 14 L560 50 L700 6 L860 46 L1000 22 L1160 56 L1300 30 L1440 52 L1440 120 Z"
      />
      <path
        className="fill-mountain-mid"
        d="M0 120 L0 92 L120 78 L240 92 L380 60 L520 86 L640 72 L760 92 L900 64 L1040 88 L1200 70 L1320 84 L1440 74 L1440 120 Z"
      />
      <path
        className="fill-background"
        d="M0 120 L0 108 L160 96 L320 110 L480 100 L640 112 L800 98 L960 110 L1120 100 L1280 112 L1440 102 L1440 120 Z"
      />
    </svg>
  );
}

// Desenhos da borda rasgada. Cada lado tem o seu, para as duas bordas não ficarem iguais.
const tornEdgeDrawings = {
  top: "M0 24V14L40 8L85 15L130 6L170 12L230 4L280 13L330 9L390 16L440 5L500 11L560 7L610 15L670 4L730 12L790 8L850 16L900 6L960 13L1020 9L1080 15L1130 5L1190 12L1250 7L1310 14L1370 6L1440 11V24Z",
  bottom:
    "M0 24V12L50 6L100 14L150 5L210 13L260 8L320 15L380 4L430 12L490 7L550 16L600 6L660 11L720 5L780 14L840 8L890 15L950 6L1010 12L1070 4L1120 13L1180 8L1240 15L1300 5L1360 12L1440 8V24Z",
} as const;

type TornPaperEdgeProps = {
  // "top": borda de cima da faixa de papel. "bottom": borda de baixo (desenho espelhado).
  side: keyof typeof tornEdgeDrawings;
};

// Borda rasgada da faixa de papel (paper). Fica colada na faixa, em cima ou embaixo.
// -mb-px / -mt-px: sobrepõe 1px à faixa, pelo mesmo motivo do MountainDivider.
export function TornPaperEdge({ side }: TornPaperEdgeProps) {
  const sideClassName = side === "top" ? "-mb-px" : "-mt-px -scale-y-100";

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 24"
      preserveAspectRatio="none"
      className={`block h-4.5 w-full fill-paper ${sideClassName}`}
    >
      <path d={tornEdgeDrawings[side]} />
    </svg>
  );
}
