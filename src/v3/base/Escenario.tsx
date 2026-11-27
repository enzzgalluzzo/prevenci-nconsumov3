import React from "react";
import { AbsoluteFill, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C3 } from "./paleta";

/** Lienzo SVG 1920×1080 con un acercamiento lento de cámara (da vida a cuadros quietos). */
export const Lienzo3: React.FC<{ children: React.ReactNode; zoom?: [number, number]; centro?: [number, number]; fondo?: string }> = ({
  children,
  zoom = [1, 1.04],
  centro = [960, 540],
  fondo,
}) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const s = interpolate(f, [0, durationInFrames], zoom);
  return (
    <AbsoluteFill style={{ background: fondo }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(${centro[0]},${centro[1]}) scale(${s}) translate(${-centro[0]},${-centro[1]})`}>{children}</g>
      </svg>
    </AbsoluteFill>
  );
};

/** Polvo de harina que flota (determinista). */
export const Polvo3: React.FC<{ semilla: string; x: number; y: number; ancho: number; alto: number; n?: number; color?: string; op?: number; inclinacion?: number }> = ({
  semilla,
  x,
  y,
  ancho,
  alto,
  n = 60,
  color = "#FFE2B5",
  op = 0.6,
  inclinacion = 0,
}) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const px = random(`${semilla}x${i}`) * ancho;
        const py0 = random(`${semilla}y${i}`) * alto;
        const v = 0.15 + random(`${semilla}v${i}`) * 0.4;
        const py = (((py0 - f * v) % alto) + alto) % alto;
        const dx = Math.sin(f * 0.03 * v + i) * 14 + (alto - py) * inclinacion;
        return <circle key={i} cx={x + px + dx} cy={y + py} r={1 + random(`${semilla}r${i}`) * 2.6} fill={color} opacity={op * (0.25 + 0.75 * random(`${semilla}o${i}`))} />;
      })}
    </g>
  );
};

/** Viñeta + grano fijo. */
export const Acabado3: React.FC<{ vineta?: number; color?: string; grano?: number }> = ({ vineta = 0.35, color = "20,16,12", grano = 0.05 }) => (
  <>
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 78% 72% at 50% 45%, rgba(${color},0) 55%, rgba(${color},${vineta}) 100%)`, pointerEvents: "none" }} />
    <AbsoluteFill style={{ opacity: grano, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <svg width={1920} height={1080}>
        <filter id="v3-grano">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#v3-grano)" />
      </svg>
    </AbsoluteFill>
  </>
);

/* ─────────────────────── piezas de planta ─────────────────────── */

/** Molino de rodillos (cuerpo blanco, paneles verde azulado, ciclón plateado). `silueta` para el estilo B. */
export const Molino: React.FC<{ x: number; base: number; silueta?: boolean; borde?: string; escala?: number; marcha?: number }> = ({ x, base, silueta, borde, escala = 1, marcha = 0 }) => {
  // Según la foto de referencia: dos molinos de rodillos (cuerpo crema con panel verde) sobre un
  // bastidor de acero blanco; encima de cada uno, un ciclón plateado con su motor verde redondo,
  // y un ducto plateado que los une arriba y sube al techo.
  const s = !!silueta;
  const k = (col: string) => (s ? C3.sombraB : col);
  const giro = marcha;
  const B = borde && s ? borde : null;
  const unidad = (ux: number) => (
    <g key={ux}>
      {/* bajante del ducto al ciclón */}
      <rect x={ux + 80} y={-890} width={20} height={92} fill={k("#B9BEC0")} />
      {/* ciclón */}
      <rect x={ux + 55} y={-800} width={70} height={92} fill={k("#CDD2D4")} />
      {!s && <rect x={ux + 55} y={-800} width={22} height={92} fill="#E4E8E9" />}
      <path d={`M ${ux + 55},-708 L ${ux + 125},-708 L ${ux + 97},-596 L ${ux + 83},-596 Z`} fill={k("#BDC3C5")} />
      {!s && <path d={`M ${ux + 55},-708 L ${ux + 77},-708 L ${ux + 86},-596 L ${ux + 83},-596 Z`} fill="#D6DBDC" />}
      <rect x={ux + 84} y={-596} width={12} height={40} fill={k("#A9AFB1")} />
      {/* motor verde */}
      <rect x={ux + 124} y={-780} width={20} height={14} fill={k("#9EA4A6")} />
      <circle cx={ux + 160} cy={-772} r={26} fill={k("#2F8A6E")} />
      {!s && <circle cx={ux + 160} cy={-772} r={10} fill="#1F5E4B" />}
      {!s && <circle cx={ux + 160} cy={-772} r={26} fill="none" stroke="#3FA184" strokeWidth={4} />}
      {/* tolva */}
      <path d={`M ${ux - 8},-560 L ${ux + 188},-560 L ${ux + 164},-482 L ${ux + 16},-482 Z`} fill={k("#E9E7DF")} />
      {!s && <path d={`M ${ux + 150},-560 L ${ux + 188},-560 L ${ux + 164},-482 L ${ux + 140},-482 Z`} fill="#D6D3C9" />}
      {/* cuerpo */}
      <rect x={ux} y={-482} width={180} height={222} fill={k("#F2F1EB")} />
      <rect x={ux + 152} y={-482} width={28} height={222} fill={k("#D9D7CE")} />
      {!s && (
        <>
          <rect x={ux + 14} y={-460} width={124} height={62} fill="#E6E4DC" />
          <rect x={ux + 14} y={-386} width={124} height={110} fill="#3E9C88" />
          <rect x={ux + 14} y={-386} width={124} height={12} fill="#2E7A6A" />
          <rect x={ux + 34} y={-358} width={84} height={44} fill="#1F3D37" />
          {[0, 1].map((i) => {
            const cx = ux + 56 + i * 40;
            const g = i ? -giro : giro;
            return (
              <g key={i}>
                <circle cx={cx} cy={-336} r={17} fill="#8D9799" />
                <line x1={cx} y1={-336} x2={cx + Math.cos(g) * 15} y2={-336 + Math.sin(g) * 15} stroke="#3E4A4B" strokeWidth={4} />
              </g>
            );
          })}
          <circle cx={ux + 166} cy={-440} r={7} fill="#C9553F" />
          <circle cx={ux + 166} cy={-418} r={7} fill="#5A9E5A" />
          <circle cx={ux + 4} cy={-330} r={20} fill="none" stroke="#8D9799" strokeWidth={5} />
        </>
      )}
      {B && <rect x={ux + 178} y={-482} width={4} height={222} fill={B} />}
      {B && <rect x={ux + 123} y={-800} width={4} height={92} fill={B} opacity={0.8} />}
    </g>
  );
  return (
    <g transform={`translate(${x},${base}) scale(${escala})`}>
      {/* ducto superior que sube al techo */}
      <rect x={60} y={-904} width={460} height={30} fill={k("#C3C8CA")} />
      {!s && <rect x={60} y={-904} width={460} height={9} fill="#DADEDF" />}
      <rect x={480} y={-1500} width={40} height={600} fill={k("#B7BBBC")} />
      {B && <rect x={518} y={-1500} width={4} height={626} fill={B} opacity={0.7} />}
      {/* bastidor de acero blanco */}
      <rect x={8} y={-262} width={500} height={18} fill={k("#E9EAE6")} />
      {[18, 248, 482].map((lx) => (
        <rect key={lx} x={lx} y={-246} width={16} height={246} fill={k("#DCDDD8")} />
      ))}
      <rect x={18} y={-70} width={480} height={10} fill={k("#D2D3CE")} />
      {!s && <rect x={8} y={-246} width={500} height={5} fill="#C9CAC4" />}
      {B && <rect x={496} y={-262} width={4} height={262} fill={B} opacity={0.7} />}
      {unidad(40)}
      {unidad(270)}
    </g>
  );
};

/** Bulto de harina (centro en 0,0; 116×56). */
export const Bulto: React.FC<{ x?: number; y?: number; rot?: number; silueta?: string; escala?: number }> = ({ x = 0, y = 0, rot = 0, silueta, escala = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${escala})`}>
    <rect x={-58} y={-28} width={116} height={56} rx={10} fill={silueta ?? C3.bulto} />
    {!silueta && (
      <>
        <rect x={-58} y={8} width={116} height={20} rx={8} fill={C3.bultoSombra} />
        <rect x={-14} y={-28} width={26} height={56} fill={C3.franjaBulto} opacity={0.85} />
      </>
    )}
  </g>
);

/** Pose para cargar un bulto en brazos, delante del pecho (<Persona {...CARGA} delante={<BultoBrazos/>}/>). */
export const CARGA = { brazoCerca: [22, 78] as [number, number], brazoLejos: [30, 74] as [number, number], cabeza: 4 };
export const BultoBrazos: React.FC<{ silueta?: string }> = ({ silueta }) => <Bulto x={96} y={-422} escala={1.3} silueta={silueta} />;

/** Estiba de bultos sobre una base de madera. `filas` × 3. */
export const Pila: React.FC<{ x: number; base: number; filas?: number; silueta?: string; borde?: string }> = ({ x, base, filas = 4, silueta, borde }) => (
  <g transform={`translate(${x},${base})`}>
    <rect x={0} y={-30} width={380} height={30} fill={silueta ?? C3.madera} />
    {!silueta && <rect x={0} y={-30} width={380} height={8} fill="#B39A7C" />}
    {Array.from({ length: filas }).map((_, fila) =>
      [0, 1, 2].map((col) => <Bulto key={`${fila}-${col}`} x={col * 122 + (fila % 2) * 14 + 62} y={-30 - fila * 58 - 29} silueta={silueta} />),
    )}
    {silueta && borde && <rect x={378} y={-30 - filas * 58} width={4} height={filas * 58 + 30} fill={borde} opacity={0.7} />}
  </g>
);

/** Interior de planta, estilo A: muro crema, ventanas altas con haces de luz, columnas y piso. */
export const NaveA: React.FC<{ piso?: number; ventanas?: number; x0?: number; frio?: boolean }> = ({ piso = 840, ventanas = 5, x0 = 760, frio }) => (
  <g>
    <rect width={1920} height={piso} fill={frio ? "#D9D6CC" : C3.muro} />
    <rect width={1920} height={40} fill={frio ? "#C2BFB4" : C3.muroOscuro} />
    {Array.from({ length: ventanas }).map((_, i) => {
      const vx = x0 + i * 220;
      return (
        <g key={i}>
          <rect x={vx} y={90} width={180} height={230} fill={frio ? "#EEF0EE" : C3.ventana} />
          <rect x={vx + 86} y={90} width={8} height={230} fill={C3.marco} />
          <rect x={vx} y={200} width={180} height={8} fill={C3.marco} />
          <polygon points={`${vx},320 ${vx + 180},320 ${vx + 20},${piso} ${vx - 200},${piso}`} fill="#FFFFFF" opacity={0.15} />
        </g>
      );
    })}
    <rect x={700} y={40} width={26} height={piso - 40} fill={C3.viga} />
    <rect x={1866} y={40} width={26} height={piso - 40} fill={C3.viga} />
    <rect y={piso} width={1920} height={1080 - piso} fill={frio ? "#BDB8AC" : C3.piso} />
    <rect y={piso} width={1920} height={6} fill={C3.pisoLinea} />
    <rect y={piso + 70} width={1920} height={8} fill={C3.franjaPiso} opacity={0.8} />
  </g>
);

/** Interior oscuro con ventanal en contraluz, estilo B. Devuelve fondo + haces; el polvo va aparte. */
export const NaveB: React.FC<{ id: string; piso?: number; vx?: number; vy?: number; vw?: number; vh?: number; luz?: number; tono?: "ambar" | "frio" }> = ({
  id,
  piso = 860,
  vx = 980,
  vy = 70,
  vw = 820,
  vh = 600,
  luz = 1,
  tono = "ambar",
}) => {
  const frio = tono === "frio";
  const c1 = frio ? "#D8E6F0" : "#FFE1A8";
  const c2 = frio ? "#7FA3C0" : "#F2A253";
  const c3 = frio ? "#2E4A66" : "#B95A22";
  const haz = frio ? "#BFD6EA" : "#F7B86A";
  const cols = 4;
  const filas = 3;
  return (
    <g>
      <defs>
        <radialGradient id={`${id}-v`} cx="0.55" cy="0.45" r="0.7">
          <stop offset="0" stopColor={c1} />
          <stop offset="0.5" stopColor={c2} />
          <stop offset="1" stopColor={c3} />
        </radialGradient>
        <linearGradient id={`${id}-h`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={haz} stopOpacity={0.42 * luz} />
          <stop offset="1" stopColor={haz} stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${id}-p`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={frio ? "#1B2530" : "#3A2618"} />
          <stop offset="1" stopColor="#0E0C0B" />
        </linearGradient>
        <filter id={`${id}-b`}>
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>
      <rect width={1920} height={piso} fill="#1A1819" />
      <rect x={vx} y={vy} width={vw} height={vh} fill={`url(#${id}-v)`} opacity={0.35 + 0.65 * luz} />
      {Array.from({ length: cols + 1 }).map((_, i) => (
        <rect key={`c${i}`} x={vx + (i * vw) / cols - 7} y={vy} width={14} height={vh} fill="#1A1819" />
      ))}
      {Array.from({ length: filas + 1 }).map((_, i) => (
        <rect key={`f${i}`} x={vx - 7} y={vy + (i * vh) / filas - 7} width={vw + 14} height={14} fill="#1A1819" />
      ))}
      <rect x={vx} y={vy} width={vw} height={vh} fill={c1} opacity={0.22 * luz} filter={`url(#${id}-b)`} />
      <polygon points={`${vx},${vy + 20} ${vx + vw},${vy + 20} ${vx + vw - 600},${piso} ${vx - 860},${piso}`} fill={`url(#${id}-h)`} />
      <polygon points={`${vx + 200},${vy + 20} ${vx + 520},${vy + 20} ${vx - 80},${piso} ${vx - 460},${piso}`} fill={`url(#${id}-h)`} opacity={0.7} />
      <rect y={piso} width={1920} height={1080 - piso} fill={`url(#${id}-p)`} />
      <ellipse cx={vx + 170} cy={piso + 20} rx={700} ry={40} fill={c2} opacity={0.18 * luz} filter={`url(#${id}-b)`} />
    </g>
  );
};

