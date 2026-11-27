import React from "react";
import { AbsoluteFill, Freeze, interpolate, useCurrentFrame } from "remotion";
import { clamp } from "../../componentes/utilidades";
import { Acabado3, Lienzo3, SombraPiso } from "../base/Escenario";
import { TextoA } from "../base/Texto";
import { CONGELA_01, V01 } from "./V01";
import { Carro3, CARRIL, FondoCalle, ip3, OperarioBulto } from "./Calle3";

/**
 * 2 (A · editorial, 5 s): la escena 1 se rebobina (0–24) y vuelve a pasar, ahora sobrio y de día:
 * el bulto va en el otro hombro, el operario se detiene en el borde de la acera, mira hacia los
 * carros, deja pasar el carro y después cruza. Texto en f30.
 */
const REBOBINA = 24;

export const V02: React.FC = () => {
  const f = useCurrentFrame();
  if (f < REBOBINA) {
    const cuadro = Math.round(interpolate(f, [0, REBOBINA - 1], [CONGELA_01, 0], clamp));
    const lineas = 0.5 + 0.5 * Math.sin(f * 2.3);
    return (
      <AbsoluteFill style={{ filter: `blur(${1 + lineas}px) saturate(0.6)` }}>
        <Freeze frame={cuadro}>
          <V01 sinTexto />
        </Freeze>
        <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(255,255,255,0.07) 0 2px, rgba(0,0,0,0) 2px 7px)", transform: `translateY(${(f * 37) % 7}px)` }} />
        <AbsoluteFill style={{ background: "#FFF8EC", opacity: interpolate(f, [REBOBINA - 5, REBOBINA - 1], [0, 0.9], clamp) }} />
      </AbsoluteFill>
    );
  }
  const t = f - REBOBINA; // 0..126
  // 0–22 llega al borde · 22–78 espera y mira (el carro pasa 30–76) · 80–126 cruza
  const y = ip3(t, [0, 22, 80, 126], [606, 628, 628, 800]);
  const escala = ip3(t, [0, 22, 80, 126], [0.45, 0.48, 0.48, 0.66]);
  const camina = t < 22 || t > 80;
  const mirar = ip3(t, [24, 32, 72, 80], [0, 1, 1, 0]);
  const cx = interpolate(t, [28, 78], [2600, -900], clamp);
  const entrada = interpolate(f, [REBOBINA, REBOBINA + 8], [1, 0], clamp);
  return (
    <AbsoluteFill>
      <Lienzo3 zoom={[1.06, 1.0]} centro={[900, 640]}>
        <FondoCalle noche={false} id="v02" />
        <SombraPiso x={820} y={y} ancho={60 * escala * 1.4} op={0.12} />
        <OperarioBulto t={t} x={820} y={y} escala={escala} lado={-1} camina={camina} mirar={mirar} />
        <Carro3 x={cx} y={CARRIL + 20} escala={1.5} giro={-(2600 - cx) * 0.6} />
      </Lienzo3>
      <Acabado3 vineta={0.28} />
      <AbsoluteFill style={{ background: "#FFF8EC", opacity: entrada * 0.9 }} />
      <TextoA n={2} />
    </AbsoluteFill>
  );
};
