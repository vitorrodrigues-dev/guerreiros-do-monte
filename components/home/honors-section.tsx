import type { CSSProperties } from "react";
import type { Honor, HonorAreaCode } from "@/lib/content-schemas";
import { honorCatalog } from "@/lib/honor-areas";

// Especialidades (etapa 10): faixa de rolagem horizontal contínua, cada nome na cor da sua
// área. Só na Home. Dados em lib/honor-areas.ts.
//
// Server Component, sem JavaScript no navegador:
// - A ORDEM É SORTEADA NO BUILD. Este componente roda uma vez, quando o `next build` gera o
//   HTML (output: "export"). Cada build sai com uma ordem nova. Sortear no navegador exigiria
//   JavaScript e faria o HTML servido ser diferente do que o React desenha (erro de hidratação).
//   Atenção: se um dia o projeto ligar Cache Components (next.config), o Next passa a recusar
//   Math.random() na renderização estática; aí o sorteio precisa ir para um "use cache".
// - A FAIXA SE MOVE SÓ COM CSS (globals.css, .honors-*): transform num container com a lista
//   duas vezes. Quando a primeira cópia sai inteira pela esquerda, a segunda está exatamente no
//   lugar dela, e a animação recomeça sem salto.
// - Ela para no hover, no foco (qualquer elemento da seção focado) e com o botão "Pausar a
//   faixa", que é um checkbox: movimento automático que dura mais de 5 s precisa de um jeito de
//   pausar (WCAG 2.2.2), e hover não serve para quem usa teclado ou toque.
// - Com prefers-reduced-motion: reduce, nada se move: a faixa vira uma grade parada e o botão
//   de pausar some.
// - A faixa é decorativa (aria-hidden): a lista inteira, com o nome de cada área em texto, está
//   no <details> logo abaixo, fora da animação, para teclado e leitor de tela.

// Embaralhamento de Fisher-Yates: percorre a lista de trás para frente e troca cada item com
// um item sorteado entre os que ainda não foram fixados. Toda ordem tem a mesma chance.
// Trabalha numa cópia: a lista original (honorCatalog.honors) não muda.
function shuffled<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }
  return copy;
}

// A cor da área chega pela variável CSS --area-color, lida pelas classes text-(--area-color),
// border-(--area-color) e bg-(--area-color). O token existe para as 11 siglas (globals.css).
// Contraste das cores das áreas: ≥ 7,56:1 sobre background, onde esta seção fica.
function areaColorStyle(area: HonorAreaCode) {
  return { "--area-color": `var(--color-area-${area.toLowerCase()})` } as CSSProperties;
}

