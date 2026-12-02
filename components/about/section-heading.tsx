// Peças comuns das seções de /sobre (etapa 11).

// Link de texto: 44px de altura (inline-flex + min-h-11) e sublinhado, para não depender só da
// cor. Foreground sobre background (17,65:1), background-raised e surface (8,33:1).
export const textLinkClassName = "inline-flex min-h-11 items-center text-foreground underline underline-offset-4";

// O mesmo link sobre paper (faixa clara): texto background (16,27:1) e anel de foco em surface
// (7,68:1). O anel padrão, accent, teria 1,47:1 sobre paper e sumiria.
export const paperTextLinkClassName =
  "inline-flex min-h-11 items-center font-semibold text-background underline underline-offset-4 focus-visible:outline-surface";

type SectionHeadingProps = {
  label: string;
  title: string;
  titleId: string;
  paragraphs: string[];
  // "dark": sobre background ou background-raised (rótulo em ember, 7,88:1 ou mais).
  // "paper": sobre a faixa clara (rótulo em surface, 7,68:1; ember reprova sobre paper).
  tone?: "dark" | "paper";
};

// Rótulo em estêncil, h2 e parágrafos de abertura. O h2 leva o id que a <section> usa no
// aria-labelledby. As entradas ao rolar são as mesmas da Home (globals.css).
export function SectionHeading({ label, title, titleId, paragraphs, tone = "dark" }: SectionHeadingProps) {
  const isPaper = tone === "paper";

  return (
    <>
      <p
        className={`reveal-on-scroll reveal-from-start label-stencil text-sm ${isPaper ? "text-surface" : "text-ember"}`}
      >
        {label}
      </p>
      <h2
        id={titleId}
        className="reveal-on-scroll reveal-wipe mt-2 font-display text-4xl leading-none font-extrabold text-balance uppercase md:text-5xl lg:text-6xl"
      >
        {title}
      </h2>
      {paragraphs.map((paragraph) => (
        <p
          key={paragraph}
          className={`reveal-on-scroll mt-3.5 max-w-[60ch] ${isPaper ? "text-paper-foreground" : "text-foreground-muted"}`}
        >
          {paragraph}
        </p>
      ))}
    </>
  );
}
