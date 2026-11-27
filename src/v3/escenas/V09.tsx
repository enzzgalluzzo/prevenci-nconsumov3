import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, enInOut } from "../../componentes/utilidades";
import { Persona } from "../base/Persona";
import { Acabado3, FachadaMolino, Lienzo3, SombraPiso } from "../base/Escenario";
import { TextoA } from "../base/Texto";
import { C3 } from "../base/paleta";

/**
 * 9 (A · editorial, 4 s): afuera de la planta, en la acera. El operario, aún con uniforme, saca
 * una cajetilla, se mira el logo del pecho y la vuelve a guardar. Asiente (acierto en f78).
 */
const Cajetilla: React.FC = () => (
  <g transform="translate(-2,-26)">
    {[-9, -1, 7].map((cx) => (
      <g key={cx}>
        <rect x={cx - 3} y={-34} width={6} height={20} fill="#FFFFFF" stroke="#8C877E" strokeWidth={1.2} />
        <rect x={cx - 3} y={-34} width={6} height={7} fill="#D9A15E" />
      </g>
    ))}
    <rect x={-15} y={-20} width={30} height={40} rx={2} fill="#B8B2A6" stroke="#6E6A63" strokeWidth={2} />
    <rect x={-15} y={-20} width={30} height={10} fill="#8C877E" />
  </g>
);

export const V09: React.FC = () => {
  const f = useCurrentFrame();
  const piso = 860;
  // brazo: reposo -> saca (10-30) -> sostiene (30-58) -> guarda (58-76) -> reposo
  const a = (v: number[]) => interpolate(f, [0, 12, 30, 58, 76, 90], v, { ...clamp, easing: enInOut });
  const hombro = a([4, 14, 26, 26, 14, 4]);
  const codo = a([10, 60, 128, 128, 60, 10]);
  const tiene = f >= 22 && f < 70;
  const cabeza = interpolate(f, [30, 40, 56, 64], [0, 22, 22, 0], clamp);
  const asiente = f > 78 ? Math.sin((f - 78) * 0.45) * 7 * interpolate(f, [78, 110], [1, 0], clamp) : 0;
  const ok = interpolate(f, [78, 88], [0, 1], { ...clamp, easing: enInOut });
  return (
    <AbsoluteFill>
      <Lienzo3 zoom={[1, 1.04]} centro={[1000, 560]}>
        <defs>
          <linearGradient id="v09-cielo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9CC3E6" />
            <stop offset="1" stopColor="#E2ECF2" />
          </linearGradient>
        </defs>
        <rect width={1920} height={piso} fill="url(#v09-cielo)" />
        {/* fachada de la planta (según la foto) */}
        <rect x={0} y={piso - 150} width={520} height={150} fill="#D9D2C2" />
        <rect x={0} y={piso - 156} width={520} height={10} fill="#C7BFAE" />
        <FachadaMolino x={500} base={piso - 6} escala={1.02} />
        {/* acera */}
        <rect y={piso} width={1920} height={1080 - piso} fill="#B9B2A4" />
        <rect y={piso} width={1920} height={10} fill="#D8D2C6" />
        <SombraPiso x={900} y={piso} ancho={100} />
        <Persona
          x={900}
          y={piso}
          escala={1.18}
          vista="frente"
          brazoCerca={[hombro, codo]}
          brazoLejos={[6, 10]}
          cabeza={cabeza + asiente}
          expresion={f > 60 ? "neutra" : "seria"}
          enManoCerca={tiene ? <Cajetilla /> : undefined}
        />
        {/* insignia de acierto */}
        <g transform={`translate(1110,330) scale(${0.7 + ok * 0.3})`} opacity={ok}>
          <circle r={46} fill={C3.verdeAzul} />
          <path d="M -20,0 L -6,15 L 22,-14" fill="none" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </Lienzo3>
      <Acabado3 vineta={0.3} />
      <TextoA n={9} />
    </AbsoluteFill>
  );
};
