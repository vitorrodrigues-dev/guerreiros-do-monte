import { existsSync } from "node:fs";
import { join } from "node:path";
import { honorCatalogSchema } from "@/lib/content-schemas";

// Áreas e especialidades (etapa 9). Formato em lib/content-schemas.ts.
// Usado na faixa de especialidades da Home (etapa 10), cada nome na cor da sua área.
//
// Fonte: sumário do Manual de Especialidades da DSA, edição 2025 (518 especialidades e
// 16 mestrados). Os nomes saíram por OCR do manual e foram conferidos um a um.
//
// REGRA: só entram nomes confirmados no manual. Especialidade tem nome exato, e um nome errado
// é visível para qualquer desbravador. Para acrescentar, basta um item { area, name } na
// lista honors, com a sigla da área.
//
// Cor de cada área: token --color-area-<sigla> em app/globals.css. As cores do manual foram
// lidas de uma digitalização (são aproximadas) e ajustadas para passar no contraste.
// Não existe área "animais": especialidades de animais ficam em Estudos da Natureza (EN).
//
// O manual não tem link: o PDF veio por arquivo, sem URL pública confirmada. A revisão de
// conteúdo manda citar o título completo, sem link (por isso url: null).
// [A CONFIRMAR] nomes de especialidades das áreas ADRA (AD), Atividades Missionárias e
//   Comunitárias (AM), Ciência e Saúde (CS) e Estudos da Natureza (EN). Até lá, essas
//   quatro áreas ficam sem especialidade na faixa.
// [A CONFIRMAR] distintivos de especialidade em arquivo digital: só a AML pode fornecer
//   (pedido junto com a autorização do emblema). Os do manual são ícones pequenos em páginas
//   fotografadas e têm direitos. Até lá, a faixa mostra nome e cor da área, sem distintivo.
//   QUANDO OS ARQUIVOS CHEGAREM: salvar em public/distintivos/ e preencher o campo badge do
//   item, ex.: { area: "HM", name: "Cerâmica", badge: "/distintivos/ceramica.webp" }.
//   A faixa já mostra a imagem no lugar da bolinha; nada mais muda.
export const honorCatalog = honorCatalogSchema.parse({
  source: {
    title: "Manual de Especialidades, Ministério de Desbravadores, Divisão Sul-Americana, edição 2025",
    url: null,
    consultedOn: "2026-12-01",
  },
  edition: 2025,
  honorCount: 518,
  masterCount: 16,
  areas: [
    { code: "AD", name: "ADRA", manualColor: "lilás" },
    { code: "HM", name: "Artes e Habilidades Manuais", manualColor: "verde-azulado" },
    { code: "AA", name: "Atividades Agrícolas", manualColor: "marrom" },
    { code: "AM", name: "Atividades Missionárias e Comunitárias", manualColor: "azul" },
    { code: "EB", name: "Ensinos Bíblicos", manualColor: "azul claro" },
    { code: "AP", name: "Atividades Profissionais", manualColor: "laranja-avermelhado" },
    { code: "AR", name: "Atividades Recreativas", manualColor: "verde" },
    { code: "CS", name: "Ciência e Saúde", manualColor: "roxo" },
    { code: "EN", name: "Estudos da Natureza", manualColor: "cinza" },
    { code: "HD", name: "Habilidades Domésticas", manualColor: "amarelo" },
    { code: "ME", name: "Mestrados", manualColor: "cinza claro" },
  ],
  // 20 nomes confirmados, em 7 das 11 áreas. A ordem aqui não importa: a faixa da Home
  // sorteia a ordem no build (etapa 10).
  honors: [
    { area: "HM", name: "Bordado em ponto cruz" },
    { area: "HM", name: "Cerâmica" },
    { area: "HM", name: "Decoupage" },
    { area: "HM", name: "Lettering" },
    { area: "HM", name: "Quilling – avançado" },
    { area: "AA", name: "Avicultura" },
    { area: "AA", name: "Floricultura" },
    { area: "EB", name: "Apocalipse" },
    { area: "AP", name: "Magistério" },
    { area: "AP", name: "Produção de vídeo" },
    { area: "AP", name: "Pintura de paredes interiores" },
    { area: "AP", name: "Corte e costura – avançado" },
    { area: "AR", name: "Pioneirias" },
    { area: "AR", name: "Liderança campestre" },
    { area: "AR", name: "Cubo mágico" },
    { area: "HD", name: "Orçamento familiar" },
    { area: "HD", name: "Comidas típicas" },
    { area: "HD", name: "Congelamento de alimentos" },
    { area: "HD", name: "Técnicas de lavanderia" },
    { area: "ME", name: "Mestrado em ciência e tecnologia" },
  ],
});

// Distintivo citado mas sem o arquivo em public/: o build para, em vez de publicar uma imagem
// quebrada na faixa. (Só roda no build: este arquivo é lido por um Server Component.)
const missingBadges = honorCatalog.honors.filter(
  (honor) => honor.badge !== undefined && !existsSync(join(process.cwd(), "public", honor.badge)),
);
if (missingBadges.length > 0) {
  throw new Error(
    `Distintivo sem arquivo em public/: ${missingBadges.map((honor) => `${honor.name} (${honor.badge})`).join(", ")}`,
  );
}
