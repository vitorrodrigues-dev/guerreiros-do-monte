import Image from "next/image";
import Link from "next/link";
import { mainNavigationLinks } from "@/lib/navigation";

// Calculado uma vez, quando o módulo roda no build (site estático): é o ano do build.
const buildYear = new Date().getFullYear();

// Server Component. Repete os links do menu: se o JavaScript falhar,
// a navegação continua disponível aqui.
// Sem emblema oficial dos Desbravadores até a AML autorizar: só o brasão do clube.
export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 md:flex-row md:justify-between">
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
          <ul className="flex flex-col md:flex-row md:flex-wrap">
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

      <div className="mx-auto max-w-6xl px-4 pb-10 text-sm text-foreground-muted">
        <p>
          <a
            href="https://clubes.adventistas.org"
            className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4"
          >
            Encontre um clube
          </a>
        </p>
        <p>© {buildYear} Clube de Desbravadores Guerreiros do Monte</p>
      </div>
    </footer>
  );
}
