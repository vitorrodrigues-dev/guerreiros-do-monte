import type { Metadata } from "next";
import { Barlow_Condensed, Saira_Stencil, Source_Sans_3 } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { buildRobots, siteDescription, siteName, titleTemplate } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

// Fonte do corpo: é variável (pesos 200 a 900 num arquivo só), por isso não precisa de "weight".
const bodyFont = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-sans-3",
});

// Fonte dos títulos: não é variável, então os pesos são obrigatórios.
// 700 na marca do header e do footer; 800 nos títulos da Home (mockup da etapa 3.5).
const headingFont = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
  variable: "--font-barlow-condensed",
});

// Fonte de rótulos curtos, em estêncil. O mockup cita "Saira Stencil One", mas o catálogo
// do next/font só tem "Saira Stencil" (a mesma família, agora variável). Só o peso 400.
const stencilFont = Saira_Stencil({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-saira-stencil",
});

// Metadata base de todas as páginas (etapa 6). Cada page.tsx completa com a sua
// (lib/seo.ts: título curto, descrição, canonical, Open Graph e robots).
// - metadataBase: o domínio de NEXT_PUBLIC_SITE_URL. Com ele, "/sobre" vira URL absoluta
//   no canonical e no og:url.
// - title.template: a página escreve só "Sobre o clube"; o sufixo com "Machado Mineiro"
//   vem daqui (CLAUDE.md).
// - robots: sem ALLOW_INDEXING=true, o site inteiro fica fora do índice.
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: { default: siteName, template: titleTemplate },
  description: siteDescription,
  robots: buildRobots(),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${bodyFont.variable} ${headingFont.variable} ${stencilFont.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {/* Primeiro elemento focável da página. Fica fora da tela até receber foco pelo Tab. */}
        <a
          href="#conteudo"
          className="absolute top-4 left-4 z-50 -translate-y-[200%] rounded-xl bg-cta px-4 py-3 font-semibold text-cta-foreground focus:translate-y-0"
        >
          Pular para o conteúdo
        </a>

        <SiteHeader />

        {/* tabIndex={-1}: o skip link consegue mover o foco para cá em todos os navegadores.
            O <main> não entra na ordem do Tab, então tirar o contorno aqui não prejudica ninguém. */}
        <main id="conteudo" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>

        <SiteFooter />
      </body>
    </html>
  );
}
