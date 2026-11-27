import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { clamp } from "../../componentes/utilidades";
import { Acabado3, Lienzo3 } from "../base/Escenario";
import { FranjasCine, TextoB } from "../base/Texto";
import { C3 } from "../base/paleta";
import { Carro3, CARRIL, FondoCalle, ip3, OperarioBulto, Polvo3 } from "./Calle3";

/**
 * 1 (B · contraluz, 5 s): madrugada frente a la planta. Bajo efectos, el operario se echó el bulto
 * al hombro del lado por donde vienen los carros: el bulto le tapa la vista. Cruza la calle sin
 * mirar mientras un carro se acerca con las luces encendidas. Ve doble. Todo se congela justo
 * antes del golpe (f126). Texto en f60.
 */
export const CONGELA_01 = 126;

const Contenido: React.FC<{ t: number }> = ({ t }) => {
  const y = ip3(t, [0, CONGELA_01], [612, 830]);
  const escala = ip3(t, [0, CONGELA_01], [0.45, 0.68]);
  const x = ip3(t, [0, CONGELA_01], [800, 860]);
  const vaiven = 6 * Math.sin(t * 0.21) + 3 * Math.sin(t * 0.47);
  const cx = interpolate(t, [34, CONGELA_01], [2700, 1330], clamp);
  const sil = { color: C3.sombraB, borde: C3.ambarClaro };
  return (
    <>
      <FondoCalle noche id="v01" />
      <Polvo3 semilla="v01" x={900} y={300} ancho={900} alto={500} n={50} color="#FFE2B5" op={0.4} />
      <OperarioBulto t={t} x={x} y={y} escala={escala} lado={1} camina vaiven={vaiven} silueta={sil} />
      <Carro3 x={cx} y={CARRIL + 20} escala={1.5} noche giro={-(2700 - cx) * 0.6} />
    </>
  );
};

export const V01: React.FC<{ sinTexto?: boolean }> = ({ sinTexto }) => {
  const f = useCurrentFrame();
  const t = Math.min(f, CONGELA_01);
  const gris = interpolate(f, [CONGELA_01, CONGELA_01 + 8], [0, 1], clamp);
  const golpe = interpolate(f, [CONGELA_01, CONGELA_01 + 3, CONGELA_01 + 14], [0, 1, 0], clamp);
  const sacudida = f >= CONGELA_01 && f < CONGELA_01 + 6 ? (random(`v01s${f}`) - 0.5) * 12 : 0;
  // visión doble y desenfoque con vaivén
  const dx = 12 + 10 * Math.sin(t * 0.12) * (0.5 + 0.5 * (t / CONGELA_01));
  const blur = f >= CONGELA_01 ? 0.6 : 1.6 + 0.8 * Math.sin(t * 0.1);
  const deriva = Math.sin(t * 0.05) * 6;
  return (
    <AbsoluteFill style={{ background: C3.noche }}>
      <AbsoluteFill
        style={{
          filter: `grayscale(${gris}) contrast(${1 + gris * 0.15}) blur(${blur}px)`,
          transform: `translate(${deriva + sacudida}px, ${sacudida * 0.6}px) scale(${1 + golpe * 0.025})`,
        }}
      >
        <Lienzo3 zoom={[1.02, 1.08]} centro={[900, 640]}>
          <Contenido t={t} />
        </Lienzo3>
        <AbsoluteFill style={{ opacity: f >= CONGELA_01 ? 0 : 0.38, transform: `translate(${dx}px, 3px)` }}>
          <Lienzo3 zoom={[1.02, 1.08]} centro={[900, 640]}>
            <Contenido t={t} />
          </Lienzo3>
        </AbsoluteFill>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#FFF4E0", opacity: golpe * 0.35 }} />
      <Acabado3 vineta={0.6} />
      <FranjasCine />
      {!sinTexto && <TextoB n={1} />}
    </AbsoluteFill>
  );
};
