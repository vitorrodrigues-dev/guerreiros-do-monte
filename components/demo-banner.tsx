// Faixa "Versão de demonstração". Server Component: vira HTML no build.
// Quem decide se ela aparece é o SiteHeader (siteConfig.mode === "demo").
// Fica dentro do <header> porque é um aviso do site inteiro, igual em todas as páginas.
export function DemoBanner() {
  return (
    <div className="bg-surface px-4 py-1.5 text-center text-sm text-foreground">
      <p>Versão de demonstração</p>
    </div>
  );
}
