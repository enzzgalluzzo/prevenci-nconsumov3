import React from "react";
import { AbsoluteFill, spring, useCurrentFrame } from "remotion";
import { Acabado, Cielo, Desenfoque, Lienzo, Polvo, TINTES } from "../componentes/Cine";
import { TextoEscena } from "../componentes/TarjetaTexto";
import { ip, enInOut } from "../componentes/utilidades";
import { PALETA } from "../config";
import { E17Carpeta, E17Ips, E17Skyline, SUELO_17 } from "./apoyo/E17_Ciudad";

const P0 = { x: 300, y: 640 };
const P1 = { x: 780, y: 220 };
const P2 = { x: 1130, y: 610 };
const CLIC = 48;

const bez = (t: number) => ({
  x: (1 - t) * (1 - t) * P0.x + 2 * (1 - t) * t * P1.x + t * t * P2.x,
  y: (1 - t) * (1 - t) * P0.y + 2 * (1 - t) * t * P1.y + t * t * P2.y,
});

export const Escena17: React.FC = () => {
  const f = useCurrentFrame();
  const t = ip(f, [4, 44], [0, 1], enInOut);
  const p = bez(t);
  const p2 = bez(Math.min(1, t + 0.02));
  const inclina = Math.atan2(p2.y - p.y, p2.x - p.x) * (180 / Math.PI) * 0.25;
  const flota = Math.sin(f * 0.18) * 4 * (t > 0.98 ? 1 : 0.3);

  const cierre = spring({ frame: f - CLIC, fps: 30, config: { damping: 9, stiffness: 260, mass: 0.5 } });
  const abierto = f < CLIC ? 1 : Math.max(0, 1 - cierre);
  const squash = f >= CLIC ? Math.max(0, Math.sin(Math.min(1, (f - CLIC) / 8) * Math.PI)) : 0;
  const tf = f - CLIC;
  const brillo = f >= CLIC + 4 ? Math.min(1, (f - CLIC - 4) / 10) * (0.7 + 0.3 * Math.sin(f * 0.25)) : 0;
  const lockX = p.x;
  const lockY = p.y + 6 + 26 + flota;

  return (
    <AbsoluteFill>
      <Lienzo>
        <Cielo id="e17-fondo" arriba="#CBE6DA" abajo="#F2F8F5" y2={SUELO_17} />
        <circle cx={300} cy={160} r={220} fill="#FFFFFF" opacity={0.18} />
        <Desenfoque px={6}>
          <E17Skyline />
        </Desenfoque>
        <Cielo id="e17-suelo" arriba="#E4F0E9" abajo="#C5DCD0" y1={SUELO_17} y2={1080} />
        <rect x={0} y={SUELO_17 - 4} width={1920} height={8} fill="#B3CFC1" />
        <ellipse cx={900} cy={SUELO_17 + 60} rx={900} ry={30} fill="#FFFFFF" opacity={0.25} />

        <E17Ips x={1290} brillo={brillo} />

        {/* línea punteada del recorrido */}
        <path
          d={`M ${P0.x} ${P0.y} Q ${P1.x} ${P1.y} ${P2.x} ${P2.y}`}
          fill="none"
          stroke={PALETA.verdeMedio}
          strokeWidth={9}
          strokeLinecap="round"
          strokeDasharray="1 26"
          strokeDashoffset={-f * 1.6}
          opacity={0.75}
        />
        <circle cx={P0.x} cy={P0.y} r={13} fill={PALETA.verdeMedio} opacity={0.5} />
        <circle cx={P2.x} cy={P2.y} r={13} fill={PALETA.acento} opacity={0.6 + 0.3 * Math.sin(f * 0.2)} />

        {/* carpeta con candado */}
        <g transform={`translate(${p.x} ${p.y + flota}) rotate(${inclina})`}>
          <E17Carpeta abierto={abierto} squash={squash} />
        </g>

        {/* destello del clic */}
        {tf >= 0 && tf < 22 && (
          <g style={{ mixBlendMode: "screen" }} transform={`translate(${lockX} ${lockY})`}>
            <circle r={20 + tf * 5} fill="#FFFFFF" opacity={Math.max(0, 0.75 - tf * 0.04)} />
            <circle r={44 + tf * 9} fill="none" stroke={PALETA.menta} strokeWidth={6 - tf * 0.22} opacity={Math.max(0, 1 - tf * 0.06)} />
            {Array.from({ length: 8 }).map((_, i) => (
              <line
                key={i}
                x1={0}
                y1={-(40 + tf * 3)}
                x2={0}
                y2={-(64 + tf * 8)}
                stroke="#FFFFFF"
                strokeWidth={6}
                strokeLinecap="round"
                transform={`rotate(${i * 45})`}
                opacity={Math.max(0, 1 - tf * 0.07)}
              />
            ))}
          </g>
        )}
        <Polvo semilla="e17" x={100} y={100} ancho={1700} alto={650} cantidad={18} color="#FFFFFF" opacidad={0.7} />
      </Lienzo>
      <Acabado tinte={TINTES.neutra} tinteOpacidad={0.12} vineta={0.2} />
      <TextoEscena n={17} />
    </AbsoluteFill>
  );
};
