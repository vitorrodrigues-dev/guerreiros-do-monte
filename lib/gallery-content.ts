import { galleryContentSchema } from "@/lib/content-schemas";

// Textos de /galeria. As fotos e os alt vêm de public/galeria/manifest.json (gerado por
// npm run fotos a partir de scripts/gallery-photos.json), não daqui.
//
// O texto de abertura só cita o que está nas próprias fotos. Nenhum fato novo sobre o clube.
//
// Curadoria das etapas 13 e 14 (13 fotos). Fotos novas que ficaram de fora:
// - portal-bambu-campori-2024: a mesma cena da primeira foto da galeria;
// - prova-de-campo-lama-grupo-2026: já está na Home, e seria a terceira foto de lama.
// grupo-rostos-pintados-2026 entrou com a autorização do responsável pela criança de colo
// (confirmada pelo Vitor em 02/12/2026).
export const galleryContent = galleryContentSchema.parse({
  intro: {
    label: "Galeria",
    title: "Fotos do clube",
    lead: "Fotos de grupo do Guerreiros do Monte: acampamento, Campori, provas de campo, formação e uniforme de gala.",
  },
  photos: {
    title: "Em foto",
    hint: "Toque numa foto para ver maior.",
    removalText: "Quer pedir a remoção de uma foto?",
    removalLinkText: "Veja a página de privacidade",
  },
  empty: {
    title: "Nenhuma foto por enquanto",
    text: "As fotos do clube ainda não foram publicadas.",
    linkText: "Conheça a história do clube",
  },
});
