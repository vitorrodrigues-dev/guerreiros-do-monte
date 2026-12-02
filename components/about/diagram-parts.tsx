import type { ReactNode } from "react";

// Peças dos diagramas de /sobre (etapas 11 e correção de 02/12/2026).
//
// REGRA (design-ref/revisao-conteudo.md, "Correção dos diagramas"):
// - Objeto real usa a arte oficial ou uma foto. Só relação abstrata vira desenho à mão.
//   Nunca redesenhar insígnia com arte oficial (emblema, bandeira, distintivo) em SVG.
//   Exceção revista em 02/12/2026: o lenço não tem arte oficial, e o esquema dele é o desenho
//   pronto de design-ref/lenco-diagrama.svg (components/about/scarf-diagram.tsx).
// - Números de chamada ficam FORA da imagem, em volta, com linha de chamada curta; nunca por
//   cima do desenho.
//
// Como funciona a imagem com chamadas (o emblema):
// - Um <svg> com a arte oficial dentro (<image>) e margem em volta para os números.
// - Dentro do <svg>, só os números e as linhas. O texto de verdade fica numa lista em HTML, ao
//   lado, com o mesmo número (LegendNumber): texto pequeno dentro de um SVG que encolhe no
//   celular ficaria ilegível; a lista em HTML acompanha o zoom e o tamanho de fonte.
// - <title> e <desc> descrevem a imagem para o leitor de tela (role="img" + aria-labelledby).

type CalloutProps = {
  number: number;
  // Centro do círculo do número, na margem em volta da imagem.
  marker: [number, number];
  // Ponto da imagem para onde a chamada aponta.
  point: [number, number];
  // Raio do círculo, nas unidades do viewBox (o tamanho na tela depende da escala do SVG).
  radius: number;
};

// Uma chamada: o número num círculo amarelo (cta com o número em preto: 13,71:1), a linha até a
// parte apontada e um ponto na ponta. A linha é desenhada duas vezes, escura e larga por baixo
// e clara e fina por cima, para aparecer tanto sobre o fundo escuro quanto sobre o vermelho, o
// amarelo e o branco da arte.
export function DiagramCallout({ number, marker, point, radius }: CalloutProps) {
  const lineWidth = radius / 7;

  return (
    <g>
      <line
        x1={marker[0]}
        y1={marker[1]}
        x2={point[0]}
        y2={point[1]}
        className="stroke-background"
        strokeWidth={lineWidth * 2.4}
        strokeLinecap="round"
      />
      <line
        x1={marker[0]}
        y1={marker[1]}
        x2={point[0]}
        y2={point[1]}
        className="stroke-foreground"
        strokeWidth={lineWidth}
        strokeLinecap="round"
      />
      <circle cx={point[0]} cy={point[1]} r={radius / 3.6} className="fill-cta stroke-background" strokeWidth={lineWidth} />
      <circle cx={marker[0]} cy={marker[1]} r={radius} className="fill-cta stroke-background" strokeWidth={lineWidth * 1.4} />
      <text
        x={marker[0]}
        y={marker[1]}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={radius * 1.15}
        className="fill-cta-foreground font-sans font-bold"
      >
        {number}
      </text>
    </g>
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

// O <svg> em volta da imagem com chamadas. focusable="false": navegadores antigos punham o SVG
// na ordem do Tab. h-auto w-full: acompanha a largura da coluna.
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

// Número da lista: o mesmo círculo amarelo da chamada, em HTML. aria-hidden: a lista numerada
// (<ol>) já diz a posição de cada item ao leitor de tela.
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
