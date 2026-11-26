import { galleryContentSchema } from "@/lib/content-schemas";

// Textos de /galeria. As fotos e os alt vêm de public/galeria/manifest.json (gerado por
// npm run fotos a partir de scripts/gallery-photos.json), não daqui.
//
// O texto de abertura só cita o que está nas próprias fotos (acampamento, Campori,
// formação e uniforme de gala). Nenhum fato novo sobre o clube.
export const galleryContent = galleryContentSchema.parse({
  intro: {
    label: "Galeria",
    title: "Fotos do clube",
    lead: "Fotos de grupo do Guerreiros do Monte: acampamento, Campori, formação e uniforme de gala.",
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
