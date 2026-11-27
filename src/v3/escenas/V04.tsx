import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp } from "../../componentes/utilidades";
import { caminata, Persona } from "../base/Persona";
import { Acabado3, FachadaMolino, Lienzo3, Polvo3 } from "../base/Escenario";
import { FranjasCine, TextoB } from "../base/Texto";
import { C3 } from "../base/paleta";

/**
 * 4 (B · contraluz, 4 s): madrugada en la portería. Un operario llega tambaleando y cruza el
 * torniquete; la imagen se distorsiona (f9). "Llegar o seguir trabajando bajo efectos".
 */
const S = C3.sombraB;

const Torniquete: React.FC<{ x: number; base: number; giro: number }> = ({ x, base, giro }) => (
  <g transform={`translate(${x},${base})`}>
    <rect x={-40} y={-210} width={80} height={210} fill={S} />
    <rect x={36} y={-210} width={4} height={210} fill={C3.ambar} opacity={0.8} />
    <rect x={-46} y={-222} width={92} height={16} fill={S} />
    <rect x={-10} y={-200} width={20} height={14} fill={C3.ambarClaro} opacity={0.9} />
    {[0, 120, 240].map((a) => {
      const ang = ((a + giro) * Math.PI) / 180;
      return <line key={a} x1={36} y1={-150} x2={36 + Math.cos(ang) * 120} y2={-150 + Math.sin(ang) * 26} stroke={S} strokeWidth={12} strokeLinecap="round" />;
    })}
  </g>
);

export const V04: React.FC = () => {
  const f = useCurrentFrame();
  const piso = 880;
  const x = interpolate(f, [0, 119], [560, 1240], clamp);
  const w = caminata(f, 34, 0.9);
  const vaiven = Math.sin(f * 0.1) * 6;
  const giro = interpolate(x, [920, 1100], [0, 120], clamp);
  const ola = interpolate(f, [9, 20, 60, 119], [0, 1, 0.6, 0.8], clamp);
  return (
    <AbsoluteFill style={{ background: C3.noche }}>
      <AbsoluteFill style={{ filter: `blur(${0.6 + ola * 1.2}px)` }}>
        <Lienzo3 zoom={[1.02, 1.07]} centro={[1000, 640]}>
          <defs>
            <linearGradient id="v04-cielo" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0E1420" />
              <stop offset="1" stopColor="#3B2C2A" />
            </linearGradient>
            <radialGradient id="v04-farol" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#FFD9A0" stopOpacity={0.9} />
              <stop offset="1" stopColor="#FFD9A0" stopOpacity={0} />
            </radialGradient>
            <linearGradient id="v04-cono" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#F7C27E" stopOpacity={0.45} />
              <stop offset="1" stopColor="#F7C27E" stopOpacity={0} />
            </linearGradient>
          </defs>
          <rect width={1920} height={piso} fill="url(#v04-cielo)" />
          {/* fachada de la planta (torre y ala, según la foto) de noche */}
          <FachadaMolino x={120} base={piso} escala={0.84} modo="noche" />
          {/* garita */}
          <rect x={1300} y={560} width={300} height={piso - 560} fill="#0F0E10" />
          <rect x={1340} y={610} width={220} height={110} fill="#E9A55A" opacity={0.75} />
          {/* farol */}
          <rect x={1700} y={300} width={12} height={piso - 300} fill={S} />
          <rect x={1640} y={292} width={80} height={14} fill={S} />
          <circle cx={1650} cy={310} r={120} fill="url(#v04-farol)" />
          <polygon points={`1620,310 1680,310 1900,${piso} 1300,${piso}`} fill="url(#v04-cono)" />
          <rect y={piso} width={1920} height={1080 - piso} fill="#0D0C0B" />
          <ellipse cx={1600} cy={piso + 10} rx={420} ry={30} fill="#F7C27E" opacity={0.15} />
          <Polvo3 semilla="v04" x={1300} y={320} ancho={500} alto={520} n={40} color="#FFE2B5" op={0.5} />
          <Torniquete x={1010} base={piso} giro={giro} />
          <g opacity={0.3} transform={`translate(${Math.sin(f * 0.13) * 30 * ola},0)`}>
            <Persona x={x} y={piso} escala={1.05} {...w} inclinar={vaiven} cabeza={10} silueta={{ color: S, borde: C3.ambarClaro }} />
          </g>
          <Persona x={x} y={piso} escala={1.05} {...w} inclinar={vaiven} cabeza={10} silueta={{ color: S, borde: C3.ambarClaro }} />
        </Lienzo3>
      </AbsoluteFill>
      <Acabado3 vineta={0.6} />
      <FranjasCine />
      <TextoB n={4} />
    </AbsoluteFill>
  );
};
