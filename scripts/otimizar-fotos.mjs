// Gera as versões para a web das fotos do clube (etapa 5).
//
// COMO USAR (a partir da raiz do projeto):
//   npm run fotos -- "C:\caminho\da\pasta\com\as\fotos-originais"
//
//   O "--" diz ao npm que o que vem depois é argumento do script, e não do npm.
//   As aspas protegem caminhos com espaço.
//
// O QUE O SCRIPT FAZ, NESTA ORDEM:
//   1. Lê a lista scripts/gallery-photos.json e confere cada item com zod.
//   2. Confere se cada foto da lista existe na pasta das originais.
//   3. Apaga public/galeria/ inteira (só depois dos passos 1 e 2 darem certo, para um erro
//      de digitação não apagar a galeria que já existe).
//   4. Para cada foto: aplica a orientação, corta (se pedido), espelha (se pedido) e grava
//      as larguras 480, 960 e 1600 em AVIF e em WebP, sem ampliar a original e sem metadados.
//   5. Grava public/galeria/manifest.json, que a página /galeria lê no build.
//
// AS ORIGINAIS NUNCA SÃO ALTERADAS: o script só lê a pasta delas. E elas nunca entram no
// repositório (CLAUDE.md). Só as versões geradas aqui entram.
//
// CAMPOS DE CADA ITEM DE scripts/gallery-photos.json (JSON não aceita comentário, por isso
// a explicação fica aqui):
//   source    nome do arquivo original, sem pasta. Ex.: "acampamento-2025.jpeg"
//   slug      nome dos arquivos gerados: letras minúsculas sem acento, números e hífen.
//             Ex.: "acampamento-2025" gera acampamento-2025-480.avif, -960.webp...
//             NUNCA use nome de criança aqui (regra do CLAUDE.md).
//   alt       descrição da cena, para quem usa leitor de tela. Sem nome de ninguém.
//   mirror    true espelha a foto na horizontal (selfie com texto ao contrário).
//   pageOnly  (opcional) true = a foto aparece só numa página, fora da /galeria.
//   crop      (opcional) quanto cortar de cada lado, em fração da foto já orientada.
//             Ex.: { "bottom": 0.25 } tira 25% de baixo. Lados: top, right, bottom, left.
//
// ORDEM: a /galeria mostra as fotos na mesma ordem da lista.

// "import" traz código de outros módulos. "node:" indica módulo que já vem com o Node.
import { existsSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { basename, isAbsolute, join, relative, resolve } from "node:path";
import sharp from "sharp"; // biblioteca de imagens (devDependency, versão 0.35.5)
import * as z from "zod"; // a mesma biblioteca de validação que o site usa

// ---------------------------------------------------------------------------------------
// Caminhos fixos
// ---------------------------------------------------------------------------------------

// import.meta.dirname é a pasta deste arquivo (scripts/). A raiz do projeto fica um nível acima.
const projectRoot = resolve(import.meta.dirname, "..");
const photoListPath = join(projectRoot, "scripts", "gallery-photos.json");

// Pasta de saída: FIXA no código. O script apaga esta pasta inteira antes de gerar, então
// ela nunca pode vir de um argumento (um caminho digitado errado apagaria outra pasta).
const outputDir = join(projectRoot, "public", "galeria");

// ---------------------------------------------------------------------------------------
// Configuração das imagens
// ---------------------------------------------------------------------------------------

// Larguras padrão (CLAUDE.md). A foto nunca é ampliada: se a original tem 1280px, saem
// 480, 960 e 1280 (a própria largura original no lugar do 1600).
const standardWidths = [480, 960, 1600];
const largestWidth = 1600;

// Qualidade de 0 a 100. AVIF comprime mais, então a qualidade nominal dele é menor
// para o mesmo resultado visual.
const avifOptions = { quality: 55 };
const webpOptions = { quality: 78 };

// Miniatura borrada que aparece enquanto a foto carrega: 16px de largura, em WebP, embutida
// no HTML como texto (base64). Fica com poucas centenas de bytes.
const blurWidth = 16;

// No máximo 24 fotos na /galeria (CLAUDE.md). As de pageOnly não contam.
const maxGalleryPhotos = 24;

// ---------------------------------------------------------------------------------------
// Formato da lista (zod)
// ---------------------------------------------------------------------------------------

// Fração de corte de um lado: de 0 (nada) a 0.45 (quase metade).
const cropFraction = z.number().min(0).max(0.45).default(0);

const photoSchema = z.strictObject({
  // Só o nome do arquivo: basename("a/b.jpg") devolve "b.jpg". Se o texto tiver pasta,
  // os dois ficam diferentes e o item é recusado. Assim a lista não lê fora da pasta.
  source: z
    .string()
    .min(1)
    .refine((name) => name === basename(name) && !name.includes("/") && !name.includes("\\"), {
      message: "use só o nome do arquivo, sem pasta",
    }),
  // O mesmo formato que a página confere no manifest (lib/content-schemas.ts).
  slug: z
    .string()
    .max(60)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "só letras minúsculas sem acento, números e hífen entre palavras"),
  alt: z.string().trim().min(1).max(200),
  mirror: z.boolean(),
  pageOnly: z.boolean().default(false),
  crop: z
    .strictObject({ top: cropFraction, right: cropFraction, bottom: cropFraction, left: cropFraction })
    .optional(),
});

