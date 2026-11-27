import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { clamp, enInOut, enOut } from "../../componentes/utilidades";
import { caminata, Persona } from "../base/Persona";
import { Acabado3, Bulto, Lienzo3, NaveB, Pila, Polvo3 } from "../base/Escenario";
import { FranjasCine, TextoB } from "../base/Texto";
import { C3 } from "../base/paleta";

/**
 * 14 (B · contraluz, 4 s): después de un incidente. Un bulto cae de la estiba (0–12, golpe en f12)
 * y levanta polvo; el operario retrocede. Llega el supervisor con la planilla de reporte.
 */
const S = C3.sombraB;

const Planilla: React.FC = () => (
  <g transform="translate(6,-30) rotate(-12)">
    <rect x={-22} y={-30} width={44} height={60} fill={S} />
    <rect x={-8} y={-36} width={16} height={8} fill={S} />
  </g>
);

export const V14: React.FC = () => {
  const f = useCurrentFrame();
  const piso = 880;
  // caída del bulto
  const caida = interpolate(f, [0, 12], [0, 1], { ...clamp, easing: (t) => t * t });
  const rebote = f > 12 ? Math.abs(Math.sin((f - 12) * 0.5)) * 14 * interpolate(f, [12, 24], [1, 0], clamp) : 0;
  const by = interpolate(caida, [0, 1], [piso - 30 - 6 * 58 - 29, piso - 26]) - rebote;
  const bx = interpolate(caida, [0, 1], [1390, 1280]);
  const brot = interpolate(caida, [0, 1], [0, 38]);
  // polvo del impacto
  const nube = interpolate(f, [12, 50], [0, 1], { ...clamp, easing: enOut });
  // operario retrocede
  const ox = interpolate(f, [12, 34], [1080, 940], { ...clamp, easing: enInOut });
  const sobresalto = interpolate(f, [12, 18, 40], [0, -12, -4], clamp);
  const pasoO = f > 12 && f < 34 ? caminata(f, 22, 0.7) : null;
  // supervisor
  const sx = interpolate(f, [36, 96], [-120, 560], { ...clamp, easing: enInOut });
  const camina = f > 36 && f < 96 ? caminata(f - 36, 30) : null;
  return (
    <AbsoluteFill style={{ background: C3.noche }}>
      <Lienzo3 zoom={[1, 1.05]} centro={[1000, 640]}>
        <NaveB id="v14" piso={piso} vx={380} vw={720} vh={560} />
        <Polvo3 semilla="v14" x={100} y={120} ancho={1600} alto={700} n={90} inclinacion={0.3} />
        <Pila x={1320} base={piso} filas={6} silueta={S} borde={C3.ambar} />
        <Bulto x={bx} y={by} rot={brot} silueta={S} />
        {/* nube de harina */}
        <g opacity={(1 - nube) * 0.9}>
          {Array.from({ length: 18 }).map((_, i) => {
            const a = random(`v14a${i}`) * Math.PI;
            const d = 40 + random(`v14d${i}`) * 160;
            return <circle key={i} cx={1280 + Math.cos(a) * d * nube * (i % 2 ? 1 : -1)} cy={piso - 20 - Math.sin(a) * d * nube * 0.6} r={18 + nube * 40 * random(`v14r${i}`)} fill="#F7E3C2" opacity={0.25} />;
          })}
        </g>
        <Persona
          x={ox}
          y={piso}
          escala={1.08}
          {...(pasoO ?? {})}
          brazoCerca={[10 - sobresalto, 24 - sobresalto]}
          brazoLejos={[6, 20]}
          inclinar={sobresalto}
          cabeza={-6}
          silueta={{ color: S, borde: C3.ambarClaro }}
        />
        <Persona x={sx} y={piso} escala={1.1} ropa="civil" {...(camina ?? {})} brazoCerca={[24, 70]} enManoCerca={<Planilla />} silueta={{ color: S, borde: C3.ambarClaro, ladoLuz: -1 }} />
      </Lienzo3>
      <AbsoluteFill style={{ background: "#FFF1DC", opacity: interpolate(f, [12, 14, 22], [0, 0.2, 0], clamp) }} />
      <Acabado3 vineta={0.6} />
      <FranjasCine />
      <TextoB n={14} />
    </AbsoluteFill>
  );
};
