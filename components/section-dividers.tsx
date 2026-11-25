// Divisores decorativos entre seções. Server Components: SVG puro, sem JavaScript.
//
// Regras comuns:
// - aria-hidden e focusable="false": o leitor de tela e o Tab ignoram o desenho.
// - w-full (100% do <main>) em vez de w-screen/100vw: o 100vw inclui a barra de rolagem
//   no Windows e criaria rolagem horizontal.
// - preserveAspectRatio="none": o desenho estica para a largura toda, em qualquer tela.
// - Cores só dos tokens (fill-surface, fill-background, bg-surface).

// Silhueta de montanhas, com o pico central mais alto, como no brasão.
// Fica entre o hero (fundo da página) e a faixa verde (surface).
// -mb-px: sobrepõe 1px à faixa de baixo para não aparecer uma linha fina entre os dois.
export function MountainDivider() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className="-mb-px block h-10 w-full fill-surface md:h-16 lg:h-20"
    >
      <path d="M0 120 L0 92 L120 74 L210 86 L360 48 L450 66 L560 36 L640 52 L720 6 L800 46 L880 30 L990 62 L1100 44 L1220 80 L1330 68 L1440 90 L1440 120 Z" />
    </svg>
  );
}

// Diagonal que fecha a faixa verde e volta para o fundo da página.
// O próprio SVG tem fundo surface; o triângulo pinta a parte de baixo com a cor do fundo.
// -mt-px: mesmo motivo do -mb-px acima, agora com a faixa de cima.
export function DiagonalDivider() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className="-mt-px block h-10 w-full bg-surface fill-background md:h-16 lg:h-20"
    >
      <path d="M0 120 L1440 0 L1440 120 Z" />
    </svg>
  );
}
