import { ActivitiesSection } from "@/components/home/activities-section";
import { ClassesSection } from "@/components/home/classes-section";
import { ClosingSection } from "@/components/home/closing-section";
import { ClubFactsSection } from "@/components/home/club-facts-section";
import { HomeHero } from "@/components/home/home-hero";
import { TripodSection } from "@/components/home/tripod-section";

// Home. Server Component: tudo vira HTML no build, sem JavaScript de página.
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
      <HomeHero />
      <TripodSection />
      <ClassesSection />
      <ActivitiesSection />
      <ClubFactsSection />
      <ClosingSection />
    </>
  );
}
