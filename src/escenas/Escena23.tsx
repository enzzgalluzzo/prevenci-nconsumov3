import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Acabado, Cielo, Desenfoque, HazLuz, Lienzo, Polvo } from "../componentes/Cine";
import { TextoEscena } from "../componentes/TarjetaTexto";
import { Trabajador, TrabajadorProps } from "../componentes/Trabajador";
import { ip, oscurecer, PELOS, PIELES } from "../componentes/utilidades";

/**
 * Escena 23 (nueva, 5 s): los hijos esperan al papá, que no llega porque se fue a tomar.
 * El reloj corre de las 6 a las 10 de la noche; la pelota queda quieta, el celular no suena
 * y la niña se queda dormida con el dibujo que le hizo. No se muestra a nadie consumiendo:
 * por la ventana solo se ven, lejos y desenfocadas, las luces de una tienda.
 */
const PISO = 770;

const NINO: Partial<TrabajadorProps> = {
  piel: PIELES.trigueña, pelo: PELOS.negro, genero: "h", ropa: "civil", casco: null, colorRopa: "#5DA9E9", colorPantalon: "#3E4A5C",
};
const NINA: Partial<TrabajadorProps> = {
  piel: PIELES.trigueña, pelo: PELOS.castano, genero: "m", ropa: "civil", casco: null, colorRopa: "#F2A7B5", colorPantalon: "#6A5A8C",
};

const Pelota: React.FC<{ x: number; y: number; r?: number; giro?: number }> = ({ x, y, r = 26, giro = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${giro})`}>
    <circle r={r} fill="#F6F1E6" />
    <path d={`M ${-r} 0 Q 0 ${-r * 0.5} ${r} 0`} stroke="#E07A4F" strokeWidth={r * 0.28} fill="none" />
    <path d={`M 0 ${-r} Q ${r * 0.45} 0 0 ${r}`} stroke="#4FA3D9" strokeWidth={r * 0.22} fill="none" />
  </g>
);

/** Dibujo hecho a mano (papá e hijos tomados de la mano), sin texto. */
const Dibujo: React.FC<{ x?: number; y?: number; rot?: number; e?: number }> = ({ x = 0, y = 0, rot = 0, e = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${e})`}>
    <rect x={-46} y={-36} width={92} height={70} rx={3} fill="#FFFFFF" />
    <circle cx={-24} cy={-14} r={7} fill="none" stroke="#E07A4F" strokeWidth={3} />
    <path d="M -24 -7 L -24 12 M -34 0 L -14 0 M -24 12 L -30 24 M -24 12 L -18 24" stroke="#E07A4F" strokeWidth={3} />
    <circle cx={4} cy={-4} r={5} fill="none" stroke="#4FA3D9" strokeWidth={3} />
    <path d="M 4 1 L 4 14 M -6 6 L 14 6 M 4 14 L 0 22 M 4 14 L 8 22" stroke="#4FA3D9" strokeWidth={3} />
    <circle cx={26} cy={-2} r={5} fill="none" stroke="#D9649A" strokeWidth={3} />
    <path d="M 26 3 L 26 14 M 16 8 L 36 8 M 26 14 L 22 22 M 26 14 L 30 22" stroke="#D9649A" strokeWidth={3} />
    <circle cx={32} cy={-24} r={7} fill="#F2B200" />
  </g>
);

