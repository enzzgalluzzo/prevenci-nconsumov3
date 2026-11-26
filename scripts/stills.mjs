// Renderiza stills del video sin re-empaquetar por cada imagen.
// Uso:
//   node scripts/stills.mjs                 -> cuadro central de las 22 escenas en stills/
//   node scripts/stills.mjs 4 5 6           -> solo esas escenas (cuadro central)
//   node scripts/stills.mjs 4@0.2 4@0.9     -> escena 4 al 20 % y al 90 % de su duración (en stills/revision/)
//   node scripts/stills.mjs f=0 f=2519      -> cuadros absolutos (en stills/revision/)
//   node scripts/stills.mjs prueba          -> hoja de prueba de componentes
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FPS = 30;
// Debe coincidir con config.ts
const TIEMPOS = [0, 5, 10, 13, 17, 21, 25, 29, 33, 37, 40, 43, 47, 50, 54, 57, 61, 64, 68, 72, 76, 80, 84];

const args = process.argv.slice(2);
const pedidos = [];
if (args[0] === "prueba") {
  pedidos.push({ comp: "Prueba", frame: 20, salida: "stills/revision/prueba.png" });
} else if (args.length === 0) {
  for (let n = 1; n <= 22; n++) pedidos.push(central(n, "stills"));
} else {
  for (const a of args) {
    if (a.startsWith("f=")) {
      const f = Number(a.slice(2));
      pedidos.push({ comp: "Video", frame: f, salida: `stills/revision/cuadro_${String(f).padStart(4, "0")}.png` });
    } else if (a.includes("@")) {
      const [n, p] = a.split("@").map(Number);
      const ini = TIEMPOS[n - 1] * FPS;
      const dur = (TIEMPOS[n] - TIEMPOS[n - 1]) * FPS;
      const f = Math.min(ini + dur - 1, Math.round(ini + dur * p));
      pedidos.push({ comp: "Video", frame: f, salida: `stills/revision/escena${String(n).padStart(2, "0")}_${Math.round(p * 100)}.png` });
    } else {
      pedidos.push(central(Number(a), "stills"));
    }
  }
}

function central(n, carpeta) {
  const ini = TIEMPOS[n - 1] * FPS;
  const dur = (TIEMPOS[n] - TIEMPOS[n - 1]) * FPS;
  return { comp: "Video", frame: Math.round(ini + dur / 2), salida: `${carpeta}/escena${String(n).padStart(2, "0")}.png` };
}

const serveUrl = await bundle({ entryPoint: path.join(raiz, "src/index.ts"), publicDir: path.join(raiz, "public") });
const comps = {};
for (const p of pedidos) {
  comps[p.comp] ??= await selectComposition({ serveUrl, id: p.comp, inputProps: {} });
  const salida = path.join(raiz, p.salida);
  fs.mkdirSync(path.dirname(salida), { recursive: true });
  await renderStill({ composition: comps[p.comp], serveUrl, output: salida, frame: p.frame, imageFormat: "png", overwrite: true, onBrowserLog: (l) => console.log("[navegador]", l.text) });
  console.log(`✔ ${p.salida} (cuadro ${p.frame})`);
}
