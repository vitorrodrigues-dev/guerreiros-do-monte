import type { Metadata } from "next";
import { Barlow_Condensed, Source_Sans_3 } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

// Fonte do corpo: é variável (pesos 200 a 900 num arquivo só), por isso não precisa de "weight".
const bodyFont = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-sans-3",
});

// Fonte dos títulos: não é variável, então o peso é obrigatório. Só o 700 é usado por enquanto.
const headingFont = Barlow_Condensed({
  subsets: ["latin"],
  weight: "700",
  display: "swap",
  variable: "--font-barlow-condensed",
});

// Metadata mínima. Template de título, Open Graph e noindex do modo demo ficam para a etapa 6.
export const metadata: Metadata = {
  title: "Guerreiros do Monte – Desbravadores de Machado Mineiro",
  description:
    "Clube de Desbravadores Guerreiros do Monte, de Machado Mineiro (Águas Vermelhas/MG).",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${bodyFont.variable} ${headingFont.variable} h-full antialiased`}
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
