import type { Metadata } from "next";
import Link from "next/link";
import { ClosingSection } from "@/components/home/closing-section";
import { PageIntro } from "@/components/page-intro";
import { PhotoGallery } from "@/components/photo-gallery";
import { galleryContent } from "@/lib/gallery-content";
import { galleryPhotos } from "@/lib/photo-manifest";
import { buildPageMetadata } from "@/lib/seo";

// Sempre fora do índice (CLAUDE.md), também em produção: noindex, nofollow e noimageindex.
// As outras duas camadas: Disallow de "/galeria/" (só as fotos) em app/robots.ts e
// X-Robots-Tag em vercel.json. O robots não bloqueia esta página, para o buscador ler o noindex.
export const metadata: Metadata = buildPageMetadata({
  title: "Galeria",
  description: galleryContent.intro.lead,
  path: "/galeria",
  hasPhotosOfPeople: true,
  alwaysNoindex: true,
});

// /galeria. Server Component: lê e valida public/galeria/manifest.json no build
// (lib/photo-manifest.ts). Manifest inválido derruba o build; sem manifest, a página mostra
// o estado vazio. Só o PhotoGallery (grade + lightbox) é Client Component.
export default function GalleryPage() {
  return (
    <>
      <PageIntro titleId="titulo-galeria" intro={galleryContent.intro} />
      {galleryPhotos.length > 0 ? <PhotosSection /> : <EmptyGallerySection />}
      <ClosingSection />
    </>
  );
}

// Link de texto: 44px de altura (inline-flex + min-h-11) e sublinhado.
// Foreground sobre background: 17,65:1.
const textLinkClassName = "inline-flex min-h-11 items-center text-foreground underline underline-offset-4";

function PhotosSection() {
  const { photos } = galleryContent;

  return (
    // overflow-x-clip: as polaroides giram ao cair e passariam da borda da tela.
    <section aria-labelledby="titulo-fotos" className="overflow-x-clip px-4 pt-10 pb-20">
      <div className="mx-auto max-w-6xl">
        <h2
          id="titulo-fotos"
          className="font-display text-4xl leading-none font-extrabold uppercase md:text-5xl lg:text-6xl"
        >
          {photos.title}
        </h2>
        <p className="mt-3 text-foreground-muted">{photos.hint}</p>

        <div className="mt-10">
          <PhotoGallery photos={galleryPhotos} />
        </div>

        <p className="mt-14 text-foreground-muted">
          {photos.removalText}{" "}
          <Link href="/privacidade" className={textLinkClassName}>
            {photos.removalLinkText}
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

function EmptyGallerySection() {
  const { empty } = galleryContent;

  return (
    <section aria-labelledby="titulo-sem-fotos" className="px-4 pt-10 pb-20">
      <div className="mx-auto max-w-6xl">
        <h2
          id="titulo-sem-fotos"
          className="font-display text-4xl leading-none font-extrabold uppercase md:text-5xl lg:text-6xl"
        >
          {empty.title}
        </h2>
        <p className="mt-3 text-foreground-muted">{empty.text}</p>
        <p className="mt-2">
          <Link href="/historia" className={textLinkClassName}>
            {empty.linkText}
          </Link>
        </p>
      </div>
    </section>
  );
}
