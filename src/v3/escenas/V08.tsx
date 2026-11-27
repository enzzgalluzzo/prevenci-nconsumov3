import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Lienzo3 } from "../base/Escenario";
import { AcabadoC, Caja, EdificioIso, Llamada, PanelX, PapelC, Piso, Tachado, useP, vistaIso } from "../base/Iso";
import { TextoC } from "../base/Texto";
import { C3 } from "../base/paleta";

/**
 * 8 (C · técnico, 4 s): la planta y un camión de la empresa en isométrico. En f39 aparecen
 * los avisos de "no fumar" (cigarrillo tachado) sobre las instalaciones y sobre el vehículo.
 */
const Cigarrillo: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => (
  <g transform={`translate(${x},${y}) scale(${0.6 + 0.4 * p})`} opacity={Math.min(1, p * 2)}>
    <circle cx={0} cy={0} r={62} fill="#F7F6F2" stroke={C3.tinta} strokeWidth={2} />
    <rect x={-44} y={-6} width={70} height={16} fill="#FFFFFF" stroke={C3.tinta} strokeWidth={2} />
    <rect x={26} y={-6} width={16} height={16} fill={C3.naranjaC} stroke={C3.tinta} strokeWidth={2} />
    <path d="M 34,-14 C 26,-26 44,-32 36,-46" fill="none" stroke={C3.tintaSuave} strokeWidth={3} strokeLinecap="round" />
    <Tachado cx={0} cy={0} r={52} p={Math.max(0, p * 1.4 - 0.4)} ancho={9} />
  </g>
);

export const V08: React.FC = () => {
  const f = useCurrentFrame();
  const v = vistaIso(1200, 430, 38);
  const i = v.iso;
  const pAviso1 = useP(39, 16);
  const pAviso2 = useP(48, 16);
  const pL1 = useP(52, 22);
  const pL2 = useP(60, 22);
  const camion = Math.min(0, (f - 30) * 0.08);
  return (
    <AbsoluteFill>
      <Lienzo3 zoom={[1, 1.03]} centro={[1200, 620]}>
        <PapelC />
        <Caja v={v} x={0} y={0} z={-0.35} w={16} d={11} h={0.35} arriba="#F7F6F2" izq="#D9D6CE" der="#C9C5BB" />
        <Piso v={v} x={0.4} y={8.2} w={15.2} d={2.4} fill="#D6D2C8" op={0.8} />
        <Piso v={v} x={0.4} y={9.3} w={15.2} d={0.12} fill="#F4F2EE" />
        {/* edificio de la planta (torre y ala, según la foto) */}
        <EdificioIso v={v} x={1} y={1} />
        {/* camión */}
        <g transform={`translate(${camion * 20},${camion * -11.5})`}>
          <Caja v={v} x={9.2} y={8.4} w={4.4} d={1.8} h={2} arriba="#FBFAF6" izq="#ECE9E2" der="#D9D5CB" />
          <Caja v={v} x={13.6} y={8.5} w={1.4} d={1.6} h={1.5} arriba="#F2C46C" izq="#E9B24F" der="#D49A35" />
          <PanelX v={v} x={15} y={8.7} z={0.8} d={1.2} h={0.55} fill="#5E6C70" />
          {[10, 12.6, 14.2].map((rx) => {
            const p = i(rx, 10.2, 0.25);
            return <ellipse key={rx} cx={p.x} cy={p.y} rx={16} ry={20} fill={C3.tinta} />;
          })}
        </g>
        {(() => {
          const a = i(2.8, 2.8, 10.3);
          const b = i(12.2, 9.3, 3.6);
          return (
            <>
              <line x1={a.x} y1={a.y + 62} x2={a.x} y2={i(2.8, 2.8, 9.0).y} stroke={C3.tinta} strokeWidth={1.6} opacity={pAviso1} />
              <Cigarrillo x={a.x} y={a.y} p={pAviso1} />
              <line x1={b.x} y1={b.y + 62} x2={b.x} y2={i(12.2, 9.3, 2).y} stroke={C3.tinta} strokeWidth={1.6} opacity={pAviso2} />
              <Cigarrillo x={b.x} y={b.y} p={pAviso2} />
            </>
          );
        })()}
        <Llamada desde={i(1, 4.6, 3)} a={{ x: 440, y: 720 }} n="01" titulo="INSTALACIONES" sub="Planta, oficinas y portería" izquierda p={pL1} />
        <Llamada desde={i(11, 10.2, 1)} a={{ x: 1360, y: 960 }} n="02" titulo="VEHÍCULOS" sub="Camiones y vehículos de la empresa" p={pL2} />
      </Lienzo3>
      <TextoC n={8} ancho={900} tamano={62} />
      <AcabadoC />
    </AbsoluteFill>
  );
};
