import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { Acabado, TINTES } from "../componentes/Cine";
import { TextoEscena } from "../componentes/TarjetaTexto";
import { clamp } from "../componentes/utilidades";
import { Calle as Bodega, CONGELA } from "./apoyo/E01_Calle";

/** Escena 1 (0-5 s): bajo efectos, cruza la calle frente a la planta con el bulto en el hombro equivocado; no ve el carro y todo se congela antes del golpe. */
export const Escena01: React.FC = () => {
  const f = useCurrentFrame();
  const t = Math.min(f, CONGELA); // después del cuadro 126 todo queda detenido

  // visión doble: la copia oscila en horizontal
  const dx = 11 + 9 * Math.sin(t * 0.12) * (0.5 + 0.5 * (t / CONGELA)) + 6 * (t / CONGELA);
  const dy = 2 + 2 * Math.sin(t * 0.09);
  // desenfoque con vaivén suave
  const blur = 2.5 + 0.5 * Math.sin(t * 0.1);
  // congelado: gris en 8 cuadros + zoom de impacto
  const gris = interpolate(f, [CONGELA, CONGELA + 8], [0, 1], clamp);
  const zoom = interpolate(f, [CONGELA, CONGELA + 14], [1, 1.04], { ...clamp, easing: Easing.out(Easing.cubic) });
  const sacudida = f >= CONGELA && f < CONGELA + 6 ? (random(`s${f}`) - 0.5) * 10 : 0;
  const deriva = Math.sin(t * 0.05) * 6; // cámara en mano, mareada

  return (
    <AbsoluteFill style={{ background: "#0D1826" }}>
      <AbsoluteFill
        style={{
          filter: `blur(${blur}px) grayscale(${gris})`,
          transform: `translate(${deriva + sacudida}px, ${sacudida * 0.6}px) scale(${zoom * 1.015})`,
          transformOrigin: "55% 50%",
        }}
      >
        <Bodega t={t} luz="fria" riesgo />
        <AbsoluteFill style={{ opacity: 0.5, transform: `translate(${dx}px, ${dy}px)` }}>
          <Bodega t={t} luz="fria" riesgo />
        </AbsoluteFill>
      </AbsoluteFill>
      <Acabado tinte={TINTES.fria} tinteOpacidad={0.34 * (1 - gris)} vineta={0.5 + 0.1 * gris} />
      <TextoEscena n={1} />
    </AbsoluteFill>
  );
};
