import type { Metadata } from "next";
import { ActivitiesSection } from "@/components/home/activities-section";
import { ClassesSection } from "@/components/home/classes-section";
import { ClosingSection } from "@/components/home/closing-section";
import { ClubFactsSection } from "@/components/home/club-facts-section";
import { HomeHero } from "@/components/home/home-hero";
import { HonorsSection } from "@/components/home/honors-section";
import { TripodSection } from "@/components/home/tripod-section";
import { buildOrganizationJsonLd, buildPageMetadata, siteDescription } from "@/lib/seo";

// Sem title próprio: a Home usa o título padrão do layout (o nome do site).
// As polaroides têm fotos de grupo: noimageindex (lib/seo.ts).
export const metadata: Metadata = buildPageMetadata({
  description: siteDescription,
  path: "/",
  hasPhotosOfPeople: true,
});

// JSON-LD do clube, como texto. JSON.stringify não protege contra "</script>" dentro de um
// valor: trocar "<" por < (o mesmo caractere, escrito em JSON) impede que o texto feche
// a tag <script> antes da hora (recomendação da documentação do Next).
const organizationJsonLd = JSON.stringify(buildOrganizationJsonLd()).replace(/</g, "\\u003c");

// Home. Server Component: tudo vira HTML no build, sem JavaScript de página.
// Etapa 10: a faixa de especialidades (HonorsSection) entrou depois das classes; a ordem dela
// é sorteada a cada build (ver components/home/honors-section.tsx).
// O <main> vem do layout; aqui entram só as seções, na ordem do mockup aprovado
// (design-ref/home-acampamento.html). Cada seção tem o seu h2 e aria-labelledby;
// o único h1 está no hero.
//
// Fica de fora até a diretoria confirmar (só em comentário, nunca na tela):
// [A CONFIRMAR] endereço do ponto de encontro (ver club-facts-section.tsx)
// [A CONFIRMAR] o que significa "5 estrelas" (ver lib/about-content.ts)
// [A CONFIRMAR] se as reuniões param em férias e feriados
// A idade de cada classe saiu desta lista: tem fonte oficial (ver lib/home-content.ts).
export default function HomePage() {
  return (
    <>
      {/* <script> comum, e não next/script: JSON-LD é dado, não código que roda. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organizationJsonLd }} />
      <HomeHero />
      <TripodSection />
      <ClassesSection />
      <HonorsSection />
      <ActivitiesSection />
      <ClubFactsSection />
      <ClosingSection />
    </>
  );
}
