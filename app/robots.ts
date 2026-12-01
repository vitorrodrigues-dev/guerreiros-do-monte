import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

// Com output: "export", o Next exige dizer que esta rota é estática (gerada uma vez no build).
export const dynamic = "force-static";

// robots.txt, gerado no build (estático).
// - Indexação desligada (ALLOW_INDEXING diferente de "true", o padrão): bloqueia tudo.
// - Indexação ligada: libera o site e bloqueia "/galeria/", com barra: só as fotos, que ficam em
//   /galeria/<slug>-<largura>.avif|webp. A página /galeria (sem barra) fica liberada de
//   propósito, para o buscador ler o noindex dela (app/galeria/page.tsx). Bloqueada, ela nunca
//   seria baixada, o noindex nunca seria lido e o endereço ainda poderia aparecer na busca,
//   sem conteúdo, se alguém linkasse para ele. A terceira camada é o X-Robots-Tag do
//   vercel.json, na página e nas fotos.
export default function robots(): MetadataRoute.Robots {
  if (!siteConfig.allowIndexing) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/galeria/" },
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
  };
}
