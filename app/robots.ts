import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

// Com output: "export", o Next exige dizer que esta rota é estática (gerada uma vez no build).
export const dynamic = "force-static";

// robots.txt, gerado no build (estático).
// - Modo demo: bloqueia tudo (CLAUDE.md).
// - Produção: libera o site e bloqueia /galeria (a página e as fotos, que ficam em
//   /galeria/...). A galeria também tem noindex na página e X-Robots-Tag no vercel.json.
export default function robots(): MetadataRoute.Robots {
  if (siteConfig.mode === "demo") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/galeria" },
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
  };
}
