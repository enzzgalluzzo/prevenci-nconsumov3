import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { PALETA } from "../config";
import { TarjetaTexto } from "../componentes/TarjetaTexto";

/** Escena 10: tarjeta amarilla sobria con degradado sutil y movimiento de fondo muy suave. */
export const Escena10: React.FC = () => {
  const f = useCurrentFrame();
  const desp = Math.sin(f * 0.035) * 40;
  const respira = 1 + Math.sin(f * 0.04) * 0.03;
  return (
    <TarjetaTexto n={10} fondo={PALETA.amarillo} colorTexto={PALETA.fondoOscuro} tamano={90}>
      <AbsoluteFill>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
          <defs>
            <linearGradient id="e10-fondo" x1="0" y1="0" x2="0" y2="1080" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#F7C02B" />
              <stop offset="1" stopColor="#E7A700" />
            </linearGradient>
            <radialGradient id="e10-luz" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#FFE38A" stopOpacity={0.55} />
              <stop offset="1" stopColor="#FFE38A" stopOpacity={0} />
            </radialGradient>
          </defs>
          <rect width={1920} height={1080} fill="url(#e10-fondo)" />
          <g transform={`translate(${960 + desp} ${470}) scale(${respira})`}>
            <ellipse cx={0} cy={0} rx={900} ry={520} fill="url(#e10-luz)" />
          </g>
          <g transform={`translate(${-desp * 0.6} 0)`} opacity={0.08}>
            <circle cx={1650} cy={880} r={230} fill={PALETA.verdeMedio} />
            <circle cx={230} cy={230} r={170} fill={PALETA.verdeMedio} />
          </g>
          <rect x={0} y={0} width={1920} height={30} fill={PALETA.fondoOscuro} />
          <rect x={0} y={1050} width={1920} height={30} fill={PALETA.fondoOscuro} />
        </svg>
      </AbsoluteFill>
    </TarjetaTexto>
  );
};
