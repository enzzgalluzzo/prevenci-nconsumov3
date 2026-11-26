import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FaPills, FaTint, FaWineGlassAlt } from "react-icons/fa";
import { Acabado, Cielo, Desenfoque, HazLuz, Lienzo, Polvo, TINTES } from "../componentes/Cine";
import { Porteria } from "../componentes/Porteria";
import { TextoEscena } from "../componentes/TarjetaTexto";
import { Trabajador } from "../componentes/Trabajador";
import { REPARTO } from "../componentes/reparto";
import { enInOut } from "../componentes/utilidades";
import { PALETA } from "../config";

const PISO = 700;

const Silo: React.FC<{ x: number; ancho: number; alto: number; color: string }> = ({ x, ancho, alto, color }) => (
  <g>
    <rect x={x} y={PISO - alto} width={ancho} height={alto} fill={color} />
    <path d={`M ${x} ${PISO - alto} Q ${x + ancho / 2} ${PISO - alto - ancho * 0.45} ${x + ancho} ${PISO - alto} Z`} fill="#C9D3CF" />
    <rect x={x + ancho * 0.7} y={PISO - alto} width={ancho * 0.3} height={alto} fill="#000" opacity={0.08} />
    {[0.25, 0.5, 0.75].map((k) => (
      <rect key={k} x={x} y={PISO - alto * k} width={ancho} height={6} fill="#000" opacity={0.08} />
    ))}
  </g>
);

export const Escena04: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const x = interpolate(f, [0, 119], [640, 1400], { easing: enInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const paso = f * 0.34;
  // giro del torniquete cuando el trabajador lo cruza (x≈1000)
  const giro = interpolate(f, [50, 80], [0, 120], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cy = 760 - 200; // centro del torso
  const osc = Math.sin(f * 0.35);

  const iconos = [
    { Ic: FaWineGlassAlt, dx: -250, dy: -330, fase: 0 },
    { Ic: FaPills, dx: 270, dy: -300, fase: 2.1 },
    { Ic: FaTint, dx: -250, dy: -110, fase: 4.2 },
  ];

  return (
    <AbsoluteFill>
      <Lienzo>
        <Cielo id="e04-cielo" arriba="#7FB6D8" abajo="#DCEBE6" y2={PISO} />
        <Cielo id="e04-piso" arriba="#B3BDB8" abajo="#808C87" y1={PISO} y2={1080} />
        <Desenfoque px={6}>
          <ellipse cx={400} cy={170} rx={190} ry={36} fill="#fff" opacity={0.55} />
          <ellipse cx={1500} cy={120} rx={230} ry={40} fill="#fff" opacity={0.5} />
          {/* nave industrial */}
          <rect x={0} y={PISO - 250} width={900} height={250} fill="#8FA19A" />
          <path d={`M 0 ${PISO - 250} L 900 ${PISO - 250} L 900 ${PISO - 290} L 0 ${PISO - 290} Z`} fill="#6F837C" />
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={i} x={40 + i * 110} y={PISO - 200} width={70} height={40} fill="#DDEAE6" opacity={0.7} />
          ))}
          <Silo x={940} ancho={150} alto={420} color="#D5DDD9" />
          <Silo x={1110} ancho={150} alto={470} color="#CAD4CF" />
          <Silo x={1280} ancho={150} alto={400} color="#D5DDD9" />
          <rect x={1450} y={PISO - 300} width={380} height={300} fill="#9DAFA8" />
          <rect x={1500} y={PISO - 340} width={70} height={60} fill="#7E918A" />
          <path d={`M 1090 ${PISO - 380} L 1450 ${PISO - 300}`} stroke="#6F837C" strokeWidth={10} />
        </Desenfoque>
        <HazLuz id="e04-luz" x={600} y={0} anchoArriba={200} anchoAbajo={600} largo={900} inclinacion={260} color="#FFFFFF" opacidad={0.25} />
        <Porteria x={1000} y={PISO + 10} giro={giro} />

        {/* ondas: anillos que se expanden desde el trabajador */}
        {[0, 1, 2].map((i) => {
          const p = (((t * 0.6 + i / 3) % 1) + 1) % 1;
          return (
            <ellipse
              key={i}
              cx={x}
              cy={cy}
              rx={60 + p * 260}
              ry={80 + p * 320}
              fill="none"
              stroke={PALETA.menta}
              strokeWidth={8 * (1 - p) + 2}
              opacity={0.8 * (1 - p)}
            />
          );
        })}
        {/* siluetas fantasma */}
        <Desenfoque px={3}>
          <Trabajador {...REPARTO.trabajador} x={x - 22 - osc * 14} y={760} escala={1} expresion="mareado" paso={paso} opacidad={0.3} sombraPiso={false} luzBorde={null} />
          <Trabajador {...REPARTO.trabajador} x={x + 22 + osc * 14} y={760} escala={1} expresion="mareado" paso={paso} opacidad={0.22} sombraPiso={false} luzBorde={null} />
        </Desenfoque>
        <Trabajador {...REPARTO.trabajador} x={x} y={760} escala={1} expresion="mareado" paso={paso} cabezaGiro={osc * 5} />

        {/* íconos flotantes */}
        {iconos.map(({ Ic, dx, dy, fase }, i) => {
          const ix = Math.max(180, Math.min(1740, x + dx)) + Math.sin(t * 1.1 + fase) * 14;
          const iy = 760 + dy + Math.cos(t * 1.3 + fase) * 16;
          return (
            <g key={i}>
              <circle cx={ix + 4} cy={iy + 8} r={62} fill="#000" opacity={0.12} />
              <circle cx={ix} cy={iy} r={62} fill="#fff" opacity={0.88} />
              <Ic x={ix - 30} y={iy - 30} size={60} color={PALETA.verdeMedio} />
            </g>
          );
        })}
        <Polvo semilla="e04" x={100} y={60} ancho={1700} alto={700} cantidad={22} opacidad={0.35} />
      </Lienzo>
      <Acabado tinte={TINTES.neutra} tinteOpacidad={0.2} vineta={0.35} />
      <TextoEscena n={4} />
    </AbsoluteFill>
  );
};
