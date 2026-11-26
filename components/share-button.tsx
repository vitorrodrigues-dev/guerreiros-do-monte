"use client";

// Client Component porque precisa de:
// - navigator.share e navigator.clipboard: só existem no navegador;
// - usePathname: o endereço da página atual (o rodapé é o mesmo em todas as rotas);
// - useState: a mensagem "Link copiado".
//
// Sem JavaScript (e no HTML gerado no build), aparece só o link do WhatsApp, que funciona
// sozinho. Com JavaScript:
// - navegador com navigator.share (celular, Chrome e Edge no desktop): um botão
//   "Compartilhar" que abre o menu de compartilhamento do sistema;
// - sem navigator.share: o link do WhatsApp e o botão "Copiar link".
// Nenhum widget nem script de terceiros (CLAUDE.md).

import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";

type ShareButtonProps = {
  // Domínio do site (NEXT_PUBLIC_SITE_URL), vindo do rodapé (Server Component).
  siteUrl: string;
};

type ShareMode = "no-javascript" | "native" | "fallback";

// O navegador não avisa quando navigator.share aparece ou some: não há o que assinar.
const subscribeToNothing = () => () => {};

// useSyncExternalStore lê um valor de fora do React com segurança na hidratação:
// - no build e na hidratação, usa getServerSnapshot ("no-javascript");
// - logo depois, no navegador, troca para getSnapshot ("native" ou "fallback").
// Assim o HTML do build e o primeiro render no navegador são iguais (sem erro de hidratação).
function useShareMode(): ShareMode {
  return useSyncExternalStore(
    subscribeToNothing,
    () => (typeof navigator.share === "function" ? "native" : "fallback"),
    () => "no-javascript",
  );
}

// Altura mínima de 44px (min-h-11). Borda sobre o fundo: 3,24:1.
const shareControlClassName =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border-2 border-border px-4 font-semibold text-foreground hover:bg-surface";

export function ShareButton({ siteUrl }: ShareButtonProps) {
  const pathname = usePathname();
  const shareMode = useShareMode();
  const [copyStatus, setCopyStatus] = useState("");

  // A /galeria fica de fora: ela é sempre noindex e só tem fotos de crianças e adolescentes.
  // O site não convida a espalhar a página.
  if (pathname === "/galeria") {
    return null;
  }

  // Com JavaScript, o endereço vem da própria aba (window.location.origin): funciona mesmo se
  // NEXT_PUBLIC_SITE_URL estiver errada ou num link de pré-visualização da Vercel. No HTML do
  // build (sem JavaScript), o único jeito é o domínio de NEXT_PUBLIC_SITE_URL.
  // Ler window aqui é seguro: "no-javascript" é o valor da hidratação, então no primeiro
  // render no navegador este texto é igual ao do build.
  const origin = shareMode === "no-javascript" ? siteUrl : window.location.origin;
  const pageUrl = new URL(pathname, origin).toString();
  const shareText = `Guerreiros do Monte – Desbravadores de Machado Mineiro: ${pageUrl}`;
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  async function shareWithSystemMenu() {
    try {
      await navigator.share({ title: document.title, url: pageUrl });
    } catch {
      // A pessoa fechou o menu sem compartilhar (AbortError) ou o navegador recusou.
      // Não há nada a desfazer.
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopyStatus("Link copiado.");
    } catch {
      setCopyStatus("Não foi possível copiar o link.");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {shareMode === "native" ? (
        <button type="button" onClick={shareWithSystemMenu} className={shareControlClassName}>
          <ShareIcon />
          Compartilhar esta página
        </button>
      ) : (
        <>
          <a href={whatsappShareUrl} className={shareControlClassName}>
            Compartilhar pelo WhatsApp
          </a>
          {/* O botão de copiar depende de JavaScript: só aparece depois da hidratação. */}
          {shareMode === "fallback" && (
            <button type="button" onClick={copyLink} className={shareControlClassName}>
              Copiar link
            </button>
          )}
        </>
      )}
      {/* role="status": o leitor de tela anuncia "Link copiado" sem tirar o foco do botão. */}
      <p role="status" className="text-sm text-foreground-muted">
        {copyStatus}
      </p>
    </div>
  );
}

// Ícone de compartilhar (três pontos ligados). Decorativo: o texto do botão já explica.
function ShareIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      className="size-5"
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
    </svg>
  );
}
