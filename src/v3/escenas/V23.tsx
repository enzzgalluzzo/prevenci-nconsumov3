import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { clamp, enInOut } from "../../componentes/utilidades";
import { Persona } from "../base/Persona";
import { Acabado3, Lienzo3 } from "../base/Escenario";
import { FranjasCine, TextoB } from "../base/Texto";

/**
 * 23 (B · contraluz nocturno, 5 s): los hijos esperan al papá, que no llega. El reloj va de las 6 a
 * las 10 de la noche (tic-tac en f12). Fases: A de pie en la ventana (0–55), B sentados junto al
 * celular que no suena (55–105), C la niña dormida en el sofá con su dibujo (105–150).
 * Por la ventana solo se ven, lejos y desenfocadas, las luces de la calle.
 */
const S = "#0A0A0C";
const BORDE = "#9FB6D0";

const Reloj: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => {
  const am = (h / 12) * 360;
  const mm = (h % 1) * 360;
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r={62} fill="#16181D" stroke={BORDE} strokeWidth={4} />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1={0} y1={-50} x2={0} y2={-42} stroke={BORDE} strokeWidth={3} transform={`rotate(${i * 30})`} />
      ))}
      <line x1={0} y1={0} x2={0} y2={-32} stroke="#DDE6F0" strokeWidth={6} strokeLinecap="round" transform={`rotate(${am})`} />
      <line x1={0} y1={0} x2={0} y2={-46} stroke="#DDE6F0" strokeWidth={4} strokeLinecap="round" transform={`rotate(${mm})`} />
    </g>
  );
};

export const V23: React.FC = () => {
  const f = useCurrentFrame();
  const piso = 880;
  const hora = interpolate(f, [0, 149], [6, 10], clamp);
  const noche = interpolate(f, [0, 149], [0, 1], clamp);
  const fa = interpolate(f, [48, 58], [1, 0], clamp);
  const fb = Math.min(interpolate(f, [50, 60], [0, 1], clamp), interpolate(f, [100, 110], [1, 0], clamp));
  const fc = interpolate(f, [102, 112], [0, 1], clamp);
  const sil = (b = BORDE) => ({ color: S, borde: b, grosor: 3 });
  return (
    <AbsoluteFill style={{ background: "#08090C" }}>
      <Lienzo3 zoom={[1, 1.06]} centro={[960, 600]}>
        <defs>
          <linearGradient id="v23-cielo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={noche > 0.5 ? "#0B1220" : "#2A3550"} />
            <stop offset="1" stopColor="#3B3240" />
          </linearGradient>
          <filter id="v23-bokeh">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>
        <rect width={1920} height={1080} fill="#121419" />
        {/* ventana */}
        <rect x={1060} y={150} width={680} height={520} fill="url(#v23-cielo)" />
        <rect x={1060} y={150} width={680} height={520} fill="#000" opacity={noche * 0.4} />
        <g filter="url(#v23-bokeh)">
          {Array.from({ length: 16 }).map((_, i) => (
            <circle key={i} cx={1090 + random(`v23x${i}`) * 620} cy={470 + random(`v23y${i}`) * 170} r={8 + random(`v23r${i}`) * 16} fill={i % 3 ? "#F2B36A" : "#F7E3B0"} opacity={0.35 + 0.4 * random(`v23o${i}`)} />
          ))}
        </g>
        <rect x={1394} y={150} width={12} height={520} fill="#0E0F13" />
        <rect x={1060} y={150} width={680} height={520} fill="none" stroke="#0E0F13" strokeWidth={18} />
        <polygon points="1060,670 1740,670 1500,880 700,880" fill="#9FB6D0" opacity={0.06} />
        <Reloj x={330} y={260} h={hora} />
        <rect y={piso} width={1920} height={1080 - piso} fill="#0C0D10" />
        {/* sofá */}
        <path d={`M 360,${piso} L 360,${piso - 210} Q 360,${piso - 250} 400,${piso - 250} L 900,${piso - 250} Q 940,${piso - 250} 940,${piso - 210} L 940,${piso} Z`} fill={S} />
        <rect x={330} y={piso - 150} width={640} height={110} rx={20} fill={S} />
        <rect x={938} y={piso - 210} width={3} height={170} fill={BORDE} opacity={0.6} />
        {/* mesita con el celular */}
        <rect x={1000} y={piso - 170} width={150} height={14} fill={S} />
        <rect x={1060} y={piso - 156} width={14} height={156} fill={S} />
        <rect x={1050} y={piso - 182} width={46} height={12} rx={3} fill="#1E2229" />
        <rect x={1054} y={piso - 180} width={38} height={8} fill="#2C3440" opacity={fb > 0 ? 0.6 + 0.4 * Math.sin(f * 0.1) : 0.3} />

        {/* A: de pie en la ventana */}
        <g opacity={fa}>
          <Persona x={1220} y={piso} escala={0.88} nino vista="perfil" ropa="civil" pelo="cola" brazoCerca={[30, 60]} cabeza={-6} silueta={sil()} />
          <Persona x={1330} y={piso} escala={0.98} nino vista="perfil" ropa="civil" pelo="corto" brazoCerca={[10, 20]} cabeza={-4} silueta={sil()} />
        </g>
        {/* B: sentados, mirando el celular */}
        <g opacity={fb}>
          <Persona x={760} y={piso + 26} escala={1.05} nino ropa="civil" pelo="cola" piernaCerca={[86, -84]} piernaLejos={[82, -80]} anclar={false} brazoCerca={[30, 50]} cabeza={18} silueta={sil()} />
          <Persona x={880} y={piso + 43} escala={1.15} nino ropa="civil" pelo="corto" piernaCerca={[86, -84]} piernaLejos={[82, -80]} anclar={false} brazoCerca={[30, 50]} cabeza={22} silueta={sil()} />
        </g>
        {/* C: la niña dormida en el sofá, el niño cabecea */}
        <g opacity={fc}>
          <g transform={`rotate(-90 640 ${piso - 160})`}>
            <Persona x={640} y={piso - 160 + 330} escala={1.05} nino ropa="civil" pelo="cola" brazoCerca={[160, 20]} piernaCerca={[50, -90]} piernaLejos={[40, -80]} anclar={false} ojos={0} silueta={sil()} />
          </g>
          <rect x={600} y={piso - 180} width={60} height={44} fill="#C9D6E4" opacity={0.5} transform={`rotate(-8 630 ${piso - 158})`} />
          <Persona x={880} y={piso + 43} escala={1.15} nino ropa="civil" pelo="corto" piernaCerca={[86, -84]} piernaLejos={[82, -80]} anclar={false} brazoCerca={[24, 40]} inclinar={8} cabeza={interpolate(f, [110, 150], [20, 36], { ...clamp, easing: enInOut })} silueta={sil()} />
        </g>
      </Lienzo3>
      <Acabado3 vineta={0.65} color="4,6,10" />
      <FranjasCine />
      <TextoB n={23} />
    </AbsoluteFill>
  );
};
