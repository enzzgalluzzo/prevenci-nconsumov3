import React from "react";
import { random } from "remotion";
import { FUENTES, PALETA } from "../../config";
import { oscurecer } from "../../componentes/utilidades";

export const SUELO_17 = 750;

/** Fondo claro: degradado verde pálido y paisaje urbano simple (se usa dentro de <Desenfoque>). */
export const E17Skyline: React.FC = () => {
  const colores = ["#C4DDD0", "#CFE4D9", "#B9D4C6", "#D6E8DF"];
  let x = -40;
  const bloques: React.ReactNode[] = [];
  let i = 0;
  while (x < 1960) {
    const w = 90 + random(`e17w${i}`) * 110;
    const alto = 160 + random(`e17h${i}`) * 300;
    const col = colores[i % colores.length];
    bloques.push(
      <g key={i}>
        <rect x={x} y={SUELO_17 - alto} width={w} height={alto} fill={col} />
        <rect x={x + w * 0.68} y={SUELO_17 - alto} width={w * 0.32} height={alto} fill={oscurecer(col, 0.07)} />
        {Array.from({ length: Math.floor(alto / 56) }).map((_, r) =>
          [0, 1].map((cc) => (
            <rect key={`${r}-${cc}`} x={x + 14 + cc * (w * 0.4)} y={SUELO_17 - alto + 18 + r * 50} width={w * 0.2} height={22} fill="#EAF5F0" opacity={0.8} />
          )),
        )}
      </g>,
    );
    x += w + 8 + random(`e17g${i}`) * 20;
    i++;
  }
  return (
    <g>
      {bloques}
      {[120, 560, 980, 1400, 1790].map((cx, k) => (
        <g key={cx}>
          <rect x={cx - 6} y={SUELO_17 - 70} width={12} height={70} fill="#7FA48F" />
          <circle cx={cx} cy={SUELO_17 - 96} r={50 + (k % 2) * 10} fill="#9CC7AE" />
        </g>
      ))}
    </g>
  );
};

/** Carpeta ocre con candado verde. Origen en el centro de la carpeta (170 x 130). */
export const E17Carpeta: React.FC<{ abierto: number; squash: number }> = ({ abierto, squash }) => (
  <g>
    <defs>
      <linearGradient id="e17-carp" x1="0" y1="-65" x2="0" y2="65" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#E9BE58" />
        <stop offset="1" stopColor="#C88F36" />
      </linearGradient>
      <linearGradient id="e17-carp2" x1="0" y1="-50" x2="0" y2="65" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#F2CC70" />
        <stop offset="1" stopColor="#DDA748" />
      </linearGradient>
      <linearGradient id="e17-cand" x1="0" y1="0" x2="0" y2="50" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor={PALETA.acento} />
        <stop offset="1" stopColor={PALETA.verdeMedio} />
      </linearGradient>
    </defs>
    <ellipse cx={8} cy={80} rx={90} ry={10} fill="#000" opacity={0.13} />
    {/* parte trasera con pestaña */}
    <path d="M -85 -52 Q -85 -65 -72 -65 L -20 -65 L -4 -48 L 72 -48 Q 85 -48 85 -35 L 85 55 Q 85 65 75 65 L -75 65 Q -85 65 -85 55 Z" fill="url(#e17-carp)" />
    {/* hojas asomando */}
    <rect x={-70} y={-44} width={140} height={20} rx={3} fill="#FFFFFF" />
    <rect x={-62} y={-52} width={132} height={14} rx={3} fill="#F2F5F3" />
    {/* frente */}
    <path d="M -85 -22 Q -85 -32 -75 -32 L 75 -32 Q 85 -32 85 -22 L 85 55 Q 85 65 75 65 L -75 65 Q -85 65 -85 55 Z" fill="url(#e17-carp2)" />
    <rect x={-85} y={-32} width={170} height={5} fill="#FFE9A8" opacity={0.7} />
    <path d="M 40 -32 L 85 -32 L 85 55 Q 85 65 75 65 L 40 65 Z" fill="#C98F34" opacity={0.28} />
    {/* candado */}
    <g transform={`translate(0 ${6}) scale(${1 + squash * 0.1} ${1 - squash * 0.1})`}>
      <g transform={`translate(0 ${-abierto * 15}) rotate(${abierto * -14} 17 0)`}>
        <path d="M -17 4 L -17 -14 A 17 17 0 0 1 17 -14 L 17 4" fill="none" stroke={oscurecer(PALETA.verdeMedio, 0.2)} strokeWidth={9} strokeLinecap="round" />
        <path d="M -17 4 L -17 -14 A 17 17 0 0 1 0 -31" fill="none" stroke="#5BE0B4" strokeWidth={3} strokeLinecap="round" opacity={0.6} />
      </g>
      <rect x={-30} y={2} width={60} height={46} rx={9} fill="url(#e17-cand)" />
      <rect x={-30} y={2} width={60} height={8} rx={4} fill="#FFFFFF" opacity={0.25} />
      <circle cx={0} cy={20} r={6} fill="#0A3B2A" />
      <rect x={-2.5} y={22} width={5} height={13} rx={2.5} fill="#0A3B2A" />
    </g>
  </g>
);

