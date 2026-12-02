// Quebras propositais do manifest (etapa final). Uso:
//   node design-ref/manifest-breaks.mjs backup | restore | unknown-key | unsafe-slug | missing-file | remove
// backup/restore guardam public/galeria/manifest.json em design-ref/manifest-backup.json e
// conferem o SHA-256 na volta. Cada quebra parte do backup.
import { createHash } from "node:crypto";
import { readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const manifestPath = join(root, "public", "galeria", "manifest.json");
const backupPath = join(root, "design-ref", "manifest-backup.json");
const sha = (text) => createHash("sha256").update(text).digest("hex").slice(0, 16);

const action = process.argv[2];
if (action === "backup") {
  const text = await readFile(manifestPath, "utf8");
  await writeFile(backupPath, text);
  console.log(`backup feito, sha ${sha(text)}`);
} else if (action === "restore") {
  const text = await readFile(backupPath, "utf8");
  await writeFile(manifestPath, text);
  const restored = await readFile(manifestPath, "utf8");
  console.log(`restaurado, sha ${sha(restored)} (igual ao backup: ${sha(restored) === sha(text)})`);
  await rm(backupPath);
} else {
  const photos = JSON.parse(await readFile(backupPath, "utf8"));
  if (action === "unknown-key") photos[0].nome = "teste";
  if (action === "unsafe-slug") photos[0].slug = "../fora";
  if (action === "missing-file") {
    // A foto acampamento-2025 tem só 480 e 864: pedir 1600 cita arquivos que não existem.
    const photo = photos.find((item) => item.slug === "acampamento-2025");
    photo.widths = [480, 864, 1600];
    photo.width = 1600;
  }
  if (action === "remove") {
    await rm(manifestPath);
    console.log("manifest removido (o backup continua em design-ref/)");
  } else {
    await writeFile(manifestPath, JSON.stringify(photos, null, 2));
    console.log(`manifest quebrado: ${action}`);
  }
}
