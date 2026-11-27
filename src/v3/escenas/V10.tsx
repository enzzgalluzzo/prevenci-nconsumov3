import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp } from "../../componentes/utilidades";
import { Acabado3, Polvo3 } from "../base/Escenario";
import { TarjetaV3 } from "../base/Texto";
import { C3 } from "../base/paleta";

/** 10 (B · tarjeta oscura, 3 s): "Incumplir esta política es falta grave", con un haz de luz que barre. */
export const V10: React.FC = () => {
  const f = useCurrentFrame();
  const barrido = interpolate(f, [0, 90], [-400, 2300], clamp);
  return (
    <AbsoluteFill style={{ background: "#121113" }}>
      <TarjetaV3 n={10} modo="oscuro" tamano={108} ancho={1300}>
        <AbsoluteFill>
          <svg width={1920} height={1080}>
            <defs>
              <linearGradient id="v10-haz" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor={C3.ambar} stopOpacity={0} />
                <stop offset="0.5" stopColor={C3.ambar} stopOpacity={0.16} />
                <stop offset="1" stopColor={C3.ambar} stopOpacity={0} />
              </linearGradient>
            </defs>
            <polygon points={`${barrido},0 ${barrido + 420},0 ${barrido + 120},1080 ${barrido - 300},1080`} fill="url(#v10-haz)" />
            <rect x={0} y={1000} width={1920} height={2} fill="#2A2724" />
            <rect x={0} y={80} width={1920} height={2} fill="#2A2724" />
            <Polvo3 semilla="v10" x={0} y={80} ancho={1920} alto={920} n={50} op={0.35} />
          </svg>
        </AbsoluteFill>
      </TarjetaV3>
      <Acabado3 vineta={0.6} />
    </AbsoluteFill>
  );
};
