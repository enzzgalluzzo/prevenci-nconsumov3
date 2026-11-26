import { continueRender, delayRender, staticFile } from "remotion";

// Century Gothic y Calibri se copian desde C:\Windows\Fonts a public/fonts
// (no se suben al repositorio por licencia). Ver scripts/copiar-fuentes.mjs.
const FUENTES = [
  { familia: "Century Gothic", archivo: "fonts/GOTHICB.TTF", peso: "700" },
  { familia: "Century Gothic", archivo: "fonts/GOTHIC.TTF", peso: "400" },
  { familia: "Calibri", archivo: "fonts/calibri.ttf", peso: "400" },
  { familia: "Calibri", archivo: "fonts/calibrib.ttf", peso: "700" },
];

if (typeof document !== "undefined") {
  const h = delayRender("Cargando fuentes");
  Promise.all(
    FUENTES.map(async (f) => {
      try {
        const ff = new FontFace(f.familia, `url(${staticFile(f.archivo)})`, { weight: f.peso });
        await ff.load();
        document.fonts.add(ff);
      } catch (err) {
        console.warn("Fuente no cargada", f.archivo, String(err));
        // si falta el archivo, se usa la fuente alternativa definida en config.ts
      }
    }),
  ).then(() => {
    continueRender(h);
  });
}
