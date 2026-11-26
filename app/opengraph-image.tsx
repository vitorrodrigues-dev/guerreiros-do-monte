import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";

// Imagem de compartilhamento (Open Graph) de todas as rotas: card verde e preto com o brasão
// e o nome do clube. Nunca foto de pessoas (CLAUDE.md).
// Gerada no build (estática): vira um PNG de 1200×630 no export.

// Com output: "export", o Next exige dizer que esta rota é estática (gerada uma vez no build).
export const dynamic = "force-static";

export const alt = "Brasão do Clube de Desbravadores Guerreiros do Monte, de Machado Mineiro";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// O next/og não lê WebP: o brasão (public/brasao-960.webp) vira PNG aqui, no build, com o
// sharp. Leitura no escopo do módulo: roda uma vez (documentação do Next, "valores previsíveis").
const crestWidth = 440;
const crestHeight = Math.round((crestWidth * 867) / 960); // proporção do brasão (960×867)
const crestPng = await sharp(await readFile(join(process.cwd(), "public", "brasao-960.webp")))
  .resize({ width: crestWidth })
  .png()
  .toBuffer();
const crestSrc = `data:image/png;base64,${crestPng.toString("base64")}`;

// Cores dos tokens de app/globals.css (o ImageResponse não lê CSS do site).
const colors = {
  background: "#0B0F0C",
  surface: "#14532D",
  foreground: "#F5F5F0",
  cta: "#FACC15",
};

export default function OpengraphImage() {
  return new ImageResponse(
    (
      // O ImageResponse só entende flexbox e um pedaço do CSS: estilos em style={{}}.
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          backgroundColor: colors.background,
          color: colors.foreground,
        }}
      >
        {/* Faixa verde à esquerda, com o brasão. */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 560,
            height: "100%",
            backgroundColor: colors.surface,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- o ImageResponse só aceita <img> */}
          <img src={crestSrc} width={crestWidth} height={crestHeight} alt="" />
        </div>

        {/* Nome do clube, sobre o preto. */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            flex: 1,
            padding: "0 64px",
          }}
        >
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1, textTransform: "uppercase" }}>
            Guerreiros do Monte
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 34, color: colors.cta }}>
            Clube de Desbravadores
          </div>
          <div style={{ display: "flex", marginTop: 8, fontSize: 34 }}>Machado Mineiro (MG)</div>
        </div>
      </div>
    ),
    size,
  );
}
