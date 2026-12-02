import { DiagramFrame, DiagramMarker, LegendNumber } from "@/components/about/diagram-parts";
import { SectionHeading } from "@/components/about/section-heading";
import { PagePhoto } from "@/components/page-photo";
import { Polaroid, polaroidTilts } from "@/components/polaroid";
import { aboutContent } from "@/lib/about-content";
import { flagAndAnthem } from "@/lib/pathfinder-symbols";

// Bandeira e bandeirim (etapa 11): do movimento à unidade. Sem medidas: o Regulamento de
// Uniformes estava fora do ar em 01/12/2026.
//
// O diagrama mostra a ORGANIZAÇÃO (movimento → clube → unidades), não o desenho de cada
// bandeira: o desenho e as medidas da bandeira oficial estão no Regulamento, que não abriu.
// Por isso a bandeira aparece só como contorno.

// Cores dos bandeirins no desenho: só para diferenciar as unidades.
const pennantColors = ["#FACC15", "#4ADE80", "#F7931E"];

// Legenda do desenho. Os fatos (1948, pastor Henry Bergh) vêm de lib/pathfinder-symbols.ts.
const legend = [
  `Bandeira oficial dos Desbravadores, projetada em ${flagAndAnthem.flag.designedIn}`,
  "O clube",
  "As unidades do clube",
  "Bandeirim: a bandeira de cada unidade",
  "Grito: cada unidade tem o seu",
  "Nome: cada unidade tem o seu",
];

export function FlagsSection() {
  const { flags: content } = aboutContent;

  return (
    <section aria-labelledby="titulo-bandeiras" id="bandeira" className="scroll-mt-6 overflow-x-clip px-4 py-18">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label={content.label} title={content.title} titleId="titulo-bandeiras" paragraphs={content.paragraphs} />

        <div className="mt-12 grid items-start gap-12 md:grid-cols-[minmax(0,24rem)_1fr] md:gap-14">
          <div className="reveal-on-scroll">
            <FlagsDiagram />
            <ol role="list" className="mt-6 grid gap-3">
              {legend.map((item, index) => (
                <li key={item} className="flex items-center gap-3">
                  <LegendNumber number={index + 1} />
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Uma unidade do clube, em uniforme de gala. */}
          <div className="mx-auto w-full max-w-xl px-2 md:mt-4">
            <Polaroid tilt={polaroidTilts[3]}>
              <PagePhoto reference={content.photo} sizes="(min-width: 64rem) 34rem, (min-width: 48rem) 50vw, calc(100vw - 3.25rem)" />
            </Polaroid>
          </div>
        </div>
      </div>
    </section>
  );
}

// Três níveis, de cima para baixo: a bandeira do movimento, o clube (um escudo) e três
// unidades, cada uma com bandeirim no mastro, balão de grito e etiqueta de nome.
function FlagsDiagram() {
  const units = [70, 180, 290];

  return (
    <DiagramFrame
      idPrefix="diagrama-bandeiras"
      title="Diagrama: do movimento à unidade"
      description="No alto, a bandeira oficial dos Desbravadores, só em contorno. Uma linha desce até um escudo, que representa o clube. Do clube saem três linhas, uma para cada unidade. Cada unidade tem um bandeirim num mastro, um balão de fala para o grito e uma etiqueta para o nome. Os números de 1 a 6 estão explicados na lista abaixo do desenho."
      viewBox="0 0 360 310"
    >
      {/* Ligações entre os níveis. */}
      <g className="stroke-border" strokeWidth={3} fill="none">
        <path d="M180 84 V108" />
        <path d="M180 172 V190 M70 190 H290 M70 190 V206 M180 190 V206 M290 190 V206" />
      </g>

      {/* 1. Bandeira oficial: mastro e contorno (o desenho real está no Regulamento). */}
      <line x1={150} y1={12} x2={150} y2={84} className="stroke-foreground-muted" strokeWidth={4} strokeLinecap="round" />
      <rect x={152} y={14} width={84} height={52} rx={3} className="fill-background stroke-foreground" strokeWidth={3} />

      {/* 2. O clube: um escudo verde. */}
      <path
        d="M152 112 Q180 104 208 112 L206 146 Q200 164 180 172 Q160 164 154 146 Z"
        className="fill-surface stroke-accent"
        strokeWidth={3}
        strokeLinejoin="round"
      />

      {/* 3 a 6. As unidades: mastro, bandeirim, balão do grito e etiqueta do nome. */}
      {units.map((x, index) => (
        <g key={x}>
          <line x1={x - 18} y1={210} x2={x - 18} y2={282} className="stroke-foreground-muted" strokeWidth={3} strokeLinecap="round" />
          <polygon points={`${x - 16},212 ${x + 26},224 ${x - 16},236`} fill={pennantColors[index]} />
          <path
            d={`M${x + 6} 244 h30 a6 6 0 0 1 6 6 v12 a6 6 0 0 1 -6 6 h-20 l-8 8 v-8 h-2 a6 6 0 0 1 -6 -6 v-12 a6 6 0 0 1 6 -6 Z`}
            className="fill-background stroke-foreground-muted"
            strokeWidth={2}
          />
          <rect x={x - 34} y={286} width={34} height={14} rx={4} className="fill-foreground-muted" />
        </g>
      ))}

      <DiagramMarker x={262} y={40} number={1} />
      <DiagramMarker x={232} y={142} number={2} />
      <DiagramMarker x={30} y={198} number={3} />
      <DiagramMarker x={206} y={224} number={4} />
      <DiagramMarker x={222} y={256} number={5} />
      <DiagramMarker x={196} y={293} number={6} />
    </DiagramFrame>
  );
}
