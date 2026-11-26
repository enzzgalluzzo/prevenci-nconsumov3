import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { PALETA } from "../config";
import { TextoEscena } from "../componentes/TarjetaTexto";
import { Acabado, Cielo, Desenfoque, HazLuz, Lienzo, Polvo, TINTES } from "../componentes/Cine";
import { Montacargas } from "../componentes/Montacargas";
import { Bulto, TorreBultos } from "../componentes/TorreBultos";
import { Trabajador } from "../componentes/Trabajador";
import { clamp } from "../componentes/utilidades";
import { REPARTO } from "../componentes/reparto";

const PISO = 720;

const Botiquin: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={2} rx={80} ry={10} fill="#000" opacity={0.3} />
    <path d="M -28 -88 Q -28 -108 0 -108 Q 28 -108 28 -88" fill="none" stroke="#B9C6C1" strokeWidth={8} />
    <rect x={-70} y={-90} width={140} height={90} rx={12} fill="#F4F6F5" />
    <rect x={20} y={-90} width={50} height={90} rx={12} fill="#D5DCD9" />
    <rect x={-70} y={-90} width={140} height={14} rx={7} fill="#DCE3E0" />
    <rect x={-12} y={-76} width={24} height={60} rx={4} fill={PALETA.acento} transform="translate(-14 0)" />
    <rect x={-44} y={-58} width={60} height={24} rx={4} fill={PALETA.acento} transform="translate(0 0)" />
    <rect x={-70} y={-48} width={140} height={5} fill="#FFFFFF" opacity={0.0} />
  </g>
);

const Cono: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={2} rx={62} ry={9} fill="#000" opacity={0.3} />
    <rect x={-52} y={-12} width={104} height={14} rx={4} fill="#E56F1B" />
    <path d="M -34 -12 L -14 -150 Q 0 -160 14 -150 L 34 -12 Z" fill="#F47C20" />
    <path d="M 8 -12 L 14 -150 Q 4 -158 4 -158 L 34 -12 Z" fill="#D4660F" opacity={0.7} />
    <path d="M -26 -58 L 26 -58 L 22 -86 L -22 -86 Z" fill="#FFFFFF" />
    <path d="M -17 -108 L 17 -108 L 14 -130 L -14 -130 Z" fill="#FFFFFF" />
  </g>
);

/** Nube de harina: círculos que crecen y se disipan. */
const Nube: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => {
  if (t < 0) return null;
  const k = Math.min(1, t / 50);
  return (
    <g opacity={(1 - k) * 0.85}>
      {[
        [-50, 0, 40],
        [-10, -20, 52],
        [40, -4, 44],
        [75, 6, 30],
        [-85, 8, 28],
      ].map(([dx, dy, r], i) => (
        <circle key={i} cx={x + dx * (1 + k * 1.2)} cy={y + dy - k * 60 * (1 + i * 0.1)} r={r * (0.7 + k * 1.3)} fill="#F5EFE0" />
      ))}
    </g>
  );
};

