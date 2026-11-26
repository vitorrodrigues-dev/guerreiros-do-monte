import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

// Página 404 (endereço que não existe). No export, vira out/404.html.
// Sem ela, o Next usava a página padrão, em inglês, com dois <title> e duas meta robots
// (a do Next e a do layout). O Next ainda injeta sozinho um noindex em toda resposta 404.
export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: false },
};

const notFoundIntro = {
  label: "Erro 404",
  title: "Página não encontrada",
  lead: "Este endereço não existe no site do Guerreiros do Monte.",
};

export default function NotFound() {
  return (
    <>
      <PageIntro titleId="titulo-nao-encontrada" intro={notFoundIntro} />
      <section aria-labelledby="titulo-caminhos" className="px-4 pt-10 pb-20">
        <div className="mx-auto max-w-6xl">
          <h2
            id="titulo-caminhos"
            className="font-display text-4xl leading-none font-extrabold uppercase md:text-5xl"
          >
            Para onde ir
          </h2>
          <p className="mt-4">
            <Link href="/" className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4">
              Voltar para o início
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
