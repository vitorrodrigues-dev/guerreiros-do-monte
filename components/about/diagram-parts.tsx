import type { ReactNode } from "react";

// Peças dos diagramas de /sobre (etapa 11): emblema, lenço e bandeiras.
//
// Como os diagramas funcionam:
// - O desenho é SVG inline, feito à mão, com <title> e <desc> (o leitor de tela lê os dois:
//   role="img" + aria-labelledby).
// - Dentro do desenho, só números em círculos amarelos (DiagramMarker). O texto de verdade fica
//   numa lista em HTML, ao lado, com o mesmo número (LegendNumber). Texto pequeno dentro de um
//   SVG que encolhe no celular ficaria ilegível; a lista em HTML acompanha o zoom e o tamanho
//   de fonte.
// - Cores das peças desenhadas: aproximações, só ilustrativas. O significado está sempre em
//   texto na legenda.

// Círculo numerado dentro do SVG. cta com o número em preto: 13,71:1. Contorno escuro para o
// círculo se destacar sobre o vermelho e o amarelo do desenho.
export function DiagramMarker({ x, y, number }: { x: number; y: number; number: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={13} className="fill-cta stroke-background" strokeWidth={3} />
      <text
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="central"
        className="fill-cta-foreground font-sans text-[15px] font-bold"
      >
        {number}
      </text>
    </g>
  );
}

// Linha fina que liga um marcador à peça, quando o marcador fica fora dela.
export function DiagramLeader({ from, to }: { from: [number, number]; to: [number, number] }) {
  return (
    <line
      x1={from[0]}
      y1={from[1]}
      x2={to[0]}
      y2={to[1]}
      className="stroke-foreground-muted"
      strokeWidth={2}
      strokeDasharray="4 3"
    />
  );
}

type DiagramFrameProps = {
  // Prefixo dos ids de <title> e <desc> (únicos na página).
  idPrefix: string;
  title: string;
  description: string;
  viewBox: string;
  children: ReactNode;
};

// O <svg> em volta de cada diagrama. focusable="false": navegadores antigos punham o SVG na
// ordem do Tab. h-auto w-full: o desenho acompanha a largura da coluna.
export function DiagramFrame({ idPrefix, title, description, viewBox, children }: DiagramFrameProps) {
  return (
    <svg
      role="img"
      aria-labelledby={`${idPrefix}-titulo ${idPrefix}-descricao`}
      focusable="false"
      viewBox={viewBox}
      className="h-auto w-full"
    >
      <title id={`${idPrefix}-titulo`}>{title}</title>
      <desc id={`${idPrefix}-descricao`}>{description}</desc>
      {children}
    </svg>
  );
}

// Número da legenda: o mesmo círculo amarelo do desenho, em HTML. aria-hidden: a lista
// numerada (<ol>) já diz a posição de cada item ao leitor de tela.
export function LegendNumber({ number }: { number: number }) {
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 flex size-7 flex-none items-center justify-center rounded-full bg-cta text-sm font-bold text-cta-foreground"
    >
      {number}
    </span>
  );
}