const photoListSchema = z
  .array(photoSchema)
  .min(1)
  // new Set(lista) guarda cada valor uma vez só. Se o tamanho mudou, havia slug repetido.
  .refine((photos) => new Set(photos.map((photo) => photo.slug)).size === photos.length, {
    message: "slug repetido",
  })
  .refine((photos) => photos.filter((photo) => !photo.pageOnly).length <= maxGalleryPhotos, {
    message: `no máximo ${maxGalleryPhotos} fotos na galeria`,
  });

// ---------------------------------------------------------------------------------------
// Funções auxiliares
// ---------------------------------------------------------------------------------------

// Escolhe as larguras a gerar sem nunca ampliar.
// Ex.: original 2000 -> [480, 960, 1600]; 1280 -> [480, 960, 1280]; 864 -> [480, 864].
function chooseWidths(originalWidth) {
  // filter devolve uma lista nova só com os itens que passam no teste.
  const widths = standardWidths.filter((width) => width < originalWidth);
  // A maior versão: a largura original, até o limite de 1600.
  const biggest = Math.min(originalWidth, largestWidth);
  if (!widths.includes(biggest)) {
    widths.push(biggest);
  }
  return widths;
}

// Transforma as frações de corte em pixels, no formato que o sharp pede em extract().
function cropRegion(crop, width, height) {
  const left = Math.round(width * crop.left);
  const top = Math.round(height * crop.top);
  return {
    left,
    top,
    width: width - left - Math.round(width * crop.right),
    height: height - top - Math.round(height * crop.bottom),
  };
}

// Prepara os pixels de uma foto: orientação, corte e espelho.
// Devolve os pixels "crus" (sem compressão) e o tamanho deles.
//
// "async" marca uma função que espera operações demoradas (ler disco, processar imagem).
// Dentro dela, "await" pausa até a operação terminar, sem travar o resto do Node.
async function preparePixels(sourcePath, photo) {
  // metadata() lê só o cabeçalho do arquivo, sem decodificar a imagem.
  // ATENÇÃO: metadata().width e .height são as medidas ANTES de girar pela orientação do
  // EXIF. Uma foto de celular "em pé" pode estar gravada deitada, com uma etiqueta dizendo
  // "gire 90°". metadata().autoOrient traz as medidas DEPOIS de girar: são essas que valem.
  const metadata = await sharp(sourcePath).metadata();
  const { width: orientedWidth, height: orientedHeight } = metadata.autoOrient;

  // 1ª passada: aplica a orientação e devolve os pixels crus.
  // - autoOrient(): gira a foto como o celular mandou e descarta a etiqueta de orientação.
  // - flatten(): se a imagem tiver transparência (PNG), pinta o fundo de branco. Foto não
  //   precisa de transparência.
  // - raw(): saída sem compressão, para a próxima passada não perder qualidade.
  // - resolveWithObject: devolve os dados ({ data }) e as medidas ({ info }) juntos.
  const oriented = await sharp(sourcePath)
    .autoOrient()
    .flatten({ background: "#ffffff" })
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Confere se o sharp girou como o cabeçalho dizia.
  if (oriented.info.width !== orientedWidth || oriented.info.height !== orientedHeight) {
    throw new Error(`${photo.source}: medidas depois de girar não batem com metadata().autoOrient`);
  }

  // 2ª passada: corte e espelho, em cima dos pixels já orientados.
  // Por que outra passada? No sharp, a ordem entre girar e cortar muda o resultado.
  // Separando as passadas, a ordem fica garantida: primeiro gira, depois corta, depois espelha.
  // As frações de "crop" são medidas na foto como ela aparece num visualizador (já girada,
  // ainda sem espelhar).
  const rawInput = { raw: { width: orientedWidth, height: orientedHeight, channels: oriented.info.channels } };
  let image = sharp(oriented.data, rawInput);
  if (photo.crop) {
    image = image.extract(cropRegion(photo.crop, orientedWidth, orientedHeight));
  }
  if (photo.mirror) {
    // flop() espelha na horizontal (esquerda vira direita). flip() seria de cabeça para baixo.
    image = image.flop();
  }
  const prepared = await image.raw().toBuffer({ resolveWithObject: true });

  return {
    pixels: prepared.data,
    raw: { width: prepared.info.width, height: prepared.info.height, channels: prepared.info.channels },
  };
}

