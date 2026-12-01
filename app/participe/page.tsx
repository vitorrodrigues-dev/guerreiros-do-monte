import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { PagePhoto } from "@/components/page-photo";
import { Polaroid, polaroidTilts } from "@/components/polaroid";
import { MountainDivider } from "@/components/section-dividers";
import { WhatsappLink } from "@/components/whatsapp-link";
import { meetingSchedule } from "@/lib/club-facts";
import { findAClubUrl } from "@/lib/navigation";
import { participateContent } from "@/lib/participate-content";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

// Título curto: o sufixo vem do title.template do layout (lib/seo.ts).
// A foto desta página (portal do Campori) não tem pessoas: sem noimageindex.
export const metadata: Metadata = buildPageMetadata({
  title: "Como participar",
  description: participateContent.intro.lead,
  path: "/participe",
});

// /participe. Server Component: vira HTML no build, sem JavaScript de página.
// O FAQ usa <details>/<summary>, que abre e fecha sem JavaScript nenhum.
// Textos em lib/participate-content.ts (validados com zod); as perguntas sem resposta
// ficam lá, só em comentário.
export default function ParticipatePage() {
  return (
    <>
      <PageIntro titleId="titulo-participe" intro={participateContent.intro} />
      <BasicsSection />
      <FaqSection />
      {/* Sem número de WhatsApp válido, a seção inteira some: o texto "fale pelo WhatsApp"
          ficaria sem botão. É a mesma condição do return antecipado do WhatsappLink. */}
      {siteConfig.whatsappNumber !== null && <ContactSection />}
    </>
  );
}

// Links de texto: 44px de altura (inline-flex + min-h-11) e sublinhados, para não
// dependerem só da cor. Foreground sobre background (17,65:1) e sobre surface (8,33:1).
const textLinkClassName =
  "inline-flex min-h-11 items-center text-foreground underline underline-offset-4";

// Rótulo de cada item da ficha (<dt>): accent sobre o fundo, 11,08:1. Igual à ficha da Home.
const termClassName = "text-xs font-bold tracking-[0.12em] text-accent uppercase";

// Valor em destaque na ficha (idade e horário).
const highlightedValueClassName = "mt-0.5 font-display text-4xl leading-none font-extrabold uppercase";

