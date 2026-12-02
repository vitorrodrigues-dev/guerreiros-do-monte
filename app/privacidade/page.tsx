import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { WhatsappLink } from "@/components/whatsapp-link";
import { privacyContent } from "@/lib/privacy-content";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

// Título curto: o sufixo vem do title.template do layout (lib/seo.ts).
export const metadata: Metadata = buildPageMetadata({
  title: "Privacidade",
  description: privacyContent.intro.lead,
  path: "/privacidade",
});

// /privacidade (etapa 7). Server Component: vira HTML no build, sem JavaScript de página.
// Curta e só com o que o código confirma (ver lib/privacy-content.ts, que lista onde cada
// frase é confirmada e o que ainda é [A CONFIRMAR]).
export default function PrivacyPage() {
  const { sections, removal } = privacyContent;

  return (
    <>
      <PageIntro titleId="titulo-privacidade" intro={privacyContent.intro} />

      {/* A caixa de fora tem a largura das outras páginas (os títulos alinham com o h1); a de
          dentro limita a linha de texto. */}
      <div className="px-4 pt-10 pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid max-w-3xl gap-14">
            {sections.map((section, index) => {
              const titleId = `titulo-privacidade-${index + 1}`;
              return (
                <section key={section.title} aria-labelledby={titleId}>
                  <h2
                    id={titleId}
                    className="font-display text-4xl leading-none font-extrabold uppercase md:text-5xl"
                  >
                    {section.title}
                  </h2>
                  {/* role="list": sem marcador visível do navegador, o Safari com VoiceOver deixa
                      de anunciar a lista. O traço accent é decorativo. */}
                  <ul role="list" className="mt-5 grid gap-3">
                    {section.items.map((item) => (
                      <li key={item} className="flex gap-3 text-foreground-muted">
                        <span aria-hidden="true" className="mt-3 h-0.5 w-4 flex-none bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}

            {/* Pedido de remoção, na ficha com borda (mesmo desenho das fichas de /sobre e /participe). */}
            <section
              aria-labelledby="titulo-remocao"
              className="rounded-[1.25rem] border-2 border-border px-6 py-7"
            >
              <h2
                id="titulo-remocao"
                className="font-display text-4xl leading-none font-extrabold uppercase md:text-5xl"
              >
                {removal.title}
              </h2>
              {siteConfig.whatsappNumber !== null ? (
                <>
                  <p className="mt-4 text-foreground-muted">{removal.text}</p>
                  <div className="mt-6">
                    <WhatsappLink size="large" purpose="photo-removal" />
                  </div>
                </>
              ) : (
                <p className="mt-4 text-foreground-muted">{removal.textWithoutWhatsapp}</p>
              )}
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