/** Sombra elíptica en el piso. */
export const SombraPiso: React.FC<{ x: number; y: number; ancho?: number; op?: number }> = ({ x, y, ancho = 110, op = 0.14 }) => (
  <ellipse cx={x} cy={y + 4} rx={ancho} ry={ancho * 0.13} fill="#000" opacity={op} />
);

/* ─────────────────────── edificio de la planta ─────────────────────── */

/** Ventana de varios vidrios (marco oscuro). */
const Ventana: React.FC<{ x: number; y: number; w: number; h: number; cols?: number; filas?: number; vidrio: string; marco: string; brillo?: boolean }> = ({
  x,
  y,
  w,
  h,
  cols = 3,
  filas = 2,
  vidrio,
  marco,
  brillo = true,
}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={marco} />
    <rect x={x + 4} y={y + 4} width={w - 8} height={h - 8} fill={vidrio} />
    {brillo && <polygon points={`${x + 4},${y + 4} ${x + w * 0.45},${y + 4} ${x + 4},${y + h * 0.6}`} fill="#FFFFFF" opacity={0.18} />}
    {Array.from({ length: cols - 1 }).map((_, i) => (
      <rect key={`c${i}`} x={x + ((i + 1) * w) / cols - 1.5} y={y} width={3} height={h} fill={marco} />
    ))}
    {Array.from({ length: filas - 1 }).map((_, i) => (
      <rect key={`f${i}`} x={x} y={y + ((i + 1) * h) / filas - 1.5} width={w} height={3} fill={marco} />
    ))}
    <rect x={x - 4} y={y + h} width={w + 8} height={5} fill={marco} opacity={0.5} />
  </g>
);

