import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, suave } from "../../componentes/utilidades";
import { C3, F3 } from "./paleta";

/** Proyección isométrica. Crea una vista con origen y escala propios. */
export type Pt = { x: number; y: number };
export const vistaIso = (ox: number, oy: number, s: number) => {
  const iso = (x: number, y: number, z = 0): Pt => ({ x: ox + (x - y) * 0.866 * s, y: oy + (x + y) * 0.5 * s - z * s });
  return { iso, s };
};
export type VistaIso = ReturnType<typeof vistaIso>;
export const pts = (...p: Pt[]) => p.map((q) => `${q.x},${q.y}`).join(" ");

/** Fondo papel con retícula isométrica. */
export const PapelC: React.FC<{ oscuro?: boolean }> = ({ oscuro }) => {
  const lineas: React.ReactNode[] = [];
  const col = oscuro ? "#2A2C30" : C3.reticula;
  for (let i = -30; i < 60; i++) {
    lineas.push(<line key={`a${i}`} x1={i * 86.6} y1={0} x2={i * 86.6 + 1080 * 1.732} y2={1080} stroke={col} strokeWidth={1} />);
    lineas.push(<line key={`b${i}`} x1={i * 86.6} y1={0} x2={i * 86.6 - 1080 * 1.732} y2={1080} stroke={col} strokeWidth={1} />);
  }
  return (
    <g>
      <rect width={1920} height={1080} fill={oscuro ? "#1E2023" : C3.papel} />
      {lineas}
    </g>
  );
};

export const Caja: React.FC<{ v: VistaIso; x: number; y: number; z?: number; w: number; d: number; h: number; arriba: string; izq: string; der: string; borde?: string; op?: number }> = ({
  v,
  x,
  y,
  z = 0,
  w,
  d,
  h,
  arriba,
  izq,
  der,
  borde = C3.tinta,
  op = 1,
}) => {
  const i = v.iso;
  return (
    <g stroke={borde} strokeWidth={1.4} strokeLinejoin="round" opacity={op}>
      <polygon points={pts(i(x, y + d, z), i(x + w, y + d, z), i(x + w, y + d, z + h), i(x, y + d, z + h))} fill={izq} />
      <polygon points={pts(i(x + w, y, z), i(x + w, y + d, z), i(x + w, y + d, z + h), i(x + w, y, z + h))} fill={der} />
      <polygon points={pts(i(x, y, z + h), i(x + w, y, z + h), i(x + w, y + d, z + h), i(x, y + d, z + h))} fill={arriba} />
    </g>
  );
};

/** Cara frontal-izquierda (plano y = cte) de un rectángulo: para paneles y ventanas sobre una caja. */
export const PanelY: React.FC<{ v: VistaIso; x: number; y: number; z: number; w: number; h: number; fill: string; borde?: string }> = ({ v, x, y, z, w, h, fill, borde = C3.tinta }) => (
  <polygon points={pts(v.iso(x, y, z), v.iso(x + w, y, z), v.iso(x + w, y, z + h), v.iso(x, y, z + h))} fill={fill} stroke={borde} strokeWidth={1.2} />
);
export const PanelX: React.FC<{ v: VistaIso; x: number; y: number; z: number; d: number; h: number; fill: string; borde?: string }> = ({ v, x, y, z, d, h, fill, borde = C3.tinta }) => (
  <polygon points={pts(v.iso(x, y, z), v.iso(x, y + d, z), v.iso(x, y + d, z + h), v.iso(x, y, z + h))} fill={fill} stroke={borde} strokeWidth={1.2} />
);
export const Piso: React.FC<{ v: VistaIso; x: number; y: number; w: number; d: number; fill: string; op?: number; borde?: string; guiones?: boolean }> = ({ v, x, y, w, d, fill, op = 1, borde, guiones }) => (
  <polygon
    points={pts(v.iso(x, y), v.iso(x + w, y), v.iso(x + w, y + d), v.iso(x, y + d))}
    fill={fill}
    opacity={op}
    stroke={borde}
    strokeWidth={borde ? 2.5 : 0}
    strokeDasharray={guiones ? "12 8" : undefined}
  />
);

