// axe-core em todas as rotas, sem ChromeDriver (etapa final).
//
// Por quê: "npx @axe-core/cli" falhou nesta máquina. O ChromeDriver que vem com ele só aceita
// o Chrome 154, e o instalado é o 158. Este script usa o MESMO axe-core do pacote
// @axe-core/cli (baixado pelo npx) e conversa com o Chrome direto pelo DevTools Protocol,
// como o check.mjs.
//
// Uso (com o servidor do design-ref/serve.mjs no ar):
//   npx --yes -p @axe-core/cli -c "node design-ref/axe-check.mjs http://127.0.0.1:4173"
// Dentro do "npx -c", a pasta .bin do pacote entra no PATH; o axe-core fica ao lado dela.
//
// Roda cada rota em 375 e 1280px, com prefers-reduced-motion: reduce (tudo visível e parado,
// para o teste de contraste não pegar texto no meio de uma animação de entrada), e de novo
// em 1280px sem reduce, depois de rolar até o fim. Depois, em 375px: o lightbox da /galeria
// aberto e o menu do celular aberto. Sai com código 1 se houver violação.
import { spawn, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";

const baseUrl = process.argv[2] ?? "http://127.0.0.1:4173";
const routes = ["/", "/sobre", "/historia", "/galeria", "/participe", "/fontes", "/privacidade"];
const sleep = (ms) => new Promise((resolveSleep) => setTimeout(resolveSleep, ms));

// Acha o axe.min.js do pacote baixado pelo npx: <pasta>/node_modules/.bin está no PATH.
const binDir = process.env.PATH.split(delimiter).find((dir) =>
  existsSync(join(dir, "..", "axe-core", "axe.min.js")),
);
if (!binDir) throw new Error('axe-core não encontrado. Rode com: npx --yes -p @axe-core/cli -c "node design-ref/axe-check.mjs"');
const axeSource = await readFile(join(binDir, "..", "axe-core", "axe.min.js"), "utf8");
const axeVersion = JSON.parse(await readFile(join(binDir, "..", "axe-core", "package.json"), "utf8")).version;

const chromePath = [process.env.CHROME_PATH, "C:/Program Files/Google/Chrome/Application/chrome.exe"].find(
  (candidate) => candidate && existsSync(candidate),
);
const profileDir = await mkdtemp(join(tmpdir(), "axe-check-"));
const chrome = spawn(chromePath, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profileDir}`, "about:blank"], {
  stdio: "ignore",
});

let violationsTotal = 0;
let socket;
try {
  let port;
  for (let attempt = 0; attempt < 150 && !port; attempt++) {
    try {
      port = Number((await readFile(join(profileDir, "DevToolsActivePort"), "utf8")).split("\n")[0]);
    } catch {
      await sleep(100);
    }
  }
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolveOpen) => socket.addEventListener("open", resolveOpen, { once: true }));

  let lastId = 0;
  const pending = new Map();
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      pending.get(message.id)(message.result);
      pending.delete(message.id);
    }
  });
  const send = (method, params = {}) =>
    new Promise((resolveCall) => {
      const id = ++lastId;
      pending.set(id, resolveCall);
      socket.send(JSON.stringify({ id, method, params }));
    });
  const evaluate = async (expression) =>
    (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.value;

  console.log(`axe-core ${axeVersion} (do pacote @axe-core/cli), ${baseUrl}`);
  const runs = [
    { width: 375, reduce: true },
    { width: 1280, reduce: true },
    { width: 1280, reduce: false },
  ];
  for (const route of routes) {
    for (const { width, reduce } of runs) {
      await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 });
      await send("Emulation.setEmulatedMedia", {
        features: [{ name: "prefers-reduced-motion", value: reduce ? "reduce" : "no-preference" }],
      });
      await send("Page.navigate", { url: baseUrl + route });
      await sleep(1500);
      if (!reduce) {
        // Rola até o fim para as entradas ao rolar terminarem (texto com opacidade cheia).
        await evaluate(`(async () => { for (let y = 0; y <= document.documentElement.scrollHeight; y += 300) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } return true; })()`);
        await sleep(1200);
      }
      await runAxe(`${route.padEnd(13)} ${String(width).padStart(4)}px ${reduce ? "reduce" : "sem reduce, rolado"}`);
    }
  }

  // Estados que só existem depois de uma interação: o lightbox aberto e o menu do celular aberto.
  async function openAndRunAxe(route, actionExpression, label) {
    await send("Emulation.setDeviceMetricsOverride", { width: 375, height: 900, deviceScaleFactor: 1, mobile: true });
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    await send("Page.navigate", { url: baseUrl + route });
    await sleep(1500);
    await evaluate(actionExpression);
    await sleep(800);
    await runAxe(label);
  }
  await openAndRunAxe(
    "/galeria",
    `(() => { document.querySelector('main ul a[href^="/galeria/"]').click(); return document.querySelector("dialog.lightbox").open; })()`,
    "/galeria       375px lightbox aberto",
  );
  await openAndRunAxe(
    "/",
    `(() => { document.querySelector('button[aria-controls="menu-principal"]').click(); return true; })()`,
    "/              375px menu aberto",
  );

  // Injeta o axe-core na página e roda todas as regras. Imprime as violações.
  async function runAxe(label) {
    await evaluate(axeSource);
    const result = await evaluate(`axe.run(document, { resultTypes: ["violations"] }).then((r) => ({
      violations: r.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, target: v.nodes[0]?.target.join(" ") })),
      passes: r.passes.length,
    }))`);
    violationsTotal += result.violations.length;
    console.log(`${label}: ${result.violations.length} violação(ões), ${result.passes} regra(s) aprovada(s)`);
    for (const violation of result.violations) {
      console.log(`    ${violation.impact} ${violation.id} (${violation.nodes} nó(s)) ex.: ${violation.target}`);
    }
  }
} finally {
  socket?.close();
  spawnSync("taskkill", ["/pid", String(chrome.pid), "/T", "/F"], { stdio: "ignore" });
  await sleep(400);
  await rm(profileDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
}

console.log(`\nTotal de violações: ${violationsTotal}`);
process.exitCode = violationsTotal === 0 ? 0 : 1;
