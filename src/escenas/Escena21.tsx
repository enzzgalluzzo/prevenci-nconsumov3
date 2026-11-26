import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { Acabado, Cielo, Desenfoque, HazLuz, Lienzo, Polvo, TINTES } from "../componentes/Cine";
import { Porteria } from "../componentes/Porteria";
import { TextoEscena } from "../componentes/TarjetaTexto";
import { Trabajador, TrabajadorProps } from "../componentes/Trabajador";
import { REPARTO } from "../componentes/reparto";
import { enInOut, ip, PELOS, PIELES } from "../componentes/utilidades";
import { PALETA } from "../config";

const HORIZONTE = 700;
const SOL = { x: 1560, y: 600 };

/** Sombra larga proyectada hacia la izquierda (sol bajo a la derecha). */
const Sombra: React.FC<{ x: number; y: number; k?: number; children: React.ReactNode }> = ({ x, y, k = 1, children }) => (
  <g transform={`translate(${x} ${y}) skewX(-58) scale(1 ${-0.42 * k}) translate(${-x} ${-y})`} opacity={0.22} style={{ filter: "brightness(0)" }}>
    {children}
  </g>
);

const CascoMano: React.FC = () => (
  <g transform="translate(2 -2)">
    <path d="M -24 8 Q -26 -24 0 -26 Q 26 -24 24 8 Z" fill="#FFFFFF" />
    <path d="M 6 -25 Q 26 -22 24 8 L 10 8 Z" fill="#DDE5E1" />
    <rect x={-30} y={4} width={60} height={9} rx={4} fill="#E4EBE8" />
  </g>
);

