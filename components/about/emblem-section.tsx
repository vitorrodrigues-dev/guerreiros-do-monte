import { DiagramCallout, DiagramFrame, LegendNumber } from "@/components/about/diagram-parts";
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

// Amostras de cor ao lado do nome de cada cor, na lista: aproximações das cores da arte, só
// enfeite (o nome da cor está escrito ao lado).
const swatchColors: Record<string, string> = {
  Vermelho: "#D7261E",
  Amarelo: "#FFD100",
  Branco: "#FFFFFF",
  Azul: "#0B3D91",
};

// A numeração segue a ordem da lista em lib/pathfinder-symbols.ts: formas (1 a 4) e depois
// cores (5 a 8). As chamadas da imagem (callouts) usam a mesma ordem: se a lista mudar
// de ordem, os números da imagem precisam mudar junto.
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

        {/* Em md (768px), a imagem com 20rem e a lista numa coluna só; com 26rem e duas colunas,
            a lista das cores passava da borda da tela. Duas colunas de lista só a partir de lg. */}
        <div className="mt-14 grid items-start gap-10 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-14 lg:grid-cols-[minmax(0,26rem)_1fr]">
          <div className="reveal-on-scroll mx-auto w-full max-w-104">
            <EmblemDiagram />
          </div>

          <div className="grid gap-9 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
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

// A arte oficial do emblema, com os oito números EM VOLTA dela (nunca por cima) e uma linha de
// chamada curta até cada parte. Arte: public/emblema-desbravadores-720.webp, gerada com sharp a
// partir do arquivo do acervo (emblema-oficial-desbravadores.webp), com 720px de largura, sem
// metadados e com o fundo transparente.
//
// Coordenadas: a imagem fica em (110, 30), com 720 × 735, dentro de um viewBox de 940 × 800.
// Os pontos foram escolhidos sobre uma grade da imagem de 720px e somados a esse deslocamento.
// Os números ficam nas margens e nas áreas transparentes ao lado da ponta do triângulo.
const emblemImage = { href: "/emblema-desbravadores-720.webp", x: 110, y: 30, width: 720, height: 735 };

// Na ordem da lista (lib/pathfinder-symbols.ts): formas 1 a 4, cores 5 a 8.
// Os pontos de chegada ficam longe uns dos outros (etapa 14): antes, 3, 6 e 8 chegavam juntos no
// lado esquerdo do escudo.
const callouts: { number: number; marker: [number, number]; point: [number, number] }[] = [
  { number: 1, marker: [360, 750], point: [468, 742] }, // triângulo invertido: a ponta
  { number: 2, marker: [790, 470], point: [650, 455] }, // três lados: a borda direita
  { number: 3, marker: [80, 290], point: [282, 260] }, // escudo: a borda esquerda
  { number: 4, marker: [890, 190], point: [672, 230] }, // espada: a ponta da lâmina
  { number: 5, marker: [650, 660], point: [470, 615] }, // vermelho
  { number: 6, marker: [44, 90], point: [148, 100] }, // amarelo: a moldura, no alto à esquerda
  { number: 7, marker: [830, 350], point: [575, 320] }, // branco: o miolo do escudo
  { number: 8, marker: [190, 500], point: [408, 412] }, // azul: a guarda da espada, embaixo
];

function EmblemDiagram() {
  return (
    <DiagramFrame
      idPrefix="diagrama-emblema"
      title="Emblema oficial dos Desbravadores, com as partes numeradas"
      description="A arte oficial do emblema: triângulo invertido vermelho, com borda e faixa amarelas e a palavra Desbravadores no alto; no meio, um escudo branco com borda vermelha e amarela, atravessado por uma espada azul; embaixo, a palavra Clube. Os números de 1 a 8 ficam em volta da imagem e apontam, por linhas curtas, para o triângulo, os três lados, o escudo, a espada e as cores vermelho, amarelo, branco e azul, explicados na lista ao lado."
      viewBox="0 0 940 800"
    >
      <image {...emblemImage} />
      {callouts.map((callout) => (
        // Raio 36 no viewBox de 940: no celular (imagem com ~340px) o número fica com ~15px.
        <DiagramCallout key={callout.number} {...callout} radius={36} />
      ))}
    </DiagramFrame>
  );
}
