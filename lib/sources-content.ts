import { clubPortal } from "@/lib/club-facts";
import { sourcesContentSchema } from "@/lib/content-schemas";
import { formatShortDate } from "@/lib/format";
import { firstCampArticle } from "@/lib/history-content";
import { tripod } from "@/lib/home-content";
import { honorCatalog } from "@/lib/honor-areas";
import { impactCases } from "@/lib/impact-cases";
import { camporiFacts, fiveStarClubs, movementScale } from "@/lib/movement-facts";
import { officialPages } from "@/lib/official-pages";

// Textos de /fontes (etapa 14). As fontes vêm dos arquivos de dados: aqui fica só a ordem e para
// que cada uma serve. Assim, o endereço e a data nunca ficam diferentes dos que a página usa.
//
// O design-ref/check.mjs confere o caminho contrário: todo link de fonte que aparece no site
// precisa estar nesta página.
export const sourcesContent = sourcesContentSchema.parse({
  intro: {
    label: "Fontes",
    title: "De onde vem cada informação",
    lead: "As fontes que este site usa, com o link e o dia em que cada página foi consultada.",
  },
  groups: [
    {
      title: "O clube",
      items: [
        { usedFor: "Data da fundação, número de membros e as 5 estrelas de 2025.", sources: [clubPortal.source] },
        { usedFor: "Como um clube chega a 5 estrelas.", sources: [officialPages.starRules] },
      ],
    },
    {
      title: "O movimento",
      items: [
        {
          usedFor: "Números do movimento, os oito países da Divisão Sul-Americana e quantos clubes são 5 estrelas.",
          // A mesma página, consultada em dois dias.
          sources: [movementScale.source, fiveStarClubs.source],
        },
        { usedFor: "Os marcos de 1926 a 1984, menos a bandeira de 1948.", sources: [officialPages.originHistory] },
        { usedFor: "O estado onde foi o acampamento de 1926.", sources: [firstCampArticle] },
        {
          usedFor: "Os ideais, o emblema, a bandeira, o hino e a regra do uniforme sem estampa militar.",
          sources: [officialPages.symbols],
        },
        { usedFor: "A idade e a cor de cada classe.", sources: [officialPages.classes] },
        { usedFor: "As áreas e os nomes das especialidades.", sources: [honorCatalog.source] },
        {
          usedFor: "A correção sobre o Propósito e as regras de segurança das saídas.",
          sources: [officialPages.manual],
        },
        { usedFor: "Quem pode participar.", sources: [officialPages.whoWeAre] },
        { usedFor: "Onde comprar o uniforme.", sources: [officialPages.suppliers] },
      ],
    },
    {
      title: "Campori",
      items: camporiFacts.editions.flatMap((edition) =>
        edition.attendance
          ? [{ usedFor: `Público do Campori de ${edition.dateLabel}.`, sources: [edition.attendance.source] }]
          : [],
      ),
    },
    {
      title: "O que os desbravadores fizeram",
      items: impactCases.map((item) => ({ usedFor: `${item.title}.`, sources: [item.source] })),
    },
    {
      title: "Bíblia",
      items: [{ usedFor: `${tripod.verse.reference}, na ${tripod.verse.version}.`, sources: [tripod.verse.source] }],
    },
  ],
  withoutLink: {
    title: "Sem link",
    items: [
      {
        title: "Registro do próprio clube",
        note: "Os marcos de 2016, 2017 e 2019, o Campori de 2024 da foto do portal de bambu e como funciona a contribuição.",
      },
      {
        title: "Preço e peças do uniforme",
        note: `Pesquisa em lojas e em material de clube, em ${formatShortDate("2026-12-01")}. A referência oficial é o Regulamento de Uniformes.`,
      },
      {
        title: "Lenço",
        note: `O que se pratica no movimento. O Regulamento de Uniformes estava fora do ar em ${formatShortDate("2026-12-01")}.`,
      },
    ],
  },
});
