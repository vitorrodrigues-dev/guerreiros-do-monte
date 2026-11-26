import { FiveStarSeal } from "@/components/five-star-seal";
import { meetingSchedule } from "@/lib/club-facts";

// Ficha do clube: só fatos que o CLAUDE.md afirma, mais o selo de clube 5 estrelas.
//
// [A CONFIRMAR] endereço do ponto de encontro das reuniões. Não aparece na tela até a
// diretoria confirmar. Por isso o rótulo é "Localidade" (do clube), e não "Local" (da reunião).

// Rótulo de cada item da ficha (<dt>): accent sobre o fundo, 11,08:1.
const factLabelClassName = "text-xs font-bold tracking-[0.12em] text-accent uppercase";

export function ClubFactsSection() {
  return (
    <section aria-labelledby="titulo-ficha" className="px-4 py-18">
      <div className="reveal-on-scroll mx-auto grid max-w-6xl overflow-hidden rounded-[1.25rem] border-2 border-border md:grid-cols-[1.2fr_0.8fr]">
        <div className="px-6 py-7">
          <p className="label-stencil text-sm text-ember">Ficha do clube</p>
          <h2
            id="titulo-ficha"
            className="mt-2 font-display text-4xl leading-none font-extrabold uppercase md:text-5xl lg:text-6xl"
          >
            {/* Frase do mockup aprovado. Se o DIA da reunião mudar, muda aqui também (README). */}
            Reuniões todo domingo
          </h2>

          <dl className="mt-6 grid gap-4">
            <div>
              <dt className={factLabelClassName}>Horário</dt>
              {/* Dia e horário: lib/club-facts.ts (um lugar só para o site inteiro). */}
              <dd className="mt-0.5 font-display text-4xl leading-none font-extrabold uppercase">
                {meetingSchedule.dayLabel},{" "}
                <time dateTime={meetingSchedule.start.dateTime}>{meetingSchedule.start.label}</time>{" "}
                às&nbsp;<time dateTime={meetingSchedule.end.dateTime}>{meetingSchedule.end.label}</time>
              </dd>
            </div>
            <div>
              <dt className={factLabelClassName}>Localidade</dt>
              <dd className="mt-0.5">Machado Mineiro, Águas Vermelhas&nbsp;(MG)</dd>
            </div>
            <div>
              <dt className={factLabelClassName}>Fundação</dt>
              <dd className="mt-0.5">
                <time dateTime="2016-02-27">27 de fevereiro de 2016</time>, na Igreja Adventista do
                Sétimo Dia de Machado Mineiro
              </dd>
            </div>
            <div>
              <dt className={factLabelClassName}>Associação</dt>
              <dd className="mt-0.5">Associação Mineira Leste</dd>
            </div>
          </dl>
        </div>

        <div className="flex items-center justify-center bg-surface px-6 py-10">
          <FiveStarSeal />
        </div>
      </div>
    </section>
  );
}
