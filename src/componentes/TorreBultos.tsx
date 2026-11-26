import React from "react";
import { PALETA } from "../config";
import { oscurecer } from "./utilidades";

const HARINA = "#F1EADB";

/** Un bulto de harina centrado en (0,0) (ancho 110 x alto 50 por defecto). */
export const Bulto: React.FC<{ x?: number; y?: number; ancho?: number; alto?: number; rot?: number; color?: string }> = ({
  x = 0,
  y = 0,
  ancho = 110,
  alto = 50,
  rot = 0,
  color = HARINA,
}) => {
  const w = ancho / 2;
  const h = alto / 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path
        d={`M ${-w} ${-h + 6} Q ${-w} ${-h} ${-w + 8} ${-h} L ${w - 8} ${-h} Q ${w} ${-h} ${w} ${-h + 6} Q ${w + 4} 0 ${w} ${h - 6} Q ${w} ${h} ${w - 8} ${h} L ${-w + 8} ${h} Q ${-w} ${h} ${-w} ${h - 6} Q ${-w - 4} 0 ${-w} ${-h + 6} Z`}
        fill={color}
      />
      <path
        d={`M ${-w} ${h * 0.2} Q ${-w - 3} ${h * 0.6} ${-w} ${h - 6} Q ${-w} ${h} ${-w + 8} ${h} L ${w - 8} ${h} Q ${w} ${h} ${w} ${h - 6} Q ${w + 3} ${h * 0.6} ${w} ${h * 0.2} Z`}
        fill={oscurecer(color, 0.1)}
      />
      <rect x={-w * 0.55} y={-h * 0.45} width={w * 1.1} height={h * 0.55} rx={3} fill={PALETA.verdeMedio} opacity={0.85} />
      <rect x={-w * 0.5} y={-h * 0.3} width={w * 0.5} height={4} fill="#FFFFFF" opacity={0.8} />
    </g>
  );
};

/** Estiba de madera. Origen en el centro inferior. */
export const Estiba: React.FC<{ ancho?: number }> = ({ ancho = 260 }) => {
  const madera = "#B7864F";
  const w = ancho / 2;
  return (
    <g>
      <rect x={-w} y={-28} width={ancho} height={10} fill={madera} />
      <rect x={-w} y={-8} width={ancho} height={8} fill={oscurecer(madera, 0.15)} />
      {[-w, -12, w - 24].map((bx) => (
        <rect key={bx} x={bx} y={-18} width={24} height={10} fill={oscurecer(madera, 0.25)} />
      ))}
    </g>
  );
};

/**
 * Torre de bultos sobre una estiba. Origen en el centro inferior de la estiba.
 * `balanceo` en grados: la torre se inclina desde la base (las filas superiores más).
 */
export const TorreBultos: React.FC<{
  x?: number;
  y?: number;
  escala?: number;
  filas?: number;
  columnas?: number;
  balanceo?: number;
  conEstiba?: boolean;
}> = ({ x = 0, y = 0, escala = 1, filas = 5, columnas = 2, balanceo = 0, conEstiba = true }) => {
  const ancho = 112;
  const alto = 48;
  const total = columnas * ancho;
  const base = conEstiba ? -28 : 0;
  const filasEls = [];
  for (let f = 0; f < filas; f++) {
    const desfase = f % 2 === 0 ? 0 : 6;
    const inclinacion = balanceo * (f / Math.max(1, filas - 1));
    const yF = base - alto / 2 - f * (alto - 4);
    const xF = Math.sin((inclinacion * Math.PI) / 180) * f * 40;
    const fila = [];
    for (let c = 0; c < columnas; c++) {
      fila.push(<Bulto key={c} x={-total / 2 + ancho / 2 + c * ancho + desfase} y={0} ancho={ancho - 4} alto={alto} />);
    }
    filasEls.push(
      <g key={f} transform={`translate(${xF} ${yF}) rotate(${inclinacion * 0.6})`}>
        {fila}
      </g>,
    );
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <ellipse cx={0} cy={0} rx={total / 2 + 20} ry={10} fill="#000" opacity={0.15} />
      {conEstiba && <Estiba ancho={total + 20} />}
      {filasEls}
    </g>
  );
};
