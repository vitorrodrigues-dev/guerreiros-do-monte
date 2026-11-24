type SiteMode = "demo" | "production";

// Acesso LITERAL: no build, o Next troca o texto process.env.NEXT_PUBLIC_SITE_MODE
// pelo valor da variável. Formas dinâmicas como process.env[nome] ou
// const { NEXT_PUBLIC_SITE_MODE } = process.env NÃO são substituídas.
const rawSiteMode = process.env.NEXT_PUBLIC_SITE_MODE;

// Default seguro: só o valor exato "production" liga o modo produção.
// Variável ausente, vazia ou digitada errado ("prod", "Production") vira demo,
// para o site nunca ser indexado por engano.
const mode: SiteMode = rawSiteMode === "production" ? "production" : "demo";

if (rawSiteMode !== undefined && rawSiteMode !== "demo" && rawSiteMode !== "production") {
  console.warn(
    `NEXT_PUBLIC_SITE_MODE="${rawSiteMode}" não é "demo" nem "production". Usando "demo".`,
  );
}

export const siteConfig = { mode };
