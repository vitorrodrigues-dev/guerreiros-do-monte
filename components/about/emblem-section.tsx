import { DiagramFrame, DiagramLeader, DiagramMarker, LegendNumber } from "@/components/about/diagram-parts";
import { SectionHeading, textLinkClassName } from "@/components/about/section-heading";
import { PagePhoto } from "@/components/page-photo";
import { Polaroid, polaroidTilts } from "@/components/polaroid";
import { aboutContent } from "@/lib/about-content";
import type { EmblemPart } from "@/lib/content-schemas";
import { emblem } from "@/lib/pathfinder-symbols";

// O emblema, parte por parte (etapa 11). Significados: página oficial de Símbolos
// (lib/pathfinder-symbols.ts).
//
// O emblema oficial aparece aqui como EXPLICAÇÃO (diagrama e foto), além do rodapé. Decidido
// pelo Vitor em 02/12/2026. [A CONFIRMAR] autorização da AML: se não vier, esta seção perde o
// diagrama e a foto (os significados ficam, em texto), junto com o emblema do rodapé.

// Cores do desenho: aproximações do emblema, só ilustrativas.
const drawing = {
  red: "#D7261E",
  yellow: "#FFD100",
  white: "#FFFFFF",
  blue: "#0B3D91",
};

// A numeração segue a ordem da lista em lib/pathfinder-symbols.ts: formas (1 a 4) e depois
// cores (5 a 8). Os círculos do desenho (EmblemDiagram) usam a mesma ordem: se a lista mudar
// de ordem, os números do desenho precisam mudar junto.
export function EmblemSection() {
  const { emblem: content } = aboutContent;
  const shapes = emblem.parts.filter((part) => part.kind === "forma");
  const colors = emblem.parts.filter((part) => part.kind === "cor");

  return (
    <section aria-labelledby="titulo-emblema" id="emblema" className="scroll-mt-6 overflow-x-clip px-4 py-18">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeading
              label={content.label}
              title={content.title}
              titleId="titulo-emblema"
              paragraphs={content.paragraphs}
            />
          </div>
          {/* Foto que abre a seção: o brasão do clube estampado, ao lado do emblema bordado. */}
          <div className="px-2">
            <Polaroid tilt={polaroidTilts[1]}>
              <PagePhoto reference={content.photo} sizes="(min-width: 64rem) 30rem, calc(100vw - 3.25rem)" />
            </Polaroid>
          </div>
        </div>

        <div className="mt-14 grid items-start gap-10 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-14">
          <div className="reveal-on-scroll mx-auto w-full max-w-88">
            <EmblemDiagram />
          </div>

          <div className="grid gap-9 sm:grid-cols-2">
            <EmblemLegend title={content.shapesTitle} parts={shapes} firstNumber={1} />
            <EmblemLegend title={content.colorsTitle} parts={colors} firstNumber={shapes.length + 1} showSwatch />
          </div>
        </div>

        <p className="mt-10">
          <a href={emblem.source.url} className={textLinkClassName}>
            {content.sourceLinkText}
          </a>
        </p>
      </div>
    </section>
  );
}

type EmblemLegendProps = {
  title: string;
  parts: EmblemPart[];
  firstNumber: number;
  showSwatch?: boolean;
};

// Lista numerada: o número de cada item é o mesmo do círculo no desenho.
function EmblemLegend({ title, parts, firstNumber, showSwatch = false }: EmblemLegendProps) {
  const swatchColors: Record<string, string> = {
    Vermelho: drawing.red,
    Amarelo: drawing.yellow,
    Branco: drawing.white,
    Azul: drawing.blue,
  };

  return (
    <div>
      <h3 className="font-display text-3xl leading-none font-extrabold uppercase">{title}</h3>
      <ol role="list" className="mt-5 grid gap-4">
        {parts.map((part, index) => (
          <li key={part.part} className="reveal-on-scroll flex gap-3">
            <LegendNumber number={firstNumber + index} />
            <div>
              <p className="flex items-center gap-2 font-bold">
                {/* Amostra da cor: enfeite. O nome da cor está escrito ao lado. */}
                {showSwatch && (
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: swatchColors[part.part] }}
                    className="size-4 flex-none rounded-sm border border-foreground-muted"
                  />
                )}
                {part.part}
              </p>
              <p className="text-foreground-muted">{part.meaning}</p>
              {part.references.length > 0 && (
                <p className="mt-0.5 text-sm text-foreground-muted">{part.references.join("; ")}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

// O emblema desenhado em formas simples (sem o texto do emblema real): triângulo vermelho com
// borda amarela, escudo branco com borda vermelha e amarela, espada azul. Os números marcam
// cada parte da legenda.
function EmblemDiagram() {
  return (
    <DiagramFrame
      idPrefix="diagrama-emblema"
      title="Diagrama do emblema dos Desbravadores"
      description="Triângulo invertido vermelho com borda amarela. No meio, um escudo branco com borda vermelha e amarela, cruzado por uma espada azul. Os números de 1 a 8 marcam o triângulo, os três lados, o escudo, a espada e as cores vermelho, amarelo, branco e azul, explicados na lista ao lado."
      viewBox="0 0 340 320"
    >
      {/* Triângulo invertido e a borda amarela por dentro. */}
      <polygon points="20,20 320,20 170,310" fill={drawing.red} />
      <polygon points="42,34 298,34 170,281" fill="none" stroke={drawing.yellow} strokeWidth={7} strokeLinejoin="round" />

      {/* Escudo: contorno amarelo largo por baixo, contorno vermelho e miolo branco por cima. */}
      <path
        d="M122 86 Q170 72 218 86 L214 140 Q206 182 170 204 Q134 182 126 140 Z"
        fill="none"
        stroke={drawing.yellow}
        strokeWidth={14}
        strokeLinejoin="round"
      />
      <path
        d="M122 86 Q170 72 218 86 L214 140 Q206 182 170 204 Q134 182 126 140 Z"
        fill={drawing.white}
        stroke={drawing.red}
        strokeWidth={6}
        strokeLinejoin="round"
      />

      {/* Espada: lâmina na diagonal e a guarda atravessada perto do cabo. */}
      <line x1={134} y1={186} x2={228} y2={94} stroke={drawing.blue} strokeWidth={8} strokeLinecap="round" />
      <line x1={140} y1={158} x2={164} y2={184} stroke={drawing.blue} strokeWidth={8} strokeLinecap="round" />

      {/* 1 triângulo, 2 três lados (fora, ligado à borda direita), 3 escudo, 4 espada,
          5 vermelho, 6 amarelo, 7 branco, 8 azul. */}
      <DiagramLeader from={[296, 176]} to={[248, 166]} />
      <DiagramMarker x={66} y={58} number={1} />
      <DiagramMarker x={310} y={176} number={2} />
      <DiagramMarker x={124} y={110} number={3} />
      <DiagramMarker x={202} y={120} number={4} />
      <DiagramMarker x={170} y={238} number={5} />
      <DiagramMarker x={100} y={150} number={6} />
      <DiagramMarker x={186} y={168} number={7} />
      <DiagramMarker x={128} y={192} number={8} />
    </DiagramFrame>
  );
}
