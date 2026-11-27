// Páneles de la v3 sin re-empaquetar por cada imagen.
// Uso:
//   node scripts/v3.mjs prueba              -> hoja de poses (stills/v3/prueba.png)
//   node scripts/v3.mjs 1@0.5 4@0.2 4@0.9   -> escena n al p % de su duración (stills/v3/)
//   node scripts/v3.mjs todas               -> todas las escenas al 70 %
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ORDEN = [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 23, 21, 22];
let args = process.argv.slice(2);
if (args[0] === "todas") args = ORDEN.map((n) => `${n}@0.7`);
const pedidos = args.map((a) => {
  if (a === "prueba") return { id: "PruebaV3", props: {}, frame: 0, salida: "stills/v3/prueba.png" };
  const [n, p] = a.split("@").map(Number);
  return { id: "EscenaV3", props: { n }, p: p ?? 0.7, salida: `stills/v3/e${String(n).padStart(2, "0")}_${Math.round((p ?? 0.7) * 100)}.png` };
});

const serveUrl = await bundle({ entryPoint: path.join(raiz, "src/index.ts"), publicDir: path.join(raiz, "public") });
for (const q of pedidos) {
  const composition = await selectComposition({ serveUrl, id: q.id, inputProps: q.props });
  const frame = q.p !== undefined ? Math.min(composition.durationInFrames - 1, Math.round(composition.durationInFrames * q.p)) : q.frame;
  const salida = path.join(raiz, q.salida);
  fs.mkdirSync(path.dirname(salida), { recursive: true });
  await renderStill({ composition, inputProps: q.props, serveUrl, output: salida, frame, imageFormat: "png", overwrite: true, onBrowserLog: (l) => l.type === "error" && console.log("[navegador]", l.text) });
  console.log("✔", q.salida);
}
