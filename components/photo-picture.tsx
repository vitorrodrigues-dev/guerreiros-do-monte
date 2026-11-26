import type { CSSProperties } from "react";
import type { ManifestPhoto } from "@/lib/content-schemas";
import { photoFileUrl, photoSrcSet } from "@/lib/photo-urls";

type PhotoPictureProps = {
  photo: ManifestPhoto;
  // Largura que a foto ocupa na tela, em cada faixa de tela. O navegador usa isso para
  // escolher a menor versão do srcset que fica nítida (inclusive em tela de alta densidade).
  sizes: string;
  imgClassName?: string;
  // "lazy": só baixa quando a foto está perto de aparecer. "eager": baixa já.
  loading?: "lazy" | "eager";
  // "high": pede esta foto antes das outras (a maior imagem da primeira tela, o LCP).
  fetchPriority?: "high";
  // Ponto que fica visível num recorte (object-fit: cover).
  objectPosition?: string;
  // Fundo borrado enquanto a foto carrega. Desligado no lightbox (object-fit: contain),
  // onde o fundo apareceria nas faixas ao lado da foto.
  showBlur?: boolean;
  // true: a foto nunca fica maior que a maior versão gerada (lightbox). Sem isso, uma foto
  // de 702px esticaria até a largura da tela e ficaria borrada.
  limitToNaturalSize?: boolean;
};

// <picture> com AVIF e WebP. Sem 'use client' e sem estado: funciona dentro de Server
// Components (Home, /sobre, /participe) e também dentro do lightbox (Client Component).
//
// O navegador lê os <source> em ordem e usa o primeiro formato que entende: AVIF (menor);
// se não entender, cai no <img>, que tem as versões WebP. width e height reservam o espaço
// da foto antes de ela carregar, então o texto em volta não pula (CLS).
export function PhotoPicture({
  photo,
  sizes,
  imgClassName = "",
  loading = "lazy",
  fetchPriority,
  objectPosition,
  showBlur = true,
  limitToNaturalSize = false,
}: PhotoPictureProps) {
  const style: CSSProperties = { objectPosition };
  if (limitToNaturalSize) {
    style.maxWidth = `${photo.width}px`;
    style.maxHeight = `${photo.height}px`;
  }
  if (showBlur) {
    // url("...") é seguro aqui: o schema só aceita base64, sem aspas nem parênteses.
    style.backgroundImage = `url("${photo.blurDataUrl}")`;
  }

  return (
    // display: contents: o <picture> não cria caixa; quem ocupa o espaço é o <img>.
    <picture className="contents">
      <source type="image/avif" srcSet={photoSrcSet(photo.slug, photo.widths, "avif")} sizes={sizes} />
      {/* <img> e não next/image: o next/image não gera <picture> com AVIF e WebP, e as versões
          já vêm prontas do script (images.unoptimized no next.config). A regra de lint
          no-img-element já aceita <img> dentro de <picture>. */}
      <img
        src={photoFileUrl(photo.slug, photo.widths[0], "webp")}
        srcSet={photoSrcSet(photo.slug, photo.widths, "webp")}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        style={style}
        className={`bg-cover bg-center ${imgClassName}`}
      />
    </picture>
  );
}
