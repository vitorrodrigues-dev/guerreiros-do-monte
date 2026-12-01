// Este arquivo só roda no build (Server Components, robots, sitemap). Nenhum Client Component
// importa siteConfig: o que o navegador precisa (a URL do site, no botão de compartilhar)
// chega pronto por props.

// ---------- Indexação nos buscadores (etapa 9) ----------
//
// Até a etapa 9, a faixa "Versão de demonstração" e o noindex dependiam da mesma flag
// (NEXT_PUBLIC_SITE_MODE). A faixa saiu do site; a indexação ganhou uma flag só dela.
//
// ALLOW_INDEXING não tem o prefixo NEXT_PUBLIC_ de propósito: só o build precisa dela (metadata,
// robots e sitemap). Variável com NEXT_PUBLIC_ é copiada para o JavaScript do navegador;
// sem o prefixo, ela fica só no servidor de build.
const rawAllowIndexing = process.env.ALLOW_INDEXING?.trim();

// Default seguro: só o valor exato "true" libera o site para os buscadores.
// Ausente, vazio ou digitado errado ("True", "sim", "1") deixa o site fora do índice,
// para ele nunca ser indexado por engano. Continua desligado até a etapa de deploy.
const allowIndexing = rawAllowIndexing === "true";

if (rawAllowIndexing !== undefined && rawAllowIndexing !== "true" && rawAllowIndexing !== "false") {
  console.warn(`ALLOW_INDEXING="${rawAllowIndexing}" não é "true" nem "false". O site fica fora do índice.`);
}

// A flag antiga não faz mais nada. Avisa quem ainda tem a variável no .env.local ou na Vercel,
// para ninguém achar que NEXT_PUBLIC_SITE_MODE=production liga a indexação.
if (process.env.NEXT_PUBLIC_SITE_MODE !== undefined) {
  console.warn("NEXT_PUBLIC_SITE_MODE não é mais usada (etapa 9). A indexação depende de ALLOW_INDEXING.");
}

// Número do botão de WhatsApp. Acesso LITERAL: no build, o Next troca o texto
// process.env.NEXT_PUBLIC_WHATSAPP pelo valor da variável. Formas dinâmicas como
// process.env[nome] ou const { NEXT_PUBLIC_WHATSAPP } = process.env NÃO são substituídas.
// trim(): descarta espaço ou quebra de linha que tenha sobrado no fim do valor.
const rawWhatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP?.trim();

// 55 + DDD (dois dígitos de 1 a 9; nenhum DDD tem 0) + número de 8 ou 9 dígitos. Só dígitos.
const whatsappNumberPattern = /^55[1-9]{2}\d{8,9}$/;

// null = sem número válido. Nesse caso o botão de WhatsApp não aparece no site.
const whatsappNumber: string | null =
  rawWhatsappNumber && whatsappNumberPattern.test(rawWhatsappNumber) ? rawWhatsappNumber : null;

// Os avisos nunca mostram o valor: o número não deve aparecer em log de build.
if (!rawWhatsappNumber) {
  console.warn("NEXT_PUBLIC_WHATSAPP não definido: o botão de WhatsApp não será exibido.");
} else if (whatsappNumber === null) {
  console.warn(
    "NEXT_PUBLIC_WHATSAPP fora do formato (55 + DDD + número, só dígitos): o botão de WhatsApp não será exibido.",
  );
}

// Endereço público do site (ex.: https://guerreiros-do-monte.vercel.app), sem barra no fim.
// Vira a base de todas as URLs absolutas: canonical, Open Graph, sitemap, robots e JSON-LD.
// Acesso LITERAL, pelo mesmo motivo do NEXT_PUBLIC_WHATSAPP.
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

// Aceita https, ou http só em localhost/127.0.0.1 (testes locais). Devolve só a origem
// (protocolo + domínio + porta): o site fica na raiz do domínio.
function parseSiteUrl(value: string): string | null {
  try {
    const url = new URL(value);
    const isLocal = url.hostname === "localhost" || url.hostname === "127.0.0.1";
    if (url.protocol === "https:" || (url.protocol === "http:" && isLocal)) {
      return url.origin;
    }
    return null;
  } catch {
    return null; // new URL() lança erro quando o texto não é uma URL
  }
}

const parsedSiteUrl = rawSiteUrl ? parseSiteUrl(rawSiteUrl) : null;

// Plano B: no build da Vercel existe VERCEL_PROJECT_PRODUCTION_URL (o domínio de produção do
// projeto, sem "https://"). É variável só do build (servidor): este arquivo nunca vai para o
// navegador (o botão de compartilhar recebe a URL pronta do rodapé).
const vercelProductionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
const vercelSiteUrl = vercelProductionHost ? parseSiteUrl(`https://${vercelProductionHost}`) : null;

// Com o site aberto aos buscadores, uma URL errada faria o canonical, o Open Graph, o sitemap e
// o JSON-LD apontarem para localhost: melhor o build parar do que publicar assim.
if (allowIndexing && parsedSiteUrl === null && vercelSiteUrl === null) {
  throw new Error(
    "NEXT_PUBLIC_SITE_URL ausente ou fora do formato (https://dominio). Com ALLOW_INDEXING=true ela é obrigatória.",
  );
}

const siteUrl = parsedSiteUrl ?? vercelSiteUrl ?? "http://localhost:3000";

if (parsedSiteUrl === null) {
  console.warn(
    `NEXT_PUBLIC_SITE_URL ${rawSiteUrl ? "fora do formato (https://dominio)" : "não definido"}: as URLs absolutas (canonical, Open Graph, sitemap) usam ${siteUrl}.`,
  );
}

export const siteConfig = { allowIndexing, whatsappNumber, siteUrl };
