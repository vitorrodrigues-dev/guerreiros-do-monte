// Textura de papel (granulado) sobre uma faixa clara. Decorativa (aria-hidden).
// O filtro feTurbulence gera um ruído; o feColorMatrix o pinta de marrom bem claro.
//
// O id do filtro vem por prop: o rect aponta para ele com url(#id), e dois filtros com o
// mesmo id na página fariam o segundo usar o primeiro. Quem usa escolhe um id único.
type PaperTextureProps = {
  filterId: string;
};

export function PaperTexture({ filterId }: PaperTextureProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 size-full opacity-50"
    >
      <filter id={filterId}>
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} stitchTiles="stitch" />
        <feColorMatrix values="0 0 0 0 0.32  0 0 0 0 0.25  0 0 0 0 0.14  0 0 0 0.35 0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${filterId})`} />
    </svg>
  );
}