export const Ciclon: React.FC<{ v: VistaIso; x: number; y: number; z: number; r: number; h: number; tubo?: number }> = ({ v, x, y, z, r, h, tubo = 260 }) => {
  const b = v.iso(x, y, z);
  const t = v.iso(x, y, z + h);
  const rx = r * v.s * 1.2247;
  const ry = r * v.s * 0.7071;
  const cono = v.iso(x, y, z - h * 1.1);
  return (
    <g stroke={C3.tinta} strokeWidth={1.4}>
      <polygon points={`${b.x - rx},${b.y} ${b.x + rx},${b.y} ${cono.x + 8},${cono.y} ${cono.x - 8},${cono.y}`} fill="#C3C8CB" />
      <path d={`M ${b.x - rx},${b.y} L ${t.x - rx},${t.y} L ${t.x + rx},${t.y} L ${b.x + rx},${b.y} A ${rx} ${ry} 0 0 1 ${b.x - rx},${b.y} Z`} fill="#D7DBDD" />
      <ellipse cx={t.x} cy={t.y} rx={rx} ry={ry} fill="#EEF0F1" />
      {tubo > 0 && <line x1={t.x} y1={t.y} x2={t.x} y2={t.y - tubo} stroke="#9EA4A8" strokeWidth={10} />}
    </g>
  );
};

/** Molino de rodillos isométrico con su ciclón. */
/**
 * Par de molinos de rodillos isométrico (según la foto): bastidor de acero blanco, dos cuerpos crema
 * con panel verde y tolva, un ciclón plateado sobre cada uno con su motor verde, y un ducto que los une.
 * Ocupa w=2.4, d=2.2.
 */
export const MolinoIso: React.FC<{ v: VistaIso; x: number; y: number; alerta?: number }> = ({ v, x, y, alerta = 0 }) => {
  const i = v.iso;
  const pata = (px: number, py: number) => <Caja key={`${px}${py}`} v={v} x={px} y={py} w={0.12} d={0.12} h={1} arriba="#EDEEEA" izq="#E2E3DE" der="#CFD0CA" />;
  const cuerpo = (cx: number) => (
    <g key={cx}>
      <Caja v={v} x={cx} y={y + 0.4} z={1.08} w={1} d={1.5} h={1.25} arriba="#FBFAF6" izq="#F0EEE8" der="#D9D7CE" />
      <PanelY v={v} x={cx + 0.12} y={y + 1.9} z={1.2} w={0.76} h={0.6} fill="#3E9C88" />
      {alerta > 0 && <PanelY v={v} x={cx + 0.12} y={y + 1.9} z={1.2} w={0.76} h={0.6} fill={C3.naranjaC} borde="none" />}
      <Caja v={v} x={cx + 0.15} y={y + 0.7} z={2.33} w={0.7} d={0.9} h={0.3} arriba="#F4F2EC" izq="#E6E4DC" der="#D3D0C6" />
      <Ciclon v={v} x={cx + 0.5} y={y + 1.15} z={3.7} r={0.32} h={0.75} tubo={(5.0 - 4.45) * v.s} />
      {(() => {
        const m = i(cx + 0.95, y + 1.15, 4.1);
        return <ellipse cx={m.x} cy={m.y} rx={0.22 * v.s} ry={0.24 * v.s} fill="#2F8A6E" stroke={C3.tinta} strokeWidth={1.2} />;
      })()}
    </g>
  );
  return (
    <g>
      {pata(x + 0.05, y + 0.3)}
      {pata(x + 2.23, y + 0.3)}
      <Caja v={v} x={x} y={y + 0.2} z={1} w={2.4} d={1.9} h={0.08} arriba="#F2F2EE" izq="#E2E3DE" der="#CFD0CA" />
      {pata(x + 0.05, y + 1.98)}
      {pata(x + 2.23, y + 1.98)}
      {cuerpo(x + 0.1)}
      {cuerpo(x + 1.3)}
      <Caja v={v} x={x} y={y + 1} z={5} w={2.4} d={0.3} h={0.3} arriba="#E8EBEC" izq="#D7DBDD" der="#C3C8CB" />
    </g>
  );
};

/**
 * Edificio de Molino de Oriente en isométrico (según la foto): torre crema de varios pisos con retícula
 * naranja y ala baja con techo a dos aguas. `torre` = [w, d, pisos]; el ala sale hacia +x.
 */
