import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { PALETA } from "../config";

/**
 * Capa cinematográfica para el estilo 2D semiplano:
 * luz con intención, tinte de color por escena, viñeta, profundidad (desenfoque de fondo),
 * haces de luz con polvo y un grano fijo y suave (no cambia por cuadro, para no inflar el MP4).
 */

/** Lienzo SVG 1920x1080 para dibujar la escena. */
export const Lienzo: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <AbsoluteFill style={style}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      {children}
    </svg>
  </AbsoluteFill>
);

/** Fondo con degradado lineal vertical. */
export const Cielo: React.FC<{ arriba: string; abajo: string; id: string; y1?: number; y2?: number }> = ({
  arriba,
  abajo,
  id,
  y1 = 0,
  y2 = 1080,
}) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1={y1} x2="0" y2={y2} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor={arriba} />
        <stop offset="1" stopColor={abajo} />
      </linearGradient>
    </defs>
    <rect x={0} y={y1} width={1920} height={y2 - y1} fill={`url(#${id})`} />
  </>
);

/** Haz de luz (ventana, lámpara, sol) como trapecio con degradado que se apaga. */
export const HazLuz: React.FC<{
  id: string;
  x: number; // centro superior
  y: number;
  anchoArriba: number;
  anchoAbajo: number;
  largo: number;
  inclinacion?: number; // desplazamiento horizontal de la base
  color?: string;
  opacidad?: number;
}> = ({ id, x, y, anchoArriba, anchoAbajo, largo, inclinacion = 0, color = "#FFF4D6", opacidad = 0.35 }) => (
  <g style={{ mixBlendMode: "screen" }}>
    <defs>
      <linearGradient id={id} x1="0" y1={y} x2="0" y2={y + largo} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor={color} stopOpacity={opacidad} />
        <stop offset="1" stopColor={color} stopOpacity={0} />
      </linearGradient>
    </defs>
    <path
      d={`M ${x - anchoArriba / 2} ${y} L ${x + anchoArriba / 2} ${y} L ${x + inclinacion + anchoAbajo / 2} ${y + largo} L ${x + inclinacion - anchoAbajo / 2} ${y + largo} Z`}
      fill={`url(#${id})`}
    />
  </g>
);

/** Partículas de polvo/harina flotando dentro de una zona (deterministas). */
export const Polvo: React.FC<{
  semilla: string;
  x: number;
  y: number;
  ancho: number;
  alto: number;
  cantidad?: number;
  color?: string;
  opacidad?: number;
}> = ({ semilla, x, y, ancho, alto, cantidad = 26, color = "#FFFFFF", opacidad = 0.5 }) => {
  const f = useCurrentFrame();
  return (
    <g style={{ mixBlendMode: "screen" }}>
      {Array.from({ length: cantidad }).map((_, i) => {
        const px = random(`${semilla}x${i}`) * ancho;
        const py = random(`${semilla}y${i}`) * alto;
        const r = 1.5 + random(`${semilla}r${i}`) * 3;
        const vel = 0.2 + random(`${semilla}v${i}`) * 0.5;
        const dx = Math.sin(f * 0.02 * vel + i) * 18;
        const dy = ((py - f * vel) % alto + alto) % alto;
        return (
          <circle
            key={i}
            cx={x + px + dx}
            cy={y + dy}
            r={r}
            fill={color}
            opacity={opacidad * (0.4 + 0.6 * random(`${semilla}o${i}`))}
          />
        );
      })}
    </g>
  );
};

/** Grupo desenfocado para dar profundidad (fondo o primer plano fuera de foco). */
export const Desenfoque: React.FC<{ px?: number; children: React.ReactNode; opacidad?: number }> = ({
  px = 4,
  children,
  opacidad = 1,
}) => (
  <g style={{ filter: `blur(${px}px)` }} opacity={opacidad}>
    {children}
  </g>
);

/** Tinte de color de toda la escena (gradación). `modo` soft-light o multiply. */
export const Tinte: React.FC<{ color: string; opacidad?: number; modo?: React.CSSProperties["mixBlendMode"] }> = ({
  color,
  opacidad = 0.25,
  modo = "soft-light",
}) => <AbsoluteFill style={{ background: color, opacity: opacidad, mixBlendMode: modo, pointerEvents: "none" }} />;

/** Viñeta en los bordes. */
export const Vineta: React.FC<{ intensidad?: number; color?: string }> = ({ intensidad = 0.45, color = PALETA.vineta }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse 75% 70% at 50% 45%, rgba(${color},0) 55%, rgba(${color},${intensidad}) 100%)`,
      pointerEvents: "none",
    }}
  />
);

/** Grano fijo y suave (misma textura en todos los cuadros). */
export const Grano: React.FC<{ opacidad?: number }> = ({ opacidad = 0.06 }) => (
  <AbsoluteFill style={{ opacity: opacidad, mixBlendMode: "overlay", pointerEvents: "none" }}>
    <svg width={1920} height={1080}>
      <filter id="grano-fijo">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grano-fijo)" />
    </svg>
  </AbsoluteFill>
);

/**
 * Acabado estándar de cada escena: tinte + viñeta + grano.
 * Úsalo como último hijo de la escena, ANTES del <TextoEscena/>.
 */
export const Acabado: React.FC<{ tinte?: string; tinteOpacidad?: number; vineta?: number }> = ({
  tinte,
  tinteOpacidad = 0.3,
  vineta = 0.45,
}) => (
  <>
    {tinte && <Tinte color={tinte} opacidad={tinteOpacidad} />}
    <Vineta intensidad={vineta} />
    <Grano />
  </>
);

/** Tintes sugeridos por emoción/luz. */
export const TINTES = {
  fria: "#3D6E9E", // madrugada, riesgo
  calida: "#FFB347", // ventana, solución
  dorada: "#F2B200", // celebración, cierre
  atardecer: "#FF7A3D",
  neutra: "#8FE8CB", // planta de día
} as const;
