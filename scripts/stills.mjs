// Renderiza stills del video sin re-empaquetar por cada imagen.
// Uso:
//   node scripts/stills.mjs                 -> cuadro central de las 22 escenas en stills/
//   node scripts/stills.mjs 4 5 6           -> solo esas escenas (cuadro central)
//   node scripts/stills.mjs 4@0.2 4@0.9     -> escena 4 al 20 % y al 90 % de su duración (en stills/revision/)
//   node scripts/stills.mjs f=0 f=2519      -> cuadros absolutos (en stills/revision/)
//   node scripts/stills.mjs p:23@0.5        -> panel: la escena 23 sola al 50 % (en stills/paneles/)
//   node scripts/stills.mjs prueba          -> hoja de prueba de componentes
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FPS = 30;
// Debe coincidir con config.ts
// Debe coincidir con config.ts. Índice = posición en la línea de tiempo (no el número de escena).
const TIEMPOS = [0, 5, 10, 13, 17, 21, 25, 29, 33, 36, 39, 43, 47, 51, 54, 58, 61, 65, 69, 73, 78, 82, 86];

const args = process.argv.slice(2);
const pedidos = [];
if (args[0] === "prueba") {
  pedidos.push({ comp: "Prueba", frame: 20, salida: "stills/revision/prueba.png" });
} else if (args.length === 0) {
  for (let n = 1; n <= 22; n++) pedidos.push(central(n, "stills"));
} else {
  for (const a of args) {
    if (a.startsWith("p:")) {
      const [n, p] = a.slice(2).split("@").map(Number);
      pedidos.push({ comp: "Escena", props: { n }, p, salida: `stills/paneles/escena${String(n).padStart(2, "0")}_${Math.round(p * 100)}.png` });
    } else if (a.startsWith("f=")) {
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
  const clave = p.comp + JSON.stringify(p.props ?? {});
  comps[clave] ??= await selectComposition({ serveUrl, id: p.comp, inputProps: p.props ?? {} });
  if (p.p !== undefined) p.frame = Math.min(comps[clave].durationInFrames - 1, Math.round(comps[clave].durationInFrames * p.p));
  const salida = path.join(raiz, p.salida);
  fs.mkdirSync(path.dirname(salida), { recursive: true });
  await renderStill({ composition: comps[clave], inputProps: p.props ?? {}, serveUrl, output: salida, frame: p.frame, imageFormat: "png", overwrite: true, onBrowserLog: (l) => console.log("[navegador]", l.text) });
  console.log(`✔ ${p.salida} (cuadro ${p.frame})`);
}
