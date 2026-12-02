import Image from "next/image";
import Link from "next/link";
import { MainMenu } from "@/components/main-menu";

// Server Component: o header inteiro vira HTML no build.
// Só o MainMenu (botão + lista de links) é Client Component.
// Sem a faixa "Versão de demonstração": ela saiu na etapa 9. A indexação, que dependia da
// mesma flag, agora tem a flag própria dela (ALLOW_INDEXING, em lib/site-config.ts).
export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <nav
        aria-label="Principal"
        className="mx-auto flex min-h-16 max-w-296 flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2"
      >
        {/* flex-1 no wrapper: a marca pode quebrar o nome em duas linhas para o botão
            caber na mesma linha, mas nunca encolhe abaixo da palavra mais longa.
            Por isso nada se sobrepõe: o que não cabe desce para a linha de baixo.
            O link fica só do tamanho do conteúdo (espaço vazio não vira link). */}
        <div className="flex-1">
          <Link href="/" className="flex min-h-11 w-fit items-center gap-3">
            {/* alt vazio: o nome do clube está em texto logo ao lado, no mesmo link. */}
            <Image
              src="/brasao-256.webp"
              alt=""
              width={256}
              height={231}
              loading="eager"
              className="h-11 w-auto shrink-0"
            />
            <span className="font-display text-lg leading-tight font-bold uppercase sm:text-xl md:text-lg lg:text-xl">
              Guerreiros do Monte
            </span>
          </Link>
        </div>

        <MainMenu />
      </nav>
    </header>
  );
}
