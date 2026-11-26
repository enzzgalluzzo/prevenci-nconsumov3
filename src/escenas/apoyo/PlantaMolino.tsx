import React from "react";
import { staticFile } from "remotion";
import { oscurecer } from "../../componentes/utilidades";

/**
 * Fachada de la planta de Molino de Oriente (Girón), dibujada a partir de la foto real:
 * torre de 6 pisos color crema con marcos naranja, letrero en lo alto, bloque gris de silos
 * detrás, ala baja a la izquierda con techo a dos aguas, ala de dos pisos a la derecha con
 * aires acondicionados y un muelle de cargue en concreto.
 *
 * Origen: esquina inferior izquierda (piso). Mide ~1400 de ancho y ~720 de alto (escala 1).
 */
export const COLORES_PLANTA = {
  muro: "#F3E2AE",
  muroSombra: "#E4CD8F",
  naranja: "#EE913F",
  naranjaSombra: "#D27A2F",
  vidrio: "#5E6E78",
  marco: "#3E4549",
  puerta: "#3A3836",
  concreto: "#9C978C",
  silos: "#D6DADC",
} as const;

const C = COLORES_PLANTA;

/** Ventana con marco oscuro y montantes (2x2). Origen: esquina superior izquierda. */
const Ventana: React.FC<{ x: number; y: number; w?: number; h?: number; reflejo?: boolean }> = ({ x, y, w = 62, h = 54, reflejo = true }) => (
  <g>
    <rect x={x - 3} y={y - 3} width={w + 6} height={h + 6} fill={C.muroSombra} />
    <rect x={x} y={y} width={w} height={h} fill={C.marco} />
    {[0, 1].map((i) =>
      [0, 1].map((j) => (
        <rect key={`${i}${j}`} x={x + 4 + i * (w / 2 - 2)} y={y + 4 + j * (h / 2 - 2)} width={w / 2 - 6} height={h / 2 - 6} fill={C.vidrio} />
      )),
    )}
    {reflejo && <path d={`M ${x + 6} ${y + h - 8} L ${x + w * 0.45} ${y + 6} L ${x + w * 0.6} ${y + 6} L ${x + 16} ${y + h - 8} Z`} fill="#FFFFFF" opacity={0.18} />}
    <rect x={x - 4} y={y + h} width={w + 8} height={5} fill="#FBF1D2" />
  </g>
);