export function HonorsSection() {
  const { areas, honors, honorCount, source } = honorCatalog;
  const honorsInBuildOrder = shuffled(honors);
  const areasWithHonors = areas.filter((area) => honors.some((honor) => honor.area === area.code));
  const areasWithoutHonors = areas.filter((area) => !areasWithHonors.includes(area));

  return (
    <section aria-labelledby="titulo-especialidades" className="honors-section border-t border-line py-18">
      <div className="mx-auto max-w-6xl px-4">
        <p className="reveal-on-scroll reveal-from-start label-stencil text-sm text-ember">Especialidades</p>
        <h2
          id="titulo-especialidades"
          className="reveal-on-scroll reveal-wipe mt-2 font-display text-4xl leading-none font-extrabold text-balance uppercase md:text-5xl lg:text-6xl"
        >
          {honorCount} especialidades em {areas.length} áreas
        </h2>
        <p className="reveal-on-scroll mt-3 max-w-[52ch] text-foreground-muted">
          Cada uma tem seus requisitos e vira um distintivo na faixa do uniforme. Abaixo passam
          algumas, cada nome na cor da sua área.
        </p>
      </div>

      {/* A faixa. --honor-count define a duração (globals.css): mais nomes, mais tempo, a
          mesma velocidade. */}
      <div aria-hidden="true" className="honors-marquee mt-9">
        <div className="honors-track" style={{ "--honor-count": honorsInBuildOrder.length } as CSSProperties}>
          <HonorRun honors={honorsInBuildOrder} />
          <HonorRun honors={honorsInBuildOrder} isCopy />
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl px-4">
        <div className="flex flex-wrap items-start gap-x-6 gap-y-3">
          <PauseToggle />

          <details className="group min-w-0 flex-1 basis-80">
            {/* list-none e o ::-webkit-details-marker escondem a setinha padrão (o segundo é
                para o Safari); a seta desenhada gira quando abre. */}
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold underline underline-offset-4 [&::-webkit-details-marker]:hidden">
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5 flex-none text-accent group-open:rotate-90 motion-safe:transition-transform motion-safe:duration-200"
              >
                <path d="M9 5l7 7-7 7" />
              </svg>
              Ver os {honors.length} nomes da faixa, por área
            </summary>

            <ul role="list" className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {areasWithHonors.map((area) => (
                <li key={area.code} style={areaColorStyle(area.code)}>
                  <p className="flex items-center gap-2 font-bold text-(--area-color)">
                    <span aria-hidden="true" className="size-3 flex-none rounded-full bg-(--area-color)" />
                    {area.name}
                  </p>
                  <ul role="list" className="mt-1 text-foreground-muted">
                    {honors
                      .filter((honor) => honor.area === area.code)
                      .map((honor) => (
                        <li key={honor.name}>{honor.name}</li>
                      ))}
                  </ul>
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-[60ch] text-sm text-foreground-muted">
              As outras áreas são {joinWithAnd(areasWithoutHonors.map((area) => area.name))}.
            </p>
          </details>
        </div>

        {/* Número de fonte externa: com a fonte e a data da consulta. */}
        <p className="mt-6 text-sm text-foreground-muted">
          Fonte: {source.title}. Consulta em {formatDate(source.consultedOn)}.
        </p>
      </div>
    </section>
  );
}

// Uma volta da faixa: a lista de nomes, lado a lado. A segunda cópia só aparece quando a faixa
// se move (globals.css); parada, a primeira quebra em linhas e mostra todos os nomes.
function HonorRun({ honors, isCopy = false }: { honors: Honor[]; isCopy?: boolean }) {
  return (
    <ul className={isCopy ? "honors-run honors-run-copy" : "honors-run"}>
      {honors.map((honor) => (
        <li
          key={honor.name}
          style={areaColorStyle(honor.area)}
          className="flex flex-none items-center gap-2.5 rounded-full border-2 border-(--area-color) px-4.5 py-2 font-semibold whitespace-nowrap text-(--area-color)"
        >
          <span className="size-2.5 flex-none rounded-full bg-(--area-color)" />
          {honor.name}
        </li>
      ))}
    </ul>
  );
}

// Botão "Pausar a faixa": um checkbox de verdade, invisível (opacity-0) e do tamanho do botão
// inteiro, por cima dele. Marcado, a faixa para (globals.css, :has(:checked)). Sem JavaScript.
// - opacity-0, e não sr-only: o checkbox continua do tamanho do botão (alvo de 44px) e o
//   clique em qualquer ponto do botão cai nele.
// - O anel de foco vai no rótulo (has-[:focus-visible]), já que o checkbox é invisível.
// - O quadrado com ✓ mostra o estado; o leitor de tela anuncia "marcada"/"não marcada".
// - Só aparece com movimento permitido (motion-safe): com a faixa parada, não há o que pausar.
function PauseToggle() {
  return (
    <label className="relative hidden min-h-11 cursor-pointer items-center gap-2.5 rounded-xl border-2 border-border px-4 font-semibold motion-safe:inline-flex has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent">
      {/* -inset-0.5: o checkbox cobre também a borda de 2px do rótulo. Com inset-0 ele teria
          40px de altura (44 menos as bordas), abaixo do alvo mínimo de 44px. */}
      <input type="checkbox" className="honors-pause-input peer absolute -inset-0.5 cursor-pointer opacity-0" />
      <span
        aria-hidden="true"
        className="flex size-5 flex-none items-center justify-center rounded border-2 border-accent text-background peer-checked:bg-accent"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.5} className="size-3.5">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </span>
      Pausar a faixa
    </label>
  );
}

// "a, b e c": junta nomes numa frase.
function joinWithAnd(names: string[]) {
  if (names.length <= 1) {
    return names.join("");
  }
  return `${names.slice(0, -1).join(", ")} e ${names.at(-1)}`;
}

// "2026-12-01" → "1º/12/2026" (o dia 1 leva o ordinal, como se escreve datas em português).
function formatDate(isoDate: string) {
  const [year, month, day] = isoDate.split("-");
  const dayLabel = day === "01" ? "1º" : String(Number(day));
  return `${dayLabel}/${month}/${year}`;
}
