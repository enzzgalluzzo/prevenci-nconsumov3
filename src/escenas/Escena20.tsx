import React from "react";
import { AbsoluteFill, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FaHeart } from "react-icons/fa";
import { Acabado, Cielo, Lienzo } from "../componentes/Cine";
import { TextoEscena } from "../componentes/TarjetaTexto";
import { Trabajador } from "../componentes/Trabajador";
import { REPARTO } from "../componentes/reparto";
import { ip, oscurecer } from "../componentes/utilidades";
import { FUENTES, PALETA } from "../config";

// Geometría del camino
const AX = 600; // salida del avatar
const AY = 400;
const BX = 940; // punto de ramificación
const EPS = { x: 1450, y: 250 };
const ARL = { x: 1450, y: 590 };
const ENT = 1290; // x de entrada a las tarjetas

type P = [number, number];
const bez = (p0: P, p1: P, p2: P, p3: P, t: number): P => {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
};
const RAMA_A: [P, P, P, P] = [[BX, AY], [1090, AY], [1120, EPS.y], [ENT, EPS.y]];
const RAMA_B: [P, P, P, P] = [[BX, AY], [1090, AY], [1120, ARL.y], [ENT, ARL.y]];
const dRama = (r: [P, P, P, P]) => `M ${r[0][0]} ${r[0][1]} C ${r[1][0]} ${r[1][1]}, ${r[2][0]} ${r[2][1]}, ${r[3][0]} ${r[3][1]}`;

const Tarjeta: React.FC<{ cx: number; cy: number; encendida: number; pulso: number; children: React.ReactNode; etiqueta: string; id: string }> = ({
  cx,
  cy,
  encendida,
  pulso,
  children,
  etiqueta,
  id,
}) => {
  const w = 320;
  const h = 290;
  const esc = 1 + pulso * 0.07;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${esc})`}>
      <circle r={210} fill={`url(#${id}-glow)`} opacity={encendida} />
      <defs>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor={PALETA.acento} stopOpacity={0.55} />
          <stop offset="1" stopColor={PALETA.acento} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-w / 2} y={-h / 2 + 12} width={w} height={h} rx={34} fill={oscurecer(PALETA.verdePalido, 0.18)} opacity={0.8} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill={PALETA.blanco} stroke={encendida > 0.5 ? PALETA.acento : PALETA.gris} strokeWidth={encendida > 0.5 ? 10 : 6} />
      <g opacity={0.45 + 0.55 * encendida}>{children}</g>
      <text
        x={0}
        y={h / 2 - 34}
        textAnchor="middle"
        fontFamily={FUENTES.titulo}
        fontWeight={700}
        fontSize={84}
        fill={encendida > 0.5 ? PALETA.verdeMedio : PALETA.textoSecundario}
      >
        {etiqueta}
      </text>
    </g>
  );
};

