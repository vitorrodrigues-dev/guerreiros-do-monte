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

// Destaque do "Participe" no desktop: borda e texto amarelos, como no mockup da etapa 3.5.
// Só aparência: no mobile o link fica igual aos outros e o comportamento do menu não muda.
const participeHighlightClassName =
  "md:border-2 md:border-cta md:px-4.5 md:font-semibold md:text-cta";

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
        onClick={() => setIsMenuOpen(!isMenuOpen)}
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
              className={`flex min-h-11 items-center rounded-xl px-3 underline-offset-4 hover:underline aria-[current=page]:text-accent aria-[current=page]:underline ${link.href === "/participe" ? participeHighlightClassName : ""}`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
