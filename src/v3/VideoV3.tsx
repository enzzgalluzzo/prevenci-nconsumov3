import React from "react";
import { AbsoluteFill, Freeze, interpolate, Sequence, useCurrentFrame } from "remotion";
import { Audio as Sonido } from "../componentes/Sonido";
import { clamp } from "../componentes/utilidades";
import { DURACION_TOTAL, duracionEscena, ESCENAS, FUNDIDO_ESCENA, seg } from "../config";
import { ESCENAS_V3 } from "./escenas";
import "../fuentes";

/** Igual que Video.tsx (mismos tiempos, textos y audio), pero con las escenas de la v3. */
const Capa: React.FC<{ dur: number; fundir: boolean; children: React.ReactNode }> = ({ dur, fundir, children }) => {
  const f = useCurrentFrame();
  const opacity = fundir ? interpolate(f, [0, FUNDIDO_ESCENA], [0, 1], clamp) : 1;
  return <AbsoluteFill style={{ opacity }}>{f >= dur ? <Freeze frame={dur - 1}>{children}</Freeze> : children}</AbsoluteFill>;
};

const VeloBucle: React.FC = () => {
  const f = useCurrentFrame();
  const entrada = interpolate(f, [0, 14], [1, 0], clamp);
  const salida = interpolate(f, [DURACION_TOTAL - 16, DURACION_TOTAL - 1], [0, 1], clamp);
  return <AbsoluteFill style={{ background: "#0E0C0B", opacity: Math.max(entrada, salida) }} />;
};

export const VideoV3: React.FC<{ audioDisponible: string[] }> = ({ audioDisponible }) => (
  <AbsoluteFill style={{ background: "#0E0C0B" }}>
    {ESCENAS.map((e, i) => {
      const Comp = ESCENAS_V3[e.n];
      const dur = duracionEscena(e);
      const ultima = i === ESCENAS.length - 1;
      return (
        <Sequence key={e.n} name={`V3 Escena ${String(e.n).padStart(2, "0")}`} from={seg(e.inicio)} durationInFrames={dur + (ultima ? 0 : FUNDIDO_ESCENA)}>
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

export const EscenaV3Sola: React.FC<{ n: number }> = ({ n }) => {
  const C = ESCENAS_V3[n];
  return <C />;
};
