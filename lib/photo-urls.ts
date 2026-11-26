// Endereços dos arquivos gerados por scripts/otimizar-fotos.mjs.
// O padrão do nome é o mesmo do script: <slug>-<largura>.<formato>, dentro de public/galeria/.
//
// Este módulo não importa nada (nem zod, nem fs) de propósito: ele é usado tanto no build
// (lib/photo-manifest.ts, que confere se os arquivos existem) quanto no navegador
// (components/photo-gallery.tsx), e não pode levar código de servidor para o navegador.

export type PhotoFormat = "avif" | "webp";

// "/galeria/acampamento-2025-480.avif"
export function photoFileUrl(slug: string, width: number, format: PhotoFormat) {
  return `/galeria/${slug}-${width}.${format}`;
}

// srcset: a lista de versões que o navegador pode escolher, cada uma com a sua largura real.
// "/galeria/x-480.avif 480w, /galeria/x-960.avif 960w"
export function photoSrcSet(slug: string, widths: number[], format: PhotoFormat) {
  return widths.map((width) => `${photoFileUrl(slug, width, format)} ${width}w`).join(", ");
}
