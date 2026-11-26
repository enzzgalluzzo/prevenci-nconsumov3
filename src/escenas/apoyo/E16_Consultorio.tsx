import React from "react";
import { random } from "remotion";
import { PALETA } from "../../config";
import { oscurecer } from "../../componentes/utilidades";

/** Fondo del consultorio: pared verde pálido, ventana, camilla y vitrina desenfocadas. */
export const E16Fondo: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <defs>
      <linearGradient id="e16-pared" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
        <stop offset="0" stopColor="#E3F1E9" />
        <stop offset="1" stopColor="#C9E1D5" />
      </linearGradient>
      <linearGradient id="e16-piso" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#DDE6E1" />
        <stop offset="1" stopColor="#A9B9B2" />
      </linearGradient>
      <linearGradient id="e16-afuera" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#CFEAF6" />
        <stop offset="1" stopColor="#EAF6E6" />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={1920} height={760} fill="url(#e16-pared)" />
    {/* zócalo */}
    <rect x={0} y={590} width={1920} height={170} fill="#B9D6C7" opacity={0.7} />
    <rect x={0} y={586} width={1920} height={8} fill="#F2F8F4" />
    <rect x={0} y={740} width={1920} height={340} fill="url(#e16-piso)" />
    <rect x={0} y={738} width={1920} height={8} fill="#8FA89C" opacity={0.5} />

    <g style={{ filter: "blur(5px)" }}>
      {/* ventana */}
      <rect x={900} y={110} width={360} height={310} rx={10} fill="#F6FBF8" />
      <rect x={918} y={128} width={324} height={274} fill="url(#e16-afuera)" />
      <ellipse cx={1010} cy={380} rx={90} ry={55} fill="#8DBF9B" opacity={0.8} />
      <ellipse cx={1150} cy={390} rx={110} ry={60} fill="#7BB28D" opacity={0.7} />
      <rect x={1076} y={128} width={10} height={274} fill="#F6FBF8" />
      <rect x={918} y={258} width={324} height={10} fill="#F6FBF8" />
      <rect x={890} y={420} width={380} height={16} rx={6} fill="#EEF4F1" />
      {/* camilla */}
      <rect x={90} y={630} width={380} height={44} rx={14} fill="#F4F8F6" />
      <rect x={90} y={612} width={380} height={30} rx={14} fill="#8FE8CB" opacity={0.7} />
      <rect x={110} y={674} width={14} height={90} fill="#9FB0A9" />
      <rect x={436} y={674} width={14} height={90} fill="#9FB0A9" />
      <rect x={90} y={580} width={90} height={40} rx={16} fill="#FFFFFF" />
      {/* vitrina */}
      <rect x={1560} y={230} width={250} height={520} rx={8} fill="#F4F8F6" />
      <rect x={1578} y={250} width={214} height={230} fill="#CFE7DD" />
      <rect x={1578} y={500} width={214} height={230} fill="#CFE7DD" />
      {[330, 400].map((yy) => (
        <rect key={yy} x={1578} y={yy} width={214} height={6} fill="#F4F8F6" />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={1596 + i * 48} y={290} width={30} height={40} rx={6} fill={i % 2 ? PALETA.acento : "#FFFFFF"} opacity={0.85} />
      ))}
      {[0, 1, 2].map((i) => (
        <rect key={i} x={1600 + i * 62} y={440} width={42} height={36} rx={6} fill="#FFFFFF" opacity={0.9} />
      ))}
      {/* cruz de salud en la pared, sin texto */}
      <circle cx={600} cy={230} r={54} fill="#FFFFFF" />
      <rect x={590} y={202} width={20} height={56} rx={4} fill={PALETA.verdeMedio} />
      <rect x={572} y={220} width={56} height={20} rx={4} fill={PALETA.verdeMedio} />
      {/* cuadro / afiche de pared */}
      <rect x={1330} y={180} width={130} height={170} rx={6} fill="#FFFFFF" opacity={0.85} />
      <rect x={1350} y={200} width={90} height={60} fill="#B9DECE" />
      <rect x={1350} y={280} width={90} height={8} fill="#CFE7DD" />
      <rect x={1350} y={300} width={60} height={8} fill="#CFE7DD" />
    </g>
    {/* haz de luz de la ventana */}
    <g style={{ mixBlendMode: "screen" }} opacity={0.5 + 0.05 * Math.sin(f * 0.08)}>
      <path d="M 920 420 L 1240 420 L 1500 1000 L 760 1000 Z" fill="#FFFFFF" opacity={0.16} />
    </g>
  </g>
);

