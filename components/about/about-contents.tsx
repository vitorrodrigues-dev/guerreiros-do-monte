import { aboutContent } from "@/lib/about-content";

// Índice "Nesta página" (etapa 11): o /sobre ficou longo, e quem chega querendo uma parte só
// (o hino, as classes) vai direto para ela. Links âncora para o id de cada seção; cada seção
// tem scroll-mt para o título não colar na borda de cima.
// Os rótulos são os mesmos das seções (aboutContent), então o índice nunca fica diferente.
export function AboutContents() {
  const { contentsTitle, club, movement, classes, ideals, emblem, scarf, flags, impact, anthem } = aboutContent;

  const entries = [
    { href: "#clube", label: club.label },
    { href: "#movimento", label: movement.label },
    { href: "#classes", label: classes.label },
    { href: "#ideais", label: ideals.label },
    { href: "#emblema", label: emblem.label },
    { href: "#lenco", label: scarf.label },
    { href: "#bandeira", label: flags.label },
    { href: "#impacto", label: impact.label },
    { href: "#hino", label: anthem.label },
  ];

  return (
    <nav aria-labelledby="titulo-indice" className="px-4 pt-6">
      <div className="mx-auto max-w-6xl">
        {/* <p>, e não h2: o índice não é uma seção de conteúdo (cada h2 da página é o título
            de uma <section>). O nav usa este texto como nome, pelo aria-labelledby. */}
        <p id="titulo-indice" className="label-stencil text-sm text-ember">
          {contentsTitle}
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {entries.map((entry) => (
            <li key={entry.href}>
              <a
                href={entry.href}
                className="inline-flex min-h-11 items-center rounded-full border-2 border-border px-4 font-semibold hover:border-accent"
              >
                {entry.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
