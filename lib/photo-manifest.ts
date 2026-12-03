import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { type ManifestPhoto, photoManifestSchema } from "@/lib/content-schemas";
import { photoFileUrl } from "@/lib/photo-urls";

// Lê public/galeria/manifest.json no build (só servidor: usa node:fs).
//
// - Sem o arquivo: o build passa. A /galeria mostra o estado vazio e as páginas mostram o
//   espaço reservado no lugar das fotos. Apagar public/galeria/ tira todas as fotos do site de
//   uma vez. A diretoria estendeu a autorização de imagem para o site em 02/12/2026.
// - Arquivo fora do formato (zod) ou citando um arquivo que não existe: o build QUEBRA.
//   Um manifest errado nunca chega ao ar.
//
// Leitura síncrona no escopo do módulo: roda uma vez, no build, e o resultado vira HTML
// estático (a documentação do Next chama isso de "valor previsível").
const publicDir = join(process.cwd(), "public");
const manifestPath = join(publicDir, "galeria", "manifest.json");

function readPhotoManifest(): ManifestPhoto[] | null {
  if (!existsSync(manifestPath)) {
    console.warn("public/galeria/manifest.json não existe: a galeria fica vazia e as páginas ficam sem fotos.");
    return null;
  }

  // JSON quebrado gera SyntaxError; formato errado gera ZodError. Os dois derrubam o build.
  const photos = photoManifestSchema.parse(JSON.parse(readFileSync(manifestPath, "utf8")));

  // Cada largura de cada foto precisa existir nos dois formatos.
  const missingFiles = photos.flatMap((photo) =>
    photo.widths.flatMap((width) =>
      (["avif", "webp"] as const)
        .map((format) => photoFileUrl(photo.slug, width, format))
        .filter((url) => !existsSync(join(publicDir, url))),
    ),
  );
  if (missingFiles.length > 0) {
    throw new Error(
      `public/galeria/manifest.json cita ${missingFiles.length} arquivo(s) que não existem: ${missingFiles.slice(0, 5).join(", ")}`,
    );
  }

  return photos;
}

const manifest = readPhotoManifest();

// Fotos da /galeria, na ordem do manifest (a mesma de scripts/gallery-photos.json).
export const galleryPhotos: ManifestPhoto[] = (manifest ?? []).filter((photo) => !photo.pageOnly);

// Foto citada por uma página (Home, /sobre, /participe).
// - Sem manifest: null, e a página desenha o espaço reservado.
// - Com manifest, mas sem esse slug: erro no build (slug digitado errado).
export function findPagePhoto(slug: string): ManifestPhoto | null {
  if (manifest === null) {
    return null;
  }
  const photo = manifest.find((item) => item.slug === slug);
  if (photo === undefined) {
    throw new Error(`A foto "${slug}" não está em public/galeria/manifest.json. Confira o slug.`);
  }
  return photo;
}
