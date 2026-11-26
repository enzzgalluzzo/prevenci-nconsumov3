import React from "react";
import { staticFile } from "remotion";
import { PALETA } from "../config";
import { oscurecer } from "./utilidades";

/** Torniquete trípode. Origen en el piso, centro. `giro` en grados para los brazos. */
export const Torniquete: React.FC<{ x?: number; y?: number; escala?: number; giro?: number }> = ({
  x = 0,
  y = 0,
  escala = 1,
  giro = 0,
}) => {
  const acero = "#B8C4C0";
  const brazos = [0, 120, 240].map((a) => {
    const ang = ((a + giro) * Math.PI) / 180;
    const largo = 95 * Math.cos(ang);
    const alto = 22 * Math.sin(ang);
    return (
      <line
        key={a}
        x1={20}
        y1={-150}
        x2={20 + largo}
        y2={-150 + alto + Math.abs(largo) * 0.18}
        stroke={Math.sin(ang) > 0 ? acero : oscurecer(acero, 0.2)}
        strokeWidth={11}
        strokeLinecap="round"
      />
    );
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <ellipse cx={0} cy={0} rx={70} ry={10} fill="#000" opacity={0.15} />
      <rect x={-40} y={-200} width={70} height={200} rx={10} fill={acero} />
      <rect x={6} y={-200} width={24} height={200} rx={6} fill={oscurecer(acero, 0.15)} />
      <rect x={-46} y={-210} width={82} height={20} rx={6} fill={oscurecer(acero, 0.1)} />
      <circle cx={-14} cy={-176} r={8} fill={PALETA.acento} />
      {brazos}
      <circle cx={20} cy={-150} r={16} fill={oscurecer(acero, 0.25)} />
    </g>
  );
};

/**
 * Portería de la planta: caseta de vigilancia con aviso del logo, reja y torniquete.
 * Origen en el piso, en el centro del torniquete. Ocupa de x=-630 a x=+500, alto ~460.
 */
export const Porteria: React.FC<{
  x?: number;
  y?: number;
  escala?: number;
  giro?: number;
  luzVentana?: string;
}> = ({ x = 0, y = 0, escala = 1, giro = 0, luzVentana = "#CFEFE4" }) => {
  const muro = "#E4E9E6";
  const muroOsc = oscurecer(muro, 0.1);
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      {/* reja */}
      <g opacity={0.9}>
        <rect x={120} y={-260} width={380} height={12} fill="#5F6E69" />
        <rect x={120} y={-40} width={380} height={10} fill="#5F6E69" />
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={130 + i * 32} y={-270} width={8} height={270} fill="#6E7D78" />
        ))}
      </g>
      {/* caseta */}
      <ellipse cx={-360} cy={0} rx={270} ry={16} fill="#000" opacity={0.15} />
      <rect x={-600} y={-330} width={480} height={330} fill={muro} />
      <rect x={-200} y={-330} width={80} height={330} fill={muroOsc} />
      <rect x={-630} y={-372} width={540} height={48} rx={6} fill={PALETA.verdeMedio} />
      <rect x={-630} y={-338} width={540} height={14} fill={oscurecer(PALETA.verdeMedio, 0.2)} />
      {/* aviso con logo */}
      <rect x={-430} y={-456} width={140} height={80} rx={10} fill="#FFFFFF" />
      <image href={staticFile("logo_icon.png")} x={-392} y={-450} width={64} height={68} />
      {/* ventana */}
      <rect x={-560} y={-270} width={260} height={140} rx={6} fill={luzVentana} />
      <path d="M -560 -270 L -470 -270 L -560 -170 Z" fill="#FFFFFF" opacity={0.35} />
      <rect x={-560} y={-136} width={260} height={10} fill={muroOsc} />
      <rect x={-434} y={-270} width={8} height={140} fill={muroOsc} />
      {/* puerta */}
      <rect x={-280} y={-250} width={110} height={250} fill={oscurecer(PALETA.verdeMedio, 0.1)} />
      <circle cx={-190} cy={-120} r={6} fill="#E8E8E8" />
      {/* columnas y torniquete */}
      <rect x={-110} y={-230} width={30} height={230} fill="#7D8B86" />
      <Torniquete x={0} giro={giro} />
      <rect x={80} y={-230} width={30} height={230} fill="#7D8B86" />
    </g>
  );
};
