import React from "react";
import { AbsoluteFill } from "remotion";
import { FaBriefcase, FaHandHoldingUsd, FaPeopleArrows, FaPills } from "react-icons/fa";
import { Lienzo3 } from "../base/Escenario";
import { AcabadoC, PapelC, Tachado, useP } from "../base/Iso";
import { TextoC } from "../base/Texto";
import { C3, F3 } from "../base/paleta";

/**
 * 6 (C · técnico, 4 s): cuatro fichas numeradas que entran con cada clic (f24, 45, 66, 87)
 * y se tachan: portar, consumir, distribuir, vender.
 */
const FICHAS = [
  { n: "01", t: "PORTAR", I: FaBriefcase, f: 24 },
  { n: "02", t: "CONSUMIR", I: FaPills, f: 45 },
  { n: "03", t: "DISTRIBUIR", I: FaPeopleArrows, f: 66 },
  { n: "04", t: "VENDER", I: FaHandHoldingUsd, f: 87 },
];

const Ficha: React.FC<{ x: number; y: number; d: (typeof FICHAS)[number] }> = ({ x, y, d }) => {
  const p = useP(d.f - 4, 10);
  const t = useP(d.f + 4, 12);
  const { I } = d;
  return (
    <g transform={`translate(${x},${y + (1 - p) * 30})`} opacity={p}>
      <rect x={0} y={0} width={380} height={380} fill="#F7F6F2" stroke={C3.tinta} strokeWidth={2} />
      <rect x={0} y={0} width={380} height={56} fill={C3.tinta} />
      <text x={24} y={38} fontFamily={F3.apoyo} fontWeight={700} fontSize={26} letterSpacing={3} fill={C3.naranjaC}>
        {d.n}
      </text>
      <text x={74} y={38} fontFamily={F3.apoyo} fontWeight={700} fontSize={26} letterSpacing={3} fill="#F4F2EE">
        {d.t}
      </text>
      <g opacity={1 - t * 0.45}>
        <I x={115} y={120} size={150} color={C3.tintaSuave} />
      </g>
      <Tachado cx={190} cy={195} r={110} p={t} ancho={13} />
    </g>
  );
};

export const V06: React.FC = () => (
  <AbsoluteFill>
    <Lienzo3 zoom={[1, 1.02]}>
      <PapelC />
      {FICHAS.map((d, i) => (
        <Ficha key={d.n} x={110 + i * 432} y={440} d={d} />
      ))}
    </Lienzo3>
    <TextoC n={6} ancho={1500} />
    <AcabadoC />
  </AbsoluteFill>
);
