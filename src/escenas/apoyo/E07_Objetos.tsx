import React from "react";
import { oscurecer, aclarar } from "../../componentes/utilidades";

/** Jarra de vidrio con jugo. Base en (x,y). */
export const E07_Jarra: React.FC<{ x: number; y: number; color: string; w?: number; h?: number; nivel?: number }> = ({
  x,
  y,
  color,
  w = 78,
  h = 110,
  nivel = 0.75,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={2} rx={w * 0.62} ry={7} fill="#000" opacity={0.2} />
    <rect x={-w / 2} y={-h} width={w} height={h} rx={10} fill="#FFFFFF" opacity={0.28} />
    <rect x={-w / 2 + 4} y={-h * nivel} width={w - 8} height={h * nivel - 4} rx={7} fill={color} />
    <rect x={w / 6} y={-h * nivel} width={w / 3} height={h * nivel - 4} rx={6} fill={oscurecer(color, 0.18)} />
    <ellipse cx={0} cy={-h * nivel} rx={w / 2 - 4} ry={5} fill={aclarar(color, 0.25)} />
    <rect x={-w / 2 + 8} y={-h + 10} width={7} height={h - 26} rx={3.5} fill="#FFFFFF" opacity={0.5} />
    <path d={`M ${w / 2} ${-h * 0.8} q 30 4 28 ${h * 0.4} q -2 ${h * 0.2} -28 ${h * 0.2}`} fill="none" stroke="#FFFFFF" strokeWidth={7} opacity={0.5} />
    <rect x={-w / 2 - 4} y={-h - 4} width={w + 8} height={8} rx={4} fill="#FFFFFF" opacity={0.55} />
  </g>
);

/** Vaso con jugo. */
export const E07_Vaso: React.FC<{ x: number; y: number; color: string }> = ({ x, y, color }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={2} rx={26} ry={5} fill="#000" opacity={0.2} />
    <path d="M -22 -52 L 22 -52 L 18 0 L -18 0 Z" fill="#FFFFFF" opacity={0.3} />
    <path d="M -20 -36 L 20 -36 L 17 -2 L -17 -2 Z" fill={color} />
    <path d="M -17 -48 L -13 -4" stroke="#FFFFFF" strokeWidth={4} opacity={0.5} strokeLinecap="round" />
  </g>
);

/** Pastel de dos pisos con velas. */
export const E07_Pastel: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={4} rx={118} ry={14} fill="#000" opacity={0.2} />
    <ellipse cx={0} cy={-4} rx={108} ry={13} fill="#F4F0E8" />
    <rect x={-80} y={-62} width={160} height={58} rx={10} fill="#E9C28A" />
    <path d="M -80 -62 Q -62 -42 -44 -62 Q -26 -40 -8 -62 Q 10 -40 28 -62 Q 46 -40 64 -62 L 80 -62 L 80 -70 L -80 -70 Z" fill="#FFF7E8" />
    <rect x={-80} y={-76} width={160} height={14} rx={7} fill="#FFF7E8" />
    <rect x={-52} y={-118} width={104} height={46} rx={9} fill="#F5D6A0" />
    <rect x={-52} y={-124} width={104} height={14} rx={7} fill="#FFF7E8" />
    <rect x={-80} y={-34} width={160} height={8} fill="#03BB83" opacity={0.85} />
    {[-30, 0, 30].map((cx, i) => (
      <g key={cx}>
        <rect x={cx - 3} y={-152} width={6} height={30} rx={2} fill={i % 2 ? "#F2B200" : "#03BB83"} />
        <ellipse cx={cx} cy={-160 + Math.sin(f * 0.3 + i * 2) * 1.5} rx={5} ry={9 + Math.sin(f * 0.4 + i) * 1.2} fill="#FFC857" />
        <ellipse cx={cx} cy={-158} rx={2.5} ry={5} fill="#FFF3C9" />
      </g>
    ))}
    {[-60, -26, 26, 60].map((cx) => (
      <circle key={cx} cx={cx} cy={-80} r={7} fill="#C94B4B" />
    ))}
  </g>
);

/** Copa de licor (silueta de copa de vino, líquido rojizo apagado). Base en (0,0). */
export const E07_Copa: React.FC = () => (
  <g>
    <ellipse cx={0} cy={2} rx={34} ry={6} fill="#000" opacity={0.22} />
    <ellipse cx={0} cy={-2} rx={30} ry={6} fill="#C9CFCC" opacity={0.7} />
    <rect x={-3.5} y={-70} width={7} height={68} fill="#C9CFCC" opacity={0.7} />
    <path d="M -34 -142 Q -34 -78 0 -72 Q 34 -78 34 -142 Z" fill="#E4EAE7" opacity={0.4} />
    <path d="M -31 -112 Q -29 -78 0 -73 Q 29 -78 31 -112 Z" fill="#7C2E33" />
    <path d="M -31 -112 Q 0 -104 31 -112" fill="none" stroke="#9A4349" strokeWidth={3} />
    <path d="M -26 -134 Q -28 -96 -18 -84" fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.5} strokeLinecap="round" />
  </g>
);
