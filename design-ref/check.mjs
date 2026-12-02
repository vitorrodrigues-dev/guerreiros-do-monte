// Verificação das páginas no Chrome headless (etapas 3.5, 4 e final). Sem dependências: Node 24 + Chrome.
// Etapa final: 6 rotas (as que existirem no export), robots/canonical/og:image/JSON-LD por rota,
// botão de compartilhar, novas animações (com e sem reduce), lightbox só pelo teclado e
// /galeria sem JavaScript.
//
// Uso, a partir da raiz do projeto:  node design-ref/check.mjs [pasta-do-export]   (padrão: out)
// Chrome fora do lugar padrão: defina CHROME_PATH.
// Capturas de página inteira (375 e 1280px, com reduce): defina SCREENSHOT_DIR. Use só com
// build de número fictício ou vazio: a captura mostraria a página como ela é servida.
//
// O que faz:
// 1. sobe um servidor estático para o export em 127.0.0.1, numa porta livre;
// 2. abre o Chrome headless com um perfil temporário e conversa com ele pelo
//    Chrome DevTools Protocol (WebSocket nativo do Node);
// 3. em cada rota (/, /sobre, /historia, /galeria, /participe, /privacidade; só as que
//    existirem no export) e em 320, 375, 768 e 1280px mede:
//    - rolagem horizontal (scrollWidth contra clientWidth);
//    - se o h1 cabe na tela (o hero tem overflow-hidden, que esconderia um h1 largo demais);
//    - qualquer texto fora da tela (com todos os <details> abertos);
//    - alvos (links, botões e <summary>) menores que 44px;
//    - ids repetidos no DOM e quantidade de h1;
//    - estrutura: todo h2 é o rótulo (aria-labelledby) da sua <section>, e todo
//      aria-labelledby de <section> aponta para um h1/h2 dentro dela;
//    - título da aba (com "Machado Mineiro" e diferente em cada rota);
//    - "A CONFIRMAR" no HTML (tem de ser 0) e <time> sem datetime (tem de ser 0);
//    - <details>: abre e fecha com clique no <summary>;
//    - erros de JavaScript, avisos de console e respostas HTTP com erro;
// 4. movimento:
//    - sem prefers-reduced-motion: confere que as estrelas e o brilho animam (só na Home),
//      rola até o fim da página e confere que nenhum .reveal-on-scroll ficou com opacity < 1;
//    - foco pelo teclado (etapa 14): Tab por toda a Home e por todo o /sobre. Todo foco tem de
//      ser visível e estar na tela, e nenhum desenho (svg) nem parte escondida pode receber foco.
//      Na faixa de especialidades: ela para com o foco e continua parada com "Pausar a faixa";
//    - fontes (etapa 14): todo link de fonte do site tem de estar em /fontes;
//    - com prefers-reduced-motion: reduce emulado: animation-name das estrelas e do brilho
//      igual a "none" e todo .reveal-on-scroll com opacity 1.
//
// Nunca imprime href nem URL completa: o número do WhatsApp não aparece na saída.
// Sai com código 1 se alguma checagem falhar.

import { spawn, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join, resolve, sep } from "node:path";

const exportDir = resolve(process.argv[2] ?? "out");
// Opcional: pasta para capturas de página inteira em 375 e 1280px (fora do repositório).
const screenshotDir = process.env.SCREENSHOT_DIR ? resolve(process.env.SCREENSHOT_DIR) : null;
if (screenshotDir) await mkdir(screenshotDir, { recursive: true });
// Larguras das capturas (padrão 375 e 1280). Ex.: SCREENSHOT_WIDTHS=768
const screenshotWidths = (process.env.SCREENSHOT_WIDTHS ?? "375,1280").split(",").map(Number);
const routes = ["/", "/sobre", "/historia", "/galeria", "/participe", "/fontes", "/privacidade"].filter(
  (route) => route === "/" || existsSync(join(exportDir, `${route}.html`)),
);
const widths = [320, 375, 768, 1280];

// Rota que ainda não existe. O prefetch dos links pede essa rota e recebe 404: é esperado,
// e aparece separado dos erros de verdade.
const routesNotBuiltYet = ["/privacidade"].filter((route) => !existsSync(join(exportDir, `${route}.html`)));

const sleep = (ms) => new Promise((resolveSleep) => setTimeout(resolveSleep, ms));

// Bug do export do Next 16.4.6 quando o build roda no Windows: o arquivo de prefetch do
// segmento "/sobre/__PAGE__" deveria sair como out/sobre/__next.sobre.__PAGE__.txt, mas sai
// como out/sobre/__next.sobre/__PAGE__.txt. O path.relative do Windows devolve "\" e a função
// convertSegmentPathToStaticExportFilename só troca "/" por ".". Num build em Linux (Vercel)
// o nome sai certo. O 404 só conta como "conhecido" se a variante com pasta existir no out/.
function isWindowsSegmentExportBug(path) {
  const match = path.match(/^(.*\/)__next\.([^/]+)\.txt$/);
  if (!match) return false;
  const [, directory, segmentPath] = match; // "/sobre/", "sobre.__PAGE__"
  const [firstPart, ...otherParts] = segmentPath.split(".");
  if (otherParts.length === 0) return false;
  return existsSync(join(exportDir, directory, `__next.${firstPart}`, ...otherParts) + ".txt");
}

// ---------- 1. servidor estático ----------
const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".xml": "application/xml",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

async function findFile(pathname) {
  const candidates = pathname.endsWith("/")
    ? [join(pathname, "index.html")]
    : [pathname, `${pathname}.html`, join(pathname, "index.html")];
  for (const candidate of candidates) {
    const filePath = resolve(join(exportDir, candidate));
    // Impede sair da pasta do export com "../".
    if (filePath !== exportDir && !filePath.startsWith(exportDir + sep)) return null;
    try {
      if ((await stat(filePath)).isFile()) return filePath;
    } catch {
      // tenta o próximo candidato
    }
  }
  return null;
}

const server = createServer(async (request, response) => {
  const { pathname } = new URL(request.url, "http://127.0.0.1");
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    // URL malformada (ex.: "/%E0"): responde 400 em vez de derrubar o servidor.
    response.writeHead(400, { "content-type": "text/plain; charset=utf-8" });
    response.end("400");
    return;
  }
  const filePath = await findFile(decodedPath);
  if (!filePath) {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("404");
    return;
  }
  response.writeHead(200, { "content-type": contentTypes[extname(filePath)] ?? "application/octet-stream" });
  response.end(await readFile(filePath));
});
await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
const baseUrl = `http://127.0.0.1:${server.address().port}`;