export const PlantaMolino: React.FC<{ x?: number; y?: number; escala?: number; id: string; letrero?: boolean }> = ({
  x = 0,
  y = 0,
  escala = 1,
  id,
  letrero = true,
}) => {
  // ---- torre ----
  const TX = 230;
  const TW = 420;
  const TH = 640;
  const pisos = 6;
  const altoPiso = (TH - 40) / pisos; // 100
  const cols = 4;
  const anchoCol = TW / cols;

  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <defs>
        <linearGradient id={`${id}-muro`} x1="0" y1={-TH} x2="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FAEBC0" />
          <stop offset="1" stopColor={C.muro} />
        </linearGradient>
        <linearGradient id={`${id}-silos`} x1="0" y1={-600} x2="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#EEF1F2" />
          <stop offset="1" stopColor={C.silos} />
        </linearGradient>
      </defs>

      {/* bloque gris de silos detrás (a la derecha de la torre) */}
      <rect x={TX + TW - 20} y={-590} width={560} height={590} fill={`url(#${id}-silos)`} />
      <rect x={TX + TW + 380} y={-560} width={180} height={560} fill={oscurecer(C.silos, 0.06)} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={TX + TW + 400 + i * 50} y={-520} width={26} height={16} fill="#B9C0C3" />
      ))}

      {/* ala baja izquierda, techo a dos aguas */}
      <path d={`M 40 0 L 40 -210 L 135 -262 L ${TX} -210 L ${TX} 0 Z`} fill={`url(#${id}-muro)`} />
      <path d={`M 30 -206 L 135 -264 L ${TX + 6} -206`} stroke={C.naranja} strokeWidth={14} fill="none" strokeLinejoin="round" />
      <rect x={40} y={-110} width={TX - 40} height={12} fill={C.naranja} />
      <Ventana x={110} y={-200} w={50} h={46} />
      <rect x={80} y={-90} width={46} height={90} fill={C.puerta} />
      <rect x={146} y={-90} width={52} height={90} fill={oscurecer(C.puerta, -0.1)} />

      {/* ---- torre ---- */}
      <rect x={TX} y={-TH} width={TW} height={TH} fill={`url(#${id}-muro)`} />
      {/* sombra de la cara lateral derecha */}
      <rect x={TX + TW - 70} y={-TH} width={70} height={TH} fill={C.muroSombra} opacity={0.75} />
      {/* casetón en la cubierta */}
      <rect x={TX + 110} y={-TH - 56} width={190} height={60} fill={C.muro} />
      <rect x={TX + 250} y={-TH - 56} width={50} height={60} fill={C.muroSombra} />
      <rect x={TX + 104} y={-TH - 62} width={202} height={10} fill={C.naranja} />
      <rect x={TX - 8} y={-TH - 8} width={TW + 16} height={16} fill={C.naranja} />

      {/* marco naranja: franjas por piso y pilastras */}
      {Array.from({ length: pisos }).map((_, p) => (
        <rect key={`h${p}`} x={TX} y={-40 - (p + 1) * altoPiso + altoPiso - 6} width={TW} height={12} fill={C.naranja} />
      ))}
      {Array.from({ length: cols + 1 }).map((_, c) => (
        <rect key={`v${c}`} x={TX + c * anchoCol - (c === 0 ? 0 : c === cols ? 14 : 7)} y={-TH} width={14} height={TH} fill={c === cols ? C.naranjaSombra : C.naranja} />
      ))}

      {/* ventanas de los pisos 2 a 6 */}
      {Array.from({ length: pisos - 1 }).map((_, p) =>
        Array.from({ length: cols }).map((__, c) => {
          const wx = TX + c * anchoCol + (anchoCol - 62) / 2;
          const wy = -40 - (p + 2) * altoPiso + 22;
          // el letrero tapa las dos columnas de la izquierda del último piso
          if (letrero && p === pisos - 2 && c < 3) return null;
          return <Ventana key={`${p}-${c}`} x={wx} y={wy} />;
        }),
      )}

      {/* primer piso: puertas oscuras con alero y una ventana */}
      {Array.from({ length: cols }).map((_, c) => {
        const cx = TX + c * anchoCol + anchoCol / 2;
        if (c === 2) return <Ventana key={c} x={cx - 31} y={-122} />;
        return (
          <g key={c}>
            <rect x={cx - 50} y={-150} width={100} height={8} fill="#E9DCB8" />
            <rect x={cx - 26} y={-140} width={52} height={140} fill={C.puerta} />
            <rect x={cx - 26} y={-140} width={8} height={140} fill={oscurecer(C.puerta, -0.2)} />
          </g>
        );
      })}

      {/* letrero blanco con el logo en lo alto */}
      {letrero && (
        <g>
          <rect x={TX + 18} y={-TH + 14} width={290} height={82} rx={4} fill="#FFFFFF" />
          <rect x={TX + 18} y={-TH + 90} width={290} height={6} fill="#DADADA" />
          <image href={staticFile("logo_full.png")} x={TX + 38} y={-TH + 20} width={250} height={70} preserveAspectRatio="xMidYMid meet" />
        </g>
      )}

      {/* ---- ala derecha de dos pisos con frontón ---- */}
      <path
        d={`M ${TX + TW} 0 L ${TX + TW} -300 L ${TX + TW + 170} -390 L ${TX + TW + 560} -390 L ${TX + TW + 560} 0 Z`}
        fill={`url(#${id}-muro)`}
      />
      <path d={`M ${TX + TW - 6} -296 L ${TX + TW + 170} -392 L ${TX + TW + 566} -392`} stroke={C.naranja} strokeWidth={16} fill="none" strokeLinejoin="round" />
      <rect x={TX + TW} y={-150} width={560} height={12} fill={C.naranja} />
      <rect x={TX + TW + 546} y={-392} width={16} height={392} fill={C.naranjaSombra} />
      {/* ventanas grandes del segundo piso */}
      <Ventana x={TX + TW + 70} y={-270} w={48} h={70} />
      <Ventana x={TX + TW + 160} y={-280} w={110} h={80} />
      <Ventana x={TX + TW + 400} y={-300} w={120} h={60} />
      {/* aires acondicionados sobre su repisa */}
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${TX + TW + 165 + i * 64} -178)`}>
          <rect x={0} y={0} width={56} height={40} rx={4} fill="#ECEEEE" />
          <circle cx={22} cy={20} r={13} fill="#C9CDCE" />
          <circle cx={22} cy={20} r={5} fill="#9EA4A6" />
        </g>
      ))}
      <rect x={TX + TW + 150} y={-140} width={150} height={8} fill="#DCCFA8" />
      {/* primer piso: ventanas y puertas */}
      <Ventana x={TX + TW + 30} y={-110} w={56} h={50} />
      <Ventana x={TX + TW + 120} y={-110} w={56} h={50} />
      <rect x={TX + TW + 230} y={-120} width={86} height={120} fill={C.puerta} />
      <rect x={TX + TW + 350} y={-90} width={60} height={22} fill="#6E7376" />
      <rect x={TX + TW + 440} y={-120} width={56} height={120} fill={C.puerta} />

      {/* muelle de cargue en concreto */}
      <rect x={30} y={-34} width={TX + TW + 540} height={34} fill={C.concreto} />
      <rect x={30} y={-34} width={TX + TW + 540} height={6} fill={oscurecer(C.concreto, -0.25)} />
    </g>
  );
};
