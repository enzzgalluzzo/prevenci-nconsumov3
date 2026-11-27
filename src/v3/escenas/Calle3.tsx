import React from "react";
import { interpolate } from "remotion";
import { clamp, enInOut } from "../../componentes/utilidades";
import { Persona } from "../base/Persona";
import { FachadaMolino, Polvo3 } from "../base/Escenario";
import { C3 } from "../base/paleta";

/**
 * Calle frente a la planta (escenas 1 y 2). El operario sale de la acera de la planta y cruza hacia
 * la cámara con un bulto al hombro; los carros vienen por el carril cercano desde la derecha.
 *  - riesgo (escena 1, noche, contraluz): bajo efectos se echa el bulto al hombro DERECHO de la
 *    pantalla, justo del lado por donde viene el carro; el bulto le tapa la vista y cruza sin mirar.
 *  - sobrio (escena 2, de día): lleva el bulto en el otro hombro, se detiene en el borde, mira a la
 *    derecha, deja pasar el carro y después cruza.
 */
export const PISO_LEJOS = 600; // borde de la acera de la planta
export const CARRIL = 820; // línea de las ruedas del carril cercano

const R = Math.PI / 180;

/** Carro de lado, mirando a la izquierda. Origen: centro entre ruedas, a nivel del piso. */
export const Carro3: React.FC<{ x: number; y: number; escala?: number; noche?: boolean; giro: number }> = ({ x, y, escala = 1, noche, giro }) => {
  const cuerpo = noche ? "#0B0B0C" : "#5C7FA0";
  const vidrio = noche ? "#151618" : "#C9DCE8";
  const rueda = (rx: number) => (
    <g transform={`translate(${rx},-36)`}>
      <circle r={38} fill="#141516" />
      <circle r={19} fill={noche ? "#1E1F21" : "#9AA3A8"} />
      <line x1={-15 * Math.cos(giro * R)} y1={-15 * Math.sin(giro * R)} x2={15 * Math.cos(giro * R)} y2={15 * Math.sin(giro * R)} stroke="#6E777C" strokeWidth={5} />
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${escala})`}>
      {noche && (
        <>
          <defs>
            <linearGradient id="c3-faro" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0" stopColor="#FFF1C9" stopOpacity={0.75} />
              <stop offset="1" stopColor="#FFF1C9" stopOpacity={0} />
            </linearGradient>
          </defs>
          <polygon points="-236,-86 -900,-190 -900,30 -236,-56" fill="url(#c3-faro)" />
        </>
      )}
      <path d="M -240,-50 L -240,-96 Q -236,-118 -200,-124 L -120,-132 L -70,-196 Q -60,-206 -40,-206 L 110,-206 Q 134,-206 146,-190 L 196,-132 L 232,-124 Q 252,-118 252,-96 L 252,-50 Z" fill={cuerpo} />
      {!noche && <path d="M -240,-80 L 252,-80 L 252,-66 L -240,-66 Z" fill="#4E6E8C" />}
      <path d="M -104,-136 L -60,-192 L 20,-192 L 20,-136 Z" fill={vidrio} />
      <path d="M 36,-136 L 36,-192 L 104,-192 Q 120,-192 128,-180 L 166,-136 Z" fill={vidrio} />
      <rect x={-246} y={-100} width={22} height={18} rx={4} fill={noche ? "#FFF1C9" : "#F6E7B8"} />
      <rect x={236} y={-104} width={16} height={18} rx={3} fill="#C24B3A" />
      {rueda(-150)}
      {rueda(150)}
    </g>
  );
};

/** Fondo: cielo, fachada de la planta, aceras y calle. */
export const FondoCalle: React.FC<{ noche: boolean; id: string }> = ({ noche, id }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-cielo`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={noche ? "#0C1220" : "#8FBBE3"} />
        <stop offset="1" stopColor={noche ? "#3A2E30" : "#DCE9F2"} />
      </linearGradient>
      <radialGradient id={`${id}-farol`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#FFD9A0" stopOpacity={0.9} />
        <stop offset="1" stopColor="#FFD9A0" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={1920} height={PISO_LEJOS} fill={`url(#${id}-cielo)`} />
    <FachadaMolino x={150} base={PISO_LEJOS - 8} escala={0.64} modo={noche ? "noche" : "dia"} semilla={id} />
    <rect x={850} y={PISO_LEJOS - 120} width={1070} height={112} fill={noche ? "#131213" : "#D9D2C2"} />
    {/* poste de luz */}
    <rect x={1500} y={260} width={10} height={PISO_LEJOS - 260} fill={noche ? C3.sombraB : "#8E9295"} />
    <path d="M 1505,262 Q 1505,240 1470,240 L 1440,240" fill="none" stroke={noche ? C3.sombraB : "#8E9295"} strokeWidth={8} />
    {noche && <circle cx={1440} cy={250} r={110} fill={`url(#${id}-farol)`} />}
    {/* acera lejana */}
    <rect y={PISO_LEJOS - 8} width={1920} height={34} fill={noche ? "#1C1A19" : "#C9C2B4"} />
    <rect y={PISO_LEJOS + 22} width={1920} height={6} fill={noche ? "#2A2724" : "#A9A296"} />
    {/* calle */}
    <rect y={PISO_LEJOS + 28} width={1920} height={CARRIL - PISO_LEJOS + 40} fill={noche ? "#141416" : "#5E6265"} />
    {Array.from({ length: 9 }).map((_, i) => (
      <rect key={i} x={40 + i * 230} y={724} width={130} height={8} fill={noche ? "#4A4640" : "#E9E3D2"} opacity={0.8} />
    ))}
    {/* acera cercana */}
    <rect y={CARRIL + 68} width={1920} height={1080 - CARRIL - 68} fill={noche ? "#191817" : "#C9C2B4"} />
    <rect y={CARRIL + 68} width={1920} height={8} fill={noche ? "#2A2724" : "#DDD7CB"} />
  </g>
);

/** Bulto visto de punta sobre un hombro (vista de frente). lado 1 = hombro derecho de la pantalla. */
const BultoPunta: React.FC<{ lado: 1 | -1; silueta?: string; borde?: string; oscila: number }> = ({ lado, silueta, borde, oscila }) => (
  <g transform={`translate(${lado * 86},-566) rotate(${lado * (8 + oscila)})`}>
    <rect x={-74} y={-66} width={148} height={132} rx={22} fill={silueta ?? C3.bulto} stroke={borde} strokeWidth={borde ? 5 : 0} />
    {silueta && <rect x={-74} y={-14} width={148} height={22} fill="#2B2420" />}
    {!silueta && (
      <>
        <rect x={-70} y={26} width={140} height={36} rx={14} fill={C3.bultoSombra} />
        <rect x={-70} y={-14} width={140} height={22} fill={C3.franjaBulto} opacity={0.85} />
        <path d="M -40,-62 Q 0,-76 40,-62" fill="none" stroke={C3.bultoSombra} strokeWidth={4} />
      </>
    )}
  </g>
);

/** Operario de frente con bulto al hombro, caminando hacia la cámara. */
export const OperarioBulto: React.FC<{
  t: number;
  x: number;
  y: number;
  escala: number;
  lado: 1 | -1;
  camina: boolean;
  vaiven?: number;
  mirar?: number;
  silueta?: { color: string; borde: string };
}> = ({ t, x, y, escala, lado, camina, vaiven = 0, mirar = 0, silueta }) => {
  const s = camina ? Math.sin(t * 0.32) : 0;
  const rebote = camina ? Math.abs(Math.cos(t * 0.32)) * 6 : 0;
  const sube: [number, number] = [130, -98];
  const libre: [number, number] = [10 + s * 6, 14];
  return (
    <g transform={`translate(0,${-rebote})`}>
      <Persona
        x={x}
        y={y}
        escala={escala}
        vista="frente"
        brazoCerca={lado === 1 ? sube : libre}
        brazoLejos={lado === -1 ? sube : libre}
        piernaCerca={[4 + s * 5, -Math.max(0, s) * 14]}
        piernaLejos={[4 - s * 5, -Math.max(0, -s) * 14]}
        inclinar={vaiven}
        cabeza={vaiven * 0.6 + lado * 6}
        mirar={mirar}
        expresion={silueta ? "neutra" : "seria"}
        silueta={silueta ? { color: silueta.color, borde: silueta.borde, ladoLuz: 1, grosor: 4 } : undefined}
        delante={<BultoPunta lado={lado} silueta={silueta?.color} borde={silueta?.borde} oscila={camina ? Math.sin(t * 0.3) * 3 : 0} />}
      />
    </g>
  );
};

export const ip3 = (t: number, a: number[], b: number[]) => interpolate(t, a, b, { ...clamp, easing: enInOut });

export { Polvo3 };
