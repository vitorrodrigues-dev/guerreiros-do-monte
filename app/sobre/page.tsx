import type { Metadata } from "next";
import { AboutContents } from "@/components/about/about-contents";
import { AnthemSection } from "@/components/about/anthem-section";
import { ClassesDetailSection } from "@/components/about/classes-detail-section";
import { ClubSection } from "@/components/about/club-section";
import { EmblemSection } from "@/components/about/emblem-section";
import { FlagsSection } from "@/components/about/flags-section";
import { IdealsSection } from "@/components/about/ideals-section";
import { ImpactSection } from "@/components/about/impact-section";
import { MovementSection } from "@/components/about/movement-section";
import { ScarfSection } from "@/components/about/scarf-section";
import { ClosingSection } from "@/components/home/closing-section";
import { PageIntro } from "@/components/page-intro";
import { aboutContent } from "@/lib/about-content";
import { buildPageMetadata } from "@/lib/seo";

// Título curto: o sufixo "| Guerreiros do Monte – Desbravadores de Machado Mineiro" vem do
// title.template do layout. As fotos de grupo pedem noimageindex (lib/seo.ts).
export const metadata: Metadata = buildPageMetadata({
  title: aboutContent.intro.title,
  description: aboutContent.intro.lead,
  path: "/sobre",
  hasPhotosOfPeople: true,
});

// /sobre, "o que é ser Desbravador" (etapa 11). Server Component: vira HTML no build, sem
// JavaScript de página.
//
// A Home provoca, o Sobre aprofunda. Nenhum componente de conteúdo aparece nas duas páginas:
// o tripé e a faixa de especialidades ficam só na Home; as classes aparecem aqui numa versão
// própria (ClassesDetailSection), com a cor de cada uma. Só a chamada final (ClosingSection),
// que não é conteúdo, se repete.
//
// Fundos em alternância: background, background-raised e a faixa de papel dos ideais.
// Os diagramas (emblema, lenço, bandeiras) ficam sobre fundo escuro.
export default function AboutPage() {
  return (
    <>
      <PageIntro titleId="titulo-sobre" intro={aboutContent.intro} />
      <AboutContents />
      <ClubSection />
      <MovementSection />
      <ClassesDetailSection />
      <IdealsSection />
      <EmblemSection />
      <ScarfSection />
      <FlagsSection />
      <ImpactSection />
      <AnthemSection />
      <ClosingSection />
    </>
  );
}
