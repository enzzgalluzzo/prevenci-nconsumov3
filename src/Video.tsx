import React from "react";
import { AbsoluteFill, Freeze, interpolate, Sequence, useCurrentFrame } from "remotion";
import { Audio as Sonido } from "./componentes/Sonido";
import { clamp } from "./componentes/utilidades";
import { DURACION_TOTAL, duracionEscena, ESCENAS, FUNDIDO_ESCENA, PALETA, seg } from "./config";
import { COMPONENTES_ESCENAS } from "./escenas";

export type VideoProps = { audioDisponible: string[] };

/** Envuelve cada escena: entra con fundido sobre la anterior y, al terminar, se congela
 *  en su último cuadro mientras la siguiente aparece encima (fundido cruzado). */
const Capa: React.FC<{ dur: number; fundir: boolean; children: React.ReactNode }> = ({ dur, fundir, children }) => {
  const f = useCurrentFrame();
  const opacity = fundir ? interpolate(f, [0, FUNDIDO_ESCENA], [0, 1], clamp) : 1;
  return (
    <AbsoluteFill style={{ opacity }}>{f >= dur ? <Freeze frame={dur - 1}>{children}</Freeze> : children}</AbsoluteFill>
  );
};

/** Velo oscuro para que el final y el inicio se unan en bucle sin salto. */
const VeloBucle: React.FC = () => {
  const f = useCurrentFrame();
  const entrada = interpolate(f, [0, 14], [1, 0], clamp);
  const salida = interpolate(f, [DURACION_TOTAL - 16, DURACION_TOTAL - 1], [0, 1], clamp);
  return <AbsoluteFill style={{ background: PALETA.fondoOscuro, opacity: Math.max(entrada, salida) }} />;
};

export const Video: React.FC<VideoProps> = ({ audioDisponible }) => {
  return (
    <AbsoluteFill style={{ background: PALETA.fondoOscuro }}>
      {ESCENAS.map((e, i) => {
        const Comp = COMPONENTES_ESCENAS[i];
        const dur = duracionEscena(e);
        const ultima = i === ESCENAS.length - 1;
        return (
          <Sequence
            key={e.n}
            name={`Escena ${String(e.n).padStart(2, "0")}`}
            from={seg(e.inicio)}
            durationInFrames={dur + (ultima ? 0 : FUNDIDO_ESCENA)}
          >
            <Capa dur={dur} fundir={i > 0}>
              <Comp />
            </Capa>
          </Sequence>
        );
      })}
      <VeloBucle />
      <Sonido disponibles={audioDisponible} />
    </AbsoluteFill>
  );
};
