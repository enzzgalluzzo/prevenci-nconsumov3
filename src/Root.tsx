import React from "react";
import { Composition, staticFile } from "remotion";
import { ALTO, ANCHO, CON_AUDIO, DURACION_TOTAL, EFECTOS, FPS, PISTAS } from "./config";
import { Prueba } from "./Prueba";
import { Video, VideoProps } from "./Video";

/** Revisa qué archivos de audio existen en public/audio para no montar los que faltan. */
const buscarAudio = async (): Promise<string[]> => {
  if (!CON_AUDIO) return [];
  const rutas = Array.from(new Set([...Object.values(PISTAS), ...EFECTOS.map((e) => e.archivo)]));
  const res = await Promise.all(
    rutas.map(async (r) => {
      try {
        const resp = await fetch(staticFile(r), { method: "HEAD" });
        return resp.ok ? r : null;
      } catch {
        return null;
      }
    }),
  );
  return res.filter((r): r is string => r !== null);
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
    <Composition id="Prueba" component={Prueba} durationInFrames={60} fps={FPS} width={ANCHO} height={ALTO} />
    <Composition
      id="Video"
      component={Video}
      durationInFrames={DURACION_TOTAL}
      fps={FPS}
      width={ANCHO}
      height={ALTO}
      defaultProps={{ audioDisponible: [] } as VideoProps}
      calculateMetadata={async () => ({ props: { audioDisponible: await buscarAudio() } })}
    />
    </>
  );
};
