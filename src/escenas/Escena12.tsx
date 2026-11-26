import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { PALETA } from "../config";
import { TextoEscena } from "../componentes/TarjetaTexto";
import { Acabado, Cielo, Desenfoque, HazLuz, Lienzo, Polvo, TINTES } from "../componentes/Cine";
import { clamp, oscurecer } from "../componentes/utilidades";

const COLORES = [PALETA.blanco, PALETA.amarillo, PALETA.acento, PALETA.menta, PALETA.gris];
const COLS = 4;
const X0 = 708;
const Y0 = 285;
const DX = 175;
const DY = 150;
const slotPos = (s: number) => ({ x: X0 + (s % COLS) * DX, y: Y0 + Math.floor(s / COLS) * DY });

// Grupos de intercambios: [inicio, [[casillaA, casillaB], ...]]
const DUR = 12;
const GRUPOS: [number, [number, number][]][] = [
  [10, [[0, 6], [3, 9]]],
  [22, [[1, 10], [4, 7], [2, 11]]],
  [34, [[5, 8], [0, 11], [3, 6]]],
  [46, [[2, 9], [1, 4], [7, 10]]],
];
const GANADOR = 5; // casco que se ilumina (por identidad)

const Casco: React.FC<{ color: string }> = ({ color }) => (
  <g transform="translate(0 22)">
    <ellipse cx={0} cy={6} rx={62} ry={9} fill="#000" opacity={0.15} />
    <path d="M -58 0 Q -60 -66 0 -70 Q 60 -66 58 0 Z" fill={color} />
    <path d="M 14 -68 Q 58 -62 58 0 L 24 0 Z" fill={oscurecer(color, 0.14)} />
    <rect x={-9} y={-71} width={18} height={72} rx={6} fill={oscurecer(color, 0.07)} />
    <rect x={-70} y={-6} width={140} height={14} rx={7} fill={oscurecer(color, 0.1)} />
    <path d="M -38 -44 Q -30 -58 -14 -62" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6} />
  </g>
);

