import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { Acabado, Lienzo, Polvo } from "../componentes/Cine";
import { TextoEscena } from "../componentes/TarjetaTexto";
import { clamp } from "../componentes/utilidades";
import { E08_Cigarrillo, E08_Humo } from "./apoyo/E08_Cigarrillo";
import { E08_Oficina, E08_Cabina } from "./apoyo/E08_Fondos";

const RED = "#D64545";
const R = 215;
const ANG = -28;
const LARGO = 340;

/** Cigarrillo + humo + círculo de prohibición. `inicio` = cuadro en que aparece el cigarrillo. */
const Prohibicion: React.FC<{ cx: number; cy: number; f: number; inicio: number; semilla: string }> = ({ cx, cy, f, inicio, semilla }) => {
  const { fps } = useVideoConfig();
  const t = f - inicio;
  if (t < 0) return null;
  const s = spring({ frame: t, fps, config: { damping: 11, stiffness: 140 } });
  const apar = interpolate(t, [0, 8], [0, 1], clamp);
  const circ = interpolate(t, [20, 36], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const raya = interpolate(t, [34, 48], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const disip = interpolate(t, [46, 46 + 39], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const rad = (ANG * Math.PI) / 180;
  const tipX = cx + Math.cos(rad) * (-LARGO / 2);
  const tipY = cy + Math.sin(rad) * (-LARGO / 2);
  const per = 2 * Math.PI * R;
  const d = R * 0.7071;
  const lenRaya = 2 * d * 1.4143 / 1.4143;
  const flota = Math.sin(f * 0.07) * 4;
  return (
    <g opacity={apar}>
      <circle cx={cx} cy={cy} r={R + 20} fill="#0B1620" opacity={0.28} />
      <circle cx={cx} cy={cy} r={R - 10} fill="#FFFFFF" opacity={0.1} />
      <g transform={`translate(0 ${flota})`}>
        <g transform={`translate(${cx} ${cy}) rotate(${ANG}) scale(${0.6 + 0.4 * s})`}>
          <E08_Cigarrillo largo={LARGO} grosor={38} brasa={0.85 + Math.sin(f * 0.3) * 0.1} />
        </g>
        <E08_Humo x={tipX} y={tipY} f={t} vida={apar} disipar={disip} semilla={semilla} />
      </g>
      <circle
        cx={cx}
        cy={cy}
        r={R}
        fill="none"
        stroke={RED}
        strokeWidth={24}
        strokeLinecap="round"
        strokeDasharray={per}
        strokeDashoffset={per * (1 - circ)}
        transform={`rotate(-90 ${cx} ${cy})`}
      />
      <line
        x1={cx - d}
        y1={cy - d}
        x2={cx + d}
        y2={cy + d}
        stroke={RED}
        strokeWidth={24}
        strokeLinecap="round"
        strokeDasharray={lenRaya * 1.5}
        strokeDashoffset={lenRaya * 1.5 * (1 - raya)}
      />
    </g>
  );
};

/** Escena 8: pantalla dividida, no fumar en áreas cerradas (oficina y vehículo). */
export const Escena08: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Lienzo>
        <defs>
          <clipPath id="e08-izq">
            <rect x={0} y={0} width={958} height={1080} />
          </clipPath>
          <clipPath id="e08-der">
            <rect x={962} y={0} width={958} height={1080} />
          </clipPath>
        </defs>
        <g clipPath="url(#e08-izq)">
          <E08_Oficina f={f} />
          <rect x={0} y={0} width={958} height={1080} fill="#3D6E9E" opacity={0.28} style={{ mixBlendMode: "soft-light" }} />
          <rect x={0} y={0} width={958} height={1080} fill="#9CC8F0" opacity={0.08} />
          <Polvo semilla="e08i" x={0} y={80} ancho={958} alto={700} cantidad={16} color="#DDEBFF" opacidad={0.4} />
          <Prohibicion cx={480} cy={430} f={f} inicio={15} semilla="e08hi" />
        </g>
        <g clipPath="url(#e08-der)">
          <E08_Cabina f={f} />
          <rect x={962} y={0} width={958} height={1080} fill="#FFB347" opacity={0.3} style={{ mixBlendMode: "soft-light" }} />
          <Polvo semilla="e08d" x={962} y={80} ancho={958} alto={600} cantidad={14} color="#FFF1CC" opacidad={0.4} />
          <Prohibicion cx={1440} cy={430} f={f} inicio={30} semilla="e08hd" />
        </g>
        <rect x={956} y={0} width={8} height={1080} fill="#FFFFFF" />
      </Lienzo>
      <Acabado vineta={0.4} />
      <TextoEscena n={8} />
    </AbsoluteFill>
  );
};
