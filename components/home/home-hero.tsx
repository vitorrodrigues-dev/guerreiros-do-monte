import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { NightSky } from "@/components/home/night-sky";
import { WhatsappLink } from "@/components/whatsapp-link";
import { heroCopy } from "@/lib/home-content";

// Brasas que sobem da fogueira do brasão. Posição horizontal (left), atraso, duração e
// desvio lateral (drift) diferentes em cada uma, para não subirem em fila.
// Decorativas e só com movimento permitido (.ember-spark em globals.css).
const embers = [
  { left: "44%", delay: "0s", duration: "2.6s", drift: "-18px", size: "size-1.5" },
  { left: "52%", delay: "0.5s", duration: "3.1s", drift: "14px", size: "size-1" },
  { left: "48%", delay: "1.1s", duration: "2.8s", drift: "-6px", size: "size-2" },
  { left: "56%", delay: "1.6s", duration: "3.4s", drift: "22px", size: "size-1" },
  { left: "40%", delay: "2s", duration: "3s", drift: "-26px", size: "size-1.5" },
  { left: "50%", delay: "2.4s", duration: "2.5s", drift: "8px", size: "size-1" },
  { left: "46%", delay: "0.8s", duration: "3.6s", drift: "-12px", size: "size-1" },
  { left: "54%", delay: "1.9s", duration: "2.9s", drift: "16px", size: "size-1.5" },
] as const;

// Ordem de entrada do texto (--order): cada linha começa 100 ms depois da anterior.
// O brasão entra antes (crest-enter), por isso o texto começa no 1.
const enterOrder = (order: number) => ({ "--order": order }) as CSSProperties;

// Hero da Home: céu com montanhas, brasão com brilho de fogueira, título e os dois CTAs.
// Etapa 10: só o subtítulo e o parágrafo mudaram, e agora vêm de lib/home-content.ts (lá estão
// as três opções entregues). Animação, tarja e título continuam como estavam.
// overflow-hidden: o brilho passa das bordas do brasão de propósito e não pode criar rolagem.
export function HomeHero() {
  return (
    <section aria-labelledby="titulo-home" className="relative overflow-hidden">
      <NightSky />

      <div className="relative mx-auto grid max-w-296 gap-5 px-4 pt-7 pb-10 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-10 md:pt-16 md:pb-30">
        {/* Brasão: primeiro no DOM (no mobile aparece em cima); a partir de md vai para a direita.
            Largura em %, nunca em vw: 3/4 da coluna, até 480px. */}
        <div className="crest-enter relative w-3/4 max-w-120 justify-self-center md:order-last md:w-full md:justify-self-end">
          <div aria-hidden="true" className="campfire-glow motion-safe:animate-campfire" />
          {/* alt vazio: o nome do clube está no h1 logo ao lado; descrever o brasão
              repetiria o h1 para quem usa leitor de tela.
              loading="eager" + fetchPriority="high": é a maior imagem do topo, provável LCP. */}
          <Image
            src="/brasao-960.webp"
            alt=""
            width={960}
            height={867}
            loading="eager"
            fetchPriority="high"
            className="relative block h-auto w-full"
          />
          {/* Brasas: saem da altura da fogueira do brasão e sobem. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[58%]">
            {embers.map((ember) => (
              <span
                key={`${ember.left}-${ember.delay}`}
                style={
                  {
                    left: ember.left,
                    "--delay": ember.delay,
                    "--duration": ember.duration,
                    "--drift": ember.drift,
                  } as CSSProperties
                }
                className={`ember-spark absolute top-0 rounded-full bg-cta shadow-[0_0_8px_2px_var(--color-ember)] ${ember.size}`}
              />
            ))}
          </div>
        </div>

        <div>
          <p style={enterOrder(1)} className="enter-on-load label-stencil text-sm text-ember">
            Clube de Desbravadores · 10 a 15 anos
          </p>

          {/* {" "} entre os spans: sem ele o texto do h1 sairia "Guerreirosdo Monte",
              porque o JSX não põe espaço entre elementos em linhas separadas. */}
          <h1 id="titulo-home" className="mt-3.5 font-display text-hero font-extrabold uppercase">
            <span style={enterOrder(2)} className="enter-on-load block">
              Guerreiros
            </span>{" "}
            <span style={enterOrder(3)} className="enter-on-load block">
              do Monte
            </span>
          </h1>

          <p
            style={enterOrder(4)}
            className="enter-on-load mt-4.5 font-display text-3xl leading-none font-bold text-cta uppercase md:text-4xl lg:text-5xl"
          >
            {heroCopy.subtitle}
          </p>

          <p style={enterOrder(5)} className="enter-on-load mt-3.5 max-w-[40ch] text-foreground-muted md:text-xl">
            {heroCopy.paragraph}
          </p>

          <div style={enterOrder(6)} className="enter-on-load mt-7 flex flex-wrap items-center gap-x-4 gap-y-3">
            {/* Some quando não há número de WhatsApp válido (return antecipado no componente). */}
            <WhatsappLink size="large" />
            <Link
              href="/participe"
              className="inline-flex min-h-14 items-center justify-center rounded-xl border-2 border-border bg-background/60 px-5.5 font-semibold"
            >
              Sou pai, mãe ou responsável
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
