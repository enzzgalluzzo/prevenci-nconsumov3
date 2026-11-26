import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Acabado, Cielo, Desenfoque, HazLuz, Lienzo, Polvo, TINTES } from "../componentes/Cine";
import { TextoEscena } from "../componentes/TarjetaTexto";
import { PALETA } from "../config";

const REPISA = 690;

/** Contorno de engranaje: n dientes, radio exterior ro e interior ri. Un diente centrado en 0 grados. */
const trazoEngranaje = (n: number, ro: number, ri: number) => {
  const paso = (Math.PI * 2) / n;
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const c = i * paso;
    const puntos: [number, number][] = [
      [c - paso * 0.32, ri],
      [c - paso * 0.17, ro],
      [c + paso * 0.17, ro],
      [c + paso * 0.32, ri],
    ];
    puntos.forEach(([ang, r]) => pts.push(`${(Math.cos(ang) * r).toFixed(1)} ${(Math.sin(ang) * r).toFixed(1)}`));
  }
  return `M ${pts.join(" L ")} Z`;
};
const G1 = trazoEngranaje(16, 205, 172);
const G2 = trazoEngranaje(8, 112, 80);

const Pastilla: React.FC<{ x: number; y: number; rot: number; c1: string; c2: string }> = ({ x, y, rot, c1, c2 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <ellipse cx={4} cy={14} rx={32} ry={8} fill="#000" opacity={0.18} />
    <rect x={-30} y={-12} width={30} height={24} rx={12} fill={c1} />
    <rect x={0} y={-12} width={30} height={24} rx={12} fill={c2} />
    <path d="M -22 -6 L 22 -6" stroke="#fff" strokeWidth={3} opacity={0.5} strokeLinecap="round" />
  </g>
);

export const Escena05: React.FC = () => {
  const f = useCurrentFrame();
  // Velocidad angular decreciente: w(f) = w0 * exp(-k f). El angulo es su integral.
  const w0 = 14; // grados por cuadro
  const k = 0.034;
  const theta = (w0 / k) * (1 - Math.exp(-k * f));
  const aGrande = theta + 8;
  const aPequeno = -2 * theta + 200 + 22.5;

  const bx = 520;
  const gx = 1210;
  const gy = 470;
  const sx = gx + 260;
  const sy = gy + 95;

  return (
    <AbsoluteFill>
      <Lienzo>
        <defs>
          <linearGradient id="e05-ambar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#F2B04A" />
            <stop offset="0.45" stopColor="#C97A17" />
            <stop offset="1" stopColor="#7A430B" />
          </linearGradient>
          <linearGradient id="e05-tapa" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="0.6" stopColor="#E9EEEC" />
            <stop offset="1" stopColor="#BFC9C5" />
          </linearGradient>
          <linearGradient id="e05-acero" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#D5DDDA" />
            <stop offset="1" stopColor="#7C8C86" />
          </linearGradient>
          <linearGradient id="e05-acero2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#E3C9A0" />
            <stop offset="1" stopColor="#97794A" />
          </linearGradient>
          <linearGradient id="e05-madera" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#B88C5D" />
            <stop offset="1" stopColor="#7E5835" />
          </linearGradient>
        </defs>
        <Cielo id="e05-pared" arriba="#CDBFA8" abajo="#A99578" y2={REPISA} />
        <Cielo id="e05-bajo" arriba="#6E563C" abajo="#3F2F20" y1={REPISA} y2={1080} />
        <Desenfoque px={10}>
          <rect x={1380} y={90} width={360} height={300} rx={14} fill="#F3E9CF" opacity={0.85} />
          <rect x={1550} y={90} width={14} height={300} fill="#B6A584" />
          <rect x={1380} y={230} width={360} height={14} fill="#B6A584" />
          <rect x={90} y={160} width={300} height={16} fill="#8A7456" />
          <rect x={120} y={80} width={60} height={80} rx={8} fill="#B5651D" opacity={0.7} />
          <rect x={200} y={96} width={50} height={64} rx={8} fill="#6E8F7B" opacity={0.7} />
          <rect x={90} y={380} width={300} height={16} fill="#8A7456" />
          <rect x={140} y={300} width={70} height={80} rx={8} fill="#D9C18F" opacity={0.7} />
        </Desenfoque>
        {/* luz lateral desde la izquierda */}
        <HazLuz id="e05-luz" x={160} y={-60} anchoArriba={200} anchoAbajo={700} largo={1100} inclinacion={650} color="#FFE7B8" opacidad={0.38} />
        {/* repisa */}
        <rect x={0} y={REPISA} width={1920} height={30} fill="url(#e05-madera)" />
        <rect x={0} y={REPISA + 30} width={1920} height={400} fill="#4B3825" />
        <rect x={0} y={REPISA} width={1920} height={5} fill="#E3C79C" opacity={0.7} />

        {/* engranajes */}
        <g>
          <ellipse cx={gx + 10} cy={REPISA + 6} rx={190} ry={13} fill="#000" opacity={0.25} />
          <g transform={`translate(${gx + 14} ${gy + 14}) rotate(${aGrande})`} opacity={0.25}>
            <path d={G1} fill="#000" />
          </g>
          <g transform={`translate(${gx} ${gy}) rotate(${aGrande})`}>
            <path d={G1} fill="url(#e05-acero)" />
            <circle r={150} fill="none" stroke="#6C7C76" strokeWidth={10} opacity={0.6} />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <circle key={i} cx={Math.cos((i * Math.PI) / 3) * 98} cy={Math.sin((i * Math.PI) / 3) * 98} r={26} fill="#4F5F59" opacity={0.85} />
            ))}
            <circle r={44} fill="#E9EFEC" />
            <circle r={18} fill="#4F5F59" />
          </g>
          <g transform={`translate(${sx + 8} ${sy + 8}) rotate(${aPequeno})`} opacity={0.25}>
            <path d={G2} fill="#000" />
          </g>
          <g transform={`translate(${sx} ${sy}) rotate(${aPequeno})`}>
            <path d={G2} fill="url(#e05-acero2)" />
            {[0, 1, 2, 3].map((i) => (
              <circle key={i} cx={Math.cos((i * Math.PI) / 2) * 50} cy={Math.sin((i * Math.PI) / 2) * 50} r={12} fill="#6B552F" opacity={0.8} />
            ))}
            <circle r={22} fill="#F2E6CF" />
            <circle r={9} fill="#6B552F" />
          </g>
        </g>

        {/* frasco */}
        <g>
          <ellipse cx={bx + 20} cy={REPISA + 4} rx={170} ry={16} fill="#000" opacity={0.3} />
          <rect x={bx - 130} y={REPISA - 400} width={260} height={400} rx={36} fill="url(#e05-ambar)" opacity={0.93} />
          <rect x={bx - 100} y={REPISA - 450} width={200} height={70} rx={20} fill="url(#e05-ambar)" />
          {/* pastillas dentro */}
          {[[-70, 30], [-20, 46], [40, 28], [80, 50], [-50, 90], [10, 100], [70, 96]].map(([px, py], i) => (
            <ellipse key={i} cx={bx + px} cy={REPISA - 160 + py} rx={24} ry={11} fill="#FFE3A8" opacity={0.5} transform={`rotate(${i * 28} ${bx + px} ${REPISA - 160 + py})`} />
          ))}
          {/* etiqueta de advertencia */}
          <rect x={bx - 130} y={REPISA - 340} width={260} height={230} fill={PALETA.amarillo} />
          <rect x={bx - 130} y={REPISA - 340} width={50} height={230} fill="#fff" opacity={0.18} />
          <path d={`M ${bx} ${REPISA - 320} L ${bx + 88} ${REPISA - 150} L ${bx - 88} ${REPISA - 150} Z`} fill="#fff" stroke="#1E1E1E" strokeWidth={12} strokeLinejoin="round" />
          <rect x={bx - 8} y={REPISA - 270} width={16} height={64} rx={8} fill="#1E1E1E" />
          <circle cx={bx} cy={REPISA - 178} r={9} fill="#1E1E1E" />
          {/* brillos */}
          <rect x={bx - 112} y={REPISA - 395} width={18} height={390} rx={9} fill="#fff" opacity={0.35} />
          <rect x={bx + 92} y={REPISA - 380} width={12} height={360} rx={6} fill="#fff" opacity={0.12} />
          {/* tapa */}
          <rect x={bx - 110} y={REPISA - 540} width={220} height={100} rx={16} fill="url(#e05-tapa)" />
          {Array.from({ length: 11 }).map((_, i) => (
            <rect key={i} x={bx - 98 + i * 19} y={REPISA - 530} width={5} height={80} rx={2.5} fill="#9FAAA6" opacity={0.6} />
          ))}
          <rect x={bx - 116} y={REPISA - 452} width={232} height={20} rx={8} fill="#CBD4D0" />
        </g>

        {/* pastillas sueltas */}
        <Pastilla x={bx + 250} y={REPISA - 14} rot={-12} c1="#FFFFFF" c2="#F2B200" />
        <Pastilla x={bx + 330} y={REPISA - 4} rot={22} c1="#FFFFFF" c2="#E8E2D0" />
        <ellipse cx={bx + 420} cy={REPISA - 12} rx={22} ry={13} fill="#F6F1E3" />
        <Polvo semilla="e05" x={100} y={80} ancho={1700} alto={600} cantidad={22} color="#FFF0CC" opacidad={0.5} />
      </Lienzo>
      <Acabado tinte={TINTES.calida} tinteOpacidad={0.2} vineta={0.45} />
      <TextoEscena n={5} />
    </AbsoluteFill>
  );
};