export const Escena14: React.FC = () => {
  const f = useCurrentFrame();

  // bulto que cae (0–12) con pequeño rebote
  const caida = interpolate(f, [0, 12], [-300, 0], { ...clamp, easing: Easing.in(Easing.quad) });
  const rebote = f > 12 ? -Math.abs(Math.sin((f - 12) * 0.5)) * 14 * Math.exp(-(f - 12) * 0.2) : 0;
  const bx = 925;
  const byFinal = PISO - 22;
  const rotCae = interpolate(f, [0, 12, 20], [-25, 12, 8], clamp);

  // baliza giratoria
  const ang = f * 7;
  const pulsoBal = 0.6 + 0.4 * Math.cos((ang * Math.PI) / 180);

  const paso = f * 0.28;

  return (
    <AbsoluteFill>
      <Lienzo>
        <Cielo id="e14-pared" arriba="#1F2A33" abajo="#3A4650" y2={620} />
        <Cielo id="e14-piso" arriba="#4A4F52" abajo="#2A2E30" y1={620} y2={1080} />

        {/* fondo desenfocado: estantes y compañeros que se acercan */}
        <Desenfoque px={6}>
          {[220, 520, 1500, 1800].map((x) => (
            <TorreBultos key={x} x={x} y={630} escala={0.62} filas={7} columnas={2} />
          ))}
          <rect x={700} y={250} width={600} height={14} fill="#5A646C" />
          <rect x={700} y={400} width={600} height={14} fill="#5A646C" />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <Bulto x={750 + i * 110} y={235} ancho={96} alto={44} />
              <Bulto x={750 + i * 110} y={385} ancho={96} alto={44} />
            </g>
          ))}
          <Trabajador {...REPARTO.companera} x={1420 - f * 0.5} y={640} escala={0.5} mirar={-1} paso={paso} expresion="preocupado" luzBorde={null} />
          <Trabajador {...REPARTO.operador} x={1500 - f * 0.5} y={645} escala={0.48} mirar={-1} paso={paso + 1.5} expresion="atento" luzBorde={null} />
        </Desenfoque>

        {/* luz tenue de la bodega */}
        <HazLuz id="e14-luz" x={1000} y={0} anchoArriba={120} anchoAbajo={560} largo={760} inclinacion={40} color="#FFE6B0" opacidad={0.22} />
        <Polvo semilla="e14" x={200} y={100} ancho={1500} alto={600} cantidad={28} opacidad={0.3} />

        {/* montacargas detenido y vacío */}
        <Montacargas x={430} y={PISO + 10} escala={1.05} operario={false} />

        {/* baliza ámbar giratoria sobre el techo del montacargas */}
        <g transform={`translate(${430 - 60 * 1.05} ${PISO + 10 - 392 * 1.05})`}>
          <g style={{ mixBlendMode: "screen" }}>
            <g transform={`rotate(${ang})`}>
              <path d="M 0 0 L 520 -90 L 520 90 Z" fill="#FFB347" opacity={0.17} />
            </g>
            <g transform={`rotate(${ang + 180})`}>
              <path d="M 0 0 L 520 -90 L 520 90 Z" fill="#FFB347" opacity={0.17} />
            </g>
            <circle r={90} fill="#FFB347" opacity={0.14 * pulsoBal} />
          </g>
          <rect x={-18} y={-4} width={36} height={12} rx={4} fill="#2E3634" />
          <path d="M -16 -4 Q -16 -34 0 -34 Q 16 -34 16 -4 Z" fill="#F29A2E" />
          <path d="M -9 -8 Q -9 -26 0 -28" stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.6} strokeLinecap="round" />
          <circle r={14} cy={-18} fill="#FFD27A" opacity={0.6 * pulsoBal} />
        </g>

        {/* bultos caídos amontonados */}
        <g>
          <ellipse cx={1180} cy={PISO + 6} rx={260} ry={22} fill="#000" opacity={0.26} />
          <Bulto x={1010} y={PISO - 20} rot={-4} />
          <Bulto x={1120} y={PISO - 14} rot={12} ancho={106} />
          <Bulto x={1215} y={PISO - 22} rot={-10} />
          <Bulto x={1330} y={PISO - 16} rot={6} ancho={104} />
          <Bulto x={1080} y={PISO - 66} rot={-18} ancho={104} />
          <Bulto x={1180} y={PISO - 72} rot={22} />
          <Bulto x={1290} y={PISO - 66} rot={-30} ancho={100} />
          <Bulto x={1140} y={PISO - 118} rot={34} ancho={100} />
          <Bulto x={1405} y={PISO - 10} rot={74} ancho={96} alto={46} />
        </g>

        {/* bulto que cae */}
        <g transform={`translate(0 ${caida + rebote})`}>
          <Bulto x={bx} y={byFinal} rot={rotCae} />
        </g>
        <Nube x={bx} y={PISO - 40} t={f - 12} />

        {/* botiquín y cono de seguridad */}
        <Botiquin x={1640} y={PISO + 40} />
        <Cono x={1540} y={PISO + 40} />
      </Lienzo>
      <Acabado tinte={TINTES.fria} tinteOpacidad={0.2} vineta={0.55} />
      <TextoEscena n={14} />
    </AbsoluteFill>
  );
};
