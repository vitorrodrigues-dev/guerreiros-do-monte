// Links da navegação principal. O menu do header (MainMenu) e o footer usam esta lista.
// O footer é Server Component: se o JavaScript falhar, a navegação continua lá.
export const mainNavigationLinks = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Sobre" },
  { href: "/historia", label: "História" },
  { href: "/galeria", label: "Galeria" },
  { href: "/participe", label: "Participe" },
];

// Link "Encontre um clube" (portal oficial dos clubes). Usado pelo footer, pela chamada
// final (Home, /sobre e /historia) e por /participe.
export const findAClubUrl = "https://clubes.adventistas.org";
