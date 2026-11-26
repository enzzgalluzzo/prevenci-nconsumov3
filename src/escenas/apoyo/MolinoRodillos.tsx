import React from "react";
import { oscurecer } from "../../componentes/utilidades";

/**
 * Molino de rodillos como el de la foto de la planta: cuerpo blanco con paneles verde
 * azulado, tolva de alimentación arriba, ciclón plateado encima, tubería que sube y un
 * motor verde a un lado. Va sobre un bastidor blanco.
 *
 * Origen: piso, centro de la máquina. Mide ~360 de ancho y ~620 de alto con el ciclón.
 * `t` hace vibrar la máquina y girar el volante del motor (en marcha).
 */
const BLANCO = "#ECEEEC";
const VERDE = "#1E9C86";
const METAL = "#C9D0D3";

export const MolinoRodillos: React.FC<{
  x?: number;
  y?: number;
  escala?: number;
  id: string;
  t?: number;
  enMarcha?: boolean;
  ciclon?: boolean;
}> = ({ x = 0, y = 0, escala = 1, id, t = 0, enMarcha = true, ciclon = true }) => {
  const vib = enMarcha ? Math.sin(t * 2.3) * 1.2 : 0;
  const giro = enMarcha ? t * 18 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <defs>
        <linearGradient id={`${id}-cuerpo`} x1="-150" y1="0" x2="150" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.6" stopColor={BLANCO} />
          <stop offset="1" stopColor="#D3D8D6" />
        </linearGradient>
        <linearGradient id={`${id}-metal`} x1="-60" y1="0" x2="60" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#EEF2F4" />
          <stop offset="0.5" stopColor={METAL} />
          <stop offset="1" stopColor="#9EA8AD" />
        </linearGradient>
      </defs>

      <ellipse cx={0} cy={2} rx={210} ry={16} fill="#000" opacity={0.2} />

      {/* bastidor blanco (patas y travesaño) */}
      {[-170, 160].map((px) => (
        <rect key={px} x={px} y={-190} width={12} height={190} fill="#DADFDD" />
      ))}
      <rect x={-176} y={-196} width={350} height={14} fill="#E6EAE8" />

      {/* tubería que sube del ciclón al techo */}
      {ciclon && (
        <g>
          <rect x={-14} y={-900} width={28} height={330} fill={`url(#${id}-metal)`} />
          <rect x={-20} y={-610} width={40} height={10} fill="#AEB7BB" />
        </g>
      )}

      <g transform={`translate(${vib} 0)`}>
        {/* ciclón plateado */}
        {ciclon && (
          <g>
            <rect x={-56} y={-580} width={112} height={70} fill={`url(#${id}-metal)`} />
            <path d="M -56 -510 L 56 -510 L 12 -410 L -12 -410 Z" fill={`url(#${id}-metal)`} />
            <rect x={-60} y={-584} width={120} height={10} fill="#AEB7BB" />
            <rect x={-10} y={-412} width={20} height={36} fill="#AEB7BB" />
          </g>
        )}

        {/* tolva de alimentación */}
        <path d="M -70 -376 L 70 -376 L 40 -330 L -40 -330 Z" fill={`url(#${id}-metal)`} />
        <rect x={-74} y={-382} width={148} height={10} fill="#AEB7BB" />

        {/* cuerpo del molino */}
        <rect x={-130} y={-330} width={260} height={150} rx={6} fill={`url(#${id}-cuerpo)`} />
        {/* paneles verdes laterales */}
        <rect x={-130} y={-300} width={70} height={110} rx={4} fill={VERDE} />
        <rect x={60} y={-300} width={70} height={110} rx={4} fill={oscurecer(VERDE, 0.12)} />
        {/* boca de los rodillos (zona de atrapamiento) */}
        <rect x={-50} y={-300} width={100} height={60} rx={6} fill="#2C3336" />
        <circle cx={-18} cy={-270} r={22} fill="#7F8B90" />
        <circle cx={22} cy={-270} r={22} fill="#7F8B90" />
        <g transform={`rotate(${giro} -18 -270)`}>
          <rect x={-20} y={-290} width={4} height={40} fill="#5C676C" />
        </g>
        <g transform={`rotate(${-giro} 22 -270)`}>
          <rect x={20} y={-290} width={4} height={40} fill="#5C676C" />
        </g>
        {/* volantes rojos de ajuste */}
        <circle cx={-138} cy={-250} r={10} fill="#C94B3C" />
        <circle cx={138} cy={-250} r={10} fill="#C94B3C" />
        {/* salida inferior */}
        <path d="M -40 -180 L 40 -180 L 20 -140 L -20 -140 Z" fill="#D3D8D6" />

        {/* motor verde con volante */}
        <g transform="translate(-200 -250)">
          <rect x={-40} y={-34} width={70} height={68} rx={14} fill={VERDE} />
          <circle cx={-40} cy={0} r={30} fill={oscurecer(VERDE, 0.2)} />
          <g transform={`rotate(${giro} -40 0)`}>
            <rect x={-43} y={-26} width={6} height={52} fill={oscurecer(VERDE, 0.4)} />
          </g>
          <rect x={30} y={-6} width={44} height={12} fill="#8C979B" />
        </g>
      </g>

      {/* vibración: líneas cortas a los lados cuando está en marcha */}
      {enMarcha && (
        <g stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.5 + 0.4 * Math.sin(t * 0.8)}>
          <path d="M 150 -320 l 16 -6 M 152 -300 l 20 0 M 150 -280 l 16 6" />
          <path d="M -150 -320 l -16 -6 M -152 -300 l -20 0 M -150 -280 l -16 6" />
        </g>
      )}
    </g>
  );
};
