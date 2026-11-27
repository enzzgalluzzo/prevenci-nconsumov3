import React from "react";
import { AbsoluteFill } from "remotion";
import { Lienzo3 } from "../base/Escenario";
import { AcabadoC, PapelC, useP } from "../base/Iso";
import { TarjetaV3 } from "../base/Texto";
import { C3, F3 } from "../base/paleta";

/** 11 (C · tarjeta, 3 s): "¿Cuándo se hacen las pruebas?" con el índice de los cuatro casos a la derecha. */
const CASOS = ["Aleatoria", "Por sospecha razonable", "Después de un incidente", "Al ingresar"];

const Item: React.FC<{ i: number; t: string }> = ({ i, t }) => {
  const p = useP(14 + i * 7, 14);
  const y = 330 + i * 120;
  return (
    <g opacity={p} transform={`translate(${(1 - p) * 30},0)`}>
      <line x1={1180} y1={y + 40} x2={1780} y2={y + 40} stroke={C3.reticula} strokeWidth={2} />
      <text x={1180} y={y} fontFamily={F3.apoyo} fontWeight={700} fontSize={30} fill={C3.naranjaC} letterSpacing={2}>
        {`0${i + 1}`}
      </text>
      <text x={1250} y={y} fontFamily={F3.apoyo} fontSize={36} fill={C3.tinta}>
        {t}
      </text>
    </g>
  );
};

export const V11: React.FC = () => {
  const p = useP(6, 20);
  return (
    <AbsoluteFill>
      <TarjetaV3 n={11} modo="claro" tamano={100} ancho={880}>
        <Lienzo3 zoom={[1, 1.02]}>
          <PapelC />
          <rect x={1120} y={250} width={4} height={480 * p} fill={C3.tinta} />
          {CASOS.map((t, i) => (
            <Item key={t} i={i} t={t} />
          ))}
        </Lienzo3>
      </TarjetaV3>
      <AcabadoC />
    </AbsoluteFill>
  );
};
