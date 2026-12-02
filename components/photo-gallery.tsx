"use client";

// Client Component porque o lightbox precisa de:
// - useState: qual foto está aberta e se o <dialog> está aberto;
// - useRef: chamar showModal()/close() no <dialog> e devolver o foco à miniatura;
// - eventos: clique na miniatura, botões, setas do teclado e o evento "close" (Esc).
// É o único componente com 'use client' da galeria. A página (app/galeria/page.tsx) é
// Server Component: lê e valida o manifest no build e passa só os dados prontos para cá.
//
// Sem JavaScript, a grade continua no HTML (o Next pré-renderiza Client Components) e cada
// miniatura é um link comum para a maior versão WebP da foto.

import { type CSSProperties, type KeyboardEvent, type MouseEvent, useRef, useState } from "react";
import { PhotoPicture } from "@/components/photo-picture";
import { Polaroid, polaroidTilts } from "@/components/polaroid";
import type { ManifestPhoto } from "@/lib/content-schemas";
import { photoFileUrl } from "@/lib/photo-urls";

type PhotoGalleryProps = {
  photos: ManifestPhoto[];
};

// Largura da miniatura dentro da polaroide: 3 colunas a partir de lg e 2 abaixo disso;
// menos a moldura de papel. No celular (2 colunas, ~165px), o navegador escolhe a versão de
// 480px: com 1 coluna ele baixava a de 960px de cada foto, e o Lighthouse do celular
// media 5,5 s de LCP só por causa do peso das miniaturas. A foto grande fica no lightbox.
const thumbnailSizes = "(min-width: 64rem) 21.75rem, (min-width: 40rem) calc(50vw - 3rem), calc(50vw - 2.5rem)";

// Fotos que aparecem na primeira tela: as duas primeiras linhas no celular (2 colunas).
const firstScreenPhotoCount = 4;

// Das fotos da primeira tela, a mais alta é a que ocupa mais espaço (todas têm a mesma largura).
// É ela que o Lighthouse mede como LCP, a maior imagem da primeira tela.
function findTallestPhotoIndex(photos: ManifestPhoto[]) {
  const proportions = photos.map((photo) => photo.height / photo.width);
  return proportions.indexOf(Math.max(...proportions));
}

// Botões do lightbox: 48px de altura (alvo ≥ 44px), borda sobre o fundo escuro (3,24:1).
const lightboxButtonClassName =
  "inline-flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-xl border-2 border-border px-4 font-semibold hover:bg-surface";

