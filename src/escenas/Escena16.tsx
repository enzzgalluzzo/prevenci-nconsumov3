import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Acabado, Lienzo, Polvo, TINTES } from "../componentes/Cine";
import { TextoEscena } from "../componentes/TarjetaTexto";
import { Trabajador } from "../componentes/Trabajador";
import { REPARTO } from "../componentes/reparto";
import { ip, PIELES, enOut } from "../componentes/utilidades";
import { E16Bolsa, E16Boquilla, E16Dispositivo, E16Fondo, E16Particulas } from "./apoyo/E16_Consultorio";

const ESC = 1.5;
const PIES = 1000;
const SX = 640; // salud
const TX = 1290; // trabajador

const ik = (a: { x: number; y: number }, b: { x: number; y: number }, L: number) => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy);
  const d = Math.min(dist, 2 * L - 1);
  const hgt = Math.sqrt(L * L - (d / 2) * (d / 2));
  const nx = dy / dist;
  const ny = -dx / dist;
  const sg = ny > 0 ? 1 : -1;
  return { x: a.x + dx / 2 + nx * hgt * sg, y: a.y + dy / 2 + ny * hgt * sg };
};

const bump = (f: number, a: number, b: number) => {
  if (f < a || f > b) return 0;
  const s = Math.sin(((f - a) / (b - a)) * Math.PI);
  return s * s;
};

