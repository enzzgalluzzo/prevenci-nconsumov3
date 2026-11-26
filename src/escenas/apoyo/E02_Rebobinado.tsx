import React from "react";
import { AbsoluteFill, random } from "remotion";

/** Líneas de interferencia horizontales tipo VHS + barra de seguimiento que sube. */
export const LineasVHS: React.FC<{ f: number; intensidad?: number }> = ({ f, intensidad = 1 }) => {
  const barras = Array.from({ length: 16 }).map((_, i) => {
    const y = random(`vy${f}-${i}`) * 1080;
    const h = 2 + random(`vh${f}-${i}`) * 9;
    const w = 300 + random(`vw${f}-${i}`) * 1400;
    const x = random(`vx${f}-${i}`) * (1920 - w);
    const o = (0.12 + random(`vo${f}-${i}`) * 0.3) * intensidad;
    return <rect key={i} x={x} y={y} width={w} height={h} fill="#FFFFFF" opacity={o} />;
  });
  const yBarra = ((1080 - ((f * 37) % 1400)) + 1400) % 1400 - 160;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="e02-seg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity={0} />
            <stop offset="0.5" stopColor="#FFFFFF" stopOpacity={0.28 * intensidad} />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
          </linearGradient>
          <pattern id="e02-scan" width={4} height={4} patternUnits="userSpaceOnUse">
            <rect width={4} height={2} fill="#000" opacity={0.28 * intensidad} />
          </pattern>
        </defs>
        <rect width={1920} height={1080} fill="url(#e02-scan)" />
        <rect x={0} y={yBarra} width={1920} height={150} fill="url(#e02-seg)" />
        {barras}
      </svg>
    </AbsoluteFill>
  );
};

/** Ícono de rebobinar ◀◀ en SVG (sin texto). */
export const IconoRebobinar: React.FC<{ opacidad?: number }> = ({ opacidad = 1 }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: opacidad }}>
    <g transform="translate(150 130)">
      <rect x={-34} y={-66} width={222} height={132} rx={22} fill="#000" opacity={0.45} />
      <path d="M 10 0 L 80 -42 L 80 42 Z" fill="#FFFFFF" />
      <path d="M 90 0 L 160 -42 L 160 42 Z" fill="#FFFFFF" />
    </g>
  </svg>
);
