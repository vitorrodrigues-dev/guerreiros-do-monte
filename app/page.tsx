import Image from "next/image";
import { DiagonalDivider, MountainDivider } from "@/components/section-dividers";
import { WhatsappLink } from "@/components/whatsapp-link";
import { findAClubUrl } from "@/lib/navigation";
import { siteConfig } from "@/lib/site-config";

// Home. Server Component: tudo vira HTML no build, sem JavaScript de página.
// O <main> vem do layout; aqui entram só as seções.
//
// Conteúdo só com o que o CLAUDE.md afirma. Fica de fora até a diretoria confirmar:
// [A CONFIRMAR] slogan do hero
// [A CONFIRMAR] atividades do clube (o que se faz nas reuniões)
// [A CONFIRMAR] o que significa "5 estrelas" (vai para /sobre, com o selo)
// [A CONFIRMAR] endereço ou ponto de encontro das reuniões
// [A CONFIRMAR] se as reuniões param em férias e feriados
export default function HomePage() {
  // Decide o título da última seção: "Fale com o clube" só aparece se houver como falar.
  const hasWhatsapp = siteConfig.whatsappNumber !== null;

  return (
    <>
      <section
        aria-labelledby="titulo-home"
        className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-[1fr_auto] md:gap-12 md:py-20"
      >
        {/* alt vazio: o nome do clube está no h1 logo ao lado; descrever o brasão
            repetiria o h1 para quem usa leitor de tela.
            Vem primeiro no DOM (no mobile aparece em cima); a partir de md vai para a direita.
            loading="eager" + fetchPriority="high": é a maior imagem do topo, provável LCP. */}
        <Image
          src="/brasao-768.webp"
          alt=""
          width={768}
          height={693}
          loading="eager"
          fetchPriority="high"
          className="mx-auto h-auto w-56 sm:w-64 md:order-last md:w-80 lg:w-96"
        />

        <div className="flex flex-col items-center gap-6 text-center md:items-start md:text-left">
          {/* font-bold explícito: o preflight do Tailwind zera o peso dos headings.
              {" "} entre os spans: sem ele o texto do h1 sairia "DesbravadoresGuerreiros",
              porque o JSX não põe espaço entre elementos em linhas separadas. */}
          <h1 id="titulo-home" className="font-bold uppercase">
            <span className="block text-lg text-accent md:text-xl">Clube de Desbravadores</span>{" "}
            <span className="mt-1 block text-5xl md:text-6xl lg:text-7xl">Guerreiros do Monte</span>
          </h1>

          <div className="text-balance text-foreground-muted">
            <p>Machado Mineiro, distrito de Águas Vermelhas&nbsp;(MG)</p>
            <p>Associação Mineira Leste</p>
          </div>

          <WhatsappLink />
        </div>
      </section>

      <MountainDivider />

      <div className="bg-surface">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 md:grid-cols-2 md:py-16">
          <section aria-labelledby="titulo-clube">
            <h2 id="titulo-clube" className="text-3xl font-bold uppercase md:text-4xl">
              O clube
            </h2>

            {/* <dl>: pares "rótulo → valor". Cada <div> agrupa um <dt> com o seu <dd>. */}
            <dl className="mt-6 flex flex-col gap-4">
              <div>
                <dt className="font-semibold text-accent">Idade</dt>
                <dd>10 a 15 anos</dd>
              </div>
              <div>
                <dt className="font-semibold text-accent">Fundação</dt>
                <dd>
                  <time dateTime="2016-02-27">27 de fevereiro de 2016</time>, na Igreja Adventista
                  do Sétimo Dia de Machado Mineiro
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-accent">Classificação</dt>
                <dd>Clube 5 estrelas</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="titulo-reunioes">
            <h2 id="titulo-reunioes" className="text-3xl font-bold uppercase md:text-4xl">
              Reuniões
            </h2>

            <dl className="mt-6 flex flex-col gap-4">
              <div>
                <dt className="font-semibold text-accent">Quando</dt>
                <dd>
                  Domingos, das <time dateTime="08:30">8h30</time> às{" "}
                  <time dateTime="11:00">11h</time>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-accent">Localidade</dt>
                <dd>Machado Mineiro, Águas Vermelhas (MG)</dd>
              </div>
            </dl>
          </section>
        </div>
      </div>

      <DiagonalDivider />

      <section aria-labelledby="titulo-contato" className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        {hasWhatsapp ? (
          <>
            <h2 id="titulo-contato" className="text-3xl font-bold uppercase md:text-4xl">
              Fale com o clube
            </h2>
            <div className="mt-6">
              <WhatsappLink />
            </div>
            <p className="mt-6">
              Mora em outra cidade?{" "}
              <a
                href={findAClubUrl}
                className="inline-flex min-h-11 items-center underline underline-offset-4"
              >
                Encontre um clube
              </a>
            </p>
          </>
        ) : (
          <>
            <h2 id="titulo-contato" className="text-3xl font-bold uppercase md:text-4xl">
              Encontre um clube
            </h2>
            <p className="mt-4">
              <a
                href={findAClubUrl}
                className="inline-flex min-h-11 items-center underline underline-offset-4"
              >
                Acessar clubes.adventistas.org
              </a>
            </p>
          </>
        )}
      </section>
    </>
  );
}
