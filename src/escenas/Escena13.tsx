import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { PALETA } from "../config";
import { TextoEscena } from "../componentes/TarjetaTexto";
import { Acabado, Cielo, Desenfoque, HazLuz, Lienzo, Polvo, TINTES } from "../componentes/Cine";
import { Trabajador } from "../componentes/Trabajador";
import { REPARTO } from "../componentes/reparto";
import { clamp } from "../componentes/utilidades";
import { MolinoRodillos } from "./apoyo/MolinoRodillos";

const PISO = 740;
const ESC = 1.25;
const MX = 560; // molino cercano
const BOCA = { x: MX, y: PISO - 270 * ESC }; // boca de los rodillos

/**
 * Escena 13 (4 s): sospecha razonable. Un operario mareado, frente al molino en marcha,
 * acerca la mano a la boca de los rodillos sin darse cuenta. El supervisor llega a tiempo,
 * le pone la mano en el hombro y lo retira de la máquina.
 */
export const Escena13: React.FC = () => {
  const f = useCurrentFrame();
  const sale = Easing.out(Easing.cubic);

  // mareo del operario
  const env = interpolate(f, [0, 10, 60, 80], [0.6, 1, 1, 0.2], clamp);
  const vaiven = 7 * env * Math.sin(f * 0.25);
  // la mano se acerca sola a los rodillos y se detiene cuando llega el supervisor
  const alcance = interpolate(f, [6, 52], [12, 76], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const retira = interpolate(f, [58, 74], [0, 1], { ...clamp, easing: sale });
  const hombroMano = alcance * (1 - retira) + 10 * retira;
  const xw = 880 + 50 * retira;

  // supervisor: entra caminando por la derecha y pone la mano en el hombro
  const xs = interpolate(f, [8, 50], [1720, 1180], { ...clamp, easing: sale }) + 50 * retira;
  const brazoSup = interpolate(f, [44, 56], [10, 80], { ...clamp, easing: sale });
  const supCamina = f > 8 && f < 50;

  // aviso: halo amarillo en la boca del molino mientras la mano se acerca
  const peligro = interpolate(f, [24, 40, 58, 68], [0, 1, 1, 0], clamp);
  const pulso = 0.5 + 0.5 * Math.sin(f * 0.6);

  return (
    <AbsoluteFill>
      <Lienzo>
        <Cielo id="e13-pared" arriba="#3A4744" abajo="#66776F" y2={620} />
        <Cielo id="e13-piso" arriba="#8A958F" abajo="#55615C" y1={620} y2={1080} />
        <rect x={0} y={636} width={1920} height={10} fill={PALETA.amarillo} opacity={0.5} />

        {/* ventanal, lámparas y tubería del techo */}
        <Desenfoque px={6}>
          <rect x={980} y={90} width={560} height={150} rx={6} fill="#A9C4D1" opacity={0.5} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={980 + i * 140} y={90} width={8} height={150} fill="#3C4C48" />
          ))}
          <rect x={0} y={40} width={1920} height={26} fill="#AEB7BB" opacity={0.7} />
          {[880, 1240, 1600].map((lx) => (
            <g key={lx}>
              <rect x={lx - 3} y={0} width={6} height={80} fill="#202B28" />
              <path d={`M ${lx - 60} 110 L ${lx + 60} 110 L ${lx + 36} 80 L ${lx - 36} 80 Z`} fill="#2B3835" />
              <ellipse cx={lx} cy={112} rx={50} ry={7} fill="#FFF4D6" />
            </g>
          ))}
        </Desenfoque>

        {/* línea de molinos del fondo, como en la planta */}
        <Desenfoque px={4}>
          {[1000, 1300, 1600, 1900].map((mx, i) => (
            <MolinoRodillos key={mx} id={`e13-fd${i}`} x={mx} y={630} escala={0.62} t={f + i * 7} />
          ))}
        </Desenfoque>

        <HazLuz id="e13-luz1" x={880} y={110} anchoArriba={90} anchoAbajo={420} largo={640} inclinacion={-30} color="#FFF0C4" opacidad={0.3} />
        <HazLuz id="e13-luz2" x={1240} y={110} anchoArriba={90} anchoAbajo={420} largo={640} inclinacion={30} color="#FFF0C4" opacidad={0.24} />

        {/* molino cercano, en marcha */}
        <MolinoRodillos id="e13-pr" x={MX} y={PISO} escala={ESC} t={f} />
        <g opacity={peligro}>
          <circle cx={BOCA.x} cy={BOCA.y} r={92 + 14 * pulso} fill={PALETA.amarillo} opacity={0.18} />
          <circle cx={BOCA.x} cy={BOCA.y} r={92 + 14 * pulso} fill="none" stroke={PALETA.amarillo} strokeWidth={7} opacity={0.85} />
        </g>

        <Polvo semilla="e13a" x={80} y={80} ancho={1760} alto={620} cantidad={44} opacidad={0.5} />

        {/* operario mareado: la mano va hacia los rodillos */}
        <Trabajador
          {...REPARTO.trabajador}
          x={xw}
          y={PISO}
          escala={ESC}
          mirar={-1}
          expresion={f < 56 ? "mareado" : f < 76 ? "sorpresa" : "preocupado"}
          torsoGiro={vaiven + 6 * (1 - retira)}
          cabezaGiro={vaiven * 0.7}
          brazoDer={{ hombro: hombroMano, codo: 6 }}
          brazoIzq={{ hombro: 10 + 8 * env * Math.sin(f * 0.3), codo: 10 }}
        />
        {/* supervisor */}
        <Trabajador
          {...REPARTO.supervisor}
          x={xs}
          y={PISO}
          escala={ESC}
          mirar={-1}
          expresion={f < 60 ? "atento" : "tranquilo"}
          paso={supCamina ? f * 0.5 : undefined}
          brazoDer={{ hombro: brazoSup, codo: -20 * (brazoSup / 80) }}
        />
      </Lienzo>
      <Acabado tinte={TINTES.fria} tinteOpacidad={0.14} vineta={0.45} />
      <TextoEscena n={13} />
    </AbsoluteFill>
  );
};
