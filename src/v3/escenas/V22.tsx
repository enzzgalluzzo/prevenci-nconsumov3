import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { clamp, enInOut } from "../../componentes/utilidades";
import { Lienzo3 } from "../base/Escenario";
import { AcabadoC, PapelC } from "../base/Iso";
import { formatear } from "../base/Texto";
import { ESCENAS } from "../../config";
import { C3, F3 } from "../base/paleta";

/** 22 (C · cierre, 4 s): logo de Molino de Oriente y el código de la política (acorde en f30). */
export const V22: React.FC = () => {
  const f = useCurrentFrame();
  const e = ESCENAS.find((s) => s.n === 22)!;
  const ease = { ...clamp, easing: enInOut };
  const logo = interpolate(f, [0, 20], [0, 1], ease);
  const linea = interpolate(f, [16, 40], [0, 1], ease);
  const txt = interpolate(f, [26, 40], [0, 1], ease);
  return (
    <AbsoluteFill>
      <Lienzo3 zoom={[1, 1.02]}>
        <PapelC />
      </Lienzo3>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
        <div style={{ opacity: logo, transform: `translateY(${(1 - logo) * 16}px)`, background: "#FFFFFF", padding: "26px 44px", border: `1px solid ${C3.reticula}` }}>
          <Img src={staticFile("logo_full.png")} style={{ height: 210 }} />
        </div>
        <div style={{ width: 520 * linea, height: 4, background: C3.naranjaC, margin: "56px 0 40px" }} />
        <div style={{ opacity: txt, fontFamily: F3.titulo, fontWeight: 700, fontSize: 56, color: C3.tinta, letterSpacing: -0.5 }}>{formatear(e.texto)}</div>
      </AbsoluteFill>
      <AcabadoC />
    </AbsoluteFill>
  );
};