export const Escena12: React.FC = () => {
  const f = useCurrentFrame();

  // posición de cada casco (identidad i) según los intercambios
  const slotDe = Array.from({ length: 12 }, (_, i) => i);
  const mov: { de: number; a: number; p: number; arco: number }[] = [];
  for (const [ini, pares] of GRUPOS) {
    const p = interpolate(f, [ini, ini + DUR], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    const antes = [...slotDe];
    pares.forEach(([a, b], k) => {
      const ia = antes.indexOf(a);
      const ib = antes.indexOf(b);
      const sg = k % 2 === 0 ? 1 : -1;
      if (p >= 1) {
        slotDe[ia] = b;
        slotDe[ib] = a;
      } else if (p > 0) {
        mov.push({ de: ia, a: b, p, arco: -70 * sg });
        mov.push({ de: ib, a, p, arco: 70 * sg });
      }
    });
  }
  const pos = slotDe.map((s) => slotPos(s));
  const escalaI = Array.from({ length: 12 }, () => 1);
  for (const m of mov) {
    const o = slotPos(slotDe[m.de]);
    const d = slotPos(m.a);
    pos[m.de] = { x: o.x + (d.x - o.x) * m.p, y: o.y + (d.y - o.y) * m.p + Math.sin(m.p * Math.PI) * m.arco };
    escalaI[m.de] = 1 + 0.08 * Math.sin(m.p * Math.PI);
  }

  const t = f - 66;
  const gana = interpolate(f, [66, 78], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  const flash = interpolate(f, [66, 70, 84], [0, 1, 0], clamp);
  const anillo = interpolate(f, [66, 90], [0, 1], clamp);
  const pulso = f > 78 ? 0.5 + 0.5 * Math.sin((f - 78) * 0.25) : 0;
  const atenuar = interpolate(f, [66, 78], [1, 0.62], clamp);

  const gp = pos[GANADOR];

  return (
    <AbsoluteFill>
      <Lienzo>
        <Cielo id="e12-pared" arriba="#8FA59E" abajo="#C4D2CC" y2={640} />
        <Cielo id="e12-piso" arriba="#A39B8C" abajo="#7C766B" y1={640} y2={1080} />
        {/* oficina desenfocada */}
        <Desenfoque px={9}>
          <rect x={110} y={150} width={300} height={330} rx={8} fill="#DDE8F0" />
          <rect x={125} y={165} width={270} height={300} fill="#BFD9E8" />
          <rect x={258} y={165} width={8} height={300} fill="#DDE8F0" />
          <rect x={125} y={310} width={270} height={8} fill="#DDE8F0" />
          <rect x={1480} y={170} width={330} height={20} fill="#7C6A55" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={1500 + i * 100} y={100} width={80} height={70} fill={["#E8DFC8", "#9DBFB0", "#D9C27A"][i]} />
          ))}
          <rect x={1480} y={330} width={330} height={20} fill="#7C6A55" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={1510 + i * 100} y={260} width={70} height={70} fill={["#B7C9D6", "#E8DFC8", "#9DBFB0"][i]} />
          ))}
          <rect x={1480} y={470} width={330} height={20} fill="#7C6A55" />
          <rect x={1560} y={540} width={300} height={140} rx={6} fill="#8A7457" />
          <rect x={90} y={520} width={420} height={110} rx={6} fill="#8A7457" />
          <rect x={160} y={440} width={150} height={90} rx={6} fill="#2D3B38" />
          <ellipse cx={1750} cy={460} rx={40} ry={55} fill="#4C8A66" />
          <rect x={1736} y={500} width={28} height={50} fill="#7C6A55" />
        </Desenfoque>
        <HazLuz id="e12-luz" x={380} y={150} anchoArriba={250} anchoAbajo={620} largo={650} inclinacion={140} color="#FFF4D6" opacidad={0.28} />
        <Polvo semilla="e12" x={100} y={60} ancho={1700} alto={680} cantidad={22} opacidad={0.4} />

        {/* tablero / portapapeles */}
        <g>
          <rect x={560} y={110} width={820} height={612} rx={30} fill="#000" opacity={0.2} />
          <rect x={560} y={96} width={820} height={612} rx={30} fill="#9B7648" />
          <rect x={560} y={96} width={820} height={612} rx={30} fill="none" stroke="#6F5230" strokeWidth={6} />
          <rect x={596} y={150} width={748} height={522} rx={14} fill="#F6F8F7" />
          <rect x={596} y={150} width={748} height={522} rx={14} fill="none" stroke="#D5DDDA" strokeWidth={3} />
          {Array.from({ length: 12 }).map((_, s) => {
            const p = slotPos(s);
            return <rect key={s} x={p.x - 78} y={p.y - 62} width={156} height={136} rx={14} fill="#E6F2EC" stroke="#C5D8CF" strokeWidth={3} />;
          })}
          {/* pinza */}
          <rect x={800} y={60} width={340} height={78} rx={16} fill="#6D7A76" />
          <rect x={800} y={60} width={340} height={30} rx={14} fill="#8C9A95" />
          <rect x={915} y={40} width={110} height={52} rx={12} fill="#4A5552" />
          <circle cx={970} cy={66} r={13} fill="#A9B7B1" />
        </g>

        {/* cascos */}
        {pos.map((p, i) =>
          i === GANADOR ? null : (
            <g key={i} transform={`translate(${p.x} ${p.y}) scale(${escalaI[i]})`} opacity={atenuar}>
              <Casco color={COLORES[i % COLORES.length]} />
            </g>
          ),
        )}

        {/* casco que se ilumina */}
        <g>
          {f >= 66 && (
            <>
              <circle cx={gp.x} cy={gp.y} r={110 + 40 * pulso} fill={PALETA.menta} opacity={0.35 * gana + 0.15 * pulso} />
              <circle cx={gp.x} cy={gp.y} r={70 + 150 * anillo} fill="none" stroke={PALETA.menta} strokeWidth={8} opacity={(1 - anillo) * 0.9} />
            </>
          )}
          <g transform={`translate(${gp.x} ${gp.y}) scale(${escalaI[GANADOR] + 0.15 * gana})`}>
            <Casco color={COLORES[GANADOR % COLORES.length]} />
          </g>
          {f >= 66 && (
            <g transform={`translate(${gp.x} ${gp.y})`} opacity={flash}>
              <circle r={90} fill="#FFFFFF" opacity={0.45} />
              {[0, 45, 90, 135].map((a) => (
                <rect key={a} x={-5} y={-130} width={10} height={260} rx={5} fill="#FFFFFF" transform={`rotate(${a + t * 2})`} opacity={0.8} />
              ))}
            </g>
          )}
        </g>
      </Lienzo>
      <Acabado tinte={TINTES.neutra} tinteOpacidad={0.2} vineta={0.4} />
      <TextoEscena n={12} />
    </AbsoluteFill>
  );
};
