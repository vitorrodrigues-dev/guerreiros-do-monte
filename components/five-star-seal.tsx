import { latestFiveStarYear } from "@/lib/club-facts";

// Selo "Clube 5 estrelas", carimbado e um pouco torto. Usado na ficha da Home e em /sobre.
// Feito para ficar sobre surface: amarelo (cta) sobre surface dá 5,95:1.
// O ano (etapa 9) vem do portal oficial, em lib/club-facts.ts. Sem ele, o selo afirmaria
// "5 estrelas" em qualquer ano, e o portal só confirma 2025.
//
// role="img" + aria-label: o leitor de tela anuncia o selo uma vez só, pelo aria-label,
// e trata o que está dentro (estrelas e texto) como parte do desenho.
export function FiveStarSeal() {
  return (
    <div
      role="img"
      aria-label={`Selo: clube 5 estrelas em ${latestFiveStarYear}`}
      className="flex size-55 -rotate-8 flex-col items-center justify-center gap-2 rounded-full border-4 border-double border-cta text-center"
    >
      <svg aria-hidden="true" focusable="false" viewBox="0 0 120 24" className="h-auto w-37.5 fill-cta">
        {[0, 24, 48, 72, 96].map((offsetX) => (
          <polygon
            key={offsetX}
            transform={`translate(${offsetX} 0)`}
            points="12,2 14.9,8.6 22,9.3 16.6,14 18.2,21 12,17.3 5.8,21 7.4,14 2,9.3 9.1,8.6"
          />
        ))}
      </svg>
      <p className="label-stencil text-2xl leading-[1.1] text-cta">
        <span className="block">Clube</span> <span className="block">5 estrelas</span>{" "}
        <span className="mt-1 block text-xl">{latestFiveStarYear}</span>
      </p>
    </div>
  );
}
