import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Lienzo3 } from "../base/Escenario";
import { AcabadoC, Caja, MolinoIso, PapelC, Piso, useP, vistaIso } from "../base/Iso";
import { TarjetaV3 } from "../base/Texto";
import { C3 } from "../base/paleta";

/** 3 (C · tarjeta, 3 s): "En Molino de Oriente está prohibido:" con la planta en plano isométrico, a la derecha. */
export const V03: React.FC = () => {
  const f = useCurrentFrame();
  const v = vistaIso(1420, 500, 32);
  const p = useP(0, 30);
  return (
    <AbsoluteFill>
      <TarjetaV3 n={3} modo="claro" tamano={100} ancho={980}>
        <Lienzo3 zoom={[1, 1.03]} centro={[1400, 600]}>
          <PapelC />
          <g opacity={0.25 + 0.75 * p} transform={`translate(0,${(1 - p) * 30})`}>
            <Caja v={v} x={0} y={0} z={-0.35} w={13} d={9} h={0.35} arriba="#F7F6F2" izq="#D9D6CE" der="#C9C5BB" />
            <Piso v={v} x={0.6} y={5.4} w={11.8} d={1} fill="#F0C86A" op={0.35} />
            {[1.2, 4.6, 8.0].map((mx, i) => (
              <g key={mx} opacity={Math.min(1, Math.max(0, (f - 6 - i * 5) / 10))}>
                <MolinoIso v={v} x={mx} y={1.2} />
              </g>
            ))}
            <Caja v={v} x={10.4} y={6.8} w={2.2} d={1.6} h={1.4} arriba="#F3EDE0" izq="#E7DFCC" der="#D6CCB7" />
          </g>
          <rect x={0} y={0} width={1920} height={1080} fill={C3.papel} opacity={0.55} />
        </Lienzo3>
      </TarjetaV3>
      <AcabadoC />
    </AbsoluteFill>
  );
};
