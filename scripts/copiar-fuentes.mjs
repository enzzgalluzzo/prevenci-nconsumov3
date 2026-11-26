// Copia Century Gothic y Calibri desde las fuentes de Windows a public/fonts.
import fs from "node:fs";
import path from "node:path";
const destino = path.resolve("public/fonts");
fs.mkdirSync(destino, { recursive: true });
for (const f of ["GOTHICB.TTF", "GOTHIC.TTF", "calibri.ttf", "calibrib.ttf"]) {
  const origen = path.join("C:/Windows/Fonts", f);
  if (fs.existsSync(origen)) fs.copyFileSync(origen, path.join(destino, f));
  else console.warn(`No se encontró ${origen}`);
}
console.log("Fuentes copiadas a public/fonts");
