import React from "react";
import { PALETA } from "../../config";
import { oscurecer } from "../../componentes/utilidades";

/**
 * Molino de rodillos para la escena 13. Origen: piso, centro de la máquina.
 * Mide ~380 de ancho y ~330 de alto (más tuberías hacia el techo).
 */
export const E13_Molino: React.FC<{ x?: number; y?: number; escala?: number; id: string; baranda?: boolean; tubos?: number }> = ({
  x = 0,
  y = 0,
  escala = 1,
  id,
  baranda = true,
  tubos = 560,
}) => {
  const verde = "#5E7B72";
  const verdeOsc = oscurecer(verde, 0.2);
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <defs>
        <linearGradient id={`${id}-cuerpo`} x1="-190" y1="0" x2="190" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7C9A90" />
          <stop offset="0.6" stopColor={verde} />
          <stop offset="1" stopColor={verdeOsc} />
        </linearGradient>
        <linearGradient id={`${id}-tubo`} x1="-14" y1="0" x2="14" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#D8DFDC" />
          <stop offset="1" stopColor="#8E9B96" />
        </linearGradient>
      </defs>
      <ellipse cx={0} cy={4} rx={230} ry={18} fill="#000" opacity={0.22} />
      {/* tuberías verticales de harina hacia el techo */}
      <rect x={-110} y={-330 - tubos} width={28} height={tubos + 30} fill={`url(#${id}-tubo)`} />
      <rect x={70} y={-330 - tubos} width={28} height={tubos + 30} fill={`url(#${id}-tubo)`} />
      {[0.25, 0.55, 0.85].map((k) => (
        <g key={k}>
          <rect x={-116} y={-330 - tubos * k} width={40} height={10} rx={3} fill="#6F7C77" />
          <rect x={64} y={-330 - tubos * k} width={40} height={10} rx={3} fill="#6F7C77" />
        </g>
      ))}
      {/* tolva */}
      <path d="M -120 -400 L 120 -400 L 70 -330 L -70 -330 Z" fill="#8FA39B" />
      <path d="M 20 -400 L 120 -400 L 70 -330 L 20 -330 Z" fill={oscurecer("#8FA39B", 0.15)} />
      <rect x={-130} y={-412} width={260} height={16} rx={5} fill="#6F7C77" />
      {/* cuerpo */}
      <rect x={-190} y={-330} width={380} height={300} rx={16} fill={`url(#${id}-cuerpo)`} />
      <rect x={-190} y={-330} width={380} height={34} rx={16} fill={oscurecer(verde, -0.12)} />
      <rect x={-190} y={-60} width={380} height={34} fill={verdeOsc} />
      <rect x={-210} y={-30} width={420} height={30} rx={6} fill="#3D4845" />
      {/* ventanas de rodillos */}
      {[-110, 10].map((vx) => (
        <g key={vx}>
          <rect x={vx - 12} y={-260} width={120} height={120} rx={12} fill="#2A3835" />
          <circle cx={vx + 48} cy={-224} r={34} fill="#C3CEC9" />
          <circle cx={vx + 48} cy={-176} r={34} fill="#AEBBB6" />
          <circle cx={vx + 40} cy={-232} r={10} fill="#FFFFFF" opacity={0.4} />
        </g>
      ))}
      <rect x={150} y={-270} width={24} height={130} rx={8} fill={verdeOsc} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={162} cy={-250 + i * 40} r={8} fill={i === 0 ? PALETA.acento : "#A9B7B1"} />
      ))}
      {/* pernos */}
      {[-170, 170].map((bx) => [-310, -50].map((by) => <circle key={`${bx}${by}`} cx={bx} cy={by} r={5} fill="#3D4845" />))}
      {/* baranda amarilla */}
      {baranda && (
        <g>
          <rect x={-250} y={-150} width={500} height={10} rx={4} fill={PALETA.amarillo} />
          <rect x={-250} y={-100} width={500} height={8} rx={4} fill={PALETA.amarillo} />
          {[-250, -130, 0, 130, 240].map((px) => (
            <rect key={px} x={px - 5} y={-150} width={10} height={150} fill={PALETA.amarillo} />
          ))}
        </g>
      )}
    </g>
  );
};
