import Image from "next/image";
import Link from "next/link";
import { NightSky } from "@/components/home/night-sky";
import { WhatsappLink } from "@/components/whatsapp-link";

// Hero da Home: céu com montanhas, brasão com brilho de fogueira, título e os dois CTAs.
// overflow-hidden: o brilho passa das bordas do brasão de propósito e não pode criar rolagem.
export function HomeHero() {
  return (
    <section aria-labelledby="titulo-home" className="relative overflow-hidden">
      <NightSky />

      <div className="relative mx-auto grid max-w-6xl gap-5 px-4 pt-7 pb-10 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-10 md:pt-16 md:pb-30">
        {/* Brasão: primeiro no DOM (no mobile aparece em cima); a partir de md vai para a direita.
            Largura em %, nunca em vw: 3/4 da coluna, até 480px. */}
        <div className="relative w-3/4 max-w-120 justify-self-center md:order-last md:w-full md:justify-self-end">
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
        </div>

        <div>
          <p className="label-stencil text-sm text-ember">Clube de Desbravadores · 10 a 15 anos</p>

          {/* {" "} entre os spans: sem ele o texto do h1 sairia "Guerreirosdo Monte",
              porque o JSX não põe espaço entre elementos em linhas separadas. */}
          <h1 id="titulo-home" className="mt-3.5 font-display text-hero font-extrabold uppercase">
            <span className="block">Guerreiros</span>{" "}
            <span className="block">do Monte</span>
          </h1>

          <p className="mt-4.5 font-display text-3xl leading-none font-bold text-cta uppercase md:text-4xl lg:text-5xl">
            Barraca, fogueira, trilha e lama.
          </p>

          <p className="mt-3.5 max-w-[36ch] text-foreground-muted md:text-xl">
            Desbravador cresce em três frentes: no corpo, na mente e na fé. Em Machado
            Mineiro&nbsp;(MG), todo domingo.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3">
            {/* Some quando não há número de WhatsApp válido (return antecipado no componente). */}
            <WhatsappLink size="large" />
            {/* /participe chega na etapa 4. */}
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
