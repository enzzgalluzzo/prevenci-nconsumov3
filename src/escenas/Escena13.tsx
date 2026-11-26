import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { PALETA } from "../config";
import { TextoEscena } from "../componentes/TarjetaTexto";
import { Acabado, Cielo, Desenfoque, HazLuz, Lienzo, Polvo, TINTES } from "../componentes/Cine";
import { Trabajador } from "../componentes/Trabajador";
import { REPARTO } from "../componentes/reparto";
import { clamp } from "../componentes/utilidades";
import { E13_Molino } from "./apoyo/E13_Molino";

const PISO = 740;
const ESC = 1.25;
const SEP = 290; // separación entre trabajador y supervisor

export const Escena13: React.FC = () => {
  const f = useCurrentFrame();
  const inOut = Easing.inOut(Easing.cubic);

  // posiciones locales (antes del giro). Ambos miran a la izquierda (mirar = -1).
  const camina = interpolate(f, [0, 40], [940, 770], { ...clamp, easing: Easing.out(Easing.quad) });
  const xw = f < 52 ? camina : 770 - (f - 52) * 2.6;
  const xsPath = interpolate(f, [0, 40], [1500, 770 + SEP], { ...clamp, easing: Easing.out(Easing.quad) });
  const xs = f < 40 ? xsPath : xw + SEP;
  const cf = 770 + SEP / 2;
  const sx = interpolate(f, [52, 62], [1, -1], { ...clamp, easing: inOut });

  // tropiezo y tambaleo del trabajador
  const env = interpolate(f, [12, 20, 40, 54], [0, 1, 0.7, 0.15], clamp);
  const tropiezo = interpolate(f, [16, 24, 34], [0, 14, 4], { ...clamp, easing: Easing.out(Easing.cubic) });
  const torso = tropiezo + 10 * env * Math.sin(f * 0.42);
  const pasoW = f < 52 ? f * 0.5 + 1.3 * Math.sin(f * 0.33) * env : (f - 52) * 0.3 + 26;
  const cabeza = 10 * env * Math.sin(f * 0.3 + 1);

  const hombroSup = interpolate(f, [28, 44], [8, 80], { ...clamp, easing: Easing.out(Easing.cubic) });
  const codoSup = interpolate(f, [28, 44], [8, -20], clamp);
  const supCamina = f < 40 || f >= 54;
  const pasoS = f < 40 ? f * 0.45 : (f - 54) * 0.3 + 18;

  const flotanteP = 0.5 + 0.5 * Math.sin(f * 0.2);

  return (
    <AbsoluteFill>
      <Lienzo>
        <Cielo id="e13-pared" arriba="#2F403D" abajo="#5A6F68" y2={620} />
        <Cielo id="e13-piso" arriba="#7C8A84" abajo="#4C5A55" y1={620} y2={1080} />
        {/* franja de seguridad en el piso */}
        <rect x={0} y={640} width={1920} height={10} fill={PALETA.amarillo} opacity={0.5} />

        {/* ventanal y lámparas del fondo */}
        <Desenfoque px={6}>
          <rect x={900} y={90} width={560} height={150} rx={6} fill="#A9C4D1" opacity={0.55} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={900 + i * 140} y={90} width={8} height={150} fill="#3C4C48" />
          ))}
          {[820, 1180, 1540].map((lx) => (
            <g key={lx}>
              <rect x={lx - 3} y={0} width={6} height={80} fill="#202B28" />
              <path d={`M ${lx - 60} 110 L ${lx + 60} 110 L ${lx + 36} 80 L ${lx - 36} 80 Z`} fill="#2B3835" />
              <ellipse cx={lx} cy={112} rx={50} ry={7} fill="#FFF4D6" />
            </g>
          ))}
        </Desenfoque>

        {/* máquinas del fondo, desenfocadas */}
        <Desenfoque px={5}>
          {[760, 1080, 1400, 1720].map((mx, i) => (
            <E13_Molino key={mx} id={`e13-fd${i}`} x={mx} y={628} escala={0.62} tubos={420} />
          ))}
        </Desenfoque>

        {/* luz industrial */}
        <HazLuz id="e13-luz1" x={820} y={110} anchoArriba={90} anchoAbajo={420} largo={640} inclinacion={-30} color="#FFF0C4" opacidad={0.3} />
        <HazLuz id="e13-luz2" x={1180} y={110} anchoArriba={90} anchoAbajo={420} largo={640} inclinacion={30} color="#FFF0C4" opacidad={0.26} />
        <HazLuz id="e13-luz3" x={1540} y={110} anchoArriba={90} anchoAbajo={420} largo={640} inclinacion={-20} color="#FFF0C4" opacidad={0.22} />

        {/* molino cercano */}
        <E13_Molino id="e13-pr" x={360} y={668} escala={1.2} tubos={420} />

        {/* harina en el aire */}
        <Polvo semilla="e13a" x={80} y={80} ancho={1760} alto={620} cantidad={44} opacidad={0.5} />

        {/* pareja (se voltea con un giro) */}
        <g transform={`translate(${cf} 0) scale(${sx} 1) translate(${-cf} 0)`}>
          {/* mareo: estrellitas que orbitan */}
          {f > 12 && f < 56 && (
            <g opacity={interpolate(f, [12, 18, 46, 56], [0, 0.9, 0.9, 0], clamp)}>
              {[0, 1, 2].map((i) => {
                const a = f * 0.25 + (i * Math.PI * 2) / 3;
                return (
                  <circle key={i} cx={xw + 20 + Math.cos(a) * 52} cy={PISO - 480 + Math.sin(a) * 12} r={6} fill={PALETA.amarillo} opacity={0.5 + 0.5 * flotanteP} />
                );
              })}
            </g>
          )}
          <Trabajador
            {...REPARTO.trabajador}
            x={xw}
            y={PISO}
            escala={ESC}
            mirar={-1}
            expresion="mareado"
            paso={pasoW}
            torsoGiro={torso}
            cabezaGiro={cabeza}
            brazoIzq={{ hombro: 30 + 30 * env * Math.sin(f * 0.4), codo: 10 }}
            brazoDer={{ hombro: 24 - 24 * env * Math.sin(f * 0.4 + 1), codo: 20 }}
          />
          <Trabajador
            {...REPARTO.supervisor}
            x={xs}
            y={PISO}
            escala={ESC}
            mirar={-1}
            expresion={f < 44 ? "atento" : "tranquilo"}
            paso={supCamina ? pasoS : undefined}
            brazoDer={{ hombro: hombroSup, codo: codoSup }}
            brazoIzq={{ hombro: 8, codo: 8 }}
          />
        </g>
      </Lienzo>
      <Acabado tinte={TINTES.fria} tinteOpacidad={0.14} vineta={0.45} />
      <TextoEscena n={13} />
    </AbsoluteFill>
  );
};
