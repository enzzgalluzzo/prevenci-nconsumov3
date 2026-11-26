import React from "react";
import { random } from "remotion";

/** Cigarrillo convencional (no electrónico): cilindro blanco, filtro naranja y punta encendida. Centro en (0,0), horizontal. */
export const E08_Cigarrillo: React.FC<{ largo?: number; grosor?: number; brasa?: number }> = ({
  largo = 340,
  grosor = 38,
  brasa = 1,
}) => {
  const h = grosor / 2;
  const L = largo / 2;
  const filtro = largo * 0.28;
  return (
    <g>
      <defs>
        <linearGradient id="e08-cig-cuerpo" x1="0" y1={-h} x2="0" y2={h} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.6" stopColor="#EDEFEE" />
          <stop offset="1" stopColor="#C9D0CD" />
        </linearGradient>
        <linearGradient id="e08-cig-filtro" x1="0" y1={-h} x2="0" y2={h} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFB060" />
          <stop offset="0.6" stopColor="#F08A2C" />
          <stop offset="1" stopColor="#C46A1A" />
        </linearGradient>
        <radialGradient id="e08-cig-brasa" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFD08A" stopOpacity={0.9} />
          <stop offset="1" stopColor="#FF8A2A" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={4} cy={h * 2.2} rx={L * 0.9} ry={8} fill="#000" opacity={0.14} />
      {/* papel */}
      <rect x={-L} y={-h} width={largo - filtro + 6} height={grosor} rx={h * 0.45} fill="url(#e08-cig-cuerpo)" />
      {/* filtro */}
      <rect x={L - filtro} y={-h} width={filtro} height={grosor} rx={h * 0.45} fill="url(#e08-cig-filtro)" />
      <rect x={L - filtro - 2} y={-h} width={5} height={grosor} fill="#B8541A" opacity={0.55} />
      {[0.3, 0.55, 0.78].map((k) => (
        <line key={k} x1={L - filtro * k - 6} y1={-h + 5} x2={L - filtro * k - 6} y2={h - 5} stroke="#9A4A14" strokeWidth={2} opacity={0.35} />
      ))}
      {/* punta encendida */}
      <rect x={-L} y={-h} width={34} height={grosor} rx={h * 0.45} fill="#6B6560" />
      <rect x={-L - 4} y={-h + 4} width={16} height={grosor - 8} rx={8} fill="#FF7A2E" opacity={brasa} />
      <circle cx={-L} cy={0} r={h * 1.9} fill="url(#e08-cig-brasa)" opacity={brasa} />
      <rect x={-L + 40} y={-h + 4} width={largo - filtro - 40} height={5} rx={2.5} fill="#FFFFFF" opacity={0.7} />
    </g>
  );
};

/** Hilo de humo que sube desde (x,y) (la punta). `vida` 0..1 factor de opacidad; `disipar` 0..1 lo esparce y apaga. */
export const E08_Humo: React.FC<{ x: number; y: number; f: number; vida: number; disipar: number; semilla: string; color?: string }> = ({
  x,
  y,
  f,
  vida,
  disipar,
  semilla,
  color = "#F2F5F4",
}) => {
  const n = 16;
  return (
    <g style={{ filter: "blur(5px)" }}>
      {Array.from({ length: n }).map((_, i) => {
        const ciclo = 70;
        const edad = ((f * 1.1 + i * (ciclo / n)) % ciclo) / ciclo; // 0..1
        const sube = edad * 330 * (1 + disipar * 0.5);
        const onda = Math.sin(edad * 7 + i * 0.7 + f * 0.04) * (14 + edad * 34) + (random(`${semilla}${i}`) - 0.5) * 20 * disipar;
        const r = 9 + edad * 30 + disipar * edad * 40;
        const op = Math.sin(edad * Math.PI) * 0.8 * vida * (1 - disipar);
        return <circle key={i} cx={x + onda - edad * 40} cy={y - sube} r={r} fill={color} opacity={Math.max(0, op)} />;
      })}
    </g>
  );
};