/** Alcohosensor de mano. Origen en el agarre; el puerto queda en (0,-150). */
export const E16Dispositivo: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="e16-disp" x1="-40" y1="0" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#D9E1DE" />
        <stop offset="0.6" stopColor="#B4C0BB" />
        <stop offset="1" stopColor="#92A09A" />
      </linearGradient>
    </defs>
    <ellipse cx={8} cy={30} rx={40} ry={6} fill="#000" opacity={0.12} />
    <rect x={-40} y={-150} width={80} height={178} rx={20} fill="url(#e16-disp)" />
    <rect x={-40} y={-150} width={80} height={36} rx={16} fill={PALETA.verdeMedio} />
    <rect x={-17} y={-160} width={34} height={14} rx={6} fill="#6E7D78" />
    <rect x={-12} y={-157} width={24} height={6} rx={3} fill="#2E3A36" />
    {/* pantallita sin texto */}
    <rect x={-28} y={-100} width={56} height={34} rx={6} fill="#0F3B2B" />
    <rect x={-22} y={-93} width={30} height={5} rx={2.5} fill={PALETA.acento} />
    <rect x={-22} y={-83} width={42} height={5} rx={2.5} fill={PALETA.menta} opacity={0.7} />
    <circle cx={0} cy={-40} r={13} fill={PALETA.acento} />
    <circle cx={0} cy={-40} r={13} fill="none" stroke={oscurecer(PALETA.acento, 0.3)} strokeWidth={3} />
    <path d="M -34 -146 L -34 20" stroke="#FFFFFF" strokeWidth={4} opacity={0.5} strokeLinecap="round" />
  </g>
);

/** Boquilla blanca: eje horizontal, extremo trasero (con reborde) a la izquierda. */
export const E16Boquilla: React.FC = () => (
  <g>
    <rect x={-46} y={-12} width={96} height={24} rx={10} fill="#FFFFFF" />
    <rect x={-46} y={2} width={96} height={10} rx={5} fill="#DDE5E1" />
    <rect x={-56} y={-19} width={16} height={38} rx={6} fill="#F4F8F6" />
    <rect x={-56} y={4} width={16} height={15} rx={6} fill="#D2DBD7" />
    <rect x={38} y={-9} width={14} height={18} rx={6} fill="#EEF3F0" />
    <path d="M -34 -7 L 30 -7" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" opacity={0.9} />
  </g>
);

/** Bolsita transparente. Centro en el origen, 170 x 62. */
export const E16Bolsa: React.FC<{ rasgada: boolean }> = ({ rasgada }) => (
  <g>
    <path
      d={
        rasgada
          ? "M -85 -30 L -80 -24 L -85 -18 L -80 -12 L -85 -6 L -80 0 L -85 6 L -80 12 L -85 18 L -80 24 L -85 30 L 68 31 L 72 20 L 66 12 L 74 4 L 68 -6 L 74 -14 L 66 -22 L 70 -31 Z"
          : "M -85 -30 L -80 -24 L -85 -18 L -80 -12 L -85 -6 L -80 0 L -85 6 L -80 12 L -85 18 L -80 24 L -85 30 L 85 31 L 80 24 L 85 18 L 80 12 L 85 6 L 80 0 L 85 -6 L 80 -12 L 85 -18 L 80 -24 L 85 -31 Z"
      }
      fill="#FFFFFF"
      fillOpacity={0.3}
      stroke={PALETA.verdeMedio}
      strokeOpacity={0.45}
      strokeWidth={2.5}
      strokeLinejoin="round"
    />
    <path d="M -70 -22 L 20 -22" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
    <path d="M -70 -12 L -20 -12" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" opacity={0.6} />
  </g>
);

/** Partículas pequeñas que saltan al rasgar el empaque. */
export const E16Particulas: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => {
  if (t < 0 || t > 26) return null;
  return (
    <g>
      {Array.from({ length: 16 }).map((_, i) => {
        const ang = -Math.PI * 0.9 + random(`e16a${i}`) * Math.PI * 1.1;
        const vel = 4 + random(`e16v${i}`) * 7;
        const px = x + Math.cos(ang) * vel * t * 1.1;
        const py = y + Math.sin(ang) * vel * t + 0.5 * 0.55 * t * t;
        const r = 2.5 + random(`e16r${i}`) * 4;
        const o = Math.max(0, 1 - t / 26);
        return i % 3 === 0 ? (
          <rect key={i} x={px - r} y={py - r * 0.5} width={r * 2.4} height={r} rx={1} fill="#FFFFFF" stroke={PALETA.verdeMedio} strokeOpacity={0.4} strokeWidth={1} opacity={o} transform={`rotate(${t * 20 * (i % 2 ? 1 : -1)} ${px} ${py})`} />
        ) : (
          <circle key={i} cx={px} cy={py} r={r} fill={i % 3 === 1 ? "#FFFFFF" : PALETA.menta} opacity={o} />
        );
      })}
    </g>
  );
};
