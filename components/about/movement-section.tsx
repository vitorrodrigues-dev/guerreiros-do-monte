import { SectionHeading, textLinkClassName } from "@/components/about/section-heading";
import { PagePhoto } from "@/components/page-photo";
import { Polaroid, polaroidTilts } from "@/components/polaroid";
import { aboutContent, honorsRegisteredInSouthAmerica, movementScaleRows } from "@/lib/about-content";
import { formatShortDate } from "@/lib/format";
import { camporiFacts, movementScale } from "@/lib/movement-facts";

// O que é o Clube de Desbravadores: o movimento, a escala em números (com a data da consulta)
// e o Campori (etapa 11). Dados em lib/movement-facts.ts.
//
// Regra do Vitor sobre o Campori de 2027: o site não anuncia o que o clube ainda não fez. O
// Campori entra como parte do movimento; nada aqui diz ou dá a entender que o Guerreiros do
// Monte estará lá.
export function MovementSection() {
  const { movement } = aboutContent;
  // Fontes dos números do Campori: a notícia de cada edição que tem público.
  const camporiSources = camporiFacts.editions.flatMap((edition) =>
    edition.attendance ? [{ edition: edition.edition, source: edition.attendance.source }] : [],
  );

  return (
    <section
      aria-labelledby="titulo-movimento"
      id="movimento"
      className="scroll-mt-6 overflow-x-clip border-t border-line bg-background-raised px-4 py-18"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label={movement.label}
          title={movement.title}
          titleId="titulo-movimento"
          paragraphs={movement.paragraphs}
        />

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="reveal-on-scroll">
            {/* Tabela: compara os mesmos dois números em quatro recortes. Números alinhados à
                direita e com tabular-nums, para as casas ficarem uma embaixo da outra. */}
            <table className="w-full border-collapse text-left">
              <caption className="mb-4 text-left font-display text-3xl leading-none font-extrabold uppercase">
                {movement.scaleTitle}
              </caption>
              <thead>
                <tr className="border-b-2 border-border text-xs tracking-[0.12em] text-accent uppercase">
                  <th scope="col" className="py-2 pr-3 font-bold">
                    Onde
                  </th>
                  <th scope="col" className="py-2 pr-3 text-right font-bold">
                    Desbravadores
                  </th>
                  <th scope="col" className="py-2 text-right font-bold">
                    Clubes
                  </th>
                </tr>
              </thead>
              <tbody>
                {movementScaleRows.map((row) => (
                  <tr key={row.scope} className="border-b border-line">
                    <th scope="row" className="py-3 pr-3 font-semibold">
                      {row.scope}
                    </th>
                    <td className="py-3 pr-3 text-right font-display text-2xl font-bold tabular-nums md:text-3xl">
                      {row.pathfinders}
                    </td>
                    <td className="py-3 text-right font-display text-2xl font-bold tabular-nums md:text-3xl">
                      {row.clubs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-foreground-muted">
              {movement.honorsRegisteredLabel}:{" "}
              <strong className="font-display text-2xl font-bold text-foreground">{honorsRegisteredInSouthAmerica}</strong>
            </p>
            <p className="mt-3 text-sm text-foreground-muted">{movement.scaleNote}</p>
            <p>
              <a href={movementScale.source.url} className={textLinkClassName}>
                {movement.scaleLinkText}
              </a>
            </p>
          </div>

          {/* Multidão de lenço amarelo: a escala do movimento em foto. */}
          <div className="mx-auto w-full max-w-xl px-2">
            <Polaroid tilt={polaroidTilts[2]}>
              <PagePhoto reference={movement.photo} sizes="(min-width: 64rem) 28rem, calc(100vw - 3.25rem)" />
            </Polaroid>
          </div>
        </div>

        <div className="reveal-on-scroll mt-16 max-w-3xl border-t border-line pt-10">
          <h3 className="font-display text-4xl leading-none font-extrabold uppercase">{movement.campori.title}</h3>
          {movement.campori.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-3.5 text-foreground-muted">
              {paragraph}
            </p>
          ))}
          {/* Números de fonte externa: a notícia de cada um e a data da consulta. */}
          <ul className="mt-4 grid gap-1 text-sm text-foreground-muted">
            {camporiSources.map(({ edition, source }) => (
              <li key={edition}>
                {source.url ? (
                  <a href={source.url} className={`${textLinkClassName} text-sm`}>
                    {source.title}
                  </a>
                ) : (
                  source.title
                )}
                {source.publishedOn && <> (publicada em {formatShortDate(source.publishedOn)})</>}
              </li>
            ))}
            <li>Consulta em {formatShortDate(camporiFacts.consultedOn)}.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
