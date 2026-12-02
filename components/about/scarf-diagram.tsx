// Esquema do lenço (revisão de 02/12/2026). Desenho pronto e conferido pelo Vitor, em
// design-ref/lenco-diagrama.svg, usado COMO ESTÁ: mesmas formas, mesmas cores do pano, mesmos
// <title> e <desc>, mesmos números e linhas de chamada.
//
// Por que o lenço pode ser desenhado e o emblema não: a regra "objeto real usa a arte oficial
// ou uma foto" vale para insígnia com arte oficial (emblema, bandeira, distintivo). O lenço não
// tem arte oficial para reproduzir; o esquema é ilustração, no enquadramento que as fotos de
// lenço usam: pano aberto, ponta para baixo, as duas pontas de cima enroladas em faixa passando
// pelo prendedor, e o emblema bordado no centro.
//
// Inline (componente), e não <img>: assim o desenho herda o tema da página.
// O que mudou na conversão, e por quê:
// - <g id="lenco"> virou id="lenco-desenho": "lenco" já é o id da <section> (o alvo do link
//   "Lenço" no índice da página). Dois ids iguais quebram o link.
// - As três cores de interface do arquivo são exatamente tokens do tema e viraram classes com o
//   mesmo valor: #FACC15 = cta, #0B0F0C = background, #F5F5F0 = foreground. As cores do pano
//   continuam como no arquivo.
// - Atributos em JSX (stroke-width → strokeWidth etc.), focusable="false" e largura fluida.
//
// Os números 1, 2 e 3 casam com a lista "O que todo lenço tem" (diagramNumber em
// lib/pathfinder-symbols.ts): 1 amarelo, 2 emblema bordado, 3 prendedor.
export function ScarfDiagram() {
  return (
    <svg
      viewBox="0 0 460 330"
      role="img"
      aria-labelledby="lencoTitulo lencoDesc"
      focusable="false"
      className="h-auto w-full"
    >
      <title id="lencoTitulo">Lenço de desbravador</title>
      <desc id="lencoDesc">
        Lenço amarelo em forma de triângulo, com a ponta para baixo. As duas pontas de cima são enroladas em faixa e
        passam por um prendedor. No centro do pano fica o emblema bordado.
      </desc>

      <g id="lenco-desenho">
        {/* faixa enrolada, lado esquerdo */}
        <path d="M 58 60 L 216 20 L 224 44 L 66 84 Z" fill="#E0A513" stroke="#A8780B" strokeWidth={2} strokeLinejoin="round" />
        {/* faixa enrolada, lado direito */}
        <path d="M 402 60 L 244 20 L 236 44 L 394 84 Z" fill="#E0A513" stroke="#A8780B" strokeWidth={2} strokeLinejoin="round" />

        {/* corpo do lenço */}
        <path
          d="M 66 84 Q 230 110 394 84 Q 322 192 230 292 Q 138 192 66 84 Z"
          fill="#F0B51C"
          stroke="#A8780B"
          strokeWidth={2}
          strokeLinejoin="round"
        />
        {/* dobra sugerida no pano */}
        <path d="M 150 120 Q 230 210 230 288" fill="none" stroke="#D29E12" strokeWidth={2} opacity={0.7} />
        <path d="M 310 120 Q 230 210 230 288" fill="none" stroke="#D29E12" strokeWidth={2} opacity={0.7} />

        {/* prendedor */}
        <rect x={204} y={8} width={52} height={44} rx={12} fill="#C08A0C" stroke="#7A5608" strokeWidth={2} />
        <rect x={214} y={18} width={32} height={24} rx={7} fill="#0F1A12" opacity={0.55} />

        {/* emblema bordado */}
        <ellipse cx={230} cy={178} rx={48} ry={38} fill="#D9A441" stroke="#7A5608" strokeWidth={2} />
        <ellipse cx={230} cy={178} rx={40} ry={31} fill="none" stroke="#7A5608" strokeWidth={1.5} opacity={0.8} />
        <path d="M 206 162 L 254 162 L 230 198 Z" fill="#D62828" stroke="#F4C20D" strokeWidth={3} strokeLinejoin="round" />
        <path d="M 219 169 L 241 169 L 230 187 Z" fill="#FFFFFF" />
        <path d="M 221 184 L 241 170" stroke="#1D3A8A" strokeWidth={3} strokeLinecap="round" />
      </g>

      {/* linhas de chamada: escura e larga por baixo (#0B0F0C = background), clara e fina por
          cima (#F5F5F0 = foreground) */}
      <g className="stroke-background" strokeWidth={4} fill="none" strokeLinecap="round">
        <path d="M 52 206 L 148 166" />
        <path d="M 408 182 L 280 179" />
        <path d="M 336 24 L 260 28" />
      </g>
      <g className="stroke-foreground" strokeWidth={1.8} fill="none" strokeLinecap="round">
        <path d="M 52 206 L 148 166" />
        <path d="M 408 182 L 280 179" />
        <path d="M 336 24 L 260 28" />
      </g>
      <g className="fill-foreground">
        <circle cx={148} cy={166} r={3.5} />
        <circle cx={280} cy={179} r={3.5} />
        <circle cx={260} cy={28} r={3.5} />
      </g>

      {/* números: círculo #FACC15 (cta) e algarismo #0B0F0C (background), 12,61:1 */}
      <g fontFamily="system-ui, sans-serif" fontSize={17} fontWeight={700} textAnchor="middle">
        <circle cx={34} cy={212} r={14} className="fill-cta" />
        <text x={34} y={218} className="fill-background">
          1
        </text>
        <circle cx={426} cy={183} r={14} className="fill-cta" />
        <text x={426} y={189} className="fill-background">
          2
        </text>
        <circle cx={352} cy={22} r={14} className="fill-cta" />
        <text x={352} y={28} className="fill-background">
          3
        </text>
      </g>
    </svg>
  );
}
