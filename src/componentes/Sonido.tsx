import React from "react";
import { interpolate, Sequence, staticFile } from "remotion";
import { Audio as AudioMedia } from "@remotion/media";
import { CON_AUDIO, DURACION_TOTAL, EFECTOS, FUNDIDO_AUDIO as F, PISTAS, seg } from "../config";

const c = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Pistas de música y efectos. Solo monta los archivos que existen en public/audio
 * (la lista llega desde calculateMetadata en Root.tsx), así el render no falla si falta alguno.
 */
export const Audio: React.FC<{ disponibles: string[] }> = ({ disponibles }) => {
  if (!CON_AUDIO) return null;
  // ruta real (.mp3 con licencia o .wav generado) o null si no existe
  const ruta = (p: string) => disponibles.find((d) => d === p || d === p.replace(/\.mp3$/, ".wav")) ?? null;
  const hay = (p: string) => ruta(p) !== null;

  // Tiempos clave (cuadros absolutos)
  const corteTension = seg(4.2); // la imagen se congela: la música se corta en seco
  const inicioPrincipal = seg(5);
  const inicioCalida = seg(61); // bloque 4 (escena 18)
  const finCalida = seg(78); // incluye la escena 23 (familia)
  const finVideo = DURACION_TOTAL;

  return (
    <>
      {hay(PISTAS.tension) && (
        <Sequence from={0} durationInFrames={corteTension} name="Música tensión">
          <AudioMedia src={staticFile(ruta(PISTAS.tension)!)} volume={(f) => interpolate(f, [0, 10], [0, 1], c)} />
        </Sequence>
      )}

      {hay(PISTAS.principal) && (
        <Sequence from={inicioPrincipal} durationInFrames={finVideo - inicioPrincipal} name="Música principal">
          <AudioMedia
            src={staticFile(ruta(PISTAS.principal)!)}
            loop
            volume={(f) => {
              const t = f + inicioPrincipal; // cuadro absoluto
              // entrada, baja en la escena 10, sale en el bloque 4, vuelve en el cierre y se desvanece al final
              const entrada = interpolate(t, [inicioPrincipal, inicioPrincipal + 8], [0, 1], c);
              const bajaEsc10 = interpolate(t, [seg(33), seg(33.5), seg(35.6), seg(36)], [1, 0.4, 0.4, 1], c);
              const bloque4 = interpolate(t, [inicioCalida - F, inicioCalida, finCalida - F, finCalida], [1, 0, 0, 1], c);
              const final = interpolate(t, [finVideo - seg(2.5), finVideo - 2], [1, 0], c);
              return 0.8 * entrada * bajaEsc10 * bloque4 * final;
            }}
          />
        </Sequence>
      )}

      {hay(PISTAS.calida) && (
        <Sequence from={inicioCalida - F} durationInFrames={finCalida - inicioCalida + 2 * F} name="Música cálida">
          <AudioMedia
            src={staticFile(ruta(PISTAS.calida)!)}
            loop
            volume={(f) => {
              const dur = finCalida - inicioCalida + 2 * F;
              return 0.8 * interpolate(f, [0, F, dur - F, dur], [0, 1, 1, 0], c);
            }}
          />
        </Sequence>
      )}

      {EFECTOS.filter((e) => hay(e.archivo)).map((e, i) => (
        <Sequence key={`${e.archivo}-${i}`} from={seg(e.seg)} name={e.archivo.replace("audio/", "")}>
          <AudioMedia src={staticFile(ruta(e.archivo)!)} volume={e.volumen ?? 1} />
        </Sequence>
      ))}
    </>
  );
};