export const Escena20: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const av = spring({ frame: f - 2, fps, config: { damping: 16, stiffness: 90 } });
  const prog = ip(f, [14, 54], [0, 1]); // avance global de la luz

  // tramos: tronco 0..0.35, ramas 0.35..1
  const tr = Math.min(1, prog / 0.35);
  const rr = Math.max(0, Math.min(1, (prog - 0.35) / 0.65));
  const troncoLen = BX - AX;

  const ignA = ip(f, [46, 56], [0, 1]);
  const ignB = ip(f, [52, 62], [0, 1]);
  const pulso = (t0: number) => {
    const t = f - t0;
    return t < 0 ? 0 : Math.max(0, Math.sin(Math.min(1, t / 16) * Math.PI)) + 0.15 * Math.sin(f * 0.1);
  };

  const headTronco: P = [AX + troncoLen * tr, AY];
  const headA = bez(...RAMA_A, rr);
  const headB = bez(...RAMA_B, rr);

  const respira = Math.sin(f * 0.07);

  return (
    <AbsoluteFill>
      <Lienzo>
        <Cielo id="e20-fondo" arriba="#F3FAF6" abajo="#CFE8DB" />
        {/* formas suaves */}
        <circle cx={260} cy={160} r={300} fill={PALETA.menta} opacity={0.22} />
        <circle cx={1700} cy={880} r={340} fill={PALETA.acento} opacity={0.12} />
        <circle cx={1040} cy={-40} r={240} fill={PALETA.menta} opacity={0.18} />
        <path d="M 0 760 Q 480 640 960 720 T 1920 660 L 1920 1080 L 0 1080 Z" fill={PALETA.verdePalido} opacity={0.9} />

        {/* camino base */}
        <g fill="none" strokeLinecap="round">
          <path d={`M ${AX} ${AY} L ${BX} ${AY}`} stroke={PALETA.menta} strokeWidth={14} opacity={0.55} />
          <path d={dRama(RAMA_A)} stroke={PALETA.menta} strokeWidth={14} opacity={0.55} />
          <path d={dRama(RAMA_B)} stroke={PALETA.menta} strokeWidth={14} opacity={0.55} />
          {/* luz que recorre la línea */}
          <path d={`M ${AX} ${AY} L ${BX} ${AY}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - tr} stroke={PALETA.acento} strokeWidth={14} />
          <path d={dRama(RAMA_A)} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - rr} stroke={PALETA.acento} strokeWidth={14} />
          <path d={dRama(RAMA_B)} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - rr} stroke={PALETA.acento} strokeWidth={14} />
        </g>
        {/* nodo de ramificación */}
        <circle cx={BX} cy={AY} r={20} fill={PALETA.blanco} stroke={PALETA.acento} strokeWidth={8} opacity={ip(f, [26, 32], [0, 1])} />

        {/* puntos brillantes en las cabezas de luz */}
        {[
          { p: headTronco, o: prog > 0 && prog < 0.36 ? 1 : 0 },
          { p: headA, o: rr > 0 && rr < 1 ? 1 : 0 },
          { p: headB, o: rr > 0 && rr < 1 ? 1 : 0 },
        ].map((d, i) => (
          <g key={i} opacity={d.o} style={{ mixBlendMode: "normal" }}>
            <circle cx={d.p[0]} cy={d.p[1]} r={34} fill={PALETA.acento} opacity={0.25} />
            <circle cx={d.p[0]} cy={d.p[1]} r={20} fill={PALETA.menta} opacity={0.8} />
            <circle cx={d.p[0]} cy={d.p[1]} r={9} fill="#FFFFFF" />
          </g>
        ))}
        {/* chispas a lo largo del camino */}
        {Array.from({ length: 10 }).map((_, i) => {
          const t = ((f * 0.012 + random(`e20s${i}`)) % 1);
          const p: P = t < 0.35 ? [AX + troncoLen * (t / 0.35), AY] : bez(...(i % 2 ? RAMA_A : RAMA_B), (t - 0.35) / 0.65);
          const visible = prog > 0.5 ? 1 : 0;
          return <circle key={i} cx={p[0]} cy={p[1]} r={4} fill="#FFFFFF" opacity={visible * 0.8 * ip(f, [50, 60], [0, 1])} />;
        })}

        {/* avatar del trabajador */}
        <g transform={`translate(${AX - 240} ${AY}) scale(${av})`}>
          <defs>
            <clipPath id="e20-avatar">
              <circle cx={0} cy={0} r={200} />
            </clipPath>
            <linearGradient id="e20-av-fondo" x1="0" y1="-200" x2="0" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#FFF4D6" />
              <stop offset="1" stopColor={PALETA.menta} />
            </linearGradient>
          </defs>
          <circle r={216} fill="#000" opacity={0.1} transform="translate(0 12)" />
          <circle r={214} fill={PALETA.blanco} />
          <circle r={200} fill="url(#e20-av-fondo)" />
          <g clipPath="url(#e20-avatar)">
            <Trabajador
              {...REPARTO.trabajador}
              casco={null}
              x={0}
              y={470 + respira * 2}
              escala={1.55}
              expresion="tranquilo"
              sombraPiso={false}
              cabezaGiro={3 + respira}
              luzBorde="#FFFFFF"
            />
          </g>
          <circle r={200} fill="none" stroke={PALETA.acento} strokeWidth={10} />
        </g>

        {/* íconos */}
        <Tarjeta cx={EPS.x} cy={EPS.y} encendida={ignA} pulso={pulso(46)} etiqueta="EPS" id="e20-eps">
          {/* escudo con corazón */}
          <path d="M 0 -112 L 82 -84 L 82 -10 Q 82 42 0 80 Q -82 42 -82 -10 L -82 -84 Z" transform="translate(0 -22) scale(0.9)" fill={PALETA.acento} stroke={PALETA.menta} strokeWidth={8} strokeLinejoin="round" />
          <FaHeart x={-34} y={-98} size={68} color="#FFFFFF" />
        </Tarjeta>
        <Tarjeta cx={ARL.x} cy={ARL.y} encendida={ignB} pulso={pulso(52)} etiqueta="ARL" id="e20-arl">
          {/* casco con cruz */}
          <g transform="translate(0 -24)">
            <path d="M -88 30 Q -92 -70 0 -80 Q 92 -70 88 30 Z" fill={PALETA.amarillo} />
            <path d="M 18 -78 Q 90 -66 88 30 L 40 30 Z" fill={oscurecer(PALETA.amarillo, 0.14)} />
            <rect x={-112} y={24} width={224} height={22} rx={11} fill={oscurecer(PALETA.amarillo, 0.1)} />
            <rect x={-10} y={-84} width={20} height={106} rx={8} fill={oscurecer(PALETA.amarillo, 0.06)} />
            <circle cx={0} cy={-8} r={30} fill="#FFFFFF" />
            <path d="M -8 -26 L 8 -26 L 8 -16 L 18 -16 L 18 0 L 8 0 L 8 10 L -8 10 L -8 0 L -18 0 L -18 -16 L -8 -16 Z" fill={PALETA.acento} transform="translate(0 0)" />
          </g>
        </Tarjeta>
      </Lienzo>
      <Acabado tinteOpacidad={0} vineta={0.18} />
      <TextoEscena n={20} />
    </AbsoluteFill>
  );
};