// Gera todos os arquivos de uma foto e devolve o item dela no manifest.
async function processPhoto(sourceDir, photo) {
  const sourcePath = join(sourceDir, photo.source);
  const { pixels, raw } = await preparePixels(sourcePath, photo);
  const widths = chooseWidths(raw.width);

  let biggestOutput; // medidas da maior versão gerada (vão para o manifest)

  // "for ... of" percorre a lista item por item.
  for (const width of widths) {
    // resize({ width }): a altura acompanha, mantendo a proporção.
    // Os arquivos de saída NÃO levam metadados: o sharp só copia EXIF, GPS, XMP e perfil
    // de cor se o código pedir (withMetadata/keepMetadata), e este script não pede.
    // E os pixels crus da 2ª passada já não têm metadado nenhum.
    const resized = sharp(pixels, { raw }).resize({ width });

    // clone() reaproveita o mesmo redimensionamento para os dois formatos.
    await resized.clone().avif(avifOptions).toFile(join(outputDir, `${photo.slug}-${width}.avif`));
    const webpInfo = await resized.clone().webp(webpOptions).toFile(join(outputDir, `${photo.slug}-${width}.webp`));

    biggestOutput = webpInfo; // a lista está em ordem crescente: a última é a maior
  }

  // Miniatura borrada em base64: o texto vai direto no HTML como "data:image/webp;base64,...".
  const blurBuffer = await sharp(pixels, { raw }).resize({ width: blurWidth }).webp({ quality: 40 }).toBuffer();
  const blurDataUrl = `data:image/webp;base64,${blurBuffer.toString("base64")}`;

  // Item do manifest. width e height são os da maior versão.
  return {
    slug: photo.slug,
    alt: photo.alt,
    width: biggestOutput.width,
    height: biggestOutput.height,
    widths,
    blurDataUrl,
    pageOnly: photo.pageOnly,
  };
}

// ---------------------------------------------------------------------------------------
// Programa principal
// ---------------------------------------------------------------------------------------

async function main() {
  // process.argv é a linha de comando: [node, script, ...argumentos]. O 3º item é a pasta.
  const sourceArgument = process.argv[2];
  if (!sourceArgument) {
    throw new Error('Informe a pasta das originais: npm run fotos -- "C:\\caminho\\da\\pasta"');
  }
  const sourceDir = resolve(sourceArgument);

  // A pasta das originais não pode ficar dentro do projeto: originais nunca vão para o Git.
  // relative() diz como ir do projeto até a pasta. Se o caminho não começa com ".." (subir
  // de pasta) nem é absoluto (outro disco), a pasta está dentro do projeto.
  // No Windows, relative() ignora maiúsculas e minúsculas, como o próprio Windows:
  // "...\projetos\..." e "...\Projetos\..." são a mesma pasta.
  const pathFromProject = relative(projectRoot, sourceDir);
  if (!pathFromProject.startsWith("..") && !isAbsolute(pathFromProject)) {
    throw new Error("A pasta das originais está dentro do projeto. Mova as originais para fora dele.");
  }

  // 1. Lista: lê o JSON e confere o formato. parse() lança erro com a explicação do que falhou.
  const photoList = photoListSchema.parse(JSON.parse(await readFile(photoListPath, "utf8")));

  // 2. Todas as originais existem? Confere tudo antes de apagar qualquer coisa.
  const missingSources = photoList.filter((photo) => !existsSync(join(sourceDir, photo.source)));
  if (missingSources.length > 0) {
    throw new Error(`Não encontrei na pasta: ${missingSources.map((photo) => photo.source).join(", ")}`);
  }

  // 3. Apaga a saída anterior (caminho fixo) e recria a pasta vazia.
  // recursive: apaga o que tem dentro. force: não reclama se a pasta não existir.
  await rm(outputDir, { recursive: true, force: true });
  await mkdir(outputDir, { recursive: true });

  // 4. Uma foto de cada vez, na ordem da lista.
  // try/catch: se uma foto falhar no meio, a pasta ficaria pela metade (fotos soltas, sem
  // manifest). Nesse caso o script apaga a pasta inteira: o site fica sem fotos (estado
  // vazio) até a próxima execução dar certo, mas nunca com uma galeria incompleta.
  const manifest = [];
  try {
    for (const photo of photoList) {
      const item = await processPhoto(sourceDir, photo);
      manifest.push(item);
      console.log(
        `ok  ${photo.slug}: ${item.widths.join(", ")} px${photo.crop ? ", cortada" : ""}${photo.mirror ? ", espelhada" : ""}${photo.pageOnly ? " (só em página)" : ""}`,
      );
    }
  } catch (error) {
    await rm(outputDir, { recursive: true, force: true });
    throw new Error(`${error.message}\npublic/galeria/ foi apagada para não ficar pela metade. Corrija e rode de novo.`);
  }

  // 5. Manifest: JSON.stringify(valor, null, 2) gera o texto com 2 espaços de recuo.
  await writeFile(join(outputDir, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);

  const galleryCount = manifest.filter((item) => !item.pageOnly).length;
  console.log(`\n${manifest.length} fotos processadas (${galleryCount} na galeria). Saída: public/galeria/`);
}

// Roda o programa. Se algo der errado, mostra a mensagem e sai com código 1 (erro),
// o que faz o "npm run fotos" também acusar falha.
main().catch((error) => {
  console.error(`\nERRO: ${error.message}`);
  process.exitCode = 1;
});
