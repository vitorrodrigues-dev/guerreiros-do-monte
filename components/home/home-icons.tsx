import type { ReactNode } from "react";
import type { HomeIconName } from "@/lib/content-schemas";

// Ícones de traço da Home (desenhos do mockup, grade de 24×24).
// Decorativos: o texto ao lado já diz o que cada um representa, por isso aria-hidden.
// A cor vem de currentColor: quem usa escolhe com uma classe text-*.

// Só os traços de cada ícone; o <svg> em volta é o mesmo para todos.
const iconDrawings: Record<HomeIconName, ReactNode> = {
  // Montanha com bandeira (tripé: físico)
  "mountain-flag": (
    <>
      <path d="M2 21L10 7l4 6 2-3 6 11Z" />
      <path d="M10 7V2l4 1.6L10 5" />
    </>
  ),
  // Bússola com marcações (tripé: mental)
  "compass-rose": (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M15.5 8.5L13.4 13.4 8.5 15.5l2.1-4.9Z" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2" />
    </>
  ),
  // Chama sobre uma base (tripé: espiritual)
  flame: (
    <>
      <path d="M12 2.5c.8 3.6 5 5.6 5 10.2A5 5 0 0 1 7 12.7c0-2.2 1.2-3.6 2.4-4.6.2 1.8 1 2.8 2 3.2C11 8.6 11.2 5.2 12 2.5Z" />
      <path d="M5 21.5h14" />
    </>
  ),
  // Nó (especialidade: Nós e Amarras)
  knot: <path d="M3 12c0-4 4-6 7-3l4 6c3 3 7 1 7-3s-4-6-7-3l-4 6c-3 3-7 1-7-3Z" />,
  // Cruz de primeiros socorros
  "first-aid": (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M12 7.5v9M7.5 12h9" />
    </>
  ),
  // Barraca (especialidade: Arte de Acampar)
  tent: (
    <>
      <path d="M2 20L12 4l10 16Z" />
      <path d="M9 20l3-5 3 5" />
    </>
  ),
  // Bússola simples (especialidade: Orientação)
  compass: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M15.5 8.5L13.4 13.4 8.5 15.5l2.1-4.9Z" />
    </>
  ),
  // Lua e estrela (especialidade: Astronomia)
  "moon-star": (
    <>
      <path d="M14 3a8.5 8.5 0 1 0 7 12.5A7 7 0 0 1 14 3Z" />
      <path d="M18 3.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6Z" />
    </>
  ),
  // Monitor (especialidade: Computação)
  monitor: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </>
  ),
};

type HomeIconProps = {
  name: HomeIconName;
  className?: string;
};

export function HomeIcon({ name, className }: HomeIconProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {iconDrawings[name]}
    </svg>
  );
}