export const Escena21: React.FC = () => {
  const f = useCurrentFrame();
  const respira = Math.sin(f * 0.08);

  // Operador (mismo de la escena 1): llega caminando y recibe el abrazo
  const opX = interpolate(f, [0, 66], [560, 1130], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: enInOut });
  const opCamina = f < 68;
  // Niña/niño: corre hacia él
  const kidX = interpolate(f, [26, 70], [1450, opX + 78], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: enInOut });
  const kidCorre = f >= 26 && f < 72;
  const abrazo = ip(f, [62, 80], [0, 1]);
  // Pareja: se acerca y se une
  const paX = interpolate(f, [48, 96], [1640, 1318], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: enInOut });
  const paCamina = f >= 48 && f < 98;

  const YF = 850; // piso del primer plano
  const ESC = 0.95;

  const otros = [
    { x0: 330, v: 4.2, ph: 0, y: 790, e: 0.8 },
    { x0: 80, v: 4.2, ph: 1.7, y: 780, e: 0.78 },
    { x0: 760, v: 3.8, ph: 3.1, y: 770, e: 0.74 },
  ];

  const op: Partial<TrabajadorProps> = {
    ...REPARTO.operador,
    casco: null,
  };
  const kid: Partial<TrabajadorProps> = {
    ropa: "civil",
    casco: null,
    genero: "h",
    piel: PIELES.trigueña,
    pelo: PELOS.castano,
    colorRopa: "#F2B200",
    colorPantalon: "#3F86C4",
  };

  const fig = (conSombra: boolean) => (
    <>
      <Trabajador
        {...op}
        x={opX}
        y={YF}
        escala={ESC}
        expresion="feliz"
        sombraPiso={!conSombra}
        paso={opCamina ? f * 0.5 : undefined}
        brazoIzq={{ hombro: 8 + abrazo * 8, codo: 10 }}
        brazoDer={opCamina ? { hombro: 8, codo: 10 } : { hombro: 8 + abrazo * 60, codo: 20 + abrazo * 20 }}
        objetoMano={opCamina || abrazo < 0.5 ? <CascoMano /> : undefined}
        torsoGiro={abrazo * 6}
        cabezaGiro={abrazo * 6}
        luzBorde={conSombra ? null : "#FFC98A"}
      />
      <Trabajador
        {...kid}
        x={kidX}
        y={YF}
        escala={0.55}
        mirar={-1}
        expresion="feliz"
        sombraPiso={!conSombra}
        paso={kidCorre ? f * 0.9 : undefined}
        brazoIzq={{ hombro: 140 * abrazo + 30 * (1 - abrazo), codo: -10 }}
        brazoDer={{ hombro: 150 * abrazo + 30 * (1 - abrazo), codo: -10 }}
        luzBorde={conSombra ? null : "#FFC98A"}
      />
      <Trabajador
        {...REPARTO.pareja}
        x={paX}
        y={YF}
        escala={ESC}
        mirar={-1}
        expresion="feliz"
        sombraPiso={!conSombra}
        paso={paCamina ? f * 0.45 : undefined}
        brazoDer={{ hombro: 8 + abrazo * 70, codo: 10 + abrazo * 25 }}
        brazoIzq={{ hombro: 8, codo: 10 }}
        torsoGiro={abrazo * 4}
        luzBorde={conSombra ? null : "#FFC98A"}
      />
    </>
  );

  return (
    <AbsoluteFill>
      <Lienzo>
        <Cielo id="e21-cielo" arriba="#6D4B8E" abajo="#FF9A52" y2={HORIZONTE} />
        <Cielo id="e21-suelo" arriba="#B7694A" abajo="#4A3050" y1={HORIZONTE} />

        {/* sol bajo con halo */}
        <defs>
          <radialGradient id="e21-sol">
            <stop offset="0" stopColor="#FFF0B8" stopOpacity={1} />
            <stop offset="0.25" stopColor="#FFC970" stopOpacity={0.9} />
            <stop offset="1" stopColor="#FF8A4A" stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle cx={SOL.x} cy={SOL.y} r={520} fill="url(#e21-sol)" opacity={0.75} />
        <circle cx={SOL.x} cy={SOL.y} r={92} fill="#FFF3C8" />

        {/* nubes y fondo lejano */}
        <Desenfoque px={5}>
          <path d="M 200 220 Q 380 180 600 230 Q 480 260 200 250 Z" fill="#FFB27A" opacity={0.6} />
          <path d="M 900 130 Q 1150 80 1420 150 Q 1200 190 900 170 Z" fill="#FFC090" opacity={0.55} />
          <path d="M 0 700 L 0 600 L 120 600 L 120 540 L 260 540 L 260 610 L 420 610 L 420 570 L 560 570 L 560 700 Z" fill="#5B3F68" opacity={0.75} />
          <rect x={300} y={430} width={46} height={120} fill="#5B3F68" opacity={0.75} />
          <path d="M 1100 700 Q 1300 620 1500 700 Z" fill="#6A4572" opacity={0.6} />
          <path d="M 1500 700 Q 1700 610 1920 690 L 1920 700 Z" fill="#5B3F68" opacity={0.7} />
        </Desenfoque>

        {/* portería */}
        <Porteria x={820} y={760} escala={0.92} giro={f * 1.4} luzVentana="#FFC27A" />

        {/* rayos y camino */}
        <HazLuz id="e21-haz" x={1500} y={560} anchoArriba={160} anchoAbajo={1000} largo={700} inclinacion={-1100} color="#FFD79A" opacidad={0.28} />
        <path d="M 0 790 L 1920 790 L 1920 1080 L 0 1080 Z" fill="#3E2A44" opacity={0.25} />

        {/* otros operarios saliendo */}
        {otros.map((o, i) => {
          const x = o.x0 + f * o.v;
          return (
            <g key={i}>
              <Sombra x={x} y={o.y} k={0.9}>
                <Trabajador
                  x={x}
                  y={o.y}
                  escala={o.e}
                  ropa={i % 2 ? "camisa" : "overol"}
                  casco={i === 1 ? null : PALETA.blanco}
                  piel={[PIELES.clara, PIELES.morena, PIELES.oscura][i]}
                  genero={i === 1 ? "m" : "h"}
                  pelo={PELOS.negro}
                  paso={f * 0.32 + o.ph}
                  sombraPiso={false}
                />
              </Sombra>
              <Trabajador
                x={x}
                y={o.y}
                escala={o.e}
                ropa={i % 2 ? "camisa" : "overol"}
                casco={i === 1 ? null : PALETA.blanco}
                piel={[PIELES.clara, PIELES.morena, PIELES.oscura][i]}
                genero={i === 1 ? "m" : "h"}
                pelo={PELOS.negro}
                paso={f * 0.32 + o.ph}
                expresion="feliz"
                luzBorde="#FFC98A"
              />
            </g>
          );
        })}

        {/* sombras largas de la familia */}
        <g opacity={1}>
          <g transform={`translate(0 0)`}>
            <Sombra x={opX} y={YF}>
              <Trabajador {...op} x={opX} y={YF} escala={ESC} sombraPiso={false} paso={opCamina ? f * 0.5 : undefined} />
            </Sombra>
            <Sombra x={kidX} y={YF} k={1}>
              <Trabajador {...kid} x={kidX} y={YF} escala={0.55} mirar={-1} sombraPiso={false} paso={kidCorre ? f * 0.9 : undefined} />
            </Sombra>
            <Sombra x={paX} y={YF}>
              <Trabajador {...REPARTO.pareja} x={paX} y={YF} escala={ESC} mirar={-1} sombraPiso={false} paso={paCamina ? f * 0.45 : undefined} />
            </Sombra>
          </g>
        </g>

        {/* familia y operador */}
        {fig(false)}

        {/* motas de luz doradas */}
        <Polvo semilla="e21" x={200} y={120} ancho={1500} alto={640} cantidad={36} color="#FFD79A" opacidad={0.7} />
        {Array.from({ length: 6 }).map((_, i) => (
          <circle key={i} cx={SOL.x - 200 - random(`e21b${i}`) * 900} cy={SOL.y - 200 + random(`e21c${i}`) * 400} r={3 + respira} fill="#FFF3C8" opacity={0.3} />
        ))}
      </Lienzo>
      <Acabado tinte={TINTES.atardecer} tinteOpacidad={0.28} vineta={0.4} />
      <TextoEscena n={21} />
    </AbsoluteFill>
  );
};