export const Escena16: React.FC = () => {
  const f = useCurrentFrame();

  // mano que sostiene el alcohosensor (brazo frontal de la profesional)
  const h = 35;
  const c = -55;
  const phi = h - c;
  const rad = Math.PI / 180;
  const hombro = { x: SX + 62 * ESC, y: PIES - 266 * ESC };
  const mano = {
    x: hombro.x + ESC * (70 * Math.sin(h * rad) + 70 * Math.sin(phi * rad)),
    y: hombro.y + ESC * (70 * Math.cos(h * rad) + 70 * Math.cos(phi * rad)),
  };
  const puerto = { x: mano.x, y: mano.y - 150 };

  // empaque
  const B = { x: mano.x + 30, y: mano.y - 125 };
  const LARGO = 140;
  const rasga = 30;
  const tiemb = f >= 22 && f < rasga ? Math.sin(f * 2.4) * 2.2 : 0;
  const tRasgado = f - rasga;

  // boquilla: ángulo del eje trasero 180 -> 270 y descenso al puerto
  const ang = ip(f, [rasga + 4, rasga + 28], [180, 270], enOut);
  const bajada = ip(f, [rasga + 34, rasga + 58], [0, 1]);
  const Mfinal = { x: puerto.x, y: puerto.y - LARGO / 2 + 14 };
  const Mini = { x: B.x - 6, y: B.y };
  const Mmedio = { x: B.x - 6 + (Mfinal.x - Mini.x) * 0.0, y: B.y - 6 };
  const M = {
    x: Mini.x + (Mfinal.x - Mini.x) * bajada,
    y: Mmedio.y + (Mfinal.y - Mmedio.y) * bajada,
  };
  const d = { x: Math.cos(ang * rad), y: Math.sin(ang * rad) };
  const agarre = { x: M.x + d.x * (LARGO / 2 + 12), y: M.y + d.y * (LARGO / 2 + 12) };

  // mano libre de la profesional: sostiene la bolsa, luego la boquilla, luego se retira
  const manoBolsa = { x: B.x - 74, y: B.y + 2 };
  const reposo = { x: hombro.x + 20, y: hombro.y + 120 };
  const sigue = ip(f, [rasga + 2, rasga + 8], [0, 1]);
  let H = {
    x: manoBolsa.x + (agarre.x - manoBolsa.x) * sigue,
    y: manoBolsa.y + (agarre.y - manoBolsa.y) * sigue,
  };
  const retira = ip(f, [rasga + 62, rasga + 82], [0, 1]);
  H = { x: H.x + (reposo.x - H.x) * retira, y: H.y + (reposo.y - H.y) * retira };
  const hombroLibre = { x: SX + 40, y: hombro.y + 14 };
  // el brazo libre tiene la misma proporción que el del personaje: si el objetivo queda lejos, la mano se queda en su alcance
  const L = 105;
  const alcance = Math.hypot(H.x - hombroLibre.x, H.y - hombroLibre.y);
  if (alcance > 2 * L - 8) {
    const k = (2 * L - 8) / alcance;
    H = { x: hombroLibre.x + (H.x - hombroLibre.x) * k, y: hombroLibre.y + (H.y - hombroLibre.y) * k };
  }
  const codoLibre = ik(hombroLibre, H, L);

  // bolsa vacía que cae
  const caida = ip(f, [rasga + 4, rasga + 36], [0, 1]);
  const bolsaOp = f < rasga + 4 ? 1 : Math.max(0, 1 - caida * 1.2);

  // asentimientos del trabajador
  const nod = (bump(f, 68, 84) + bump(f, 92, 110)) * 11;
  const respira = Math.sin(f * 0.12) * 2;

  const insertada = f >= rasga + 56;
  const led = insertada ? 0.5 + 0.5 * Math.sin(f * 0.35) : 0;

  return (
    <AbsoluteFill>
      <Lienzo>
        <E16Fondo f={f} />
        <Polvo semilla="e16" x={760} y={120} ancho={700} alto={620} cantidad={16} opacidad={0.4} />

        {/* trabajador */}
        <Trabajador
          {...REPARTO.trabajador}
          x={TX}
          y={PIES + respira * 0.3}
          escala={ESC}
          mirar={-1}
          expresion="tranquilo"
          cabezaY={nod}
          luzBorde="#FFFFFF"
        />

        {/* profesional de salud */}
        <Trabajador
          {...REPARTO.salud}
          x={SX}
          y={PIES}
          escala={ESC}
          expresion="feliz"
          brazoDer={{ hombro: h, codo: c }}
          brazoIzq={{ hombro: -30, codo: 20 }}
          luzBorde="#FFFFFF"
        />

        {/* boquilla (detrás del dispositivo para que parezca encajarse) */}
        <g transform={`translate(${M.x} ${M.y}) rotate(${ang - 180})`}>
          <g transform="scale(1.4)"><E16Boquilla /></g>
        </g>

        {/* alcohosensor */}
        <g transform={`translate(${mano.x} ${mano.y}) scale(${1.0})`}>
          <E16Dispositivo />
          {insertada && <circle cx={0} cy={-40} r={22} fill={"#8FE8CB"} opacity={0.35 * led} />}
        </g>
        {/* dedos sobre el agarre */}
        <rect x={mano.x - 44} y={mano.y - 16} width={88} height={30} rx={15} fill={PIELES.clara} />
        <rect x={mano.x - 44} y={mano.y + 4} width={88} height={10} rx={5} fill="#D6AE8E" opacity={0.7} />

        {/* bolsa transparente (antes y después de rasgar) */}
        {f < rasga ? (
          <g transform={`translate(${B.x + tiemb} ${B.y})`}>
            <E16Bolsa rasgada={false} />
          </g>
        ) : (
          <g
            transform={`translate(${B.x + 70 * caida} ${B.y + 330 * caida * caida}) rotate(${70 * caida})`}
            opacity={bolsaOp}
          >
            <E16Bolsa rasgada />
          </g>
        )}
        {/* tira rasgada que sale despedida */}
        {f >= rasga && f < rasga + 22 && (
          <g
            transform={`translate(${B.x + 80 + 120 * ip(f, [rasga, rasga + 22], [0, 1], enOut)} ${B.y - 40 * ip(f, [rasga, rasga + 22], [0, 1], enOut) + 120 * Math.pow(ip(f, [rasga, rasga + 22], [0, 1]), 2)}) rotate(${150 * ip(f, [rasga, rasga + 22], [0, 1])})`}
            opacity={1 - ip(f, [rasga + 8, rasga + 22], [0, 1])}
          >
            <rect x={-12} y={-30} width={14} height={62} fill="#FFFFFF" fillOpacity={0.4} stroke="#007743" strokeOpacity={0.4} strokeWidth={2} />
          </g>
        )}
        <E16Particulas x={B.x + 76} y={B.y} t={tRasgado} />
        {f >= rasga && f < rasga + 6 && (
          <circle cx={B.x + 76} cy={B.y} r={20 + tRasgado * 8} fill="#FFFFFF" opacity={0.6 - tRasgado * 0.1} />
        )}
        {/* brazo libre con manga de bata */}
        <g>
          <polyline points={`${hombroLibre.x},${hombroLibre.y} ${codoLibre.x},${codoLibre.y} ${H.x},${H.y}`} fill="none" stroke="#C3CEC9" strokeWidth={44} strokeLinecap="round" strokeLinejoin="round" />
          <polyline points={`${hombroLibre.x},${hombroLibre.y} ${codoLibre.x},${codoLibre.y} ${H.x},${H.y}`} fill="none" stroke="#F7F9F8" strokeWidth={36} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={H.x} cy={H.y} r={21} fill={PIELES.clara} />
          <circle cx={H.x + 6} cy={H.y + 6} r={15} fill="#D6AE8E" opacity={0.45} />
        </g>
      </Lienzo>
      <Acabado tinte={TINTES.neutra} tinteOpacidad={0.1} vineta={0.25} />
      <TextoEscena n={16} />
    </AbsoluteFill>
  );
};
