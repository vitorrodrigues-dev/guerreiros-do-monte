// Servidor estático local para medir o export com Lighthouse e axe (etapa final).
// Sem dependências: Node 24.
//
// Uso, a partir da raiz do projeto:  node design-ref/serve.mjs [pasta-do-export] [porta]
//   padrão: out e 4173  ->  http://127.0.0.1:4173/
//
// Imita a publicação em Linux (Vercel), para a medida não pegar problemas que não vão ao ar:
// - /sobre serve sobre.html (URLs sem .html);
// - bug do export no Windows (ver check.mjs): /sobre/__next.sobre.__PAGE__.txt é servido a
//   partir de out/sobre/__next.sobre/__PAGE__.txt, que é onde o build no Windows grava o arquivo;
// - gzip em HTML, JS, CSS, TXT, XML e JSON (a Vercel comprime);
// - cache longo em /_next/static (nomes com hash), como a Vercel;
// - os cabeçalhos do vercel.json (X-Robots-Tag em /galeria e Content-Type da imagem OG).
import { readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";
import { gzipSync } from "node:zlib";

const exportDir = resolve(process.argv[2] ?? "out");
const port = Number(process.argv[3] ?? 4173);

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};
const compressible = new Set([".html", ".js", ".css", ".txt", ".xml", ".json", ".svg"]);

async function isFile(path) {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

// Caminho no disco para um pathname, ou null. Nunca sai da pasta do export.
async function findFile(pathname) {
  const candidates = pathname.endsWith("/")
    ? [join(pathname, "index.html")]
    : [pathname, `${pathname}.html`, join(pathname, "index.html")];

  // Bug do export no Windows: "__next.sobre.__PAGE__.txt" foi gravado como "__next.sobre/__PAGE__.txt".
  const segmentMatch = pathname.match(/^(.*\/)__next\.([^/.]+)\.(.+\.txt)$/);
  if (segmentMatch) {
    const [, directory, firstPart, rest] = segmentMatch;
    candidates.push(join(directory, `__next.${firstPart}`, ...rest.split(".").slice(0, -1)) + ".txt");
  }

  for (const candidate of candidates) {
    const filePath = resolve(join(exportDir, candidate));
    if (filePath !== exportDir && !filePath.startsWith(exportDir + sep)) return null;
    if (await isFile(filePath)) return filePath;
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
    const notFound = await readFile(join(exportDir, "404.html")).catch(() => Buffer.from("404"));
    response.writeHead(404, { "content-type": "text/html; charset=utf-8" });
    response.end(notFound);
    return;
  }

  const extension = extname(filePath);
  const headers = {
    // A imagem OG sai sem extensão no export; o vercel.json manda o tipo certo.
    "content-type": pathname === "/opengraph-image" ? "image/png" : (contentTypes[extension] ?? "application/octet-stream"),
    "cache-control": pathname.startsWith("/_next/static/") ? "public, max-age=31536000, immutable" : "public, max-age=0, must-revalidate",
  };
  // Mesma regra do vercel.json.
  if (pathname.startsWith("/galeria")) {
    headers["x-robots-tag"] = "noindex, nofollow, noimageindex";
  }

  let body = await readFile(filePath);
  if (compressible.has(extension) && /\bgzip\b/.test(request.headers["accept-encoding"] ?? "")) {
    body = gzipSync(body);
    headers["content-encoding"] = "gzip";
    headers.vary = "Accept-Encoding";
  }
  response.writeHead(200, headers);
  response.end(body);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Servindo ${exportDir} em http://127.0.0.1:${port}/`);
});
