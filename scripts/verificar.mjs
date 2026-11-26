// Verificaciones del guion: duración total, palabras por texto, tiempo mínimo en pantalla
// y ausencia de vapeadores en el código. Uso: node scripts/verificar.mjs [ruta.mp4]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

import { fileURLToPath } from "node:url";
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const config = fs.readFileSync(path.join(raiz, "src/config.ts"), "utf8");
let ok = true;
const fallo = (m) => {
  ok = false;
  console.log("✘ " + m);
};

// Textos esperados por número de escena (v2: sin la 7; la 23 es la de familia)
const GUION = {};
[
  "Un descuido aquí no tiene reversa.",
  "Aquí se trabaja con todos los sentidos.",
  "En Molino de Oriente está prohibido:",
  "Llegar o seguir trabajando bajo efectos",
  "Incluye medicamentos que alteren tus capacidades",
  "No portar, consumir, distribuir ni vender",
  null, // 7: eliminada en la v2
  "No se puede fumar dentro de la empresa ni sus vehículos.",
  "Con uniforme, tampoco se fuma afuera",
  "Incumplir esta política es falta grave",
  "¿Cuándo se hacen las pruebas?",
  "Aleatoria: cualquiera puede ser seleccionado",
  "Por sospecha razonable",
  "Después de un incidente o accidente",
  "Al ingresar a la empresa",
  "La practica personal de salud con licencia SST",
  "Tus resultados son confidenciales",
  "¿Necesitas ayuda? Pídela.",
  "La dependencia también es un tema de salud",
  "Te orientamos hacia tu EPS y ARL",
  "Trabaja sobrio. Vuelve completo a casa.",
  "Molino de Oriente · Política SIG-TH-POL-01-01",
].forEach((t, i) => t && (GUION[i + 1] = t));
GUION[23] = "Tus hijos te esperan. Ese tiempo no vuelve.";

const filas = [...config.matchAll(/\{ n: (\d+), bloque: \d, inicio: ([\d.]+), fin: ([\d.]+), texto: "([^"]+)", textoSeg: ([\d.]+) \}/g)];
if (filas.length !== 22) fallo(`Se esperaban 22 escenas en config.ts y hay ${filas.length}`);
let fin = 0;
for (const [, n, ini, f, texto, tseg] of filas) {
  if (texto !== GUION[Number(n)]) fallo(`Escena ${n}: el texto no coincide con el guion ("${texto}")`);
  const palabras = texto.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  if (palabras > (Number(n) === 8 ? 11 : 8)) fallo(`Escena ${n}: ${palabras} palabras (máx. 8; la 8 es texto dictado por TH)`);
  if (Number(tseg) < 3) fallo(`Escena ${n}: texto ${tseg} s (mín. 3)`);
  if (Number(tseg) > Number(f) - Number(ini)) fallo(`Escena ${n}: el texto dura más que la escena`);
  if (Number(ini) !== fin) fallo(`Escena ${n}: empieza en ${ini} s y debería empezar en ${fin} s`);
  fin = Number(f);
}
if (fin !== 86) fallo(`La última escena termina en ${fin} s (deben ser 86)`);
console.log(`Textos revisados: ${filas.length}. Duración por guion: ${fin} s = ${fin * 30} cuadros.`);

// Palabras prohibidas en el código de las escenas
const prohibidas = /vape|vapeador|cigarrillo electr|e-cig|calavera|skull|sangre|blood/i;
const dir = path.join(raiz, "src");
const recorrer = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? recorrer(path.join(d, e.name)) : [path.join(d, e.name)]));
for (const archivo of recorrer(dir)) {
  const lineas = fs.readFileSync(archivo, "utf8").split("\n");
  lineas.forEach((l, k) => {
    if (prohibidas.test(l) && !/no incluyas|NO es un vapeador|nada de vapeadores|prohibidas/i.test(l))
      fallo(`${path.relative(raiz, archivo)}:${k + 1} contiene un término prohibido: ${l.trim().slice(0, 80)}`);
  });
}

// Duración real del MP4
const mp4 = process.argv[2];
if (mp4) {
  try {
    const salida = execFileSync("npx", ["remotion", "ffprobe", "-v", "error", "-select_streams", "v:0", "-count_packets", "-show_entries", "stream=nb_read_packets,r_frame_rate,width,height,codec_name", "-of", "default=nw=1", mp4], { encoding: "utf8", shell: true });
    console.log(salida.trim());
    const frames = Number(/nb_read_packets=(\d+)/.exec(salida)?.[1]);
    if (frames !== 2580) fallo(`El MP4 tiene ${frames} cuadros (deben ser 2580)`);
    if (!/width=1920/.test(salida) || !/height=1080/.test(salida)) fallo("El MP4 no es 1920x1080");
    if (!/codec_name=h264/.test(salida)) fallo("El MP4 no es H.264");
  } catch (e) {
    fallo("No se pudo leer el MP4: " + e.message);
  }
}

console.log(ok ? "✔ Todas las verificaciones pasaron" : "Hay verificaciones pendientes");
process.exit(ok ? 0 : 1);
