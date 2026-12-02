import type { Metadata } from "next";
import { textLinkClassName } from "@/components/about/section-heading";
import { PageIntro } from "@/components/page-intro";
import type { ListedSource } from "@/lib/content-schemas";
import { formatShortDate, joinWithAnd } from "@/lib/format";
import { buildPageMetadata } from "@/lib/seo";
import { sourcesContent } from "@/lib/sources-content";

// Título curto: o sufixo vem do title.template do layout (lib/seo.ts).
export const metadata: Metadata = buildPageMetadata({
  title: "Fontes",
  description: sourcesContent.intro.lead,
  path: "/fontes",
});

// /fontes (etapa 14). Server Component: vira HTML no build, sem JavaScript de página.
export default function SourcesPage() {
  const { groups, withoutLink } = sourcesContent;

  return (
    <>
      <PageIntro titleId="titulo-fontes" intro={sourcesContent.intro} />

      <div className="px-4 pt-10 pb-20">
        <div className="mx-auto grid max-w-6xl gap-14">
          {groups.map((group, index) => {
            const titleId = `titulo-fontes-${index + 1}`;
            return (
              <section key={group.title} aria-labelledby={titleId} className="max-w-3xl">
                <h2 id={titleId} className={sectionTitleClassName}>
                  {group.title}
                </h2>
                <ul role="list" className="mt-5 grid gap-5">
                  {group.items.map((item) => (
                    <SourceItem key={item.usedFor} item={item} />
                  ))}
                </ul>
              </section>
            );
          })}

          <section aria-labelledby="titulo-sem-link" className="max-w-3xl">
            <h2 id="titulo-sem-link" className={sectionTitleClassName}>
              {withoutLink.title}
            </h2>
            <ul role="list" className="mt-5 grid gap-5">
              {withoutLink.items.map((item) => (
                <li key={item.title}>
                  <p className="font-semibold">{item.title}</p>
                  <p className="mt-1 text-foreground-muted">{item.note}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}

const sectionTitleClassName = "font-display text-4xl leading-none font-extrabold uppercase md:text-5xl";

// Uma fonte: o link (ou só o título, quando não há página pública), para que ela serve e o dia
// da consulta. A mesma página consultada em dois dias mostra as duas datas.
function SourceItem({ item }: { item: ListedSource }) {
  const { title, url, publishedOn } = item.sources[0];
  const consultedOn = joinWithAnd(item.sources.map((source) => formatShortDate(source.consultedOn)));

  return (
    <li>
      {url === null ? (
        <p className="font-semibold">{title}</p>
      ) : (
        <a href={url} className={textLinkClassName}>
          {title}
        </a>
      )}
      <p className="text-foreground-muted">{item.usedFor}</p>
      <p className="text-sm text-foreground-muted">
        {publishedOn && `Publicada em ${formatShortDate(publishedOn)}. `}Consulta em {consultedOn}.
      </p>
    </li>
  );
}