/** Edificio de la IPS. Base en (x, SUELO_17). Ancho 380, alto 370. */
export const E17Ips: React.FC<{ x: number; brillo: number }> = ({ x, brillo }) => {
  const ventana = (vx: number, vy: number, k: string | number) => (
    <g key={k}>
      <rect x={vx} y={vy} width={62} height={56} rx={5} fill="#CFE7EE" />
      <path d={`M ${vx} ${vy} L ${vx + 30} ${vy} L ${vx} ${vy + 34} Z`} fill="#FFFFFF" opacity={0.45} />
      <rect x={vx} y={vy + 52} width={62} height={7} rx={2} fill="#C3CEC9" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${SUELO_17})`}>
      <defs>
        <linearGradient id="e17-ips" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E3EBE7" />
        </linearGradient>
      </defs>
      <ellipse cx={190} cy={4} rx={230} ry={16} fill="#000" opacity={0.14} />
      <rect x={0} y={-370} width={380} height={370} fill="url(#e17-ips)" />
      <rect x={300} y={-370} width={80} height={370} fill="#C9D6D0" opacity={0.45} />
      <rect x={-14} y={-384} width={408} height={20} rx={6} fill="#D5DEDA" />
      {/* franja verde con el rótulo IPS */}
      <rect x={0} y={-364} width={380} height={96} fill={PALETA.verdeMedio} />
      <rect x={0} y={-276} width={380} height={8} fill={oscurecer(PALETA.verdeMedio, 0.25)} />
      <text x={190} y={-292} textAnchor="middle" fontFamily={FUENTES.titulo} fontWeight={700} fontSize={76} fill="#FFFFFF" letterSpacing={6}>
        IPS
      </text>
      {/* ventanas */}
      {[28, 114, 200, 286].map((vx) => ventana(vx, -236, `a${vx}`))}
      {[28, 114, 200, 286].map((vx) => ventana(vx, -150, `b${vx}`))}
      {/* puerta de vidrio */}
      <rect x={146} y={-100} width={88} height={100} fill="#BFD9E0" />
      <rect x={186} y={-100} width={8} height={100} fill="#8FA39B" />
      <rect x={140} y={-106} width={100} height={10} fill={PALETA.verdeMedio} />
      <rect x={140} y={-8} width={100} height={8} fill="#B8C4C0" />
      {/* cruz médica verde sobre el techo */}
      <g transform="translate(190 -470)">
        <circle r={150 * 0.62 + brillo * 10} fill={PALETA.acento} opacity={0.12 + brillo * 0.25} />
        <circle r={78} fill="#FFFFFF" />
        <circle r={78} fill="none" stroke="#D5DEDA" strokeWidth={4} />
        <rect x={-14 - 0} y={-52} width={28} height={104} rx={6} fill={PALETA.acento} />
        <rect x={-52} y={-14} width={104} height={28} rx={6} fill={PALETA.acento} />
        <rect x={-14} y={-52} width={12} height={104} rx={5} fill="#FFFFFF" opacity={0.25} />
        <rect x={-6} y={78} width={12} height={30} fill="#9FB0A9" />
      </g>
    </g>
  );
};
