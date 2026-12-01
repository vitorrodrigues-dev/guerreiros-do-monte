import type { Metadata } from "next";
import { clubPortal } from "@/lib/club-facts";
import { siteConfig } from "@/lib/site-config";

// SEO (etapa 6): metadata de cada página, robots por modo e o JSON-LD do clube.
// Regras no CLAUDE.md, seções "SEO" e "Modo demonstração".
// A indexação depende só de ALLOW_INDEXING (lib/site-config.ts), desligada por padrão.

// Nome do site, sempre com "Machado Mineiro": existem outros clubes com o mesmo nome.
export const siteName = "Guerreiros do Monte – Desbravadores de Machado Mineiro";

// Template de título do CLAUDE.md. O layout aplica em toda página que tem title próprio:
// "Sobre o clube" vira "Sobre o clube | Guerreiros do Monte – Desbravadores de Machado Mineiro".
export const titleTemplate = `%s | ${siteName}`;

export const siteDescription =
  "Clube de Desbravadores Guerreiros do Monte, de Machado Mineiro (Águas Vermelhas/MG).";

type RobotsOptions = {
  // Página com foto de pessoas (Home, /sobre, /galeria): noimageindex também em produção.
  hasPhotosOfPeople?: boolean;
  // Página sempre fora do índice, mesmo com a indexação ligada (/galeria).
  alwaysNoindex?: boolean;
};

// Sem ALLOW_INDEXING=true, o site inteiro fica fora do índice (noindex, nofollow).
// Com ela ligada, só a /galeria continua fora.
export function buildRobots({ hasPhotosOfPeople = false, alwaysNoindex = false }: RobotsOptions = {}) {
  const indexable = siteConfig.allowIndexing && !alwaysNoindex;
  return {
    index: indexable,
    follow: indexable,
    // undefined: a diretiva nem aparece na tag. true: "noimageindex".
    noimageindex: hasPhotosOfPeople ? true : undefined,
  } satisfies Metadata["robots"];
}

type PageMetadataOptions = RobotsOptions & {
  // Título curto da página ("Sobre o clube"). Sem title: é a Home, com o nome do site.
  title?: string;
  description: string;
  // Caminho da página ("/sobre"). Vira o canonical e o og:url (o metadataBase do layout
  // completa com o domínio de NEXT_PUBLIC_SITE_URL).
  path: string;
};

// Imagem de compartilhamento: gerada por app/opengraph-image.tsx (brasão, sem pessoas).
// Precisa ser citada aqui: quando a página define openGraph, o Next deixa de herdar a
// imagem do arquivo da raiz (conferido no build: só a Home tinha og:image).
const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Brasão do Clube de Desbravadores Guerreiros do Monte, de Machado Mineiro",
};

// Metadata completa de uma página. Cada page.tsx exporta o resultado desta função.
// Por que repetir openGraph e twitter em toda página? O Next junta a metadata do layout com
// a da página de forma RASA: se a página define openGraph, o openGraph do layout some
// inteiro. Montar tudo aqui evita páginas com og:url ou og:title errados.
export function buildPageMetadata({ title, description, path, ...robotsOptions }: PageMetadataOptions): Metadata {
  const fullTitle = title ? titleTemplate.replace("%s", title) : siteName;

  return {
    // Com title, o template do layout completa. Sem title, fica o padrão do layout.
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName,
      title: fullTitle,
      description,
      url: path,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImage],
    },
    robots: buildRobots(robotsOptions),
  };
}

// JSON-LD do clube (schema.org). Vai só na Home.
// - "NGO" (organização sem fins lucrativos), nunca "LocalBusiness" (CLAUDE.md).
// - Só fatos verificados: fundação e associação (portal oficial, lib/club-facts.ts) e localidade.
// - sameAs: outras páginas que são do MESMO clube. Ajuda o buscador a ligar o site ao perfil
//   do clube no portal oficial (etapa 9).
//   [A CONFIRMAR] endereço do Instagram do clube: entra em sameAs ao lado do portal. O endereço
//   não está nos dados verificados da revisão de conteúdo, então não foi adivinhado.
export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: "Clube de Desbravadores Guerreiros do Monte",
    alternateName: "Guerreiros do Monte",
    description: siteDescription,
    url: `${siteConfig.siteUrl}/`,
    logo: `${siteConfig.siteUrl}/brasao-960.webp`,
    foundingDate: clubPortal.foundedOn,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Machado Mineiro",
      addressRegion: "MG",
      addressCountry: "BR",
    },
    parentOrganization: {
      "@type": "Organization",
      name: clubPortal.association,
    },
    sameAs: [clubPortal.source.url],
  };
}