export const Escena23: React.FC = () => {
  const f = useCurrentFrame();

  // reloj: de 6:00 a 10:00 p. m.
  const horas = ip(f, [6, 140], [6, 10], (x) => x);
  const angHora = (horas % 12) * 30;
  const angMin = (horas % 1) * 360 + Math.floor(horas - 6) * 360;

  // la noche se oscurece
  const noche = ip(f, [10, 130], [0, 1]);
  // fases: A esperando de pie (0-55), B sentados y celular sin llamadas (55-105), C dormida (105-150)
  const a = ip(f, [44, 60], [1, 0]);
  const b = Math.min(ip(f, [48, 62], [0, 1]), ip(f, [100, 114], [1, 0]));
  const c = ip(f, [102, 116], [0, 1]);
  const respira = Math.sin(f * 0.12);
  const pantalla = f > 58 && f < 108 ? 1 : 0.25;

  return (
    <AbsoluteFill>
      <Lienzo>
        {/* pared y piso de la sala */}
        <Cielo id="e23-pared" arriba="#E9C99A" abajo="#D8AE7A" y2={PISO} />
        <Cielo id="e23-piso" arriba="#9C6E4C" abajo="#6E4A33" y1={PISO} y2={1080} />
        <rect x={0} y={PISO - 14} width={1920} height={14} fill="#B98B62" />

        {/* ventana con la noche; lejos, las luces cálidas de una tienda (desenfocadas) */}
        <g>
          <rect x={1250} y={150} width={460} height={330} rx={6} fill="#7A5638" />
          <defs>
            <linearGradient id="e23-noche" x1="0" y1="166" x2="0" y2="464" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#3B4E7A" />
              <stop offset="1" stopColor="#C98A6A" />
            </linearGradient>
          </defs>
          <rect x={1266} y={166} width={428} height={298} fill="url(#e23-noche)" />
          <rect x={1266} y={166} width={428} height={298} fill="#0E1530" opacity={0.6 * noche} />
          <Desenfoque px={5}>
            <rect x={1300} y={360} width={200} height={104} fill="#2A2533" />
            <rect x={1318} y={380} width={160} height={60} fill="#FFC56B" opacity={0.85} />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <circle key={i} cx={1306 + i * 36} cy={356} r={6} fill={["#FF7A6B", "#FFD56B", "#7BD3FF"][i % 3]} opacity={0.5 + 0.5 * Math.abs(Math.sin(f * 0.1 + i))} />
            ))}
            {/* siluetas lejanas en la tienda */}
            <circle cx={1360} cy={404} r={10} fill="#3A2E2A" />
            <rect x={1350} y={414} width={20} height={26} fill="#3A2E2A" />
            <circle cx={1420} cy={406} r={10} fill="#3A2E2A" />
            <rect x={1410} y={416} width={20} height={24} fill="#3A2E2A" />
            <rect x={1560} y={300} width={120} height={164} fill="#1C223A" />
          </Desenfoque>
          <circle cx={1620} cy={210} r={18} fill="#F4F1DC" opacity={0.3 + 0.6 * noche} />
          <rect x={1474} y={166} width={12} height={298} fill="#7A5638" />
          <rect x={1266} y={308} width={428} height={10} fill="#7A5638" />
          <rect x={1236} y={474} width={488} height={20} rx={4} fill="#8A6444" />
        </g>

        {/* puerta de la casa */}
        <rect x={210} y={250} width={240} height={PISO - 250} fill="#7A5236" />
        <rect x={228} y={268} width={204} height={PISO - 268} fill="#A06E48" />
        <rect x={252} y={300} width={156} height={170} rx={6} fill={oscurecer("#A06E48", 0.12)} />
        <rect x={252} y={500} width={156} height={220} rx={6} fill={oscurecer("#A06E48", 0.12)} />
        <circle cx={410} cy={520} r={11} fill="#E8C26A" />

        {/* reloj de pared */}
        <g transform="translate(860 210)">
          <circle r={86} fill="#5A4030" />
          <circle r={74} fill="#FBF4E6" />
          {Array.from({ length: 12 }).map((_, i) => (
            <rect key={i} x={-3} y={-68} width={6} height={i % 3 === 0 ? 16 : 9} fill="#5A4030" transform={`rotate(${i * 30})`} />
          ))}
          <rect x={-5} y={-40} width={10} height={44} rx={5} fill="#3A2A20" transform={`rotate(${angHora})`} />
          <rect x={-3} y={-60} width={6} height={64} rx={3} fill="#3A2A20" transform={`rotate(${angMin})`} />
          <circle r={8} fill="#D9644A" />
        </g>

        {/* lámpara de piso y su luz (se va apagando el ambiente) */}
        <rect x={1158} y={330} width={8} height={PISO - 330} fill="#4A3A2E" />
        <path d="M 1110 336 L 1214 336 L 1190 270 L 1134 270 Z" fill="#F6D9A4" />
        <HazLuz id="e23-lampara" x={1162} y={336} anchoArriba={104} anchoAbajo={620} largo={440} color="#FFE2A8" opacidad={0.4} />

        {/* sofá */}
        <g>
          <rect x={1250} y={560} width={470} height={150} rx={30} fill="#C0614A" />
          <rect x={1222} y={600} width={70} height={150} rx={26} fill={oscurecer("#C0614A", 0.1)} />
          <rect x={1680} y={600} width={70} height={150} rx={26} fill={oscurecer("#C0614A", 0.1)} />
          <rect x={1280} y={650} width={420} height={70} rx={20} fill="#D2735A" />
          <rect x={1260} y={740} width={20} height={30} fill="#3A2A20" />
          <rect x={1690} y={740} width={20} height={30} fill="#3A2A20" />
        </g>

        {/* mesa con la comida tapada y el celular */}
        <g>
          <ellipse cx={900} cy={PISO + 4} rx={170} ry={14} fill="#000" opacity={0.18} />
          <rect x={760} y={590} width={280} height={18} rx={6} fill="#8A5E3F" />
          <rect x={780} y={608} width={14} height={PISO - 608} fill="#6E4A33" />
          <rect x={1006} y={608} width={14} height={PISO - 608} fill="#6E4A33" />
          {/* plato tapado */}
          <ellipse cx={830} cy={588} rx={50} ry={8} fill="#F4F1EA" />
          <path d="M 790 586 Q 830 540 870 586 Z" fill="#D9DEE0" />
          <circle cx={830} cy={548} r={5} fill="#B9C0C3" />
          {/* celular: pantalla encendida, sin llamadas (sin texto) */}
          <g transform="translate(950 578)">
            <rect x={-30} y={-10} width={60} height={14} rx={4} fill="#22262A" />
            <rect x={-26} y={-8} width={52} height={8} rx={2} fill="#9EC9F2" opacity={pantalla} />
            {pantalla > 0.5 && <ellipse cx={0} cy={-30} rx={40} ry={24} fill="#9EC9F2" opacity={0.12} />}
          </g>
        </g>

        {/* ---- fase A: esperando de pie junto a la puerta, con la pelota y el dibujo ---- */}
        <g opacity={a}>
          <Trabajador
            {...NINO}
            x={560}
            y={PISO}
            escala={0.6}
            mirar={-1}
            expresion="feliz"
            mirada={[-1, 0]}
            brazoDer={{ hombro: 30, codo: -60 }}
            objetoMano={<Pelota x={0} y={-6} r={30} />}
          />
          <Trabajador
            {...NINA}
            x={690}
            y={PISO}
            escala={0.58}
            mirar={-1}
            expresion="feliz"
            mirada={[-1, 0]}
            brazoDer={{ hombro: 60, codo: -70 }}
            objetoMano={<Dibujo x={0} y={-30} e={1.4} />}
          />
        </g>

        {/* ---- fase B: sentados; la niña revisa el celular, que no suena ---- */}
        <g opacity={b}>
          <Pelota x={640} y={PISO - 22} r={24} />
          <g>
            <rect x={430} y={PISO - 72} width={110} height={16} rx={6} fill="#C7955E" />
            <rect x={440} y={PISO - 58} width={12} height={58} fill="#9C7046" />
            <rect x={518} y={PISO - 58} width={12} height={58} fill="#9C7046" />
          </g>
          <Trabajador {...NINO} x={510} y={PISO - 4} escala={0.6} mirar={-1} sentado expresion="preocupado" mirada={[-1, 0]} cabezaGiro={4} />
          <Trabajador
            {...NINA}
            x={900}
            y={PISO}
            escala={0.58}
            expresion="duda"
            mirada={[0.6, 0.8]}
            cabezaGiro={8}
            brazoDer={{ hombro: 30, codo: -40 }}
            objetoManoIzq={<Dibujo x={0} y={4} rot={10} e={0.9} />}
          />
        </g>

        {/* ---- fase C: la niña se quedó dormida en el sofá con el dibujo; el niño sigue mirando la puerta ---- */}
        <g opacity={c}>
          <Pelota x={640} y={PISO - 22} r={24} />
          <g>
            <rect x={430} y={PISO - 72} width={110} height={16} rx={6} fill="#C7955E" />
            <rect x={440} y={PISO - 58} width={12} height={58} fill="#9C7046" />
            <rect x={518} y={PISO - 58} width={12} height={58} fill="#9C7046" />
          </g>
          <Trabajador {...NINO} x={510} y={PISO - 4} escala={0.6} mirar={-1} sentado expresion="preocupado" mirada={[-1, 0.2]} cabezaGiro={10 + respira} />
          <Trabajador
            {...NINA}
            x={1370}
            y={PISO - 56}
            escala={0.58}
            sentado
            expresion="tranquilo"
            cabezaGiro={24 + respira * 1.5}
            cabezaY={4}
            sombraPiso={false}
            brazoDer={{ hombro: 10, codo: 60 }}
            objetoMano={<Dibujo x={10} y={-6} rot={-20} e={0.9} />}
          />
        </g>

        <Polvo semilla="e23" x={120} y={80} ancho={1680} alto={620} cantidad={16} color="#FFE2A8" opacidad={0.3} />
      </Lienzo>
      {/* la noche entra en la sala */}
      <AbsoluteFill style={{ background: "#1B2240", opacity: 0.38 * noche, mixBlendMode: "multiply", pointerEvents: "none" }} />
      <Acabado tinte="#FFB347" tinteOpacidad={0.22 * (1 - noche * 0.6)} vineta={0.45 + 0.15 * noche} />
      <TextoEscena n={23} />
    </AbsoluteFill>
  );
};
