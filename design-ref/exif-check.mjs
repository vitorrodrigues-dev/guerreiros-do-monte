// Confere que nenhuma imagem de public/galeria/ tem metadados (etapa final).
// Uso, a partir da raiz do projeto:  node design-ref/exif-check.mjs
//
// Duas checagens por arquivo:
// 1. sharp().metadata(): EXIF, XMP, IPTC, perfil ICC e orientação têm de vir vazios;
// 2. estrutura do arquivo:
//    - WebP: o arquivo é uma lista de blocos RIFF (VP8, VP8L, VP8X, ALPH...). EXIF e XMP são
//      blocos próprios, chamados "EXIF" e "XMP ". Nenhum deles pode aparecer.
//    - AVIF: metadados entram como item "Exif" ou como XMP ("application/rdf+xml").
//
// Por que não procurar só os bytes "GPS"? Na 1ª versão deste script, uma WebP sem EXIF deu
// positivo: as três letras apareceram por acaso no meio da imagem comprimida.
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const galleryDir = join(import.meta.dirname, "..", "public", "galeria");
const imageFiles = (await readdir(galleryDir)).filter((name) => /\.(avif|webp)$/.test(name));

// Nomes dos blocos de uma WebP: "RIFF" + tamanho + "WEBP", depois blocos de
// 4 letras + tamanho (4 bytes, little-endian) + dados (com 1 byte de enchimento se ímpar).
function webpChunkNames(buffer) {
  const names = [];
  let offset = 12;
  while (offset + 8 <= buffer.length) {
    const name = buffer.toString("latin1", offset, offset + 4);
    const size = buffer.readUInt32LE(offset + 4);
    names.push(name);
    offset += 8 + size + (size % 2);
  }
  return names;
}

let filesWithMetadata = 0;
const chunkCounts = new Map();
for (const name of imageFiles) {
  const filePath = join(galleryDir, name);
  const metadata = await sharp(filePath).metadata();
  const buffer = await readFile(filePath);
  const found = [
    metadata.exif && "EXIF",
    metadata.xmp && "XMP",
    metadata.iptc && "IPTC",
    metadata.icc && "ICC",
    metadata.orientation && "orientação",
  ];
  if (name.endsWith(".webp")) {
    const chunks = webpChunkNames(buffer);
    for (const chunk of chunks) chunkCounts.set(chunk, (chunkCounts.get(chunk) ?? 0) + 1);
    found.push(chunks.includes("EXIF") && "bloco EXIF", chunks.includes("XMP ") && "bloco XMP");
  } else {
    const text = buffer.toString("latin1");
    found.push(text.includes("Exif") && 'item "Exif"', text.includes("application/rdf+xml") && "item XMP");
  }
  const problems = found.filter(Boolean);
  if (problems.length > 0) {
    filesWithMetadata++;
    console.log(`COM METADADOS: ${name}: ${problems.join(", ")}`);
  }
}

console.log(`blocos encontrados nas WebP: ${[...chunkCounts].map(([chunk, count]) => `${chunk.trim()} ×${count}`).join(", ")}`);
console.log(`${imageFiles.length} imagens conferidas; com metadados: ${filesWithMetadata}`);
process.exitCode = filesWithMetadata === 0 ? 0 : 1;
