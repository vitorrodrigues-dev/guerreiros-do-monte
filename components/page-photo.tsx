import { PhotoPicture } from "@/components/photo-picture";
import type { PagePhotoReference } from "@/lib/content-schemas";
import { findPagePhoto } from "@/lib/photo-manifest";

type PagePhotoProps = {
  reference: PagePhotoReference;
  sizes: string;
};

// Foto de uma página (Home, /sobre, /participe), dentro de uma polaroide.
// Server Component: procura a foto no manifest durante o build.
// - Sem manifest (fotos retiradas do site): desenha o espaço reservado listrado, 4:3.
// - "4:3": recorta em 4:3 (object-fit: cover), na posição "focus" (object-position; ver
//   lib/content-schemas.ts: 0% mostra o topo da foto, 100% mostra a base).
// - "original": a foto inteira, na proporção dela.
export function PagePhoto({ reference, sizes }: PagePhotoProps) {
  const photo = findPagePhoto(reference.slug);

  if (photo === null) {
    return <div aria-hidden="true" className="photo-placeholder aspect-4/3" />;
  }

  if (reference.framing === "4:3") {
    return (
      <PhotoPicture
        photo={photo}
        sizes={sizes}
        objectPosition={reference.focus}
        imgClassName="block aspect-4/3 w-full object-cover"
      />
    );
  }

  return <PhotoPicture photo={photo} sizes={sizes} imgClassName="block h-auto w-full" />;
}
