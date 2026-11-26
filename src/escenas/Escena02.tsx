import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { Acabado, TINTES } from "../componentes/Cine";
import { TextoEscena } from "../componentes/TarjetaTexto";
import { clamp } from "../componentes/utilidades";
import { Calle as Bodega, CONGELA } from "./apoyo/E01_Calle";
import { IconoRebobinar, LineasVHS } from "./apoyo/E02_Rebobinado";

const REBOBINADO = 24; // cuadros de rebobinado

/** Escena 2 (5-10 s): rebobinado de la escena 1 y la misma bodega con luz cálida y maniobra precisa. */
export const Escena02: React.FC = () => {
  const f = useCurrentFrame();

  // ---- rebobinado: la escena 1 corre hacia atrás, rápido ----
  const tRev = CONGELA - f * 4.2;
  const enRebobinado = f < REBOBINADO + 8;
  const vhs = interpolate(f, [REBOBINADO - 4, REBOBINADO + 6], [1, 0], clamp);
  const gris = interpolate(f, [0, 6, REBOBINADO - 2, REBOBINADO + 6], [1, 0.85, 0.85, 0], clamp);
  const desenfoque = interpolate(f, [0, 8, REBOBINADO, REBOBINADO + 8], [2.5, 0.8, 0.8, 0], clamp);
  const dobles = interpolate(f, [0, 8], [0.5, 0], clamp);
  const tiron = f < REBOBINADO + 4 ? (random(`j${f}`) - 0.5) * 22 * vhs : 0;
  const tinteRev = interpolate(f, [0, REBOBINADO + 6], [0, 1], clamp);

  // ---- bodega cálida ----
  const tCal = Math.max(0, f - REBOBINADO);
  const calOp = interpolate(f, [REBOBINADO - 3, REBOBINADO + 5], [0, 1], clamp);
  const flash = interpolate(f, [REBOBINADO - 1, REBOBINADO + 1, REBOBINADO + 12], [0, 0.55, 0], clamp);
  const empuje = interpolate(f, [REBOBINADO, 150], [1.0, 1.035], { ...clamp, easing: Easing.out(Easing.quad) });

  return (
    <AbsoluteFill style={{ background: "#0D1826" }}>
      {f >= REBOBINADO - 6 && (
        <AbsoluteFill style={{ opacity: calOp, transform: `scale(${empuje})`, transformOrigin: "60% 55%" }}>
          <Bodega t={tCal} luz="calida" riesgo={false} />
        </AbsoluteFill>
      )}

      {enRebobinado && (
        <AbsoluteFill style={{ opacity: interpolate(f, [REBOBINADO - 2, REBOBINADO + 6], [1, 0], clamp) }}>
          <AbsoluteFill
            style={{
              filter: `grayscale(${gris}) contrast(1.15) blur(${desenfoque}px)`,
              transform: `translateX(${tiron}px)`,
            }}
          >
            <Bodega t={tRev} luz="fria" riesgo />
            <AbsoluteFill style={{ opacity: dobles, transform: "translate(18px, 2px)" }}>
              <Bodega t={tRev} luz="fria" riesgo />
            </AbsoluteFill>
          </AbsoluteFill>
          <Acabado tinte={TINTES.fria} tinteOpacidad={0.3 * tinteRev} vineta={0.55} />
          <LineasVHS f={f} intensidad={vhs} />
          <IconoRebobinar opacidad={(f % 8 < 6 ? 1 : 0.35) * vhs} />
        </AbsoluteFill>
      )}

      {/* chispazo de luz al llegar a la escena cálida */}
      <AbsoluteFill style={{ background: "#FFF4DC", opacity: flash, pointerEvents: "none" }} />

      <Acabado tinte={TINTES.calida} tinteOpacidad={0.28 * calOp} vineta={0.4} />
      <TextoEscena n={2} />
    </AbsoluteFill>
  );
};
