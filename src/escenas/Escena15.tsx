import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Acabado, Desenfoque, HazLuz, Lienzo, Polvo, TINTES } from "../componentes/Cine";
import { Porteria } from "../componentes/Porteria";
import { TextoEscena } from "../componentes/TarjetaTexto";
import { Trabajador } from "../componentes/Trabajador";
import { REPARTO } from "../componentes/reparto";
import { ip } from "../componentes/utilidades";

const PISO = 770; // piso de la portería
const PX = 1050; // centro del torniquete

/** Silo lejano (fondo desenfocado). */
const Silo: React.FC<{ x: number; ancho: number; alto: number; color: string }> = ({ x, ancho, alto, color }) => (
  <g>
    <rect x={x} y={PISO - alto} width={ancho} height={alto} fill={color} />
    <ellipse cx={x + ancho / 2} cy={PISO - alto} rx={ancho / 2} ry={ancho * 0.16} fill={color} />
    <rect x={x + ancho * 0.62} y={PISO - alto} width={ancho * 0.38} height={alto} fill="#7A5F73" opacity={0.35} />
    <rect x={x - 6} y={PISO - alto * 0.55} width={ancho + 12} height={8} fill="#7A5F73" opacity={0.4} />
  </g>
);

/** Brillos de estreno que titilan sobre la dotación nueva. */
const Destellos: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => (
  <g style={{ mixBlendMode: "screen" }}>
    {[
      [-30, -330, 0],
      [34, -250, 1],
      [-46, -190, 2],
      [48, -360, 3],
      [10, -120, 4],
    ].map(([dx, dy, i]) => {
      const t = 0.5 + 0.5 * Math.sin(f * 0.28 + i * 1.7);
      const s = 7 + 10 * t;
      return (
        <path
          key={i}
          transform={`translate(${x + dx} ${y + dy}) scale(${t})`}
          d={`M 0 ${-s} Q 1.5 -1.5 ${s} 0 Q 1.5 1.5 0 ${s} Q -1.5 1.5 ${-s} 0 Q -1.5 -1.5 0 ${-s} Z`}
          fill="#FFFFFF"
          opacity={0.35 + 0.65 * t}
        />
      );
    })}
  </g>
);

