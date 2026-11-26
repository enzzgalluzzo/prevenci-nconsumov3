import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Acabado, Cielo, Desenfoque, HazLuz, Lienzo, Polvo, TINTES } from "../componentes/Cine";
import { TextoEscena } from "../componentes/TarjetaTexto";
import { REPARTO } from "../componentes/reparto";
import { Trabajador } from "../componentes/Trabajador";
import { clamp } from "../componentes/utilidades";
import { PALETA } from "../config";

const ip = (f: number, a: number[], b: number[], easing = Easing.inOut(Easing.cubic)) =>
  interpolate(f, a, b, { ...clamp, easing });

// Posición del trabajador
const WX = 960;
const WY = 1010;
const WE = 1.5;
// Centro del logo del pecho en coordenadas de escena (hombroY = -278)
const LOGO_X = WX + -26 * WE;
const LOGO_Y = WY + (-278 + 40) * WE;

/** Cigarrillo pequeño sostenido entre los dedos (sin encender, extremo blanco). */
const CigarroMano: React.FC<{ rot: number; opacidad: number }> = ({ rot, opacidad }) => (
  <g opacity={opacidad} transform={`rotate(${rot}) translate(2 -2) scale(1.35)`}>
    <rect x={-6} y={-4.5} width={50} height={9} rx={3} fill="#FAFAF8" stroke="#6B7770" strokeWidth={1.5} />
    <rect x={-6} y={-4.5} width={18} height={9} rx={3} fill="#EE8A2E" />
    <rect x={30} y={-4.5} width={14} height={9} rx={3} fill="#E4E6E4" />
    <rect x={-6} y={0} width={50} height={4.5} rx={2} fill="#000" opacity={0.08} />
  </g>
);

const Fachada: React.FC = () => (
  <g>
    <rect x={0} y={150} width={1920} height={520} fill="#B8B2A4" />
    <rect x={0} y={150} width={1920} height={40} fill="#8E8878" />
    {/* paneles verticales */}
    {Array.from({ length: 16 }).map((_, i) => (
      <rect key={i} x={i * 130} y={190} width={4} height={480} fill="#9C9686" opacity={0.7} />
    ))}
    {/* franja verde de la planta */}
    <rect x={0} y={560} width={1920} height={36} fill={PALETA.verdeMedio} />
    {/* ventanas altas */}
    {[140, 340, 1360, 1560, 1730].map((x) => (
      <g key={x}>
        <rect x={x} y={230} width={130} height={110} rx={6} fill="#6E8F9E" />
        <rect x={x} y={230} width={130} height={36} rx={6} fill="#A9C4CF" opacity={0.7} />
      </g>
    ))}
    {/* portón */}
    <rect x={1100} y={400} width={230} height={260} fill="#7C8588" />
    {Array.from({ length: 9 }).map((_, i) => (
      <rect key={i} x={1100} y={406 + i * 28} width={230} height={4} fill="#5E6669" />
    ))}
    {/* panel blanco con logo */}
    <rect x={560} y={230} width={520} height={250} rx={14} fill="#FFFFFF" />
    <rect x={560} y={230} width={520} height={250} rx={14} fill="none" stroke="#D9DEDB" strokeWidth={6} />
    <image href={staticFile("logo_full.png")} x={600} y={250} width={440} height={210} preserveAspectRatio="xMidYMid meet" />
    {/* puerta */}
    <rect x={380} y={430} width={110} height={230} fill="#4C5558" />
    <rect x={392} y={444} width={86} height={110} fill="#8FB1BF" opacity={0.7} />
  </g>
);

const Arbol: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-14} y={-200} width={28} height={200} fill="#6B4A32" />
    <circle cx={0} cy={-270} r={120} fill="#3E8A55" />
    <circle cx={-70} cy={-220} r={80} fill="#357A4B" />
    <circle cx={70} cy={-230} r={86} fill="#4A9A62" />
  </g>
);

