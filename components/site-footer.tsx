import Image from "next/image";
import Link from "next/link";
import { ShareButton } from "@/components/share-button";
import { findAClubUrl, mainNavigationLinks } from "@/lib/navigation";
import { siteConfig } from "@/lib/site-config";

// Calculado uma vez, quando o módulo roda no build (site estático): é o ano do build.
const buildYear = new Date().getFullYear();

// Server Component. Repete os links do menu: se o JavaScript falhar,
// a navegação continua disponível aqui.
//
// Emblema oficial dos Desbravadores (etapa 9): só aqui no rodapé, no canto de baixo, como selo
// de filiação. O brasão do clube continua sendo a marca principal, no alto (CLAUDE.md).
// Arquivo: public/emblema-desbravadores-256.webp, gerado com sharp a partir do arquivo do
// acervo (emblema-oficial-desbravadores.webp, 898 × 917), com 256px de largura, sem metadados
// e com o fundo transparente.
// [A CONFIRMAR] autorização da AML para o uso do emblema (sai na apresentação à diretoria).
//   Se não vier: apagar o <Image> do emblema e o arquivo.
export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      {/* Marca e navegação lado a lado só a partir de lg. Em 768px, lado a lado, o "Participe"
          caía sozinho numa segunda linha; empilhadas, os cinco links cabem numa linha só. */}
      <div className="mx-auto flex max-w-296 flex-col gap-8 px-4 py-10 lg:flex-row lg:justify-between">
        <div className="flex items-start gap-4">
          {/* alt vazio: o nome do clube está em texto logo ao lado. */}
          <Image
            src="/brasao-256.webp"
            alt=""
            width={256}
            height={231}
            className="h-14 w-auto shrink-0"
          />
          <div>
            <p className="font-display text-xl leading-tight font-bold uppercase">
              Guerreiros do Monte
            </p>
            <p className="text-sm text-foreground-muted">
              Clube de Desbravadores · Machado Mineiro, Águas Vermelhas/MG
            </p>
            <p className="text-sm text-foreground-muted">Associação Mineira Leste</p>
          </div>
        </div>

        <nav aria-label="Rodapé">
          <ul className="flex flex-col md:-ml-3 md:flex-row md:flex-wrap lg:ml-0">
            {mainNavigationLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex min-h-11 items-center underline-offset-4 hover:underline md:px-3"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* No celular, o emblema desce para depois do copyright. A partir de sm, ele fica no
          canto de baixo à direita, alinhado com a última linha. */}
      <div className="mx-auto flex max-w-296 flex-col gap-6 px-4 pb-10 text-sm text-foreground-muted sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex flex-wrap gap-x-6">
            <a
              href={findAClubUrl}
              className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4"
            >
              Encontre um clube
            </a>
            <Link
              href="/fontes"
              // min-w-11: a palavra tem 39px de largura, e o alvo mínimo é 44px.
              className="inline-flex min-h-11 min-w-11 items-center text-foreground underline underline-offset-4"
            >
              Fontes
            </Link>
            <Link
              href="/privacidade"
              className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4"
            >
              Privacidade
            </Link>
          </p>
          <div className="my-4">
            <ShareButton siteUrl={siteConfig.siteUrl} />
          </div>
          <p>© {buildYear} Clube de Desbravadores Guerreiros do Monte</p>
        </div>

        {/* alt com texto: o emblema informa a filiação do clube, não é só enfeite. */}
        <Image
          src="/emblema-desbravadores-256.webp"
          alt="Emblema oficial do Clube de Desbravadores"
          width={256}
          height={261}
          className="h-16 w-auto shrink-0 self-start sm:self-end"
        />
      </div>
    </footer>
  );
}
