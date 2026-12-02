import { officialPagesSchema } from "@/lib/content-schemas";

// Páginas oficiais que mais de um arquivo cita (etapa 14). Endereço, título e data da consulta
// ficam num lugar só. Se um endereço mudar, troque aqui e todas as páginas acompanham.
// A data muda só quando alguém abre a página de novo e confere o que o site diz dela.
export const officialPages = officialPagesSchema.parse({
  // Ideais, emblema, bandeira, hino e a regra do uniforme sem estampa militar.
  symbols: {
    title: "Símbolos – Desbravadores, portal adventistas.org",
    url: "https://www.adventistas.org/pt/desbravadores/simbolos/",
    consultedOn: "2026-12-01",
  },
  originHistory: {
    title: "Origem histórica – Desbravadores, portal adventistas.org",
    url: "https://www.adventistas.org/pt/desbravadores/origem-historica/",
    consultedOn: "2026-12-02",
  },
  whoWeAre: {
    title: "Quem somos – Desbravadores, portal adventistas.org",
    url: "https://www.adventistas.org/pt/desbravadores/quem-somos/",
    consultedOn: "2026-12-02",
  },
  classes: {
    title: "Classes – Desbravadores, portal adventistas.org",
    url: "https://www.adventistas.org/pt/desbravadores/classes/",
    publishedOn: "2013-04-23",
    consultedOn: "2026-12-02",
  },
  // O PDF do manual só abre em http. Este é o endereço da página oficial dele, em https.
  manual: {
    title: "Manual Administrativo de Desbravadores, com a errata de 17/11/2014",
    url: "https://www.adventistas.org/pt/desbravadores/manual-administrativo-de-desbravadores/",
    publishedOn: "2014-11-17",
    consultedOn: "2026-12-01",
  },
  suppliers: {
    title: "Fornecedores oficiais, no portal dos clubes",
    url: "https://clubes.adventistas.org/br/suppliers/",
    consultedOn: "2026-12-02",
  },
  // "avaliados de 01 a 05 estrelas pelo gerenciamento e organização de sua secretaria e
  // tesouraria no Sistema de Gerenciamento de Clubes (S.G.C)". "Acima de 800 pontos - 05 estrelas".
  starRules: {
    title: "Regras da classificação por estrelas, no portal dos clubes",
    url: "https://clubes.adventistas.org/br/about-score/",
    consultedOn: "2026-12-02",
  },
});