export const EdificioIso: React.FC<{ v: VistaIso; x: number; y: number; torre?: [number, number, number]; ala?: [number, number, number] }> = ({
  v,
  x,
  y,
  torre = [3.6, 3.6, 6],
  ala = [6, 3, 3.2],
}) => {
  const i = v.iso;
  const N = "#EE9440";
  const [tw, td, pisos] = torre;
  const hp = 1.25; // alto de piso
  const th = pisos * hp + 0.4;
  const [aw, ad, ah] = ala;
  const ax = x + tw;
  const ay = y + (td - ad) / 2;
  const cumbre = ah + 1.1;
  const banda = (cara: "y" | "x", z: number, alto = 0.14) =>
    cara === "y" ? <PanelY v={v} x={x} y={y + td} z={z} w={tw} h={alto} fill={N} borde="none" /> : <PanelX v={v} x={x + tw} y={y} z={z} d={td} h={alto} fill={N} borde="none" />;
  const ventanas: React.ReactNode[] = [];
  for (let p = 1; p < pisos; p++) {
    for (let b = 0; b < 3; b++) {
      ventanas.push(<PanelY key={`y${p}${b}`} v={v} x={x + 0.3 + b * (tw / 3)} y={y + td} z={p * hp + 0.35} w={tw / 3 - 0.6} h={0.6} fill="#5E6C70" borde="#3A3F42" />);
      ventanas.push(<PanelX key={`x${p}${b}`} v={v} x={x + tw} y={y + 0.3 + b * (td / 3)} z={p * hp + 0.35} d={td / 3 - 0.6} h={0.6} fill="#5E6C70" borde="#3A3F42" />);
    }
  }
  const P = (px: number, py: number, pz: number) => i(px, py, pz);
  return (
    <g>
      {/* torre */}
      <Caja v={v} x={x} y={y} w={tw} d={td} h={th} arriba="#F6EBC4" izq="#F2E3A9" der="#DDCB8E" />
      {ventanas}
      {Array.from({ length: pisos }).map((_, p) => (
        <g key={p}>
          {banda("y", (p + 1) * hp - 0.07)}
          {banda("x", (p + 1) * hp - 0.07)}
        </g>
      ))}
      {[0, 1, 2, 3].map((b) => (
        <g key={b}>
          <PanelY v={v} x={x + Math.min(tw - 0.14, b * (tw / 3))} y={y + td} z={0} w={0.14} h={th} fill={N} borde="none" />
          <PanelX v={v} x={x + tw} y={y + Math.min(td - 0.14, b * (td / 3))} z={0} d={0.14} h={th} fill={N} borde="none" />
        </g>
      ))}
      <PanelY v={v} x={x + 0.3} y={y + td} z={th - 1.05} w={tw - 0.6} h={0.65} fill="#FFFFFF" borde={N} />
      <Caja v={v} x={x + 0.9} y={y + 0.9} z={th} w={1.6} d={1.6} h={0.7} arriba="#F6EBC4" izq="#F2E3A9" der="#DDCB8E" />
      {/* ala baja: muros + hastial + techo a dos aguas */}
      <Caja v={v} x={ax} y={ay} w={aw} d={ad} h={ah} arriba="#EFE2B2" izq="#F0DEA2" der="#D8C68C" />
      <polygon points={pts(P(ax + aw, ay, ah), P(ax + aw, ay + ad, ah), P(ax + aw, ay + ad / 2, cumbre))} fill="#D8C68C" stroke={C3.tinta} strokeWidth={1.4} />
      <polyline points={pts(P(ax + aw, ay, ah), P(ax + aw, ay + ad / 2, cumbre), P(ax + aw, ay + ad, ah))} fill="none" stroke={N} strokeWidth={5} />
      <polygon points={pts(P(ax, ay + ad / 2, cumbre), P(ax + aw, ay + ad / 2, cumbre), P(ax + aw, ay + ad, ah), P(ax, ay + ad, ah))} fill="#E7D7A0" stroke={C3.tinta} strokeWidth={1.4} />
      <PanelY v={v} x={ax} y={ay + ad} z={ah - 0.14} w={aw} h={0.14} fill={N} borde="none" />
      <PanelY v={v} x={ax} y={ay + ad} z={ah / 2} w={aw} h={0.12} fill={N} borde="none" />
      {[0.6, 2.2, 3.8].map((wx) => (
        <PanelY key={wx} v={v} x={ax + wx} y={ay + ad} z={ah * 0.62} w={1.1} h={0.55} fill="#5E6C70" borde="#3A3F42" />
      ))}
      {[1.2, 4.2].map((dx) => (
        <PanelY key={dx} v={v} x={ax + dx} y={ay + ad} z={0} w={0.6} h={1.2} fill="#2F3437" />
      ))}
      {[0.4, 2.2].map((dx) => (
        <PanelY key={dx} v={v} x={x + dx} y={y + td} z={0} w={0.6} h={1.1} fill="#2F3437" />
      ))}
    </g>
  );
};

