import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

// Com output: "export", o Next exige dizer que esta rota é estática (gerada uma vez no build).
export const dynamic = "force-static";

// Páginas que entram no índice em produção. A /galeria fica de fora: é sempre noindex.
const indexedPaths = ["/", "/sobre", "/historia", "/participe", "/privacidade"];

// sitemap.xml, gerado no build (estático).
// - Modo demo: lista vazia. O site inteiro está fora do índice; não faz sentido indicar páginas.
// - Produção: as páginas acima, com o domínio de NEXT_PUBLIC_SITE_URL.
// Sem lastModified: a data do build não é a data em que o conteúdo mudou.
export default function sitemap(): MetadataRoute.Sitemap {
  if (siteConfig.mode === "demo") {
    return [];
  }
  return indexedPaths.map((path) => ({ url: new URL(path, siteConfig.siteUrl).toString() }));
}
