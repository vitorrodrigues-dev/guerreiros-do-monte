"use client";

// Client Component porque precisa de:
// - useState: saber se o menu está aberto no mobile;
// - listener de teclado: fechar com Esc;
// - usePathname: marcar o link da página atual (aria-current) e fechar o menu ao trocar de rota.
// Devolve um fragmento (botão + lista) para os dois ficarem lado a lado com a marca,
// dentro do <nav> que o SiteHeader (Server Component) desenha.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mainNavigationLinks } from "@/lib/navigation";

// Links do menu. Entre md e lg (768 a 1023px) ficam mais compactos (fonte de 16px e menos
// respiro): com 18px, o "Participe" quebrava para a linha de baixo em 768px quando a barra
// de rolagem do Windows ocupa 15px da tela.
// O respiro lateral (padding) fica separado: o "Participe" tem o seu, maior, e as duas
// versões nunca vão juntas no mesmo link (classes que brigam dependem da ordem do CSS gerado).
const menuLinkClassName =
  "flex min-h-11 items-center rounded-xl underline-offset-4 hover:underline md:text-base lg:text-lg";
const regularLinkPaddingClassName = "px-3 md:px-2.5 lg:px-3";

// Página atual (aria-current="page"): texto accent, sublinhado grosso e um fundo sutil.
// Não depende só da cor: o sublinhado também marca o item.
const currentLinkClassName =
  "aria-[current=page]:bg-surface/40 aria-[current=page]:text-accent aria-[current=page]:underline aria-[current=page]:decoration-2";

// Destaque do "Participe" no desktop: borda e texto amarelos, como no mockup da etapa 3.5.
// Quando /participe é a página atual, o botão fica cheio (fundo amarelo, texto preto) em vez
// de ganhar o verde do item atual dentro da borda amarela.
// Só aparência: no mobile o link fica igual aos outros e o comportamento do menu não muda.
const participeHighlightClassName =
  "px-3 md:border-2 md:border-cta md:px-3.5 md:font-semibold md:text-cta lg:px-4.5 md:aria-[current=page]:bg-cta md:aria-[current=page]:text-cta-foreground md:aria-[current=page]:no-underline";

export function MainMenu() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Guarda o pathname do render anterior. Se a rota mudou (link do menu, logo,
  // botão voltar do navegador), fecha o menu durante o próprio render.
  // É o padrão do React para "ajustar estado quando uma prop muda", sem useEffect:
  // o lint do projeto proíbe setState direto dentro de efeito (react-hooks/set-state-in-effect).
  const [previousPathname, setPreviousPathname] = useState(pathname);
  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setIsMenuOpen(false);
  }

  // Enquanto o menu está aberto, Esc fecha e devolve o foco ao botão.
  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    function closeMenuOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", closeMenuOnEscape);
    return () => document.removeEventListener("keydown", closeMenuOnEscape);
  }, [isMenuOpen]);

  return (
    <>
      <button
        ref={menuButtonRef}
        type="button"
        aria-expanded={isMenuOpen}
        aria-controls="menu-principal"
        onClick={() => setIsMenuOpen((aberto) => !aberto)}
        className="ml-auto inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-xl px-3 font-semibold hover:bg-surface md:hidden"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="size-5"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        Menu
      </button>

      {/* A lista fica sempre no DOM (o aria-controls precisa do id).
          No mobile alterna entre hidden e flex; a partir de md fica sempre visível. */}
      <ul
        id="menu-principal"
        className={`${isMenuOpen ? "flex" : "hidden"} basis-full flex-col gap-1 pb-2 md:flex md:basis-auto md:flex-row md:pb-0`}
      >
        {mainNavigationLinks.map((link) => (
          <li key={link.href}>
            {/* Fecha ao tocar. Tocar no link da página atual não muda o pathname,
                então o reset lá em cima não dispara. Voltar/Avançar continuam por conta dele. */}
            <Link
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`${menuLinkClassName} ${currentLinkClassName} ${link.href === "/participe" ? participeHighlightClassName : regularLinkPaddingClassName}`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
