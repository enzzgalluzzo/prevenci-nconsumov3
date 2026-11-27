import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, enInOut } from "../../componentes/utilidades";
import { Lienzo3 } from "../base/Escenario";
import { AcabadoC, PapelC, useP } from "../base/Iso";
import { TextoC } from "../base/Texto";
import { C3, F3 } from "../base/paleta";

/**
 * 5 (C · técnico, 4 s): un frasco de medicamento en dibujo técnico y tres medidores
 * (reflejos, atención, equilibrio) cuyas agujas bajan de la zona segura (tic-tac en f6).
 */
const Medidor: React.FC<{ x: number; y: number; valor: number; titulo: string; p: number }> = ({ x, y, valor, titulo, p }) => {
  const r = 150;
  const arco = (a0: number, a1: number) => {
    const P = (a: number) => [x + Math.cos(Math.PI + a * Math.PI) * r, y + Math.sin(Math.PI + a * Math.PI) * r];
    const [x0, y0] = P(a0);
    const [x1, y1] = P(a1);
    return `M ${x0},${y0} A ${r} ${r} 0 0 1 ${x1},${y1}`;
  };
  const ang = Math.PI + valor * Math.PI;
  return (
    <g opacity={p}>
      <path d={arco(0, 1)} fill="none" stroke="#D8D4CB" strokeWidth={22} />
      <path d={arco(0, 0.35)} fill="none" stroke={C3.naranjaC} strokeWidth={22} opacity={0.85} />
      <path d={arco(0.65, 1)} fill="none" stroke={C3.verdeAzul} strokeWidth={22} />
      {Array.from({ length: 11 }).map((_, i) => {
        const a = Math.PI + (i / 10) * Math.PI;
        return <line key={i} x1={x + Math.cos(a) * (r - 30)} y1={y + Math.sin(a) * (r - 30)} x2={x + Math.cos(a) * (r - 44)} y2={y + Math.sin(a) * (r - 44)} stroke={C3.tinta} strokeWidth={2} />;
      })}
      <line x1={x} y1={y} x2={x + Math.cos(ang) * (r - 24)} y2={y + Math.sin(ang) * (r - 24)} stroke={C3.tinta} strokeWidth={6} strokeLinecap="round" />
      <circle cx={x} cy={y} r={12} fill={C3.tinta} />
      <text x={x} y={y + 56} textAnchor="middle" fontFamily={F3.apoyo} fontWeight={700} fontSize={28} letterSpacing={3} fill={C3.tinta}>
        {titulo}
      </text>
    </g>
  );
};

const Frasco: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},${y})`} stroke={C3.tinta} strokeWidth={2} strokeLinejoin="round">
    <ellipse cx={0} cy={0} rx={110} ry={30} fill="#D9A15E" />
    <path d="M -110,0 L -110,-250 L 110,-250 L 110,0" fill="#E6B472" />
    <ellipse cx={0} cy={0} rx={110} ry={30} fill="none" />
    <path d="M -110,-180 L 110,-180 L 110,-90 L -110,-90 Z" fill="#F5F2EA" />
    <line x1={-80} y1={-150} x2={60} y2={-150} stroke={C3.tintaSuave} />
    <line x1={-80} y1={-122} x2={20} y2={-122} stroke={C3.tintaSuave} />
    <rect x={-90} y={-310} width={180} height={60} fill="#F5F2EA" />
    <ellipse cx={0} cy={-310} rx={90} ry={22} fill="#FFFFFF" />
    {Array.from({ length: 9 }).map((_, i) => (
      <line key={i} x1={-80 + i * 20} y1={-302} x2={-80 + i * 20} y2={-256} stroke="#CFCAC0" />
    ))}
    {/* pastillas en corte */}
    {[[-60, -40], [-10, -55], [40, -38], [-35, -20], [20, -18]].map(([px, py], i) => (
      <ellipse key={i} cx={px} cy={py} rx={22} ry={11} fill="#FBF6EC" />
    ))}
  </g>
);

export const V05: React.FC = () => {
  const f = useCurrentFrame();
  const p = useP(0, 20);
  const baja = (retraso: number, fin: number) => interpolate(f, [8 + retraso, 100 + retraso], [0.86, fin], { ...clamp, easing: enInOut }) + Math.sin(f * 0.6 + retraso) * 0.008;
  return (
    <AbsoluteFill>
      <Lienzo3 zoom={[1, 1.03]} centro={[1200, 650]}>
        <PapelC />
        <g opacity={p} transform={`translate(0,${(1 - p) * 20})`}>
          <Frasco x={430} y={880} />
          <line x1={430} y1={570} x2={430} y2={500} stroke={C3.tinta} strokeWidth={1.6} />
          <line x1={430} y1={500} x2={1720} y2={500} stroke={C3.tinta} strokeWidth={1.6} strokeDasharray="8 6" />
          {[960, 1340, 1720].map((gx) => <line key={gx} x1={gx} y1={500} x2={gx} y2={570} stroke={C3.tinta} strokeWidth={1.6} strokeDasharray="8 6" />)}
        </g>
        <Medidor x={960} y={760} valor={baja(0, 0.22)} titulo="REFLEJOS" p={useP(10, 16)} />
        <Medidor x={1340} y={760} valor={baja(10, 0.28)} titulo="ATENCIÓN" p={useP(16, 16)} />
        <Medidor x={1720} y={760} valor={baja(20, 0.18)} titulo="EQUILIBRIO" p={useP(22, 16)} />
      </Lienzo3>
      <TextoC n={5} ancho={1300} />
      <AcabadoC />
    </AbsoluteFill>
  );
};