/** Persona pequeña, sin rostro, para vistas isométricas. */
export const PersonaIso: React.FC<{ v: VistaIso; x: number; y: number; bulto?: boolean; color?: string; resalte?: number; piel?: string; escala?: number; cofia?: boolean; op?: number }> = ({
  v,
  x,
  y,
  bulto,
  color = "#FFFFFF",
  resalte = 0,
  piel = "#B07A55",
  escala = 1,
  cofia = true,
  op = 1,
}) => {
  const p = v.iso(x, y);
  return (
    <g transform={`translate(${p.x},${p.y}) scale(${escala})`} stroke={C3.tinta} strokeWidth={1.4} opacity={op}>
      {resalte > 0 && <ellipse cx={0} cy={0} rx={34 * resalte} ry={17 * resalte} fill="none" stroke={C3.naranjaC} strokeWidth={3} />}
      <ellipse cx={0} cy={0} rx={16} ry={7} fill="#000" opacity={0.12} stroke="none" />
      <rect x={-8} y={-42} width={7} height={42} fill={color === "#FFFFFF" ? "#E9E7E2" : color} />
      <rect x={1} y={-42} width={7} height={42} fill={color} />
      <rect x={-11} y={-78} width={22} height={40} rx={5} fill={color} />
      <circle cx={0} cy={-88} r={9} fill={piel} />
      {cofia && <path d="M -9,-90 A 9 9 0 0 1 9,-90 Z" fill="#FFFFFF" />}
      {bulto && <rect x={-20} y={-96} width={30} height={14} rx={4} fill={C3.bulto} transform="rotate(-12 -5 -89)" />}
    </g>
  );
};

/** Llamada técnica: punto + línea + número + título + subtítulo. Se dibuja según `p` (0→1). */
export const Llamada: React.FC<{ desde: Pt; a: Pt; n: string; titulo: string; sub?: string; izquierda?: boolean; p?: number; claro?: boolean }> = ({
  desde,
  a,
  n,
  titulo,
  sub,
  izquierda,
  p = 1,
  claro,
}) => {
  const dx = izquierda ? -1 : 1;
  const l1 = Math.hypot(a.x - desde.x, a.y - desde.y);
  const total = l1 + 40;
  const largo = total * Math.min(1, p * 1.6);
  const texto = Math.max(0, Math.min(1, (p - 0.55) / 0.45));
  const tinta = claro ? "#F4F2EE" : C3.tinta;
  return (
    <g>
      <circle cx={desde.x} cy={desde.y} r={6 * Math.min(1, p * 4)} fill={C3.naranjaC} />
      <polyline points={`${desde.x},${desde.y} ${a.x},${a.y} ${a.x + dx * 40},${a.y}`} fill="none" stroke={tinta} strokeWidth={1.8} strokeDasharray={`${largo} ${total}`} />
      <g transform={`translate(${a.x + dx * 52},${a.y})`} opacity={texto}>
        <text x={0} y={-6} textAnchor={izquierda ? "end" : "start"} fontFamily={F3.apoyo} fontWeight={700} fontSize={26} fill={C3.naranjaC} letterSpacing={2}>
          {n}
        </text>
        <text x={izquierda ? -46 : 46} y={-6} textAnchor={izquierda ? "end" : "start"} fontFamily={F3.apoyo} fontWeight={700} fontSize={26} fill={tinta} letterSpacing={1.5}>
          {titulo}
        </text>
        {sub && (
          <text x={izquierda ? -46 : 46} y={26} textAnchor={izquierda ? "end" : "start"} fontFamily={F3.apoyo} fontSize={23} fill={claro ? "#B9BBBF" : C3.tintaSuave}>
            {sub}
          </text>
        )}
      </g>
    </g>
  );
};

/** Progreso 0→1 entre dos cuadros, con easing suave. */
export const useP = (desde: number, dur = 18) => {
  const f = useCurrentFrame();
  return interpolate(f, [desde, desde + dur], [0, 1], { ...clamp, easing: suave });
};

/** Tachado rojo (la única aparición del rojo): dos trazos que se dibujan con `p`. */
export const Tachado: React.FC<{ cx: number; cy: number; r: number; p: number; ancho?: number }> = ({ cx, cy, r, p, ancho = 12 }) => {
  const L = r * 2 * Math.SQRT2;
  return (
    <g stroke={C3.rojo} strokeWidth={ancho} strokeLinecap="round" fill="none">
      <circle cx={cx} cy={cy} r={r} strokeDasharray={`${2 * Math.PI * r * Math.min(1, p * 1.5)} ${2 * Math.PI * r}`} transform={`rotate(-135 ${cx} ${cy})`} />
      <line x1={cx - r * 0.7} y1={cy - r * 0.7} x2={cx + r * 0.7} y2={cy + r * 0.7} strokeDasharray={`${L * Math.max(0, (p - 0.5) * 2)} ${L}`} />
    </g>
  );
};

/** Capa clara de acabado para C (sin viñeta fuerte). */
export const AcabadoC: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 75% at 55% 50%, rgba(0,0,0,0) 60%, rgba(60,50,40,0.10) 100%)", pointerEvents: "none" }} />
);
