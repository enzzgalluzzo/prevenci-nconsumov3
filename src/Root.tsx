import React from "react";
import { Composition, staticFile } from "remotion";
import { ALTO, ANCHO, CON_AUDIO, DURACION_TOTAL, duracionEscena, EFECTOS, ESCENAS, FPS, PISTAS } from "./config";
import { ESCENA_POR_N } from "./escenas";
import { Prueba } from "./Prueba";
import { Estilos } from "./estilos/Estilos";
import { Video, VideoProps } from "./Video";
import { EscenaV3Sola, VideoV3 } from "./v3/VideoV3";
import { PruebaV3 } from "./v3/PruebaV3";

const existe = async (r: string) => {
  try {
    const resp = await fetch(staticFile(r), { method: "HEAD" });
    return resp.ok;
  } catch {
    return false;
  }
};

/**
 * Revisa qué archivos de audio existen en public/audio para no montar los que faltan.
 * Prefiere el .mp3 (pistas con licencia) y, si no está, usa el .wav generado por
 * scripts/generar-audio.mjs. Devuelve las rutas reales encontradas.
 */
const buscarAudio = async (): Promise<string[]> => {
  if (!CON_AUDIO) return [];
  const rutas = Array.from(new Set([...Object.values(PISTAS), ...EFECTOS.map((e) => e.archivo)]));
  const res = await Promise.all(
    rutas.map(async (r) => {
      if (await existe(r)) return r;
      const wav = r.replace(/\.mp3$/, ".wav");
      return (await existe(wav)) ? wav : null;
    }),
  );
  return res.filter((r): r is string => r !== null);
};

/** Una escena sola, sin audio: para páneles y revisión (props: { n }). */
const EscenaSola: React.FC<{ n: number }> = ({ n }) => {
  const C = ESCENA_POR_N[n];
  return <C />;
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
    <Composition id="Prueba" component={Prueba} durationInFrames={60} fps={FPS} width={ANCHO} height={ALTO} />
    <Composition id="PruebaV3" component={PruebaV3} durationInFrames={30} fps={FPS} width={ANCHO} height={ALTO} />
    <Composition
      id="EscenaV3"
      component={EscenaV3Sola}
      durationInFrames={150}
      fps={FPS}
      width={ANCHO}
      height={ALTO}
      defaultProps={{ n: 1 }}
      calculateMetadata={async ({ props }) => ({ durationInFrames: duracionEscena(ESCENAS.find((e) => e.n === props.n)!) })}
    />
    <Composition
      id="VideoV3"
      component={VideoV3}
      durationInFrames={DURACION_TOTAL}
      fps={FPS}
      width={ANCHO}
      height={ALTO}
      defaultProps={{ audioDisponible: [] as string[] }}
      calculateMetadata={async () => ({ props: { audioDisponible: await buscarAudio() } })}
    />
    <Composition id="Estilos" component={Estilos} durationInFrames={30} fps={FPS} width={ANCHO} height={ALTO} defaultProps={{ n: "A" as const }} />
    <Composition
      id="Escena"
      component={EscenaSola}
      durationInFrames={150}
      fps={FPS}
      width={ANCHO}
      height={ALTO}
      defaultProps={{ n: 1 }}
      calculateMetadata={async ({ props }) => ({ durationInFrames: duracionEscena(ESCENAS.find((e) => e.n === props.n)!) })}
    />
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
