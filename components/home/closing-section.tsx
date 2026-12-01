import Link from "next/link";
import { MountainDivider } from "@/components/section-dividers";
import { WhatsappLink } from "@/components/whatsapp-link";
import { findAClubUrl } from "@/lib/navigation";

// Links dentro do texto: 44px de altura (inline-flex + min-h-11) e sublinhados,
// para não dependerem só da cor. Foreground sobre surface: 8,33:1.
const inlineLinkClassName =
  "inline-flex min-h-11 items-center text-foreground underline underline-offset-4";

// Chamada final, na faixa verde (surface) depois da silhueta de montanha.
// Também fecha /sobre e /historia.
// Sem número de WhatsApp, o botão some (return antecipado no WhatsappLink) e ficam só
// os links para /participe e "Encontre um clube".
export function ClosingSection() {
  return (
    <>
      <MountainDivider />

      <section aria-labelledby="titulo-chamada" className="bg-surface px-4 pt-6 pb-20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-7">
          <div>
            <h2 id="titulo-chamada" className="font-display text-closing font-extrabold text-balance uppercase">
              <span className="block">Tem de 10 a 15 anos?</span>{" "}
              <span className="block text-cta">Seu lugar é aqui.</span>
            </h2>
            {/* Texto genérico de propósito: as respostas de custo e uniforme ainda têm partes
                [A CONFIRMAR] (lib/participate-content.ts), então nada é prometido aqui. */}
            <p className="mt-4 text-foreground-muted">
              Pais e responsáveis: perguntas e respostas em{" "}
              <Link href="/participe" className={inlineLinkClassName}>
                Participe
              </Link>
              . Mora em outra cidade?{" "}
              <a href={findAClubUrl} className={inlineLinkClassName}>
                Encontre um clube
              </a>{" "}
              perto de você.
            </p>
          </div>

          <WhatsappLink size="extra-large" />
        </div>
      </section>
    </>
  );
}