export const Escena15: React.FC = () => {
  const f = useCurrentFrame();
  const x = 180 + f * 13.6;
  const y = PISO + 28;
  const paso = f * 0.42;
  const giro = ip(f, [44, 78], [0, 120]);
  const expresion = f < 46 ? "sorpresa" : "feliz";
  const mirada: [number, number] = [Math.sin(f * 0.13) * 0.9, -0.35 + Math.sin(f * 0.07) * 0.25];
  const cabezaGiro = Math.sin(f * 0.13) * 5;
  const parpadeoLuz = 0.9 + 0.1 * Math.sin(f * 0.4);

  return (
    <AbsoluteFill>
      <Lienzo>
        <defs>
          <linearGradient id="e15-cielo" x1="0" y1="0" x2="0" y2={PISO} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#7DA8DC" />
            <stop offset="0.38" stopColor="#B9B3D8" />
            <stop offset="0.62" stopColor="#F2A9B8" />
            <stop offset="0.82" stopColor="#FFB27A" />
            <stop offset="1" stopColor="#FFD59A" />
          </linearGradient>
          <linearGradient id="e15-piso" x1="0" y1={PISO} x2="0" y2="1080" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#B9A59A" />
            <stop offset="1" stopColor="#5C625F" />
          </linearGradient>
          <radialGradient id="e15-sol" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#FFF6D8" stopOpacity={1} />
            <stop offset="0.25" stopColor="#FFE3A0" stopOpacity={0.85} />
            <stop offset="1" stopColor="#FFB27A" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="e15-vent" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#FFE7A8" stopOpacity={0.8} />
            <stop offset="1" stopColor="#FFC870" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={PISO} fill="url(#e15-cielo)" />
        {/* nubes rosadas */}
        <g opacity={0.5}>
          <ellipse cx={420} cy={250} rx={300} ry={26} fill="#FFD9D0" />
          <ellipse cx={1500} cy={330} rx={360} ry={22} fill="#FFE2C4" />
          <ellipse cx={900} cy={170} rx={240} ry={16} fill="#FFD0DA" />
        </g>
        {/* sol y resplandor */}
        <circle cx={1380} cy={600} r={520} fill="url(#e15-sol)" opacity={0.75} />
        <circle cx={1380} cy={590} r={100} fill="#FFF3CC" />
        {/* planta desenfocada */}
        <Desenfoque px={6}>
          <Silo x={940} ancho={150} alto={340} color="#9A7F92" />
          <Silo x={1090} ancho={150} alto={400} color="#9A7F92" />
          <Silo x={1530} ancho={170} alto={360} color="#957A8C" />
          <Silo x={1690} ancho={140} alto={300} color="#957A8C" />
          <rect x={1020} y={PISO - 150} width={900} height={150} fill="#8E7388" opacity={0.75} />
          <rect x={1560} y={PISO - 560} width={26} height={560} fill="#8A6E80" opacity={0.5} />
          <rect x={700} y={PISO - 120} width={300} height={120} fill="#9C8296" opacity={0.7} />
        </Desenfoque>
        {/* piso */}
        <rect x={0} y={PISO} width={1920} height={310} fill="url(#e15-piso)" />
        <rect x={0} y={PISO - 6} width={1920} height={10} fill="#8C7A74" opacity={0.5} />
        {/* reflejo cálido del amanecer en el piso */}
        <ellipse cx={1290} cy={PISO + 40} rx={700} ry={50} fill="#FFD59A" opacity={0.25} />

        {/* sombras largas hacia el frente-izquierda */}
        <g opacity={0.3} fill="#3A2F45">
          <path d={`M ${PX - 620} ${PISO} L ${PX - 120} ${PISO} L ${PX - 560} ${PISO + 60} L ${PX - 1180} ${PISO + 60} Z`} />
          <path d={`M ${PX + 120} ${PISO} L ${PX + 500} ${PISO} L ${PX - 80} ${PISO + 70} L ${PX - 340} ${PISO + 70} Z`} opacity={0.6} />
        </g>

        <Porteria x={PX} y={PISO} giro={giro} luzVentana="#FFE2A0" />
        {/* luz cálida de la ventana de la caseta */}
        <g style={{ mixBlendMode: "screen" }} opacity={parpadeoLuz}>
          <ellipse cx={PX - 430} cy={PISO - 200} rx={230} ry={150} fill="url(#e15-vent)" />
          <rect x={PX - 560} y={PISO - 270} width={260} height={140} rx={6} fill="#FFD27A" opacity={0.35} />
        </g>
        <HazLuz id="e15-haz-ventana" x={PX - 430} y={PISO - 130} anchoArriba={260} anchoAbajo={320} largo={130} color="#FFD27A" opacidad={0.4} />

        {/* sombra larga de la persona */}
        <path
          d={`M ${x - 26} ${y} L ${x + 26} ${y} L ${x - 380} ${y + 52} L ${x - 440} ${y + 36} Z`}
          fill="#3A2F45"
          opacity={0.28}
        />
        <Trabajador
          {...REPARTO.nueva}
          x={x}
          y={y}
          escala={1}
          paso={paso}
          expresion={expresion}
          mirada={mirada}
          cabezaGiro={cabezaGiro}
          brazoIzq={{ hombro: 10, codo: 10 }}
          brazoDer={{ hombro: 10, codo: 10 }}
          luzBorde="#FFE3B0"
        />
        <Destellos x={x} y={y} f={f} />

        <Polvo semilla="e15" x={200} y={180} ancho={1500} alto={600} cantidad={30} color="#FFE9C0" opacidad={0.5} />
      </Lienzo>
      <Acabado tinte={TINTES.atardecer} tinteOpacidad={0.2} vineta={0.35} />
      <TextoEscena n={15} />
    </AbsoluteFill>
  );
};
