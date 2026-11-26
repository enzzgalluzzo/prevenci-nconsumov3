import React from "react";
import { AbsoluteFill, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TarjetaTexto } from "../componentes/TarjetaTexto";
import { PALETA } from "../config";

const FORMAS = [
  { cx: 1560, cy: 220, r: 300, vx: 22, vy: 14, fase: 0, op: 0.1 },
  { cx: 1700, cy: 860, r: 220, vx: -18, vy: 20, fase: 1.5, op: 0.12 },
  { cx: 300, cy: 900, r: 180, vx: 16, vy: -16, fase: 3, op: 0.09 },
  { cx: 980, cy: 120, r: 120, vx: -14, vy: 10, fase: 4.4, op: 0.1 },
];

export const Escena03: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / 30;
  const logo = spring({ frame: f - 4, fps, config: { damping: 16, stiffness: 110 } });

  return (
    <AbsoluteFill>
      <TarjetaTexto n={3} deslizar="izquierda" alinear="izquierda" fondo="transparent">
        <AbsoluteFill style={{ background: `linear-gradient(135deg, ${PALETA.verdeMedio} 0%, ${PALETA.fondoOscuro} 100%)` }} />
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          {FORMAS.map((s, i) => (
            <circle
              key={i}
              cx={s.cx + Math.sin(t * 0.8 + s.fase) * s.vx}
              cy={s.cy + Math.cos(t * 0.7 + s.fase) * s.vy}
              r={s.r}
              fill={PALETA.menta}
              opacity={s.op}
            />
          ))}
          {[0, 1].map((i) => (
            <rect
              key={i}
              x={-200 + i * 260 + Math.sin(t * 0.6 + i) * 30}
              y={620 + i * 90}
              width={1500}
              height={46}
              rx={23}
              fill={PALETA.menta}
              opacity={0.07}
              transform={`rotate(-14 960 540)`}
            />
          ))}
          <circle cx={1560} cy={220} r={380} fill="none" stroke={PALETA.menta} strokeWidth={3} opacity={0.12} />
          <g transform={`translate(${96 + 70} ${54 + 70}) scale(${logo})`} opacity={Math.min(1, logo)}>
            <circle r={70} fill="#fff" />
            <image href={staticFile("logo_icon.png")} x={-42} y={-45} width={84} height={89} />
          </g>
        </svg>
      </TarjetaTexto>
    </AbsoluteFill>
  );
};