// O básico: ficha com idade, reuniões e localidade (com o link do mapa),
// e o painel verde para quem mora em outra cidade.
function BasicsSection() {
  const { basics } = participateContent;

  return (
    <section aria-labelledby="titulo-basico" className="px-4 pt-10 pb-18">
      <div className="reveal-on-scroll mx-auto grid max-w-6xl overflow-hidden rounded-[1.25rem] border-2 border-border md:grid-cols-[1.2fr_0.8fr]">
        <div className="px-6 py-7">
          <p className="label-stencil text-sm text-ember">{basics.label}</p>
          <h2
            id="titulo-basico"
            className="mt-2 font-display text-4xl leading-none font-extrabold uppercase md:text-5xl lg:text-6xl"
          >
            {basics.title}
          </h2>

          <dl className="mt-6 grid gap-5">
            <div>
              <dt className={termClassName}>{basics.age.term}</dt>
              <dd className={highlightedValueClassName}>{basics.age.text}</dd>
            </div>
            <div>
              <dt className={termClassName}>{basics.meetings.term}</dt>
              <dd className={highlightedValueClassName}>
                {meetingSchedule.dayLabel},{" "}
                <time dateTime={meetingSchedule.start.dateTime}>{meetingSchedule.start.label}</time>{" "}
                às&nbsp;<time dateTime={meetingSchedule.end.dateTime}>{meetingSchedule.end.label}</time>
              </dd>
            </div>
            <div>
              <dt className={termClassName}>{basics.locality.term}</dt>
              <dd className="mt-0.5">
                <span className="block">{basics.locality.text}</span>
                {/* Link para o mapa, sem iframe: nada de script de terceiros na página. */}
                <a href={basics.locality.mapUrl} className={textLinkClassName}>
                  {basics.locality.mapLinkText}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {/* Sobre surface: só foreground e texto grande. */}
        <div className="flex flex-col justify-center gap-2 bg-surface px-6 py-10">
          <p className="font-display text-3xl leading-none font-extrabold uppercase">
            {basics.otherCityQuestion}
          </p>
          <p>
            <a href={findAClubUrl} className={textLinkClassName}>
              {basics.findAClubLinkText}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

// Perguntas e respostas, cada uma num <details> nativo: abre e fecha com clique, toque,
// Enter ou Espaço, e o leitor de tela anuncia se está aberto ou fechado.
// A pergunta fica como texto no <summary>, sem heading dentro: heading dentro de summary
// perde a semântica em vários leitores de tela.
function FaqSection() {
  const { faq } = participateContent;

  return (
    <section
      aria-labelledby="titulo-perguntas"
      // overflow-x-clip: a polaroide gira ao cair e passaria da borda da tela.
      className="overflow-x-clip border-t border-line bg-background-raised px-4 pt-18 pb-22"
    >
      <div className="mx-auto max-w-6xl">
        {/* Ember sobre background-raised: 7,88:1. */}
        <p className="label-stencil text-sm text-ember">{faq.label}</p>
        <h2
          id="titulo-perguntas"
          className="mt-2 font-display text-4xl leading-none font-extrabold uppercase md:text-5xl lg:text-6xl"
        >
          {faq.title}
        </h2>

        <div className="mt-9 grid items-start gap-12 lg:grid-cols-[minmax(0,48rem)_minmax(0,1fr)]">
          <FaqList />
          {/* Foto sem pessoas: o portal de bambu de um Campori. */}
          <div className="mx-auto w-full max-w-md px-2 lg:mt-2">
            <Polaroid tilt={polaroidTilts[1]}>
              <PagePhoto
                reference={faq.photo}
                sizes="(min-width: 64rem) 20rem, (min-width: 30rem) 26rem, calc(100vw - 3.25rem)"
              />
            </Polaroid>
          </div>
        </div>
      </div>
    </section>
  );
}

// As perguntas do FAQ, cada uma num <details>.
function FaqList() {
  const { faq } = participateContent;

  return (
    <div className="grid gap-4">
      {faq.items.map((item) => (
        <details key={item.question} className="group rounded-2xl border-2 border-border bg-background">
          {/* list-none e o ::-webkit-details-marker escondem a setinha padrão
              (o segundo é para o Safari); o ícone +/× entra no lugar dela. */}
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-3 font-display text-2xl leading-tight font-bold [&::-webkit-details-marker]:hidden">
            {item.question}
            <OpenCloseIcon />
          </summary>
          <div className="grid gap-2 px-5 pb-5">
            {item.answer.map((paragraph) => (
              <p key={paragraph} className="text-foreground-muted">
                {paragraph}
              </p>
            ))}
            {/* Fonte oficial da resposta, quando existe (ex.: Manual Administrativo). */}
            {item.link && (
              <p>
                <a href={item.link.url} className={textLinkClassName}>
                  {item.link.text}
                </a>
              </p>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}

// "+" que vira "×" quando o <details> abre (gira 45°). Decorativo: o estado aberto/fechado
// o navegador já informa ao leitor de tela. O giro só anima com movimento permitido.
function OpenCloseIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      className="size-6 flex-none text-accent group-open:rotate-45 motion-safe:transition-transform motion-safe:duration-200"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

// Contato pelo WhatsApp, na faixa verde depois da montanha (como a chamada final da Home).
// Só é desenhada quando há número válido (ver ParticipatePage).
function ContactSection() {
  const { contact } = participateContent;

  return (
    <>
      {/* O fundo da montanha acompanha a faixa do FAQ (background-raised), sem emenda. */}
      <div className="bg-background-raised">
        <MountainDivider />
      </div>

      <section aria-labelledby="titulo-contato" className="bg-surface px-4 pt-6 pb-20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-7">
          <div>
            <h2
              id="titulo-contato"
              className="max-w-[18ch] font-display text-4xl leading-none font-extrabold text-balance uppercase md:text-5xl lg:text-6xl"
            >
              {contact.title}
            </h2>
            <p className="mt-4 text-foreground-muted">{contact.text}</p>
          </div>

          <WhatsappLink size="extra-large" />
        </div>
      </section>
    </>
  );
}