/** Escena 9: con uniforme, tampoco se fuma afuera. */
export const Escena09: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Brazo derecho: reposo -> pecho (saca) -> adelante (muestra) -> pausa -> bolsillo (guarda) -> reposo
  const hombro = ip(f, [0, 15, 38, 52, 84, 100, 116], [8, 8, 12, 34, 34, 12, 8]);
  const codo = ip(f, [0, 15, 38, 52, 84, 100, 116], [8, 8, 150, 118, 118, 150, 8]);
  // cigarrillo: visible mientras la mano está lejos del bolsillo
  const cigOp = ip(f, [30, 38, 92, 100], [0, 1, 1, 0]);
  const cigRot = -(-hombro + codo) - 40; // contrarrotación para mantenerlo inclinado hacia arriba

  // cabeza y expresión
  const baja = ip(f, [54, 66, 96, 108], [0, 1, 1, 0]);
  const cabezaGiro = baja * 14;
  const mirada: [number, number] = [baja * -0.35, baja * 1];
  const expresion = f < 30 ? "neutral" : f < 62 ? "duda" : f < 108 ? "feliz" : "tranquilo";

  // anillo de luz del logo
  const anillo = ip(f, [56, 68, 98, 112], [0, 1, 1, 0]);
  const pulso = 1 + Math.sin(f * 0.25) * 0.12;

  // check verde (cuadro 78)
  const sc = spring({ frame: f - 78, fps, config: { damping: 9, stiffness: 170 } });
  const checkOp = f < 78 ? 0 : ip(f, [78, 84, 106, 118], [0, 1, 1, 0]);
  const trazo = ip(f, [80, 92], [0, 1], Easing.out(Easing.cubic));

  const resp = Math.sin(f * 0.09) * 2;

  return (
    <AbsoluteFill>
      <Lienzo>
        <Cielo id="e09-cielo" arriba="#7FBFE8" abajo="#DCEFF5" y2={520} />
        <Desenfoque px={5}>
          <Arbol x={150} y={700} s={1.2} />
          <Arbol x={1760} y={690} s={1.1} />
          <Arbol x={1450} y={700} s={0.8} />
          <Fachada />
        </Desenfoque>
        {/* andén, bordillo y calle */}
        <Cielo id="e09-anden" arriba="#C9C5BB" abajo="#9A978D" y1={660} y2={900} />
        <rect x={0} y={900} width={1920} height={22} fill="#7C7A72" />
        <Cielo id="e09-calle" arriba="#5C6064" abajo="#34383B" y1={922} y2={1080} />
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={i} x1={i * 200 - 40} y1={720} x2={i * 200 - 100} y2={900} stroke="#8F8C82" strokeWidth={3} opacity={0.35} />
        ))}
        <HazLuz id="e09-sol" x={1500} y={0} anchoArriba={200} anchoAbajo={620} largo={900} inclinacion={-520} color="#FFF6D8" opacidad={0.28} />
        <Polvo semilla="e09" x={300} y={100} ancho={1400} alto={600} cantidad={20} opacidad={0.4} />

        {/* trabajador */}
        <Trabajador
          {...REPARTO.trabajador}
          casco={null}
          x={WX}
          y={WY}
          escala={WE}
          expresion={expresion}
          cabezaGiro={cabezaGiro}
          cabezaY={resp * 0.4}
          mirada={mirada}
          brazoDer={{ hombro, codo }}
          objetoMano={<CigarroMano rot={cigRot} opacidad={cigOp} />}
        />

        {/* anillo de luz sobre el logo del pecho */}
        <g opacity={anillo} style={{ mixBlendMode: "screen" }}>
          <circle cx={LOGO_X} cy={LOGO_Y} r={62 * pulso} fill="#8FE8CB" opacity={0.18} />
          <circle cx={LOGO_X} cy={LOGO_Y} r={42 * pulso} fill="none" stroke="#8FE8CB" strokeWidth={5} opacity={0.9} />
          <circle cx={LOGO_X} cy={LOGO_Y} r={56 * pulso} fill="none" stroke="#FFFFFF" strokeWidth={2} opacity={0.5} />
        </g>

        {/* destello / check verde de acierto */}
        <g opacity={checkOp} transform={`translate(1330 330) scale(${sc})`}>
          <circle r={70} fill="#03BB83" />
          <circle r={70} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.6} />
          <path d="M -30 2 L -8 26 L 34 -22" stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray={120} strokeDashoffset={120 * (1 - trazo)} />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <line key={a} x1={0} y1={-92 - (1 - sc) * 10} x2={0} y2={-112} stroke="#F2B200" strokeWidth={6} strokeLinecap="round" transform={`rotate(${a})`} />
          ))}
        </g>
      </Lienzo>
      <Acabado tinte={TINTES.neutra} tinteOpacidad={0.2} />
      <TextoEscena n={9} />
    </AbsoluteFill>
  );
};
