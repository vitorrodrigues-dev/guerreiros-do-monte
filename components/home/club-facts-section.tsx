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
            Reuniões todo domingo
          </h2>

          <dl className="mt-6 grid gap-4">
            <div>
              <dt className={factLabelClassName}>Horário</dt>
              <dd className="mt-0.5 font-display text-4xl leading-none font-extrabold uppercase">
                Domingos, <time dateTime="08:30">8h30</time> às&nbsp;<time dateTime="11:00">11h</time>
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

// Selo "Clube 5 estrelas", carimbado e um pouco torto.
// role="img" + aria-label: o leitor de tela anuncia o selo uma vez só, pelo aria-label,
// e trata o que está dentro (estrelas e texto) como parte do desenho.
// Amarelo (cta) sobre surface: 5,95:1.
function FiveStarSeal() {
  return (
    <div
      role="img"
      aria-label="Selo: clube 5 estrelas"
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
        <span className="block">Clube</span> <span className="block">5 estrelas</span>
      </p>
    </div>
  );
}
