import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FaHospital, FaShieldAlt, FaUser } from "react-icons/fa";
import { clamp, enInOut } from "../../componentes/utilidades";
import { Lienzo3 } from "../base/Escenario";
import { AcabadoC, PapelC, useP } from "../base/Iso";
import { TextoC } from "../base/Texto";
import { C3, F3 } from "../base/paleta";

/**
 * 20 (C · técnico, 4 s): diagrama de ruta. Desde la persona, la línea llega a Talento Humano y
 * se abre hacia la EPS y la ARL (nota ascendente en f45).
 */
const Nodo: React.FC<{ x: number; y: number; p: number; I: React.ComponentType<{ x?: number; y?: number; size?: number; color?: string }>; sigla: string; sub: string }> = ({ x, y, p, I, sigla, sub }) => (
  <g transform={`translate(${x},${y}) scale(${0.7 + 0.3 * p})`} opacity={p}>
    <rect x={-150} y={-80} width={360} height={160} fill="#F7F6F2" stroke={C3.tinta} strokeWidth={2} />
    <rect x={-150} y={-80} width={10} height={160} fill={C3.naranjaC} />
    <I x={-112} y={-34} size={68} color={C3.verdeAzul} />
    <text x={-20} y={4} fontFamily={F3.titulo} fontWeight={700} fontSize={60} fill={C3.tinta}>
      {sigla}
    </text>
    <text x={-20} y={44} fontFamily={F3.apoyo} fontSize={24} fill={C3.tintaSuave}>
      {sub}
    </text>
  </g>
);

export const V20: React.FC = () => {
  const f = useCurrentFrame();
  const ease = { ...clamp, easing: enInOut };
  const tronco = interpolate(f, [6, 36], [0, 1], ease);
  const ramas = interpolate(f, [34, 58], [0, 1], ease);
  const A = { x: 360, y: 680 };
  const B = { x: 900, y: 680 };
  const E = { x: 1460, y: 500 };
  const R = { x: 1460, y: 860 };
  const rama = (to: { x: number; y: number }) => {
    const mid = B.x + 200;
    const d = `M ${B.x},${B.y} L ${mid},${B.y} L ${mid},${to.y} L ${to.x - 150},${to.y}`;
    const L = 200 + Math.abs(to.y - B.y) + (to.x - 150 - mid);
    return <path d={d} fill="none" stroke={C3.tinta} strokeWidth={4} strokeDasharray={`${L * ramas} ${L}`} />;
  };
  const pTH = useP(30, 14);
  return (
    <AbsoluteFill>
      <Lienzo3 zoom={[1, 1.03]} centro={[1000, 680]}>
        <PapelC />
        <g opacity={useP(0, 12)}>
          <circle cx={A.x} cy={A.y} r={70} fill="#F7F6F2" stroke={C3.tinta} strokeWidth={2} />
          <FaUser x={A.x - 32} y={A.y - 34} size={64} color={C3.tintaSuave} />
        </g>
        <line x1={A.x + 70} y1={A.y} x2={A.x + 70 + (B.x - A.x - 70) * tronco} y2={B.y} stroke={C3.tinta} strokeWidth={4} />
        <g opacity={pTH}>
          <circle cx={B.x} cy={B.y} r={14} fill={C3.naranjaC} />
          <text x={B.x} y={B.y - 34} textAnchor="middle" fontFamily={F3.apoyo} fontWeight={700} fontSize={24} letterSpacing={2} fill={C3.tinta}>
            TALENTO HUMANO
          </text>
        </g>
        {rama(E)}
        {rama(R)}
        <Nodo x={E.x} y={E.y} p={useP(45, 14)} I={FaHospital} sigla="EPS" sub="Atención en salud" />
        <Nodo x={R.x} y={R.y} p={useP(50, 14)} I={FaShieldAlt} sigla="ARL" sub="Riesgos laborales" />
      </Lienzo3>
      <TextoC n={20} ancho={1200} tamano={64} />
      <AcabadoC />
    </AbsoluteFill>
  );
};
