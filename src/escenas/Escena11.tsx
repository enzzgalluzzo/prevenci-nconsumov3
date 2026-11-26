import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PALETA } from "../config";
import { TarjetaTexto } from "../componentes/TarjetaTexto";
import { Grano, Vineta } from "../componentes/Cine";

/** Alcohosensor de mano (SVG), origen en el centro del dispositivo. */
const Alcohosensor: React.FC<{ pulso: number }> = ({ pulso }) => (
  <g>
    <ellipse cx={0} cy={190} rx={120} ry={16} fill="#000" opacity={0.25} />
    {/* boquilla */}
    <rect x={-34} y={-205} width={68} height={50} rx={14} fill="#FFFFFF" />
    <rect x={-34} y={-175} width={68} height={20} rx={6} fill="#D8E2DE" />
    <ellipse cx={0} cy={-205} rx={22} ry={7} fill="#B9C6C1" />
    {/* cuerpo */}
    <rect x={-95} y={-160} width={190} height={350} rx={48} fill="url(#e11-cuerpo)" />
    <rect x={30} y={-150} width={55} height={330} rx={30} fill="#7F938B" opacity={0.35} />
    <rect x={-95} y={-160} width={190} height={350} rx={48} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.5} />
    {/* pantalla */}
    <rect x={-68} y={-120} width={136} height={110} rx={16} fill="#3A2A20" />
    <rect x={-68} y={-120} width={136} height={110} rx={16} fill="none" stroke={PALETA.verdeMedio} strokeWidth={5} />
    <rect x={-58} y={-110} width={116} height={28} rx={10} fill="#FFFFFF" opacity={0.08} />
    {[-34, 0, 34].map((dx, i) => (
      <circle key={i} cx={dx} cy={-55} r={11} fill={PALETA.menta} opacity={0.45 + 0.55 * Math.max(0, Math.sin(pulso * 0.12 - i * 0.9))} />
    ))}
    {/* botón y detalles */}
    <circle cx={0} cy={60} r={34} fill={PALETA.acento} />
    <circle cx={0} cy={60} r={34} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.6} />
    <circle cx={-10} cy={50} r={9} fill="#FFFFFF" opacity={0.35} />
    {[-30, 0, 30].map((dx) => (
      <rect key={dx} x={dx - 8} y={128} width={16} height={7} rx={3.5} fill="#5E726A" />
    ))}
  </g>
);

const Escudo: React.FC<{ pulso: number }> = ({ pulso }) => (
  <g>
    <ellipse cx={0} cy={205} rx={130} ry={14} fill="#000" opacity={0.25} />
    <path d="M 0 -200 L 150 -145 L 150 20 Q 150 150 0 215 Q -150 150 -150 20 L -150 -145 Z" fill="url(#e11-escudo)" />
    <path d="M 0 -200 L 150 -145 L 150 20 Q 150 150 0 215 Z" fill={PALETA.acento} opacity={0.55} />
    <path d="M 0 -170 L 124 -126 L 124 20 Q 124 128 0 186 Q -124 128 -124 20 L -124 -126 Z" fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={0.35} />
    <path d="M -62 6 L -18 52 L 66 -44" fill="none" stroke="#FFFFFF" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -110 -120 Q -60 -150 -10 -160" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.3 + 0.2 * Math.sin(pulso * 0.1)} />
  </g>
);

export const Escena11: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const eA = spring({ frame: f - 2, fps, config: { damping: 13, stiffness: 110 } });
  const eB = spring({ frame: f - 10, fps, config: { damping: 13, stiffness: 110 } });
  const flota = (fase: number) => Math.sin(f * 0.08 + fase) * 6;
  const brillo = 0.3 + 0.2 * Math.sin(f * 0.1);

  return (
    <AbsoluteFill style={{ background: PALETA.fondoOscuro }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="e11-fondo" x1="0" y1="0" x2="0" y2="1080" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={PALETA.verdeMedio} />
            <stop offset="1" stopColor={PALETA.fondoOscuro} />
          </linearGradient>
          <radialGradient id="e11-halo" cx="960" cy="300" r="720" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={PALETA.menta} stopOpacity={0.3} />
            <stop offset="1" stopColor={PALETA.menta} stopOpacity={0} />
          </radialGradient>
          <linearGradient id="e11-cuerpo" x1="-95" y1="0" x2="95" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#F1F5F3" />
            <stop offset="0.6" stopColor="#C9D5D0" />
            <stop offset="1" stopColor="#9EB0A9" />
          </linearGradient>
          <linearGradient id="e11-escudo" x1="0" y1="-200" x2="0" y2="215" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#FFD08A" />
            <stop offset="1" stopColor={PALETA.acento} />
          </linearGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#e11-fondo)" />
        <rect width={1920} height={1080} fill="url(#e11-halo)" />
        {/* círculos suaves de fondo */}
        <circle cx={300} cy={240} r={220} fill={PALETA.acento} opacity={0.06} />
        <circle cx={1650} cy={820} r={300} fill={PALETA.menta} opacity={0.05} />
        {/* halos de los íconos */}
        <circle cx={720} cy={300} r={210 + 10 * Math.sin(f * 0.1)} fill="#FFFFFF" opacity={brillo * 0.35 * eA} />
        <circle cx={1200} cy={300} r={220 + 10 * Math.sin(f * 0.1 + 1)} fill="#FFFFFF" opacity={brillo * 0.35 * eB} />
        <g transform={`translate(720 ${300 + flota(0)}) scale(${eA * 0.9})`} opacity={eA}>
          <Alcohosensor pulso={f} />
        </g>
        <g transform={`translate(1200 ${300 + flota(2)}) scale(${eB * 0.9})`} opacity={Math.min(1, eB)}>
          <Escudo pulso={f} />
        </g>
        {/* destellos */}
        {[[860, 150, 0], [1070, 440, 2], [560, 460, 4]].map(([cx, cy, p], i) => (
          <path
            key={i}
            d={`M ${cx} ${cy - 16} L ${cx + 4} ${cy - 4} L ${cx + 16} ${cy} L ${cx + 4} ${cy + 4} L ${cx} ${cy + 16} L ${cx - 4} ${cy + 4} L ${cx - 16} ${cy} L ${cx - 4} ${cy - 4} Z`}
            fill="#FFFFFF"
            opacity={Math.max(0, Math.sin(f * 0.12 + p)) * 0.7}
          />
        ))}
      </svg>
      <Vineta intensidad={0.4} />
      <Grano />
      <TarjetaTexto n={11} fondo="transparent" y={170} />
    </AbsoluteFill>
  );
};
