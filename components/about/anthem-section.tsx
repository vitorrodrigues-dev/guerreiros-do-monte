import { textLinkClassName } from "@/components/about/section-heading";
import { aboutContent } from "@/lib/about-content";

// O hino (etapa 11), numa caixa curta: a história de 1949, a oficialização em 1952 e o link da
// página oficial. SEM A LETRA, nem um trecho: a partitura declara detentor de direitos.
export function AnthemSection() {
  const { anthem } = aboutContent;

  return (
    <section aria-labelledby="titulo-hino" id="hino" className="scroll-mt-6 px-4 py-18">
      <div className="reveal-on-scroll mx-auto max-w-3xl rounded-[1.25rem] border-2 border-border px-6 py-7 md:px-8">
        <p className="label-stencil text-sm text-ember">{anthem.label}</p>
        <h2 id="titulo-hino" className="mt-2 font-display text-4xl leading-none font-extrabold uppercase md:text-5xl">
          {anthem.title}
        </h2>
        {anthem.paragraphs.map((paragraph) => (
          <p key={paragraph} className="mt-3.5 text-foreground-muted">
            {paragraph}
          </p>
        ))}
        <p className="mt-2">
          <a href={anthem.link.url} className={textLinkClassName}>
            {anthem.link.text}
          </a>
        </p>
      </div>
    </section>
  );
}