export function PhotoGallery({ photos }: PhotoGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // Uma referência para cada link de miniatura, na ordem das fotos.
  const thumbnailRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  // O <picture> do lightbox só existe com o lightbox aberto: assim a foto grande não é
  // baixada antes de alguém pedir. Os botões existem sempre, para o showModal() achar onde
  // pôr o foco.
  const [isOpen, setIsOpen] = useState(false);

  const largestFirstPhotoIndex = findTallestPhotoIndex(photos.slice(0, firstScreenPhotoCount));
  const currentPhoto = photos[currentIndex];
  const hasSeveralPhotos = photos.length > 1;

  function openLightbox(event: MouseEvent<HTMLAnchorElement>, index: number) {
    // Ctrl/Cmd/Shift + clique ou botão do meio: o usuário quer abrir a imagem em outra aba.
    // Nesse caso o link segue o comportamento normal.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    // Navegador antigo sem <dialog> (Safari antes do 15.4): o link segue normal e abre a foto.
    const dialog = dialogRef.current;
    if (!dialog || typeof dialog.showModal !== "function") {
      return;
    }
    event.preventDefault(); // com JavaScript, o clique abre o lightbox em vez de ir para a imagem
    setCurrentIndex(index);
    setIsOpen(true);
    // showModal(): abre o <dialog> por cima de tudo, deixa o resto da página inerte
    // (nem clique nem Tab chegam lá) e põe o foco no primeiro botão. Esc fecha.
    dialog.showModal();
  }

  // As voltas são em círculo: depois da última vem a primeira. Assim nenhum botão fica
  // desabilitado (um botão desabilitado com foco faria o foco se perder).
  function showPreviousPhoto() {
    setCurrentIndex((index) => (index - 1 + photos.length) % photos.length);
  }

  function showNextPhoto() {
    setCurrentIndex((index) => (index + 1) % photos.length);
  }

  // Setas do teclado, em qualquer ponto do lightbox. Esc o próprio <dialog> já trata.
  function handleLightboxKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (!hasSeveralPhotos) {
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPreviousPhoto();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showNextPhoto();
    }
  }

  // O evento "close" dispara nos dois jeitos de fechar: botão Fechar (close()) e Esc.
  // O foco volta para a miniatura da foto que estava aberta (pode ser outra, se a pessoa
  // passou fotos), e a página rola até ela se for preciso.
  function handleLightboxClose() {
    setIsOpen(false);
    thumbnailRefs.current[currentIndex]?.focus();
  }

  return (
    <>
      {/* role="list": sem marcador (list-style: none), o Safari com VoiceOver deixa de
          anunciar a lista. O role devolve a semântica. */}
      <ul role="list" className="grid grid-cols-2 items-center gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
        {photos.map((photo, index) => (
          // --stagger: posição na linha de 3 do desktop (0, 1, 2): as polaroides da mesma linha
          // caem em sequência. No celular (2 colunas) a sequência fica 0,1 / 2,0 / 1,2: o
          // atraso muda de foto para foto, sem padrão de linha, e o efeito continua.
          // col-start-2: se sobrar uma foto sozinha na última linha de 3, ela fica no meio.
          <li
            key={photo.slug}
            style={{ "--stagger": index % 3 } as CSSProperties}
            className="lg:[&:last-child:nth-child(3n+1)]:col-start-2"
          >
            {/* O nome do link é o alt da foto. Sem JavaScript, abre a maior versão WebP. */}
            <a
              ref={(element) => {
                thumbnailRefs.current[index] = element;
              }}
              href={photoFileUrl(photo.slug, photo.width, "webp")}
              onClick={(event) => openLightbox(event, index)}
              className="group/polaroid block rounded"
            >
              <Polaroid
                tilt={polaroidTilts[index % polaroidTilts.length]}
                straightenOn="parent-link"
                size="compact"
              >
                {/* As fotos da primeira tela carregam já; a maior delas, com prioridade. As
                    outras só quando chegam perto da tela (lazy). */}
                <PhotoPicture
                  photo={photo}
                  sizes={thumbnailSizes}
                  loading={index < firstScreenPhotoCount ? "eager" : "lazy"}
                  fetchPriority={index === largestFirstPhotoIndex ? "high" : undefined}
                  imgClassName="block h-auto w-full"
                />
              </Polaroid>
            </a>
          </li>
        ))}
      </ul>

      {/* Lightbox. Ocupa a tela inteira, com fundo escuro opaco.
          aria-labelledby: o leitor de tela anuncia "Foto 2 de 10" ao abrir.
          .lightbox (globals.css): entrada curta ao abrir e trava a rolagem da página. */}
      <dialog
        ref={dialogRef}
        aria-labelledby="lightbox-contador"
        onClose={handleLightboxClose}
        onKeyDown={handleLightboxKeyDown}
        className="lightbox fixed inset-0 m-0 size-full max-h-none max-w-none border-0 bg-background p-0 text-foreground backdrop:bg-background"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3 px-4 pt-3">
            {/* aria-live: ao trocar de foto, quem usa leitor de tela ouve o número e a descrição
                (o alt, só para leitor de tela: na tela, a própria foto já mostra a cena). */}
            <p id="lightbox-contador" aria-live="polite" className="label-stencil text-sm text-ember">
              Foto {currentIndex + 1} de {photos.length}
              <span className="sr-only">: {currentPhoto.alt}</span>
            </p>
            <button type="button" onClick={() => dialogRef.current?.close()} className={lightboxButtonClassName}>
              <CloseIcon />
              Fechar
            </button>
          </div>

          {/* flex + centralizado: a foto ocupa o espaço que sobra, sem passar do tamanho real. */}
          <div className="flex min-h-0 flex-1 items-center justify-center px-4 py-3">
            {isOpen && (
              // key: um <picture> novo a cada foto. Sem ele, o navegador mostraria a foto
              // anterior até a nova carregar, com o alt já trocado.
              // limitToNaturalSize: uma foto de 702px não é esticada até 1280px (ficaria borrada).
              <PhotoPicture
                key={currentPhoto.slug}
                photo={currentPhoto}
                sizes="100vw"
                loading="eager"
                showBlur={false}
                limitToNaturalSize
                imgClassName="lightbox-photo size-full object-contain"
              />
            )}
          </div>

          {hasSeveralPhotos && (
            <div className="flex justify-center gap-3 px-4 pb-4">
              <button type="button" onClick={showPreviousPhoto} className={lightboxButtonClassName}>
                <ArrowIcon direction="left" />
                Anterior
              </button>
              <button type="button" onClick={showNextPhoto} className={lightboxButtonClassName}>
                Próxima
                <ArrowIcon direction="right" />
              </button>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}

// Ícones decorativos: o texto do botão já diz o que ele faz.
function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      className="size-5"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
    >
      <path d={direction === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}
