import { privacyContentSchema } from "@/lib/content-schemas";

// Textos de /privacidade (etapa 7). Regra: só o que o próprio código confirma.
// Onde cada frase é confirmada:
// - sem formulário, login nem banco de dados: não existe <form> nem back-end no projeto
//   (site estático, output: "export");
// - sem cookies, análise de acesso ou publicidade: nenhum script de terceiros; as fontes
//   vêm do próprio site (next/font baixa os arquivos no build);
// - WhatsApp e mapa: são links comuns (wa.me e Google Maps), sem iframe nem script;
// - compartilhar: components/share-button.tsx não grava nada;
// - fotos sem metadados: scripts/otimizar-fotos.mjs não copia EXIF/GPS (conferido na etapa 5);
// - nome em alt e em nome de arquivo: regra do CLAUDE.md, conferida em scripts/gallery-photos.json;
// - galeria fora dos buscadores: noindex na página (app/galeria/page.tsx), Disallow das
//   fotos em "/galeria/" (app/robots.ts) e X-Robots-Tag na página e nas fotos (vercel.json).
//
// Autorização de imagem: já cobria o Instagram, e a diretoria estendeu para o site em 02/12/2026.
//
// Fica de fora até alguém confirmar (só em comentário, nunca na tela):
// [A CONFIRMAR] quem é o responsável pelos dados (controlador, pela LGPD) e um e-mail de contato.
// [A CONFIRMAR] o que a hospedagem (Vercel) registra de cada acesso e por quanto tempo.
// [A CONFIRMAR] em quanto tempo a foto sai do site depois do pedido.
// [A CONFIRMAR] canal para pedir remoção quando o site estiver sem número de WhatsApp.
export const privacyContent = privacyContentSchema.parse({
  intro: {
    label: "Privacidade",
    title: "Privacidade",
    lead: "O que este site faz, e o que não faz, com dados e fotos.",
  },
  sections: [
    {
      title: "Dados",
      items: [
        // "Não pede", e não "não guarda": a hospedagem pode registrar acessos ([A CONFIRMAR] abaixo).
        "O site não tem formulário, login nem cadastro: ele não pede dados de quem visita.",
        "O site não usa cookies, ferramentas de análise de acesso nem publicidade.",
        "Os botões de WhatsApp abrem o próprio WhatsApp. A conversa acontece lá, fora do site.",
        "O link do mapa abre o Google Maps. O site não carrega o mapa nas páginas.",
        "O botão de compartilhar usa o menu do seu aparelho ou o WhatsApp. O site não registra nada.",
      ],
    },
    {
      title: "Fotos",
      items: [
        "O site publica só fotos de grupo.",
        "Nenhum nome aparece no texto que descreve as fotos nem no nome dos arquivos.",
        "As fotos publicadas são versões reduzidas, sem os dados que a câmera grava, como a localização.",
        "A galeria fica fora dos buscadores.",
      ],
    },
  ],
  removal: {
    title: "Pedir a remoção de uma foto",
    text: "Se você aparece numa foto, ou é responsável por alguém que aparece, peça a remoção pelo WhatsApp.",
    textWithoutWhatsapp: "Se você aparece numa foto, ou é responsável por alguém que aparece, fale com a diretoria do clube.",
  },
});
