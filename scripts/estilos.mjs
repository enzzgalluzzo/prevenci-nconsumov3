// Renderiza los cuadros de estilo en stills/estilos/.  Uso: node scripts/estilos.mjs [A B C D]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const NOMBRES = { A: "editorial", B: "contraluz", C: "isometrico", D: "senaletica" };
const pedidos = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(NOMBRES);

const serveUrl = await bundle({ entryPoint: path.join(raiz, "src/index.ts"), publicDir: path.join(raiz, "public") });
fs.mkdirSync(path.join(raiz, "stills/estilos"), { recursive: true });
for (const n of pedidos) {
  const inputProps = { n };
  const composition = await selectComposition({ serveUrl, id: "Estilos", inputProps });
  const salida = path.join(raiz, `stills/estilos/estilo${n}_${NOMBRES[n]}.png`);
  await renderStill({ composition, inputProps, serveUrl, output: salida, frame: 0, imageFormat: "png", overwrite: true });
  console.log("✔", salida);
}