// ---------- 2. Chrome headless ----------
const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const chromePath = chromeCandidates.find((candidate) => existsSync(candidate));
if (!chromePath) {
  server.close();
  throw new Error("Chrome não encontrado. Defina CHROME_PATH.");
}

const profileDir = await mkdtemp(join(tmpdir(), "check-pages-"));
const chrome = spawn(
  chromePath,
  [
    "--headless=new",
    "--remote-debugging-port=0",
    `--user-data-dir=${profileDir}`,
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    "about:blank",
  ],
  { stdio: "ignore" },
);

// Com a porta 0, o Chrome escolhe uma porta livre e a grava no arquivo DevToolsActivePort.
async function readDevToolsPort() {
  const portFile = join(profileDir, "DevToolsActivePort");
  for (let attempt = 0; attempt < 150; attempt++) {
    try {
      const [port] = (await readFile(portFile, "utf8")).split("\n");
      if (port) return Number(port);
    } catch {
      // ainda não existe
    }
    await sleep(100);
  }
  throw new Error("O Chrome não abriu a porta de depuração.");
}

let socket;
let failures = 0;

try {
  const debugUrl = `http://127.0.0.1:${await readDevToolsPort()}`;
  const target = await (await fetch(`${debugUrl}/json/new?about:blank`, { method: "PUT" })).json();
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolveOpen, rejectOpen) => {
    socket.addEventListener("open", resolveOpen, { once: true });
    socket.addEventListener("error", rejectOpen, { once: true });
  });

  // ---------- 3. conversa com o Chrome (DevTools Protocol) ----------
  let lastId = 0;
  const pending = new Map();
  let pageProblems = [];

  // Só o caminho da URL, sem domínio nem query string, e só para o servidor local.
  // De outro host sai só o nome do host: no wa.me, o caminho é o próprio número.
  const pathOf = (url) => {
    try {
      const { hostname, pathname } = new URL(url);
      return hostname === "127.0.0.1" ? pathname : `(externo: ${hostname})`;
    } catch {
      return "(url inválida)";
    }
  };

  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolveCall, rejectCall } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) rejectCall(new Error(message.error.message));
      else resolveCall(message.result);
      return;
    }
    const { method, params } = message;
    if (method === "Runtime.exceptionThrown") {
      const details = params.exceptionDetails;
      pageProblems.push({ kind: "erro JS", text: (details.exception?.description ?? details.text).slice(0, 160) });
    }
    if (method === "Runtime.consoleAPICalled" && ["error", "warning", "assert"].includes(params.type)) {
      const text = params.args.map((arg) => arg.value ?? arg.description ?? "").join(" ");
      pageProblems.push({ kind: `console.${params.type}`, text: text.slice(0, 160) });
    }
    if (method === "Network.responseReceived" && params.response.status >= 400) {
      const path = pathOf(params.response.url);
      const expected = routesNotBuiltYet.some((route) => path === route || path.startsWith(`${route}.`) || path.startsWith(`${route}/`));
      const knownBug = params.response.status === 404 && isWindowsSegmentExportBug(decodeURIComponent(path));
      pageProblems.push({
        kind: expected ? "404 esperado" : knownBug ? "404 conhecido" : `HTTP ${params.response.status}`,
        text: path,
      });
    }
    if (method === "Network.loadingFailed" && !params.canceled) {
      pageProblems.push({ kind: "falha de rede", text: params.errorText });
    }
    if (method === "Log.entryAdded" && ["error", "warning"].includes(params.entry.level) && params.entry.source !== "network") {
      pageProblems.push({ kind: `log.${params.entry.level}`, text: params.entry.text.slice(0, 160) });
    }
  });

  const send = (method, params = {}) =>
    new Promise((resolveCall, rejectCall) => {
      const id = ++lastId;
      pending.set(id, { resolveCall, rejectCall });
      socket.send(JSON.stringify({ id, method, params }));
    });

  async function evaluate(expression) {
    const result = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) {
      throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
    }
    return result.result.value;
  }

  async function openPage(route, width, reducedMotion) {
    await send("Emulation.setDeviceMetricsOverride", { width, height: 800, deviceScaleFactor: 1, mobile: width < 768 });
    await send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: reducedMotion ? "reduce" : "no-preference" }],
    });
    await send("Page.navigate", { url: `${baseUrl}${route}` });
    for (let attempt = 0; attempt < 100; attempt++) {
      const ready = await evaluate(`document.readyState === "complete" && !!document.querySelector("h1")`).catch(() => false);
      if (ready) break;
      await sleep(100);
    }
    await evaluate(`document.fonts.ready.then(() => true)`);
    await sleep(600); // hidratação do React e primeiros quadros das animações
  }

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Network.enable");
  await send("Log.enable");

  // <details>: um clique no <summary> abre e outro fecha. Devolve null se a página não tem <details>.
  const measureDetailsToggle = `(() => {
    const details = document.querySelector("details");
    if (!details) return null;
    const summary = details.querySelector("summary");
    summary.click();
    const openedByClick = details.open;
    summary.click();
    return openedByClick && !details.open;
  })()`;

  // Medidas de layout. Roda dentro da página; devolve só números e textos visíveis.
  // Abre todos os <details> antes, para as respostas do FAQ também serem medidas.
  const measureLayout = `(() => {
    document.querySelectorAll("details").forEach((details) => { details.open = true; });
    const root = document.documentElement;
    const viewportWidth = root.clientWidth;
    const describe = (element) => {
      const rect = element.getBoundingClientRect();
      const text = (element.innerText || element.getAttribute("aria-label") || "").replace(/\\s+/g, " ").trim().slice(0, 40);
      return "<" + element.tagName.toLowerCase() + "> \\"" + text + "\\" " + Math.round(rect.width) + "×" + Math.round(rect.height);
    };
    const isShown = (element) => element.checkVisibility() && element.getBoundingClientRect().width > 0;

    // Alvos: links e botões visíveis. O skip link fica acima da tela até receber foco: fica de fora.
    const targets = [...document.querySelectorAll('a[href], button, summary, input, select, textarea, [tabindex]:not([tabindex="-1"])')]
      .filter(isShown)
      .filter((element) => element.getBoundingClientRect().bottom + window.scrollY > 0);
    const smallTargets = targets.filter((element) => {
      const rect = element.getBoundingClientRect();
      return rect.width < 44 || rect.height < 44;
    });

    // Texto fora da tela (ignora o que é decorativo, aria-hidden).
    const textElements = [...document.querySelectorAll("h1, h2, h3, p, li, dt, dd, a, button, span, summary, time")]
      .filter((element) => isShown(element) && !element.closest('[aria-hidden="true"]') && element.innerText.trim() !== "");
    const offscreenText = textElements.filter((element) => {
      const rect = element.getBoundingClientRect();
      return rect.right > viewportWidth + 0.5 || rect.left < -0.5;
    });

    const h1 = document.querySelector("h1");
    const h1Rect = h1.getBoundingClientRect();
    const ids = [...document.querySelectorAll("[id]")].map((element) => element.id);

    // Estrutura: cada h2 rotula a sua <section>; cada aria-labelledby aponta para um h1/h2 dela.
    const shortText = (element) => element.textContent.replace(/\\s+/g, " ").trim().slice(0, 40);
    const h2WithoutSection = [...document.querySelectorAll("main h2")]
      .filter((h2) => h2.closest("section")?.getAttribute("aria-labelledby") !== h2.id)
      .map(shortText);
    const sectionsWithBrokenLabel = [...document.querySelectorAll("main section")]
      .filter((section) => {
        const label = document.getElementById(section.getAttribute("aria-labelledby") ?? "");
        return !label || !section.contains(label) || !["H1", "H2"].includes(label.tagName);
      })
      .map((section) => shortText(section));

    return {
      title: document.title,
      pendingMarkers: (root.outerHTML.match(/A CONFIRMAR/g) ?? []).length,
      detailsCount: document.querySelectorAll("details").length,
      timeWithDateTime: document.querySelectorAll("time[datetime]").length,
      timeWithoutDateTime: document.querySelectorAll("time:not([datetime])").length,
      h2Count: document.querySelectorAll("main h2").length,
      h2WithoutSection,
      sectionsWithBrokenLabel,
      scrollWidth: root.scrollWidth,
      clientWidth: viewportWidth,
      h1Count: document.querySelectorAll("h1").length,
      h1Text: h1.textContent,
      h1Fits: h1.scrollWidth <= h1.clientWidth && h1Rect.left >= 0 && h1Rect.right <= viewportWidth,
      h1Size: Math.round(h1Rect.width) + "×" + Math.round(h1Rect.height) + " (fonte " + getComputedStyle(h1).fontSize + ")",
      targetsMeasured: targets.length,
      smallTargets: smallTargets.map(describe),
      offscreenText: offscreenText.slice(0, 10).map(describe),
      duplicatedIds: [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))],
      // Botões do número (wa.me/55...) e links de compartilhar (wa.me/?text=...), separados.
      whatsappLinks: document.querySelectorAll('a[href^="https://wa.me/55"]').length,
      whatsappShareLinks: document.querySelectorAll('a[href^="https://wa.me/?text="]').length,
      robots: document.querySelector('meta[name="robots"]')?.content ?? "(sem meta robots)",
      canonicalPath: (() => {
        const href = document.querySelector('link[rel="canonical"]')?.href;
        return href ? new URL(href).pathname : "(sem canonical)";
      })(),
      ogImage: !!document.querySelector('meta[property="og:image"]'),
      jsonLdTypes: [...document.querySelectorAll('script[type="application/ld+json"]')].map((script) => {
        try {
          const data = JSON.parse(script.textContent);
          return data["@type"] + (data.sameAs ? " +sameAs" : "");
        } catch {
          return "JSON inválido";
        }
      }),
      footerShareControls: document.querySelectorAll("footer button, footer a[href^='https://wa.me/?text=']").length,
      photosOnPage: document.querySelectorAll("main picture img").length,
    };
  })()`;

  // Estado das animações. Estrelas: os <circle> do céu do hero. Brilho: .campfire-glow.
  // Etapa final: brasas, parallax, entradas no carregamento, polaroides e linha do tempo.
  const measureMotion = `(() => {
    const stars = [...document.querySelectorAll('section[aria-labelledby="titulo-home"] svg circle')];
    const glows = [...document.querySelectorAll(".campfire-glow")];
    const reveals = [...document.querySelectorAll(".reveal-on-scroll")];
    const embers = [...document.querySelectorAll(".ember-spark")];
    const parallaxLayers = [...document.querySelectorAll(".parallax-layer")];
    const loadEntrances = [...document.querySelectorAll(".enter-on-load, .crest-enter")];
    const polaroids = [...document.querySelectorAll(".polaroid-drop")];
    const timelineSteps = [...document.querySelectorAll(".timeline-step")];
    const animated = (elements) => elements.filter((element) => getComputedStyle(element).animationName !== "none").length;
    return {
      reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
      scrollTimelineSupported: CSS.supports("animation-timeline: view()"),
      stars: stars.length,
      animatedStars: animated(stars),
      glows: glows.length,
      animatedGlows: animated(glows),
      reveals: reveals.length,
      animatedReveals: animated(reveals),
      revealsBelowFullOpacity: reveals.filter((element) => parseFloat(getComputedStyle(element).opacity) < 1).length,
      embers: embers.length,
      animatedEmbers: animated(embers),
      visibleEmbers: embers.filter((element) => getComputedStyle(element).display !== "none").length,
      parallaxLayers: parallaxLayers.length,
      animatedParallax: animated(parallaxLayers),
      loadEntrances: loadEntrances.length,
      animatedLoadEntrances: animated(loadEntrances),
      loadEntrancesBelowFullOpacity: loadEntrances.filter((element) => parseFloat(getComputedStyle(element).opacity) < 1).length,
      polaroids: polaroids.length,
      animatedPolaroids: animated(polaroids),
      polaroidsBelowFullOpacity: polaroids.filter((element) => parseFloat(getComputedStyle(element).opacity) < 1).length,
      timelineSteps: timelineSteps.length,
      // Só conta o trecho que existe (o último marco tem content: none, sem linha depois dele).
      drawingTimelineSteps: timelineSteps.filter((element) => {
        const line = getComputedStyle(element, "::before");
        return line.content !== "none" && line.animationName !== "none";
      }).length,
    };
  })()`;

  const fail = (message) => {
    failures++;
    console.log(`    FALHOU: ${message}`);
  };

  // Resume console e rede desde o último pageProblems = []. Os 404 esperados (rota que
  // ainda não existe) e os conhecidos (bug do export no Windows) aparecem à parte.
  function reportPageProblems() {
    const ignoredKinds = ["404 esperado", "404 conhecido"];
    const realProblems = pageProblems.filter((problem) => !ignoredKinds.includes(problem.kind));
    const describeIgnored = (kind) => {
      const problems = pageProblems.filter((problem) => problem.kind === kind);
      const paths = [...new Set(problems.map((problem) => problem.text))].sort();
      return `${problems.length}${paths.length > 0 ? ` (${paths.join(", ")})` : ""}`;
    };
    console.log(
      `  console/rede: ${realProblems.length} problema(s); 404 esperados: ${describeIgnored("404 esperado")}; 404 conhecidos: ${describeIgnored("404 conhecido")}`,
    );
    for (const problem of realProblems) fail(`${problem.kind}: ${problem.text}`);
  }

  // Título da aba de cada rota, para conferir no fim que nenhum se repete.
  const titlesByRoute = new Map();

  for (const route of routes) {
    for (const width of widths) {
      console.log(`\n=== ${route} em ${width}px ===`);

      // ----- sem reduce: <details>, layout, animações e rolagem até o fim -----
      pageProblems = [];
      await openPage(route, width, false);
      const detailsToggleWorks = await evaluate(measureDetailsToggle);
      const layout = await evaluate(measureLayout);
      titlesByRoute.set(route, layout.title);
      console.log(`  rolagem horizontal: scrollWidth ${layout.scrollWidth} / clientWidth ${layout.clientWidth}`);
      console.log(`  h1: "${layout.h1Text}" ${layout.h1Size}, cabe na tela: ${layout.h1Fits ? "sim" : "NÃO"}  (h1 na página: ${layout.h1Count})`);
      console.log(`  alvos medidos: ${layout.targetsMeasured}, menores que 44px: ${layout.smallTargets.length}`);
      console.log(
        `  texto fora da tela: ${layout.offscreenText.length}   ids repetidos: ${layout.duplicatedIds.length}   links wa.me/55: ${layout.whatsappLinks}   wa.me/?text: ${layout.whatsappShareLinks}   fotos: ${layout.photosOnPage}`,
      );
      console.log(
        `  robots: "${layout.robots}"   canonical: ${layout.canonicalPath}   og:image: ${layout.ogImage ? "sim" : "NÃO"}   JSON-LD: ${layout.jsonLdTypes.join(", ") || "nenhum"}   compartilhar no rodapé: ${layout.footerShareControls}`,
      );
      if (layout.canonicalPath !== route) fail(`canonical ${layout.canonicalPath} diferente da rota`);
      if (!layout.ogImage) fail("sem og:image");
      if (route === "/galeria" && !/noindex.*nofollow.*noimageindex/.test(layout.robots)) fail("galeria sem noindex, nofollow, noimageindex");
      if (["/", "/sobre", "/galeria"].includes(route) && !layout.robots.includes("noimageindex")) fail("página com foto de pessoas sem noimageindex");
      if (route === "/galeria" && layout.footerShareControls > 0) fail("botão de compartilhar aparece na galeria");
      if (route !== "/galeria" && layout.footerShareControls === 0) fail("rodapé sem botão de compartilhar");
      // Etapa 9: o JSON-LD da Home passou a ter sameAs (a página do clube no portal oficial).
      if (route === "/" && (layout.jsonLdTypes.length !== 1 || layout.jsonLdTypes[0] !== "NGO +sameAs")) fail(`JSON-LD da Home: ${layout.jsonLdTypes.join(", ")}`);
      if (route !== "/" && layout.jsonLdTypes.length > 0) fail("JSON-LD fora da Home");
      console.log(
        `  h2: ${layout.h2Count} (sem section rotulada: ${layout.h2WithoutSection.length})   sections com aria-labelledby quebrado: ${layout.sectionsWithBrokenLabel.length}`,
      );
      console.log(
        `  título: "${layout.title}"   A CONFIRMAR no HTML: ${layout.pendingMarkers}   <time datetime>: ${layout.timeWithDateTime} (sem datetime: ${layout.timeWithoutDateTime})   <details>: ${layout.detailsCount}${detailsToggleWorks === null ? "" : `, abre e fecha: ${detailsToggleWorks ? "sim" : "NÃO"}`}`,
      );
      if (layout.scrollWidth > layout.clientWidth) fail("rolagem horizontal");
      if (!layout.h1Fits) fail("h1 não cabe na tela");
      if (layout.h1Count !== 1) fail(`${layout.h1Count} h1 na página`);
      for (const target of layout.smallTargets) fail(`alvo menor que 44px: ${target}`);
      for (const text of layout.offscreenText) fail(`texto fora da tela: ${text}`);
      for (const id of layout.duplicatedIds) fail(`id repetido: ${id}`);
      for (const heading of layout.h2WithoutSection) fail(`h2 sem section rotulada por ele: "${heading}"`);
      for (const section of layout.sectionsWithBrokenLabel) fail(`section com aria-labelledby quebrado: "${section}"`);
      if (!layout.title.includes("Machado Mineiro")) fail("título da aba sem \"Machado Mineiro\"");
      if (layout.pendingMarkers > 0) fail(`"A CONFIRMAR" apareceu ${layout.pendingMarkers}x no HTML`);
      if (layout.timeWithoutDateTime > 0) fail(`${layout.timeWithoutDateTime} <time> sem datetime`);
      if (detailsToggleWorks === false) fail("<details> não abre e fecha com clique no <summary>");

      const motionAtTop = await evaluate(measureMotion);
      console.log(
        `  animação (sem reduce): entradas no carregamento ${motionAtTop.animatedLoadEntrances}/${motionAtTop.loadEntrances}, ao rolar ${motionAtTop.animatedReveals}/${motionAtTop.reveals}, polaroides ${motionAtTop.animatedPolaroids}/${motionAtTop.polaroids}, trechos da linha do tempo ${motionAtTop.drawingTimelineSteps}/${motionAtTop.timelineSteps}, animation-timeline suportado: ${motionAtTop.scrollTimelineSupported ? "sim" : "não"}`,
      );
      if (motionAtTop.animatedLoadEntrances !== motionAtTop.loadEntrances) fail("entrada no carregamento sem animação");
      if (motionAtTop.animatedReveals !== motionAtTop.reveals) fail(".reveal-on-scroll sem animação");
      if (motionAtTop.animatedPolaroids !== motionAtTop.polaroids) fail("polaroide sem animação de queda");
      // O último marco não tem trecho de linha depois dele (content: none).
      if (motionAtTop.timelineSteps > 0 && motionAtTop.drawingTimelineSteps !== motionAtTop.timelineSteps - 1) {
        fail(`linha do tempo: ${motionAtTop.drawingTimelineSteps} trecho(s) se desenhando, esperado ${motionAtTop.timelineSteps - 1}`);
      }
      // Estrelas, brilho, brasas e parallax só existem no hero da Home.
      if (motionAtTop.stars > 0 || motionAtTop.glows > 0) {
        console.log(
          `  hero: estrelas animadas ${motionAtTop.animatedStars}/${motionAtTop.stars}, brilho ${motionAtTop.animatedGlows}/${motionAtTop.glows}, brasas visíveis e animadas ${motionAtTop.visibleEmbers}/${motionAtTop.animatedEmbers}/${motionAtTop.embers}, camadas com parallax ${motionAtTop.animatedParallax}/${motionAtTop.parallaxLayers}`,
        );
        if (motionAtTop.animatedStars === 0) fail("nenhuma estrela animando sem reduce");
        if (motionAtTop.animatedGlows !== motionAtTop.glows) fail("brilho da fogueira sem animação sem reduce");
        if (motionAtTop.animatedEmbers !== motionAtTop.embers || motionAtTop.visibleEmbers !== motionAtTop.embers) fail("brasas paradas ou escondidas sem reduce");
        if (motionAtTop.animatedParallax !== motionAtTop.parallaxLayers) fail("montanhas sem parallax");
      }

      // Rola aos poucos (as animações ao rolar dependem da posição), espera e confere que
      // tudo terminou visível no fim da página.
      await evaluate(`(async () => {
        for (let y = 0; y <= document.documentElement.scrollHeight; y += 300) {
          window.scrollTo(0, y);
          await new Promise((done) => setTimeout(done, 40));
        }
        window.scrollTo(0, document.documentElement.scrollHeight);
        return true;
      })()`);
      await sleep(1200);
      const motionAtBottom = await evaluate(measureMotion);
      console.log(
        `  rolado até o fim: .reveal-on-scroll com opacity < 1: ${motionAtBottom.revealsBelowFullOpacity}/${motionAtBottom.reveals}, polaroides com opacity < 1: ${motionAtBottom.polaroidsBelowFullOpacity}/${motionAtBottom.polaroids}, entradas no carregamento com opacity < 1: ${motionAtBottom.loadEntrancesBelowFullOpacity}/${motionAtBottom.loadEntrances}`,
      );
      if (motionAtBottom.revealsBelowFullOpacity > 0) fail(".reveal-on-scroll com opacity < 1 depois de rolar até o fim");
      if (motionAtBottom.loadEntrancesBelowFullOpacity > 0) fail("entrada no carregamento com opacity < 1 depois de 2 s");
      if (motionAtBottom.polaroidsBelowFullOpacity > 0) fail("polaroide com opacity < 1 depois de rolar até o fim");

      // ----- com reduce -----
      await openPage(route, width, true);
      const reduced = await evaluate(measureMotion);
      console.log(
        `  com reduce (${reduced.reducedMotion ? "ativo" : "NÃO ATIVO"}): estrelas ${reduced.animatedStars}/${reduced.stars}, brilho ${reduced.animatedGlows}/${reduced.glows}, brasas visíveis ${reduced.visibleEmbers}/${reduced.embers}, parallax ${reduced.animatedParallax}/${reduced.parallaxLayers}, entradas ${reduced.animatedLoadEntrances}/${reduced.loadEntrances}, ao rolar ${reduced.animatedReveals}/${reduced.reveals}, polaroides ${reduced.animatedPolaroids}/${reduced.polaroids}, linha do tempo ${reduced.drawingTimelineSteps}/${reduced.timelineSteps}; opacity < 1: ${reduced.revealsBelowFullOpacity + reduced.loadEntrancesBelowFullOpacity + reduced.polaroidsBelowFullOpacity}`,
      );
      if (!reduced.reducedMotion) fail("emulação de prefers-reduced-motion: reduce não ativou");
      if (reduced.animatedStars > 0) fail("estrela animando com reduce");
      if (reduced.animatedGlows > 0) fail("brilho animando com reduce");
      if (reduced.visibleEmbers > 0) fail("brasa visível com reduce");
      const animatedWithReduce =
        reduced.animatedParallax + reduced.animatedLoadEntrances + reduced.animatedReveals + reduced.animatedPolaroids + reduced.drawingTimelineSteps;
      if (animatedWithReduce > 0) fail(`${animatedWithReduce} elemento(s) animando com reduce`);
      if (reduced.revealsBelowFullOpacity + reduced.loadEntrancesBelowFullOpacity + reduced.polaroidsBelowFullOpacity > 0) fail("elemento com opacity < 1 com reduce");

      // ----- captura da página inteira (opcional), ainda com reduce: tudo visível e parado -----
      if (screenshotDir && screenshotWidths.includes(width)) {
        // Rola a página aos poucos para as fotos com loading="lazy" carregarem, volta ao topo
        // e espera todas as imagens terminarem.
        await evaluate(`(async () => {
          for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
            window.scrollTo(0, y);
            await new Promise((done) => setTimeout(done, 60));
          }
          window.scrollTo(0, 0);
          await Promise.all([...document.images].map((image) => image.decode().catch(() => {})));
          return true;
        })()`);
        await sleep(300);
        const { cssContentSize } = await send("Page.getLayoutMetrics");
        const screenshot = await send("Page.captureScreenshot", {
          format: "png",
          captureBeyondViewport: true,
          clip: { x: 0, y: 0, width, height: Math.ceil(cssContentSize.height), scale: 1 },
        });
        const fileName = `${route === "/" ? "home" : route.slice(1)}-${width}.png`;
        await writeFile(join(screenshotDir, fileName), Buffer.from(screenshot.data, "base64"));
        console.log(`  captura: ${fileName}`);
      }

      // ----- console e rede (das duas aberturas da página) -----
      reportPageProblems();
    }
  }

  // ----- navegação pelo cliente: Home → /sobre → /historia → /participe pelos links do footer -----
  // Prova que o 404 conhecido (prefetch de segmento) não quebra a navegação: a página troca
  // sem recarregar (a marca em window sobrevive) e o título da aba vira o da rota.
  console.log("\n=== navegação pelo cliente, 1280px ===");
  pageProblems = [];
  await openPage("/", 1280, false);
  await evaluate(`window.sameDocumentMarker = true`);
  for (const route of routes.filter((route) => route !== "/")) {
    await evaluate(`document.querySelector('footer a[href="${route}"]').click()`);
    let arrived = false;
    for (let attempt = 0; attempt < 50 && !arrived; attempt++) {
      await sleep(100);
      arrived = await evaluate(`location.pathname === "${route}" && document.title === ${JSON.stringify(titlesByRoute.get(route))}`);
    }
    const sameDocument = await evaluate(`window.sameDocumentMarker === true`);
    const h1Count = await evaluate(`document.querySelectorAll("h1").length`);
    console.log(`  ${route}: chegou com o título certo: ${arrived ? "sim" : "NÃO"}   sem recarregar: ${sameDocument ? "sim" : "NÃO"}   h1: ${h1Count}`);
    if (!arrived) fail(`navegação pelo cliente não chegou em ${route}`);
    if (!sameDocument) fail(`navegação para ${route} recarregou a página inteira`);
    if (h1Count !== 1) fail(`${h1Count} h1 em ${route} depois da navegação`);
  }
  reportPageProblems();

  // ----- lightbox da /galeria, só pelo teclado -----
  // Teclas de verdade (Input.dispatchKeyEvent), como uma pessoa sem mouse: Tab até a 1ª
  // miniatura, Enter abre, setas trocam, Tab anda pelos botões, Enter/Espaço acionam,
  // Esc fecha, e o foco tem de voltar para a miniatura da foto que estava aberta.
  const keyDefinitions = {
    Tab: { code: "Tab", keyCode: 9 },
    Enter: { code: "Enter", keyCode: 13, text: "\r" },
    Escape: { code: "Escape", keyCode: 27 },
    ArrowLeft: { code: "ArrowLeft", keyCode: 37 },
    ArrowRight: { code: "ArrowRight", keyCode: 39 },
    " ": { code: "Space", keyCode: 32, text: " " },
  };
  async function pressKey(key) {
    const { code, keyCode, text } = keyDefinitions[key];
    const common = { key, code, windowsVirtualKeyCode: keyCode, nativeVirtualKeyCode: keyCode };
    await send("Input.dispatchKeyEvent", { type: text ? "keyDown" : "rawKeyDown", text, ...common });
    await send("Input.dispatchKeyEvent", { type: "keyUp", ...common });
    await sleep(150);
  }

  const lightboxState = `(() => {
    const dialog = document.querySelector("dialog.lightbox");
    const thumbnails = [...document.querySelectorAll('main ul a[href^="/galeria/"]')];
    const active = document.activeElement;
    const counter = document.getElementById("lightbox-contador");
    const image = dialog?.querySelector("img");
    return {
      exists: !!dialog,
      open: dialog?.open ?? false,
      // "Foto 2 de 10" (visível) + ": <alt>" (sr-only, anunciado pelo aria-live).
      counter: (counter?.textContent ?? "").split(":")[0],
      announcedAlt: counter?.querySelector(".sr-only")?.textContent.replace(/^:\\s*/, "") ?? null,
      activeInDialog: dialog?.contains(active) ?? false,
      activeThumbnail: thumbnails.indexOf(active),
      activeText: (active?.textContent ?? "").trim().slice(0, 20),
      imageAlt: image?.alt ?? null,
      thumbnailAlts: thumbnails.map((link) => link.querySelector("img").alt),
      htmlOverflow: getComputedStyle(document.documentElement).overflow,
    };
  })()`;

  const measureOpenLightbox = `(() => {
    const dialog = document.querySelector("dialog.lightbox");
    const buttons = [...dialog.querySelectorAll("button")].filter((button) => button.checkVisibility());
    const image = dialog.querySelector("img");
    const imageRect = image?.getBoundingClientRect();
    return {
      buttons: buttons.map((button) => button.textContent.trim() + " " + Math.round(button.getBoundingClientRect().width) + "×" + Math.round(button.getBoundingClientRect().height)),
      smallButtons: buttons.filter((button) => button.getBoundingClientRect().width < 44 || button.getBoundingClientRect().height < 44).length,
      dialogOverflows: dialog.scrollWidth > dialog.clientWidth || dialog.scrollHeight > dialog.clientHeight,
      imageInsideViewport: !!imageRect && imageRect.left >= 0 && imageRect.top >= 0 && imageRect.right <= innerWidth + 0.5 && imageRect.bottom <= innerHeight + 0.5,
      imageLoaded: !!image && image.complete && image.naturalWidth > 0,
      imageFormat: image?.currentSrc.split(".").pop() ?? "",
      transitionDuration: getComputedStyle(dialog).transitionDuration,
    };
  })()`;

  async function testLightboxByKeyboard(width, reducedMotion) {
    console.log(`\n=== lightbox pelo teclado, ${width}px${reducedMotion ? ", com reduce" : ""} ===`);
    pageProblems = [];
    await openPage("/galeria", width, reducedMotion);
    let state = await evaluate(lightboxState);
    if (!state.exists) {
      console.log("  sem fotos no manifest: a /galeria mostra o estado vazio; lightbox não testado");
      return;
    }
    const total = state.thumbnailAlts.length;
    const expectCounter = (number) => `Foto ${number} de ${total}`;
    const check = (condition, message) => {
      console.log(`  ${condition ? "ok" : "FALHA"}: ${message}`);
      if (!condition) fail(`lightbox: ${message}`);
    };

    // Tab a partir do topo até a 1ª miniatura.
    await evaluate(`document.activeElement?.blur(); window.scrollTo(0, 0); true`);
    let tabs = 0;
    while (state.activeThumbnail !== 0 && tabs < 60) {
      await pressKey("Tab");
      tabs++;
      state = await evaluate(lightboxState);
    }
    check(state.activeThumbnail === 0, `1ª miniatura alcançada com ${tabs} Tab(s)`);

    await pressKey("Enter");
    await sleep(300);
    state = await evaluate(lightboxState);
    check(state.open && state.activeInDialog, `Enter abre o lightbox e o foco entra nele (foco em "${state.activeText}")`);
    check(state.counter === expectCounter(1), `contador "${state.counter}"`);
    check(state.imageAlt === state.thumbnailAlts[0], "a foto aberta é a da miniatura (mesmo alt)");
    check(state.htmlOverflow === "hidden", "a página de trás não rola");

    const opened = await evaluate(measureOpenLightbox);
    console.log(`  botões: ${opened.buttons.join(" | ")}   transição: ${opened.transitionDuration}`);
    check(opened.smallButtons === 0, "todos os botões com 44px ou mais");
    check(!opened.dialogOverflows, "nada transborda dentro do lightbox");
    await sleep(500);
    const loaded = await evaluate(measureOpenLightbox);
    check(loaded.imageLoaded && loaded.imageInsideViewport, `foto carregada (${loaded.imageFormat}) e inteira na tela`);
    check(
      reducedMotion ? !loaded.transitionDuration.includes("0.2s") : loaded.transitionDuration.includes("0.2s"),
      `transição de abertura ${reducedMotion ? "desligada" : "de 200 ms"} (${loaded.transitionDuration})`,
    );

    if (total > 1) {
      await pressKey("ArrowRight");
      state = await evaluate(lightboxState);
      check(state.counter === expectCounter(2) && state.imageAlt === state.thumbnailAlts[1], `seta → vai para a 2 ("${state.counter}")`);
      check(state.announcedAlt === state.thumbnailAlts[1], "o aria-live anuncia o alt da foto nova");
      await pressKey("ArrowLeft");
      await pressKey("ArrowLeft");
      state = await evaluate(lightboxState);
      check(state.counter === expectCounter(total), `seta ← duas vezes dá a volta até a última ("${state.counter}")`);

      // Tab anda pelos botões sem sair do lightbox (o resto da página fica inerte).
      let tabsInside = 0;
      let leftDialog = false;
      let reachedNext = false;
      for (let index = 0; index < 6; index++) {
        await pressKey("Tab");
        state = await evaluate(lightboxState);
        if (state.activeInDialog) tabsInside++;
        else leftDialog = true;
        if (state.activeText.startsWith("Próxima")) {
          reachedNext = true;
          break;
        }
      }
      check(reachedNext && !leftDialog, `Tab chega em "Próxima" sem sair do lightbox (${tabsInside} Tab(s), todos dentro)`);
      await pressKey("Enter");
      state = await evaluate(lightboxState);
      check(state.counter === expectCounter(1), `Enter em "Próxima" dá a volta da última para a 1 ("${state.counter}")`);
      await pressKey(" ");
      state = await evaluate(lightboxState);
      check(state.counter === expectCounter(2), `Espaço em "Próxima" vai para a 2 ("${state.counter}")`);
    }

    const indexWhenClosing = Number(state.counter.split(" ")[1]) - 1;
    await pressKey("Escape");
    await sleep(200);
    state = await evaluate(lightboxState);
    check(!state.open, "Esc fecha");
    check(state.activeThumbnail === indexWhenClosing, `o foco volta para a miniatura da foto aberta (${indexWhenClosing + 1})`);
    check(state.htmlOverflow !== "hidden", "a página volta a rolar");

    // Reabre com Enter na miniatura com foco e fecha pelo botão "Fechar" (1º botão, com o foco).
    await pressKey("Enter");
    await sleep(300);
    state = await evaluate(lightboxState);
    check(state.open && state.activeText.startsWith("Fechar"), `reabre com Enter e o foco começa em "Fechar" ("${state.activeText}")`);
    await pressKey("Enter");
    await sleep(200);
    state = await evaluate(lightboxState);
    check(!state.open && state.activeThumbnail === indexWhenClosing, "Enter em \"Fechar\" fecha e devolve o foco à miniatura");

    reportPageProblems();
  }

  // ----- /galeria sem JavaScript: cada miniatura é um link para a maior versão WebP -----
  async function testGalleryWithoutJavaScript() {
    console.log("\n=== /galeria sem JavaScript, 375px ===");
    pageProblems = [];
    await send("Emulation.setScriptExecutionDisabled", { value: true });
    try {
      await openPage("/galeria", 375, false);
      const links = await evaluate(`[...document.querySelectorAll('main ul a[href^="/galeria/"]')].map((link) => {
        const image = link.querySelector("img");
        const largestWebp = image.srcset.split(",").pop().trim().split(" ")[0];
        return { href: link.getAttribute("href"), largestWebp };
      })`);
      if (links.length === 0) {
        console.log("  sem fotos: nada a testar");
        return;
      }
      const allLargest = links.every((link) => link.href === link.largestWebp && link.href.endsWith(".webp"));
      console.log(`  miniaturas: ${links.length}; todas apontam para a maior WebP: ${allLargest ? "sim" : "NÃO"}`);
      if (!allLargest) fail("sem JS, miniatura não aponta para a maior WebP");
      // Um clique sem JavaScript segue o link: a aba abre a imagem.
      await evaluate(`document.querySelector('main ul a[href^="/galeria/"]').click(); true`);
      let opened = null;
      for (let attempt = 0; attempt < 30 && !opened; attempt++) {
        await sleep(100);
        opened = await evaluate(`document.contentType === "image/webp" ? location.pathname : null`).catch(() => null);
      }
      console.log(`  clique na 1ª miniatura abre a imagem: ${opened ? "sim (" + opened + ")" : "NÃO"}`);
      if (!opened) fail("sem JS, o clique na miniatura não abriu a imagem");
    } finally {
      await send("Emulation.setScriptExecutionDisabled", { value: false });
    }
    // Ao abrir a imagem direto, o Chrome pede /favicon.ico (o documento de imagem não tem o
    // <link rel="icon"> das páginas) e a navegação cancela pedidos da página anterior.
    // Os dois são do teste, não do site: aparecem à parte.
    const testSideEffects = pageProblems.filter(
      (problem) => problem.text === "/favicon.ico" || (problem.kind === "falha de rede" && problem.text === ""),
    );
    pageProblems = pageProblems.filter((problem) => !testSideEffects.includes(problem));
    console.log(`  efeitos do próprio teste (favicon da imagem e pedido cancelado pela navegação): ${testSideEffects.length}`);
    reportPageProblems();
  }

  // ----- foco pelo teclado (etapa 14) -----
  // O anel de foco pode estar no elemento ou no rótulo em volta dele (o checkbox da faixa é
  // invisível, e o anel fica no <label>).
  const focusState = `(() => {
    const active = document.activeElement;
    if (!active || active === document.body) return null;
    // Elemento que já recebeu foco: o Tab deu a volta na página.
    const alreadyVisited = active.dataset.focusVisited === "true";
    active.dataset.focusVisited = "true";
    const ringOwner = active.closest("label") ?? active;
    const hasRing = [active, ringOwner].some((element) => {
      const style = getComputedStyle(element);
      return style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0;
    });
    const rect = ringOwner.getBoundingClientRect();
    const track = document.querySelector(".honors-track");
    return {
      alreadyVisited,
      label: (active.getAttribute("aria-label") ?? active.labels?.[0]?.textContent ?? active.textContent ?? "").trim().replace(/\\s+/g, " ").slice(0, 40),
      hasRing,
      onScreen: rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth && rect.width > 0,
      insideSvg: !!active.closest("svg"),
      insideHidden: !!active.closest('[aria-hidden="true"]'),
      insideHonors: !!active.closest(".honors-section"),
      isPause: active.matches(".honors-pause-input"),
      isPauseChecked: active.checked ?? null,
      trackState: track ? getComputedStyle(track).animationPlayState : null,
    };
  })()`;

  async function testFocusByKeyboard(route, width) {
    console.log(`\n=== foco pelo teclado, ${route} em ${width}px ===`);
    pageProblems = [];
    await openPage(route, width, false);
    await evaluate(`document.activeElement?.blur(); window.scrollTo(0, 0); true`);
    const expected = await evaluate(`[...document.querySelectorAll("a[href], button, input, summary")].filter((element) => element.checkVisibility()).length`);
    const check = (condition, message) => {
      console.log(`  ${condition ? "ok" : "FALHA"}: ${message}`);
      if (!condition) fail(`teclado em ${route}: ${message}`);
    };

    const stops = [];
    let pausedOnFocus = null;
    let pausedByCheckbox = null;
    for (let tabs = 0; tabs < expected + 10; tabs++) {
      await pressKey("Tab");
      const state = await evaluate(focusState);
      if (state === null || state.alreadyVisited) break; // saiu da página ou deu a volta
      stops.push(state);
      if (state.isPause) {
        pausedOnFocus = state.trackState === "paused";
        await pressKey(" ");
        const checked = await evaluate(focusState);
        pausedByCheckbox = checked.isPauseChecked === true;
      } else if (pausedByCheckbox && !state.insideHonors) {
        // Fora da seção, só o checkbox segura a faixa.
        pausedByCheckbox = state.trackState === "paused";
      }
    }
    const names = (list) => list.map((stop) => stop.label).slice(0, 4).join(" | ");
    const withoutRing = stops.filter((stop) => !stop.hasRing);
    const offScreen = stops.filter((stop) => !stop.onScreen);
    check(stops.length >= expected, `o Tab passa por tudo (${stops.length} paradas, ${expected} elementos)`);
    check(withoutRing.length === 0, `todo foco tem anel visível${withoutRing.length ? `: ${names(withoutRing)}` : ""}`);
    check(offScreen.length === 0, `todo foco fica na tela${offScreen.length ? `: ${names(offScreen)}` : ""}`);
    check(!stops.some((stop) => stop.insideSvg), "nenhum desenho (svg) recebe foco");
    check(!stops.some((stop) => stop.insideHidden), "nada escondido do leitor de tela recebe foco");
    if (route === "/") {
      check(pausedOnFocus === true, "a faixa para quando o foco chega nela");
      check(pausedByCheckbox === true, 'com "Pausar a faixa" marcado, ela continua parada depois que o foco sai');
    }
    reportPageProblems();
  }

  await send("Emulation.setFocusEmulationEnabled", { enabled: true });
  await testFocusByKeyboard("/", 1280);
  await testFocusByKeyboard("/", 375);
  await testFocusByKeyboard("/sobre", 1280);
  await testFocusByKeyboard("/sobre", 375);

  // ----- toda fonte do site está em /fontes (etapa 14) -----
  // Ficam de fora os links que não são fonte: WhatsApp, mapa, "Encontre um clube" e Instagram.
  if (routes.includes("/fontes")) {
    console.log("\n=== fontes ===");
    const notASource = /^https:\/\/(wa\.me\/|www\.google\.com\/maps|www\.instagram\.com\/|clubes\.adventistas\.org\/?$)/;
    const linksByRoute = new Map();
    for (const route of routes) {
      await openPage(route, 1280, true);
      const hrefs = await evaluate(`[...document.querySelectorAll("main a[href^='https://']")].map((link) => link.getAttribute("href"))`);
      linksByRoute.set(route, hrefs.filter((href) => !notASource.test(href)));
    }
    const listed = new Set(linksByRoute.get("/fontes"));
    const missing = [...linksByRoute].flatMap(([route, hrefs]) => hrefs.filter((href) => !listed.has(href)).map((href) => `${route}: ${href}`));
    console.log(`  páginas listadas em /fontes: ${listed.size}; links de fonte no site que faltam lá: ${missing.length}`);
    for (const item of missing) fail(`fonte fora de /fontes (${item})`);
  }

  if (routes.includes("/galeria")) {
    await send("Emulation.setFocusEmulationEnabled", { enabled: true });
    await testLightboxByKeyboard(375, false);
    await testLightboxByKeyboard(1280, false);
    await testLightboxByKeyboard(320, true);
    await testGalleryWithoutJavaScript();
  }

  // Cada rota com o seu título de aba.
  const distinctTitles = new Set(titlesByRoute.values());
  console.log(`\ntítulos de aba: ${distinctTitles.size} diferentes em ${titlesByRoute.size} rotas`);
  if (distinctTitles.size !== titlesByRoute.size) fail("título de aba repetido entre rotas");
} finally {
  // ---------- limpeza: Chrome, perfil temporário e servidor ----------
  socket?.close();
  if (process.platform === "win32") {
    spawnSync("taskkill", ["/pid", String(chrome.pid), "/T", "/F"], { stdio: "ignore" });
  } else {
    chrome.kill("SIGKILL");
  }
  await sleep(500);
  await rm(profileDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
  // close() espera as conexões abertas terminarem; closeAllConnections() as encerra antes.
  server.closeAllConnections();
  server.close();
}

console.log(`\nResultado: ${failures === 0 ? "tudo certo" : `${failures} falha(s)`}`);
process.exitCode = failures === 0 ? 0 : 1;
