import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FaHandHolding, FaHandsHelping, FaMoneyBillWave } from "react-icons/fa";
import { Acabado, Cielo, Desenfoque, HazLuz, Lienzo, Polvo, TINTES } from "../componentes/Cine";
import { TextoEscena } from "../componentes/TarjetaTexto";
import { oscurecer } from "../componentes/utilidades";
import { PALETA } from "../config";

const PISO = 700;
const ROJO = "#D64545";
const CLICS = [24, 45, 66, 87];
const CX = [555, 825, 1095, 1365];
const CY = 480;
const R = 110;
const LARGO_LINEA = Math.hypot(150, 150);

const Casillero: React.FC<{ x: number; abierto?: boolean; tono: string }> = ({ x, abierto, tono }) => {
  const ancho = 150;
  const top = 130;
  const alto = PISO - top;
  return (
    <g>
      <rect x={x} y={top} width={ancho} height={alto} fill={oscurecer(tono, 0.25)} />
      {abierto && (
        <g>
          <rect x={x + 8} y={top + 8} width={ancho - 16} height={alto - 16} fill="#1F2A27" />
          {/* uniforme blanco colgado */}
          <rect x={x + 30} y={top + 40} width={90} height={6} rx={3} fill="#9AA7A2" />
          <path d={`M ${x + 40} ${top + 48} L ${x + 75} ${top + 70} L ${x + 110} ${top + 48} L ${x + 138} ${top + 100} L ${x + 118} ${top + 112} L ${x + 110} ${top + 100} L ${x + 110} ${top + 330} L ${x + 40} ${top + 330} L ${x + 40} ${top + 100} L ${x + 32} ${top + 112} L ${x + 12} ${top + 100} Z`} fill="#F4F6F5" />
          <path d={`M ${x + 75} ${top + 70} L ${x + 75} ${top + 330}`} stroke="#C3CEC9" strokeWidth={3} />
          <path d={`M ${x + 55} ${top + 50} L ${x + 75} ${top + 78} L ${x + 95} ${top + 50}`} stroke={PALETA.verdeMedio} strokeWidth={5} fill="none" />
          <rect x={x + 8} y={top + 340} width={ancho - 16} height={8} fill="#3A4743" />
          {/* puerta entreabierta */}
          <path d={`M ${x + ancho} ${top} L ${x + ancho + 62} ${top + 26} L ${x + ancho + 62} ${PISO - 26} L ${x + ancho} ${PISO} Z`} fill={oscurecer(tono, 0.1)} />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M ${x + ancho + 14} ${top + 50 + i * 12} L ${x + ancho + 48} ${top + 56 + i * 12}`} stroke="#33433E" strokeWidth={5} />
          ))}
        </g>
      )}
      {!abierto && (
        <g>
          <rect x={x + 4} y={top + 4} width={ancho - 8} height={alto - 8} fill={tono} />
          <rect x={x + 4} y={top + 4} width={26} height={alto - 8} fill="#fff" opacity={0.1} />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={x + 30} y={top + 30 + i * 14} width={90} height={6} rx={3} fill="#33433E" opacity={0.75} />
          ))}
          {[0, 1, 2].map((i) => (
            <rect key={i} x={x + 30} y={top + alto - 120 + i * 14} width={90} height={6} rx={3} fill="#33433E" opacity={0.75} />
          ))}
          <rect x={x + 108} y={top + 270} width={14} height={50} rx={5} fill="#C9D3CF" />
          <rect x={x + 40} y={top + 200} width={34} height={22} rx={3} fill="#E8EEEA" opacity={0.8} />
        </g>
      )}
    </g>
  );
};

const Labios: React.FC<{ color: string }> = ({ color }) => (
  <g>
    <path d="M -50 0 Q -26 -34 0 -16 Q 26 -34 50 0 Q 26 8 0 6 Q -26 8 -50 0 Z" fill={color} />
    <path d="M -50 0 Q -24 46 0 44 Q 24 46 50 0 Q 26 8 0 6 Q -26 8 -50 0 Z" fill={color} opacity={0.82} />
    <path d="M -50 0 Q -26 8 0 6 Q 26 8 50 0" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);

export const Escena06: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const verde = PALETA.verdeMedio;

  const iconos: React.ReactNode[] = [
    <FaHandHolding key={0} x={-45} y={-45} size={90} color={verde} />,
    <g key={1} transform="translate(0 -4) scale(1.0)">
      <Labios color={verde} />
    </g>,
    <FaHandsHelping key={2} x={-45} y={-45} size={90} color={verde} />,
    <FaMoneyBillWave key={3} x={-48} y={-48} size={96} color={verde} />,
  ];

  return (
    <AbsoluteFill>
      <Lienzo>
        <Cielo id="e06-pared" arriba="#B9C7C1" abajo="#8FA39B" y2={PISO} />
        <Cielo id="e06-piso" arriba="#A9B3AE" abajo="#6D7873" y1={PISO} y2={1080} />
        <Desenfoque px={4}>
          {[96, 246, 396, 546, 696, 846, 996, 1146, 1296, 1446, 1596, 1746].map((x, i) => (
            i !== 8 && <Casillero key={x} x={x - 60} tono={i % 2 ? "#7C9A90" : "#86A196"} />
          ))}
          <Casillero x={1296 - 60} tono="#86A196" abierto />
          {/* bancas */}
          <rect x={150} y={PISO - 70} width={520} height={18} rx={4} fill="#B58A5A" />
          <rect x={170} y={PISO - 52} width={14} height={52} fill="#4F5A56" />
          <rect x={630} y={PISO - 52} width={14} height={52} fill="#4F5A56" />
          <rect x={1050} y={PISO - 70} width={520} height={18} rx={4} fill="#B58A5A" />
          <rect x={1070} y={PISO - 52} width={14} height={52} fill="#4F5A56" />
          <rect x={1530} y={PISO - 52} width={14} height={52} fill="#4F5A56" />
        </Desenfoque>
        <HazLuz id="e06-luz" x={960} y={0} anchoArriba={500} anchoAbajo={900} largo={1000} color="#FFFFFF" opacidad={0.22} />
        <ellipse cx={960} cy={PISO + 120} rx={820} ry={90} fill="#000" opacity={0.08} />

        {iconos.map((ic, i) => {
          const ent = spring({ frame: f - i * 4, fps, config: { damping: 15, stiffness: 120 } });
          const clic = CLICS[i];
          const trazo = interpolate(f, [clic, clic + 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const tenue = interpolate(f, [clic, clic + 8], [1, 0.62], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const flota = Math.sin(f * 0.07 + i * 1.3) * 5;
          return (
            <g key={i} transform={`translate(${CX[i]} ${CY + flota}) scale(${ent})`} opacity={Math.min(1, ent)}>
              <circle cx={6} cy={12} r={R} fill="#000" opacity={0.2} />
              <circle r={R} fill="#fff" />
              <g opacity={tenue} transform="scale(1.3)">{ic}</g>
              <line
                x1={84}
                y1={-84}
                x2={-84}
                y2={84}
                stroke={ROJO}
                strokeWidth={16}
                strokeLinecap="round"
                strokeDasharray={LARGO_LINEA * 1.2}
                strokeDashoffset={LARGO_LINEA * 1.2 * (1 - trazo)}
                opacity={trazo > 0 ? 1 : 0}
              />
            </g>
          );
        })}
        <Polvo semilla="e06" x={100} y={80} ancho={1700} alto={620} cantidad={20} opacidad={0.4} />
      </Lienzo>
      <Acabado tinte={TINTES.neutra} tinteOpacidad={0.2} vineta={0.4} />
      <TextoEscena n={6} />
    </AbsoluteFill>
  );
};
