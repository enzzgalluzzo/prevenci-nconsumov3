import React from "react";
import { AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Acabado, Cielo, Desenfoque, HazLuz, Lienzo, Polvo, TINTES } from "../componentes/Cine";
import { TextoEscena } from "../componentes/TarjetaTexto";
import { Trabajador } from "../componentes/Trabajador";
import { clamp, PELOS, PIELES } from "../componentes/utilidades";
import { PALETA } from "../config";
import { E07_Copa, E07_Jarra, E07_Pastel, E07_Vaso } from "./apoyo/E07_Objetos";

const ip = (f: number, a: number[], b: number[], easing = Easing.inOut(Easing.cubic)) =>
  interpolate(f, a, b, { ...clamp, easing });

/** Guirnalda de banderines que se mecen. */
const Guirnalda: React.FC<{ x0: number; y0: number; x1: number; y1: number; caida: number; n: number; f: number; fase: number; id: string }> = ({
  x0,
  y0,
  x1,
  y1,
  caida,
  n,
  f,
  fase,
  id,
}) => {
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2 + caida * 2;
  const pt = (t: number) => ({
    x: (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1,
    y: (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1,
  });
  const colores = [PALETA.acento, PALETA.amarillo, PALETA.verdeMedio, "#F7CF4D"];
  return (
    <g>
      <path d={`M ${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1}`} fill="none" stroke="#5A3A22" strokeWidth={3} />
      {Array.from({ length: n }).map((_, i) => {
        const t = (i + 0.5) / n;
        const p = pt(t);
        const sway = Math.sin(f * 0.07 + i * 0.8 + fase) * 9;
        const c = colores[i % colores.length];
        return (
          <g key={`${id}${i}`} transform={`translate(${p.x} ${p.y}) rotate(${sway})`}>
            <path d="M -24 0 L 24 0 L 0 62 Z" fill={c} />
            <path d="M 0 0 L 24 0 L 0 62 Z" fill="#000" opacity={0.1} />
          </g>
        );
      })}
    </g>
  );
};

/** Bokeh de bombillos cálidos. */
const Bokeh: React.FC<{ f: number }> = ({ f }) => (
  <g style={{ mixBlendMode: "screen" }}>
    {Array.from({ length: 22 }).map((_, i) => {
      const x = 80 + random(`bx${i}`) * 1760;
      const y = 90 + random(`by${i}`) * 520;
      const r = 26 + random(`br${i}`) * 44;
      const tw = 0.55 + 0.45 * Math.sin(f * (0.05 + random(`bt${i}`) * 0.06) + i * 1.7);
      const c = i % 3 === 0 ? "#FFE3A0" : i % 3 === 1 ? "#FFC56B" : "#FFF1CF";
      return <circle key={i} cx={x} cy={y} r={r} fill={c} opacity={0.2 + 0.28 * tw} style={{ filter: "blur(7px)" }} />;
    })}
  </g>
);

/** Escena 7: celebración en la empresa, la copa aparece y se desvanece. */
export const Escena07: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Copa
  const pop = spring({ frame: f - 30, fps, config: { damping: 7, stiffness: 220 } });
  const copaOp = f < 30 ? 0 : ip(f, [30, 33, 54, 78], [0, 1, 1, 0], Easing.linear);
  const copaEsc = f < 30 ? 0 : 0.35 + 0.65 * pop;
  const anilloT = ip(f, [30, 46], [0, 1], Easing.out(Easing.cubic));
  const CX = 960;
  const CY = 722;

  // Personas
  const ba = (k: number, a = 1.2) => Math.sin(f * 0.06 + k) * a; // balanceo
  const aplauso = Math.sin(f * 0.32) * 0.5 + 0.5;
  const vaso = (rotAcc: number) => <g transform={`rotate(${rotAcc}) translate(0 12)`}><E07_Vaso x={0} y={0} color="#F6A21E" /></g>;

  return (
    <AbsoluteFill>
      <Lienzo>
        <Cielo id="e07-pared" arriba="#5B3520" abajo="#C48A4C" y2={720} />
        <Cielo id="e07-piso" arriba="#8A5A34" abajo="#4A2C1A" y1={720} y2={1080} />
        <Desenfoque px={6}>
          {/* ventanales arqueados al fondo */}
          {[240, 700, 1160, 1620].map((x) => (
            <g key={x}>
              <path d={`M ${x - 90} 600 L ${x - 90} 330 Q ${x} 220 ${x + 90} 330 L ${x + 90} 600 Z`} fill="#FFD98A" opacity={0.55} />
              <path d={`M ${x - 90} 600 L ${x - 90} 330 Q ${x} 220 ${x + 90} 330 L ${x + 90} 600 Z`} fill="none" stroke="#7A4A28" strokeWidth={8} />
            </g>
          ))}
          {/* plantas */}
          {[90, 1830].map((x) => (
            <g key={x}>
              <rect x={x - 40} y={560} width={80} height={110} rx={10} fill="#8A4F32" />
              {[-50, -20, 10, 40].map((a, i) => (
                <ellipse key={i} cx={x} cy={480} rx={26} ry={96} fill={i % 2 ? "#3F8F5E" : "#2E7650"} transform={`rotate(${a} ${x} 560)`} />
              ))}
            </g>
          ))}
        </Desenfoque>
        <Bokeh f={f} />
        <HazLuz id="e07-haz" x={960} y={0} anchoArriba={300} anchoAbajo={1200} largo={820} color="#FFD98A" opacidad={0.28} />

        {/* guirnaldas */}
        <Guirnalda id="ga" x0={-20} y0={40} x1={1940} y1={70} caida={90} n={16} f={f} fase={0} />
        <Guirnalda id="gb" x0={-20} y0={170} x1={1940} y1={150} caida={70} n={14} f={f} fase={2} />

        {/* personas detrás de la mesa */}
        <Trabajador
          x={450}
          y={955}
          escala={1.2}
          ropa="civil"
          casco={null}
          genero="m"
          piel={PIELES.clara}
          pelo={PELOS.castano}
          colorRopa="#7FA7D6"
          expresion="feliz"
          torsoGiro={ba(0, 1.5)}
          cabezaGiro={ba(1, 2)}
          brazoDer={{ hombro: 28, codo: 120 }}
          brazoIzq={{ hombro: 8, codo: 8 }}
          objetoMano={vaso(-(-28) - 120 + 0)}
        />
        <Trabajador
          x={790}
          y={960}
          escala={1.2}
          ropa="camisa"
          casco={null}
          genero="h"
          piel={PIELES.morena}
          pelo={PELOS.negro}
          expresion="feliz"
          torsoGiro={ba(2, 1.2)}
          cabezaGiro={ba(3, 2.5)}
          brazoDer={{ hombro: 30 + aplauso * 10, codo: 118 + aplauso * 12 }}
          brazoIzq={{ hombro: 30 + aplauso * 10, codo: 118 + aplauso * 12 }}
        />
        <Trabajador
          x={1130}
          y={960}
          escala={1.2}
          ropa="civil"
          casco={null}
          genero="h"
          mirar={-1}
          piel={PIELES.trigueña}
          pelo={PELOS.negro}
          colorRopa="#E8D9C4"
          colorPantalon="#3E4A5C"
          expresion="feliz"
          torsoGiro={ba(4, 1.4)}
          cabezaGiro={ba(5, 2)}
          brazoDer={{ hombro: 28, codo: 120 }}
          objetoMano={vaso(-(-28) - 120)}
        />
        <Trabajador
          x={1420}
          y={955}
          escala={1.2}
          ropa="overol"
          casco={null}
          genero="m"
          mirar={-1}
          piel={PIELES.oscura}
          pelo={PELOS.negro}
          expresion="feliz"
          torsoGiro={ba(6, 1.3)}
          cabezaGiro={ba(7, 2.5)}
          brazoDer={{ hombro: 30 + aplauso * 10, codo: 118 + aplauso * 12 }}
          brazoIzq={{ hombro: 30 + aplauso * 10, codo: 118 + aplauso * 12 }}
        />

        {/* mesa larga con mantel */}
        <defs>
          <linearGradient id="e07-mantel" x1="0" y1="735" x2="0" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#F7EFE0" />
            <stop offset="1" stopColor="#D9C7A6" />
          </linearGradient>
          <linearGradient id="e07-tapa" x1="0" y1="690" x2="0" y2="738" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#FFF8EA" />
            <stop offset="1" stopColor="#EADCC0" />
          </linearGradient>
        </defs>
        <rect x={250} y={735} width={1420} height={190} fill="url(#e07-mantel)" />
        {Array.from({ length: 14 }).map((_, i) => (
          <rect key={i} x={290 + i * 100} y={738} width={22} height={186} fill="#B89E74" opacity={0.18} />
        ))}
        <rect x={250} y={735} width={1420} height={10} fill="#C9B48E" opacity={0.6} />
        <path d="M 290 690 L 1630 690 L 1670 738 L 250 738 Z" fill="url(#e07-tapa)" />
        <rect x={250} y={900} width={1420} height={20} fill={PALETA.verdeMedio} opacity={0.9} />
        <path d="M 330 716 L 1590 716" stroke={PALETA.acento} strokeWidth={10} opacity={0.55} strokeLinecap="round" />

        {/* objetos sobre la mesa */}
        <E07_Pastel x={620} y={716} f={f} />
        <E07_Jarra x={830} y={718} color="#F6A21E" />
        <E07_Jarra x={1090} y={718} color="#E4506B" w={84} h={118} />
        <E07_Jarra x={1250} y={716} color="#7CC24A" w={72} h={104} nivel={0.65} />
        <E07_Vaso x={720} y={722} color="#F6A21E" />
        <E07_Vaso x={910} y={724} color="#E4506B" />
        <E07_Vaso x={1170} y={724} color="#7CC24A" />
        <E07_Vaso x={1360} y={722} color="#F6A21E" />
        <E07_Vaso x={1450} y={718} color="#E4506B" />

        {/* copa de licor: aparece con un pop y se desvanece */}
        {f >= 30 && f < 82 && (
          <g>
            <g opacity={copaOp} transform={`translate(${CX} ${CY}) scale(${copaEsc})`}>
              <E07_Copa />
            </g>
            {/* anillo del pop */}
            <circle cx={CX} cy={CY - 70} r={30 + anilloT * 80} fill="none" stroke="#FFF1CF" strokeWidth={4} opacity={(1 - anilloT) * 0.7} />
            {/* partículas que se disipan */}
            {f >= 52 &&
              Array.from({ length: 14 }).map((_, i) => {
                const t = ip(f, [52 + (i % 5), 80], [0, 1], Easing.out(Easing.quad));
                const ang = random(`pa${i}`) * Math.PI * 2;
                const rad = 20 + random(`pr${i}`) * 60;
                return (
                  <circle
                    key={i}
                    cx={CX + Math.cos(ang) * rad * t + (random(`px${i}`) - 0.5) * 30}
                    cy={CY - 90 + Math.sin(ang) * rad * 0.6 * t - t * 90}
                    r={5 + random(`ps${i}`) * 7}
                    fill={i % 2 ? "#C27A7E" : "#FFE3B3"}
                    opacity={(1 - t) * 0.7}
                  />
                );
              })}
          </g>
        )}

        <Polvo semilla="e07" x={200} y={100} ancho={1500} alto={620} cantidad={24} color="#FFE6B0" opacidad={0.5} />
      </Lienzo>
      <Acabado tinte={TINTES.dorada} tinteOpacidad={0.28} />
      <TextoEscena n={7} />
    </AbsoluteFill>
  );
};
