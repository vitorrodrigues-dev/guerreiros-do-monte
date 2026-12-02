import Link from "next/link";
import { textLinkClassName } from "@/components/about/section-heading";
import { FiveStarSeal } from "@/components/five-star-seal";
import { PagePhoto } from "@/components/page-photo";
import { Polaroid, polaroidTilts } from "@/components/polaroid";
import { aboutContent } from "@/lib/about-content";
import { clubPortal } from "@/lib/club-facts";
import { fiveStarClubs } from "@/lib/movement-facts";

// O clube: fundação, associação, reuniões, a contagem do portal, o selo 5 estrelas de 2025 e o
// link da página do clube no portal oficial (etapa 11). Mesmo desenho da ficha da Home: borda,
// cantos de 20px e painel surface.
export function ClubSection() {
  const { club } = aboutContent;

  return (
    // overflow-x-clip: a polaroide gira ao cair e passaria da borda da tela (rolagem lateral).
    <section aria-labelledby="titulo-clube" id="clube" className="scroll-mt-6 overflow-x-clip px-4 pt-10 pb-18">
      {/* Sem entrada ao rolar: este card fica na borda da primeira tela do celular. Com
          animation-timeline: view(), ele ficaria parado no meio do esmaecimento até a pessoa
          rolar (o Lighthouse mediu o contraste do texto meio apagado: 1,97:1). */}
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[1.25rem] border-2 border-border md:grid-cols-[1.2fr_0.8fr]">
        <div className="px-6 py-7">
          <p className="label-stencil text-sm text-ember">{club.label}</p>
          <h2
            id="titulo-clube"
            className="mt-2 font-display text-4xl leading-none font-extrabold uppercase md:text-5xl lg:text-6xl"
          >
            {club.title}
          </h2>
          {club.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4 max-w-[52ch] text-foreground-muted">
              {paragraph}
            </p>
          ))}
          <p className="mt-3 flex flex-wrap gap-x-6">
            <a href={clubPortal.source.url} className={textLinkClassName}>
              {club.portalLinkText}
            </a>
            <Link href="/historia" className={textLinkClassName}>
              {club.historyLinkText}
            </Link>
          </p>
        </div>

        {/* Sobre surface: texto secundário 5,84:1. Nada de ember em texto aqui (3,97:1). */}
        <div className="flex flex-col items-center justify-center gap-6 bg-surface px-6 py-10 text-center">
          <FiveStarSeal />
          <div>
            <p className="mx-auto max-w-[34ch] text-foreground-muted">{club.sealCaption}</p>
            <p className="mt-1">
              <a href={fiveStarClubs.rulesSource.url} className={textLinkClassName}>
                {club.sealLinkText}
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Foto de grupo do clube, numa polaroide (o alt descreve a cena). */}
      <div className="mx-auto mt-14 max-w-3xl px-2">
        <Polaroid tilt={polaroidTilts[0]}>
          <PagePhoto reference={club.photo} sizes="(min-width: 50rem) 46rem, calc(100vw - 3.25rem)" />
        </Polaroid>
      </div>
    </section>
  );
}
