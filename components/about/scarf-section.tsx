import { DiagramFrame, DiagramLeader, DiagramMarker, LegendNumber } from "@/components/about/diagram-parts";
import { SectionHeading } from "@/components/about/section-heading";
import { aboutContent } from "@/lib/about-content";
import { scarf } from "@/lib/pathfinder-symbols";

// O lenço (etapa 11), separando o que é prática do movimento do que é tradição.
// Dados em lib/pathfinder-symbols.ts. Sem medida, tecido nem código de emblema: o Regulamento
// de Uniformes estava fora do ar em 01/12/2026.
// [A CONFIRMAR] foto do lenço: precisa ser refeita pelo clube, só o objeto, sem ninguém.
//   (A foto baixada da internet que veio no acervo é proibida.)

// Cores do desenho: aproximações, só ilustrativas.
const drawing = {
  yellow: "#F5C518",
  yellowEdge: "#C89B0A",
  red: "#D7261E",
  ring: "#B8C0BA",
};

// Legenda do desenho: o que cada número aponta. Fica aqui, junto do desenho, porque descreve
// o desenho; os fatos sobre o lenço vêm dos dados (scarf.practices e scarf.leaderScarf).
const legend = [
  "Amarelo",
  "Emblema bordado",
  "Prendedor",
  "Borda vermelha do lenço de líder",
];

export function ScarfSection() {
  const { scarf: content } = aboutContent;

  return (
    <section
      aria-labelledby="titulo-lenco"
      id="lenco"
      className="scroll-mt-6 border-t border-line bg-background-raised px-4 py-18"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading label={content.label} title={content.title} titleId="titulo-lenco" paragraphs={content.paragraphs} />

        <div className="mt-12 grid items-start gap-12 md:grid-cols-[minmax(0,26rem)_1fr] md:gap-14">
          <div className="reveal-on-scroll">
            <ScarfDiagram />
            <ol role="list" className="mt-6 grid gap-3">
              {legend.map((item, index) => (
                <li key={item} className="flex items-center gap-3">
                  <LegendNumber number={index + 1} />
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid gap-9">
            <div className="reveal-on-scroll">
              <h3 className="font-display text-3xl leading-none font-extrabold uppercase">{content.practicesTitle}</h3>
              <ul className="mt-4 grid list-disc gap-1.5 pl-5 text-foreground-muted marker:text-accent">
                {scarf.practices.map((practice) => (
                  <li key={practice}>{practice}</li>
                ))}
              </ul>
            </div>

            <div className="reveal-on-scroll">
              <h3 className="font-display text-3xl leading-none font-extrabold uppercase">{content.leaderTitle}</h3>
              <p className="mt-3 text-foreground-muted">{scarf.leaderScarf}</p>
            </div>

            {/* Tradição: com rótulo visível, para ninguém ler como norma publicada. Borda
                tracejada e o rótulo em texto: a diferença não fica só na cor. */}
            <aside
              aria-label={scarf.tradition.label}
              className="reveal-on-scroll rounded-2xl border-2 border-dashed border-border px-5 py-4"
            >
              <p className="label-stencil text-sm text-ember">{scarf.tradition.label}</p>
              {scarf.tradition.items.map((item) => (
                <p key={item} className="mt-2 text-foreground-muted">
                  {item}
                </p>
              ))}
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

// O lenço aberto (triângulo amarelo) com o emblema bordado, o prendedor ao lado e, menor, o
// lenço de líder com a borda vermelha.
function ScarfDiagram() {
  return (
    <DiagramFrame
      idPrefix="diagrama-lenco"
      title="Diagrama do lenço dos Desbravadores"
      description="Um lenço amarelo aberto, em forma de triângulo, com um pequeno emblema bordado perto da ponta. Ao lado, o prendedor: um anel por onde passam as pontas do lenço enrolado. Embaixo, à direita, um lenço menor com borda vermelha, que é o lenço de líder. Os números de 1 a 4 estão explicados na lista abaixo do desenho."
      viewBox="0 0 360 250"
    >
      {/* 1. O lenço aberto. */}
      <polygon points="16,22 244,22 130,200" fill={drawing.yellow} stroke={drawing.yellowEdge} strokeWidth={3} strokeLinejoin="round" />
      {/* 2. O emblema bordado: um triângulo pequeno vermelho com borda amarela. */}
      <polygon points="114,138 146,138 130,166" fill={drawing.red} stroke={drawing.yellowEdge} strokeWidth={3} strokeLinejoin="round" />

      {/* 3. O prendedor: o lenço enrolado (faixa amarela) passando por um anel. */}
      <rect x={284} y={14} width={18} height={104} rx={9} fill={drawing.yellow} stroke={drawing.yellowEdge} strokeWidth={2} />
      <ellipse cx={293} cy={60} rx={20} ry={9} fill="none" stroke={drawing.ring} strokeWidth={7} />

      {/* 4. O lenço de líder: menor, com a borda vermelha. */}
      <polygon points="232,148 352,148 292,236" fill={drawing.yellow} stroke={drawing.red} strokeWidth={7} strokeLinejoin="round" />

      <DiagramMarker x={78} y={58} number={1} />
      <DiagramLeader from={[176, 152]} to={[148, 152]} />
      <DiagramMarker x={188} y={152} number={2} />
      <DiagramLeader from={[333, 60]} to={[315, 60]} />
      <DiagramMarker x={340} y={60} number={3} />
      <DiagramMarker x={258} y={186} number={4} />
    </DiagramFrame>
  );
}
