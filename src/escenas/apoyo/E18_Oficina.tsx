import React from "react";
import { PALETA } from "../../config";
import { oscurecer } from "../../componentes/utilidades";

/** Planta en maceta (origen en la base de la maceta, centro). */
export const E18_Planta: React.FC<{ x: number; y: number; escala?: number; fase?: number }> = ({ x, y, escala = 1, fase = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${escala})`}>
    <ellipse cx={0} cy={4} rx={70} ry={10} fill="#000" opacity={0.18} />
    {[-48, -26, 0, 26, 48].map((a, i) => (
      <g key={i} transform={`rotate(${a + Math.sin(fase + i) * 1.5} 0 -80)`}>
        <path d="M 0 -80 Q -34 -170 0 -250 Q 34 -170 0 -80 Z" fill={i % 2 ? "#3F8F5B" : "#2F7A4B"} />
        <path d="M 0 -90 L 0 -240" stroke="#2A6A42" strokeWidth={3} />
      </g>
    ))}
    <path d="M -46 -84 L 46 -84 L 38 0 L -38 0 Z" fill="#C46F4A" />
    <path d="M 14 -84 L 46 -84 L 38 0 L 20 0 Z" fill={oscurecer("#C46F4A", 0.18)} />
    <rect x={-52} y={-96} width={104} height={16} rx={6} fill="#D68258" />
  </g>
);

/** Escritorio visto de frente (x,y = esquina superior izquierda del tablero). */
export const E18_Escritorio: React.FC<{ x: number; y: number; ancho: number; piso: number }> = ({ x, y, ancho, piso }) => (
  <g>
    <ellipse cx={x + ancho / 2} cy={piso + 4} rx={ancho / 2 + 20} ry={14} fill="#000" opacity={0.2} />
    <rect x={x + 14} y={y + 20} width={ancho - 28} height={piso - y - 20} fill="#8A5E3F" />
    <rect x={x + ancho * 0.58} y={y + 20} width={ancho * 0.42 - 14} height={piso - y - 20} fill={oscurecer("#8A5E3F", 0.14)} />
    {[0, 1].map((i) => (
      <g key={i}>
        <rect x={x + ancho * 0.64} y={y + 40 + i * 62} width={ancho * 0.3} height={50} rx={6} fill="#9C6C49" />
        <rect x={x + ancho * 0.76} y={y + 60 + i * 62} width={ancho * 0.06} height={8} rx={4} fill="#E8D5B0" />
      </g>
    ))}
    <rect x={x} y={y} width={ancho} height={22} rx={8} fill="#B78256" />
    <rect x={x} y={y + 14} width={ancho} height={8} rx={4} fill={oscurecer("#B78256", 0.2)} />
  </g>
);

/** Portátil de lado. */
export const E18_Portatil: React.FC<{ x: number; y: number; escala?: number; brillo?: number }> = ({ x, y, escala = 1, brillo = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${escala})`}>
    <rect x={-70} y={-8} width={140} height={10} rx={4} fill="#9AA6A2" />
    <path d="M -64 -8 L -78 -96 L -66 -98 L -46 -8 Z" fill="#6D7A76" />
    <path d="M -70 -14 L -80 -92 L -70 -94 L -52 -14 Z" fill={PALETA.menta} opacity={0.55 * brillo} />
  </g>
);

/** Silla (vista lateral) con respaldo a la izquierda (mirar=1). */
export const E18_Silla: React.FC<{ x: number; piso: number; asiento: number; color?: string; mirar?: 1 | -1 }> = ({ x, piso, asiento, color = "#4C6B8A", mirar = 1 }) => (
  <g transform={`translate(${x} 0) scale(${mirar} 1)`}>
    <rect x={-6} y={asiento + 20} width={12} height={piso - asiento - 20} fill="#4A4F52" />
    <path d={`M -50 ${piso} L 50 ${piso}`} stroke="#4A4F52" strokeWidth={8} strokeLinecap="round" />
    <rect x={-70} y={asiento - 6} width={140} height={26} rx={12} fill={color} />
    <rect x={-84} y={asiento - 150} width={26} height={150} rx={13} fill={oscurecer(color, 0.12)} />
  </g>
);
