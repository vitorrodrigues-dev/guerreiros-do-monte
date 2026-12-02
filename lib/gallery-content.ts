import { galleryContentSchema } from "@/lib/content-schemas";

// Textos de /galeria. As fotos e os alt vêm de public/galeria/manifest.json (gerado por
// npm run fotos a partir de scripts/gallery-photos.json), não daqui.
//
// O texto de abertura só cita o que está nas próprias fotos. Nenhum fato novo sobre o clube.
//
// Curadoria da etapa 13 (12 fotos). Fotos novas que ficaram de fora:
// - portal-bambu-campori-2024: a mesma cena da primeira foto da galeria;
// - prova-de-campo-lama-grupo-2026: já está na Home, e seria a terceira foto de lama;
// - grupo-rostos-pintados-2026: há uma criança de colo, fora da idade do clube.
//   [A CONFIRMAR] com o Vitor se há autorização para ela.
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