/**
 * Fachada de Molino de Oriente según la foto: torre de seis pisos color crema con retícula naranja
 * (pilastras y cornisas), aviso con el logo arriba, ala baja a la derecha con hastial delineado en
 * naranja y una plataforma de cargue de concreto al pie. Coordenadas locales: piso en y=0, ancho ~1080.
 * modo "noche": muros oscuros y algunas ventanas encendidas (estilo B).
 */
export const FachadaMolino: React.FC<{ x: number; base: number; escala?: number; modo?: "dia" | "noche"; semilla?: string }> = ({ x, base, escala = 1, modo = "dia", semilla = "fm" }) => {
  const noche = modo === "noche";
  const muro = noche ? "#1A1817" : "#F2E3A9";
  const muroAla = noche ? "#191716" : "#F0DEA2";
  const naranja = noche ? "#2B2119" : "#EE9440";
  const marco = noche ? "#0E0D0D" : "#3A3F42";
  const vidrio = (k: string) => (noche ? (random(`${semilla}${k}`) > 0.62 ? "#E9A55A" : "#221F1D") : "#6F8590");
  const pisos = [-640, -520, -400, -280, -160];
  const bahias = [0, 145, 290];
  return (
    <g transform={`translate(${x},${base}) scale(${escala})`}>
      {/* edificio gris detrás */}
      <rect x={380} y={-600} width={640} height={600} fill={noche ? "#141313" : "#D3D6D8"} />
      {!noche && <rect x={380} y={-600} width={640} height={14} fill="#E4E6E7" />}
      {/* torre */}
      <rect x={120} y={-830} width={180} height={80} fill={muro} />
      <rect x={110} y={-836} width={200} height={12} fill={naranja} />
      <rect x={0} y={-770} width={440} height={770} fill={muro} />
      <rect x={-6} y={-776} width={452} height={20} fill={naranja} />
      {bahias.map((bx, i) =>
        [-760, ...pisos].map((py, j) =>
          j === 0 ? null : <Ventana key={`${i}-${j}`} x={bx + 38} y={py + 34} w={76} h={64} vidrio={vidrio(`${i}-${j}`)} marco={marco} brillo={!noche} />,
        ),
      )}
      {/* retícula naranja */}
      {[0, 145, 290, 424].map((vx) => (
        <rect key={vx} x={vx} y={-770} width={16} height={770} fill={naranja} />
      ))}
      {pisos.map((py) => (
        <rect key={py} x={0} y={py} width={440} height={16} fill={naranja} />
      ))}
      <rect x={0} y={-40} width={440} height={14} fill={naranja} />
      {/* aviso */}
      <rect x={34} y={-748} width={372} height={92} fill={noche ? "#2A2826" : "#FFFFFF"} />
      <image href={staticFile("logo_full.png")} x={90} y={-744} width={260} height={84} preserveAspectRatio="xMidYMid meet" opacity={noche ? 0.25 : 1} />
      {/* puertas de la torre */}
      {[160, 305].map((dx) => (
        <rect key={dx} x={dx + 34} y={-150} width={64} height={150} fill={noche ? "#0E0D0D" : "#2F3437"} />
      ))}
      {/* ala baja con hastial */}
      <path d="M 440,0 L 440,-300 L 770,-384 L 1080,-300 L 1080,0 Z" fill={muroAla} />
      <polyline points="440,-300 770,-384 1080,-300" fill="none" stroke={naranja} strokeWidth={18} strokeLinejoin="miter" />
      <rect x={440} y={-310} width={18} height={310} fill={naranja} />
      <rect x={1062} y={-310} width={18} height={310} fill={naranja} />
      <rect x={440} y={-160} width={640} height={16} fill={naranja} />
      <Ventana x={560} y={-268} w={130} h={78} cols={4} vidrio={vidrio("a1")} marco={marco} brillo={!noche} />
      <Ventana x={500} y={-262} w={50} h={70} cols={1} filas={2} vidrio={vidrio("a0")} marco={marco} brillo={!noche} />
      <Ventana x={860} y={-268} w={150} h={78} cols={4} vidrio={vidrio("a2")} marco={marco} brillo={!noche} />
      {!noche && (
        <>
          <rect x={720} y={-200} width={56} height={40} fill="#E8E9E6" />
          <rect x={782} y={-200} width={56} height={40} fill="#E8E9E6" />
          <circle cx={748} cy={-180} r={14} fill="#C9CBC7" />
          <circle cx={810} cy={-180} r={14} fill="#C9CBC7" />
        </>
      )}
      {[620, 920].map((dx) => (
        <rect key={dx} x={dx} y={-136} width={70} height={136} fill={noche ? "#0E0D0D" : "#2F3437"} />
      ))}
      <rect x={760} y={-120} width={60} height={22} fill={marco} opacity={0.6} />
      {/* plataforma de cargue */}
      <rect x={-40} y={-34} width={1160} height={34} fill={noche ? "#121110" : "#A8A49B"} />
      <rect x={-40} y={-34} width={1160} height={6} fill={noche ? "#1D1B1A" : "#C2BEB5"} />
    </g>
  );
};
