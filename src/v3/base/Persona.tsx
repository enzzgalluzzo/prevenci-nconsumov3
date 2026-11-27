import React from "react";
import { staticFile } from "remotion";

/**
 * Personaje adulto de la v3 (estilo editorial): proporciones reales (~7,5 cabezas), rasgos sobrios,
 * sombras duras de dos tonos. Articulado por ángulos para poder animarlo.
 *
 * Coordenadas locales: pies en y=0, centro en x=0. Mide ~600 unidades × escala.
 * Ángulos en grados. Brazos y piernas: [proximal, distal].
 *  - perfil: 0 = colgando hacia abajo; positivo = hacia adelante (hacia donde mira). El distal es
 *    relativo al proximal (codo positivo = el antebrazo sube hacia adelante; rodilla negativa = se dobla).
 *  - frente: brazo 0 = abajo; positivo = se abre hacia afuera. Codo positivo = el antebrazo va hacia el centro.
 */
export type Par = [number, number];

export type ColoresPersona = {
  piel: string;
  pielSombra: string;
  arriba: string; // camisa / chaqueta
  arribaSombra: string;
  abajo: string; // pantalón
  abajoSombra: string;
  calzado: string;
  pelo: string;
  rasgos: string;
};

export type Expresion = "neutra" | "seria" | "preocupada" | "cansada" | "sonrisa" | "triste";

export type PersonaProps = {
  x: number;
  y: number;
  escala?: number;
  vista?: "perfil" | "frente";
  espejo?: boolean; // perfil: mira a la izquierda
  ropa?: "operario" | "civil" | "salud";
  piel?: string;
  camisa?: string;
  pantalon?: string;
  pelo?: "corto" | "largo" | "cola" | "rapado";
  colorPelo?: string;
  nino?: boolean;
  brazoCerca?: Par;
  brazoLejos?: Par;
  piernaCerca?: Par;
  piernaLejos?: Par;
  cabeza?: number; // inclinación de la cabeza (perfil: + hacia adelante/abajo)
  inclinar?: number; // inclinación del torso desde la cadera
  expresion?: Expresion;
  ojos?: number; // 1 abiertos, 0 cerrados
  mirar?: number; // frente: -1 mira a la izquierda de la pantalla, 1 a la derecha
  /** silueta: todo de un color, con borde de luz opcional del lado `ladoLuz` (1 derecha, -1 izquierda) */
  silueta?: { color: string; borde?: string; ladoLuz?: 1 | -1; grosor?: number };
  enManoCerca?: React.ReactNode;
  enManoLejos?: React.ReactNode;
  /** si es true (por defecto) el pie más bajo queda en el piso */
  anclar?: boolean;
  /** objeto que va detrás del torso y delante del brazo lejano (p. ej. bulto al hombro) */
  alHombro?: React.ReactNode;
  /** objeto delante del torso y detrás del brazo cercano (p. ej. bulto cargado en brazos) */
  delante?: React.ReactNode;
  opacity?: number;
};

const R = Math.PI / 180;
const sombra = (hex: string, f = 0.16) => {
  const n = parseInt(hex.replace("#", ""), 16);
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v * (1 - f))));
  return `#${((1 << 24) | (c((n >> 16) & 255) << 16) | (c((n >> 8) & 255) << 8) | c(n & 255)).toString(16).slice(1)}`;
};

/** Punto final de un segmento que parte de (x,y) con ángulo a (0 = abajo, + = hacia +x). */
const seg = (x: number, y: number, len: number, a: number) => ({ x: x + Math.sin(a * R) * len, y: y + Math.cos(a * R) * len });

/** Caminata: ángulos para un ciclo de paso. f en cuadros, `ritmo` = cuadros por paso doble. */
export const caminata = (f: number, ritmo = 30, amplitud = 1) => {
  const t = (f / ritmo) * Math.PI * 2;
  const pierna = (fase: number): Par => {
    const s = Math.sin(t + fase);
    return [24 * amplitud * s, -Math.max(0, 46 * amplitud * Math.sin(t + fase - 1.1))];
  };
  const brazo = (fase: number): Par => [-18 * amplitud * Math.sin(t + fase), 18 + 10 * amplitud * Math.max(0, Math.sin(t + fase + Math.PI))];
  return {
    piernaCerca: pierna(0),
    piernaLejos: pierna(Math.PI),
    brazoCerca: brazo(0),
    brazoLejos: brazo(Math.PI),
  };
};

export const Persona: React.FC<PersonaProps> = (p) => {
  const {
    x,
    y,
    escala = 1,
    vista = "perfil",
    espejo = false,
    ropa = "operario",
    piel = "#B9805A",
    nino = false,
    brazoCerca = [4, 12],
    brazoLejos = [-4, 12],
    piernaCerca = [3, 0],
    piernaLejos = [-3, 0],
    cabeza = 0,
    inclinar = 0,
    expresion = "neutra",
    ojos = 1,
    silueta,
    anclar = true,
    opacity = 1,
  } = p;

  const k = nino ? 0.56 : 1; // largo del cuerpo
  const kh = nino ? 0.8 : 1; // cabeza
  const kw = nino ? 0.66 : 1; // grosores

  const op = ropa === "operario";
  const base: ColoresPersona = {
    piel,
    pielSombra: sombra(piel, 0.2),
    arriba: op ? "#F4F2EE" : ropa === "salud" ? "#FAFAF8" : p.camisa ?? "#5B7186",
    arribaSombra: op ? "#D1CCC3" : ropa === "salud" ? "#D9DADA" : sombra(p.camisa ?? "#5B7186", 0.2),
    abajo: op ? "#EEEBE5" : p.pantalon ?? "#3B3F46",
    abajoSombra: op ? "#C9C4BA" : sombra(p.pantalon ?? "#3B3F46", 0.22),
    calzado: "#2A2826",
    pelo: p.colorPelo ?? "#2B211C",
    rasgos: "#2E211A",
  };
  const pinta = (c: ColoresPersona, plano: boolean) => (
    <Cuerpo {...p} c={c} plano={plano} k={k} kh={kh} kw={kw} vista={vista} ropa={ropa} brazoCerca={brazoCerca} brazoLejos={brazoLejos} piernaCerca={piernaCerca} piernaLejos={piernaLejos} cabeza={cabeza} inclinar={inclinar} expresion={expresion} ojos={ojos} anclar={anclar} />
  );

  let contenido: React.ReactNode;
  if (silueta) {
    const uno = (col: string): ColoresPersona => ({ piel: col, pielSombra: col, arriba: col, arribaSombra: col, abajo: col, abajoSombra: col, calzado: col, pelo: col, rasgos: col });
    const g = silueta.grosor ?? 4;
    const lado = (silueta.ladoLuz ?? 1) * (espejo ? -1 : 1);
    contenido = (
      <>
        {silueta.borde && <g transform={`translate(${g * lado},${-g * 0.4})`}>{pinta(uno(silueta.borde), true)}</g>}
        {pinta(uno(silueta.color), true)}
      </>
    );
  } else {
    contenido = pinta(base, false);
  }

  return (
    <g transform={`translate(${x},${y}) scale(${escala * (espejo ? -1 : 1)},${escala})`} opacity={opacity}>
      {contenido}
    </g>
  );
};

type CuerpoProps = PersonaProps & {
  c: ColoresPersona;
  plano: boolean;
  k: number;
  kh: number;
  kw: number;
  brazoCerca: Par;
  brazoLejos: Par;
  piernaCerca: Par;
  piernaLejos: Par;
  cabeza: number;
  inclinar: number;
  expresion: Expresion;
  ojos: number;
  anclar: boolean;
};

const Cuerpo: React.FC<CuerpoProps> = (p) => (p.vista === "frente" ? <Frente {...p} /> : <Perfil {...p} />);

/* ─────────────── cara ─────────────── */

const Cejas: React.FC<{ e: Expresion; c: string; x1: number; x2: number; y: number; w: number }> = ({ e, c, x1, x2, y, w }) => {
  const t = e === "preocupada" || e === "triste" ? 5 : e === "seria" ? -3 : 0;
  return (
    <g stroke={c} strokeWidth={4} strokeLinecap="round">
      <line x1={x1 - w / 2} y1={y + t} x2={x1 + w / 2} y2={y - t * 0.3} />
      <line x1={x2 - w / 2} y1={y - t * 0.3} x2={x2 + w / 2} y2={y + t} />
    </g>
  );
};

/* ─────────────── perfil ─────────────── */

const Perfil: React.FC<CuerpoProps> = (p) => {
  const { c, plano, k, kh, kw, ropa } = p;
  const L = { muslo: 152 * k, pierna: 142 * k, brazo: 118 * k, antebrazo: 108 * k, torso: 205 * k };
  const cadera = { x: 0, y: -300 * k };
  // piernas
  const pierna = (par: Par) => {
    const rod = seg(cadera.x, cadera.y, L.muslo, par[0]);
    const tob = seg(rod.x, rod.y, L.pierna, par[0] + par[1]);
    return { rod, tob, ang: par[0] + par[1] };
  };
  const pc = pierna(p.piernaCerca);
  const pl = pierna(p.piernaLejos);
  const nominal = cadera.y + L.muslo + L.pierna;
  const dy = p.anclar ? nominal - Math.max(pc.tob.y, pl.tob.y) : 0;

  // torso (rotado por `inclinar` alrededor de la cadera)
  const hombro = { x: 4 * k, y: cadera.y - L.torso + 14 * k };
  const brazo = (par: Par) => {
    const codo = seg(hombro.x, hombro.y, L.brazo, par[0]);
    const mano = seg(codo.x, codo.y, L.antebrazo, par[0] + par[1]);
    return { codo, mano };
  };
  const bc = brazo(p.brazoCerca);
  const bl = brazo(p.brazoLejos);

  const piernaSVG = (q: typeof pc, col: string, colZ: string) => (
    <g>
      <path d={`M ${cadera.x},${cadera.y} L ${q.rod.x},${q.rod.y} L ${q.tob.x},${q.tob.y}`} fill="none" stroke={col} strokeWidth={44 * kw} strokeLinecap="butt" strokeLinejoin="round" />
      <g transform={`translate(${q.tob.x},${q.tob.y}) rotate(${Math.max(-25, Math.min(35, -q.ang * 0.6))})`}>
        <path d={`M ${-18 * kw},${-14 * kw} L ${30 * kw},${-12 * kw} Q ${54 * kw},${-6 * kw} ${54 * kw},${8 * kw} L ${54 * kw},${14 * kw} L ${-20 * kw},${14 * kw} Z`} fill={colZ} />
      </g>
    </g>
  );
  const brazoSVG = (q: typeof bc, col: string, mano?: React.ReactNode) => (
    <g>
      <path d={`M ${hombro.x},${hombro.y} L ${q.codo.x},${q.codo.y} L ${q.mano.x},${q.mano.y}`} fill="none" stroke={col} strokeWidth={30 * kw} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={q.mano.x} cy={q.mano.y} r={13 * kw} fill={c.piel} />
      {mano && <g transform={`translate(${q.mano.x},${q.mano.y})`}>{mano}</g>}
    </g>
  );

  const top = cadera.y - L.torso;
  const largoBata = ropa === "salud" ? 110 * k : 0;
  const torso = (
    <g>
      <path
        d={`M ${-30 * kw},${top + 4} C ${-46 * kw},${top + 18} ${-48 * kw},${top + 70 * k} ${-45 * kw},${top + 130 * k} L ${-42 * kw},${cadera.y + 8 + largoBata} L ${40 * kw},${cadera.y + 8 + largoBata} L ${42 * kw},${top + 130 * k} C ${46 * kw},${top + 70 * k} ${46 * kw},${top + 16} ${28 * kw},${top + 2} Z`}
        fill={c.arriba}
      />
      {!plano && (
        <>
          <path d={`M ${-30 * kw},${top + 4} C ${-46 * kw},${top + 18} ${-48 * kw},${top + 70 * k} ${-45 * kw},${top + 130 * k} L ${-42 * kw},${cadera.y + 8 + largoBata} L ${-10 * kw},${cadera.y + 8 + largoBata} L ${-13 * kw},${top + 110 * k} C ${-14 * kw},${top + 50 * k} ${-8 * kw},${top + 14} ${-2 * kw},${top + 2} Z`} fill={c.arribaSombra} />
          <path d={`M ${4 * kw},${top + 2} L ${18 * kw},${top + 26 * k} L ${30 * kw},${top + 2}`} fill="none" stroke={c.arribaSombra} strokeWidth={3} />
          {ropa === "operario" && !p.nino && <image href={staticFile("logo_icon.png")} x={12} y={top + 46} width={26} height={26} />}
          {ropa === "salud" && <rect x={14} y={top + 60} width={22} height={4} fill="#5F8F8B" />}
          {ropa !== "operario" && <rect x={-42 * kw} y={cadera.y - 4} width={82 * kw} height={10} fill={sombra(c.abajo, 0.2)} opacity={ropa === "salud" ? 0 : 1} />}
        </>
      )}
    </g>
  );

  const cuello = { x: 6 * k, y: top + 2 };
  const hc = { x: cuello.x + 4, y: cuello.y - 38 * kh };
  const cabezaSVG = (
    <g transform={`rotate(${p.cabeza} ${cuello.x} ${cuello.y})`}>
      <rect x={cuello.x - 12 * kw} y={cuello.y - 28 * kh} width={24 * kw} height={34 * kh} fill={c.pielSombra} />
      <g transform={`translate(${hc.x},${hc.y}) scale(${kh})`}>
        <ellipse cx={0} cy={0} rx={30} ry={37} fill={c.piel} />
        <path d="M 24,-8 L 38,10 L 26,16 Z" fill={c.piel} />
        {!plano && (
          <>
            <path d="M -27,10 C -24,26 -10,36 2,36 L -12,22 Z" fill={c.pielSombra} />
            <ellipse cx={-10} cy={2} rx={6} ry={9} fill={c.pielSombra} />
            {/* ojo y ceja */}
            {p.ojos > 0.15 ? (
              <ellipse cx={16} cy={-2} rx={3.2} ry={3.6 * p.ojos} fill={c.rasgos} />
            ) : (
              <path d="M 12,-1 L 21,-1" stroke={c.rasgos} strokeWidth={3} strokeLinecap="round" />
            )}
            <path
              d={p.expresion === "preocupada" || p.expresion === "triste" ? "M 9,-14 L 23,-12" : p.expresion === "seria" ? "M 9,-12 L 23,-15" : "M 9,-13 L 23,-14"}
              stroke={c.rasgos}
              strokeWidth={4}
              strokeLinecap="round"
            />
            {/* boca: dentro del contorno de la cara (a y≈24 el borde está en x≈22) */}
            <path d={p.expresion === "sonrisa" ? "M 11,22 Q 15,25.5 19.5,22" : p.expresion === "triste" ? "M 11,24.5 Q 15,22 19.5,24.5" : "M 12,23.5 L 19.5,23"} fill="none" stroke={c.pielSombra} strokeWidth={3} strokeLinecap="round" />
          </>
        )}
        {/* pelo / cofia */}
        {p.ropa === "operario" ? (
          <>
            <path d="M -32,6 C -42,-50 24,-60 38,-14 C 20,-20 -8,-20 -32,6 Z" fill={plano ? c.arriba : "#FFFFFF"} />
            {!plano && <path d="M -32,4 C -8,-18 20,-20 38,-14" fill="none" stroke="#D5D1C9" strokeWidth={3} />}
          </>
        ) : (
          <>
            {p.pelo === "largo" && <path d="M -30,-10 C -44,30 -40,70 -20,84 L 6,84 C -6,60 -10,30 -6,4 Z" fill={c.pelo} />}
            {p.pelo === "cola" && <path d="M -30,-4 C -50,4 -54,30 -44,50 C -36,30 -30,18 -22,10 Z" fill={c.pelo} />}
            {p.pelo !== "rapado" && <path d="M -31,8 C -40,-46 18,-56 34,-14 C 18,-22 2,-22 -4,-12 C -10,-2 -20,0 -24,12 Z" fill={c.pelo} />}
            {p.pelo === "rapado" && <path d="M -30,0 C -32,-42 20,-48 32,-16 C 10,-26 -10,-22 -30,0 Z" fill={c.pelo} opacity={0.7} />}
          </>
        )}
      </g>
    </g>
  );

  return (
    <g transform={`translate(0,${dy})`}>
      {brazoSVG(bl, c.arribaSombra, p.enManoLejos)}
      {piernaSVG(pl, c.abajoSombra, c.calzado)}
      {piernaSVG(pc, c.abajo, c.calzado)}
      <g transform={`rotate(${p.inclinar} ${cadera.x} ${cadera.y})`}>
        {p.alHombro}
        {torso}
        {cabezaSVG}
        {p.delante}
        {brazoSVG(bc, c.arriba, p.enManoCerca)}
      </g>
    </g>
  );
};

/* ─────────────── frente ─────────────── */

const Frente: React.FC<CuerpoProps> = (p) => {
  const { c, plano, k, kh, kw, ropa } = p;
  const cadera = -300 * k;
  const top = cadera - 205 * k;
  const L = { muslo: 152 * k, pierna: 142 * k, brazo: 118 * k, antebrazo: 108 * k };
  const hombroX = 50 * kw;
  // brazos: cerca = derecha de la pantalla
  const brazo = (lado: 1 | -1, par: Par) => {
    const h = { x: lado * hombroX, y: top + 18 * k };
    const codo = seg(h.x, h.y, L.brazo, lado * par[0]);
    const mano = seg(codo.x, codo.y, L.antebrazo, lado * (par[0] - par[1]));
    return { h, codo, mano };
  };
  const pierna = (lado: 1 | -1, par: Par) => {
    const h = { x: lado * 22 * kw, y: cadera };
    const rod = seg(h.x, h.y, L.muslo, lado * par[0]);
    const tob = seg(rod.x, rod.y, L.pierna, lado * (par[0] + par[1]));
    return { h, rod, tob };
  };
  const bd = brazo(1, p.brazoCerca);
  const bi = brazo(-1, p.brazoLejos);
  const pd = pierna(1, p.piernaCerca);
  const pi = pierna(-1, p.piernaLejos);
  const nominal = cadera + L.muslo + L.pierna;
  const dy = p.anclar ? nominal - Math.max(pd.tob.y, pi.tob.y) : 0;
  const largoBata = ropa === "salud" ? 110 * k : 0;

  const piernaSVG = (q: typeof pd, col: string, lado: number) => (
    <g>
      <path d={`M ${q.h.x},${q.h.y} L ${q.rod.x},${q.rod.y} L ${q.tob.x},${q.tob.y}`} fill="none" stroke={col} strokeWidth={46 * kw} strokeLinecap="butt" strokeLinejoin="round" />
      <path d={`M ${q.tob.x - 22 * kw},${q.tob.y - 8 * kw} L ${q.tob.x + 22 * kw},${q.tob.y - 8 * kw} L ${q.tob.x + 24 * kw + lado * 4},${q.tob.y + 14 * kw} L ${q.tob.x - 24 * kw + lado * 4},${q.tob.y + 14 * kw} Z`} fill={c.calzado} />
    </g>
  );
  const brazoSVG = (q: typeof bd, col: string, mano?: React.ReactNode) => (
    <g>
      <path d={`M ${q.h.x},${q.h.y} L ${q.codo.x},${q.codo.y} L ${q.mano.x},${q.mano.y}`} fill="none" stroke={col} strokeWidth={30 * kw} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={q.mano.x} cy={q.mano.y} r={13 * kw} fill={c.piel} />
      {mano && <g transform={`translate(${q.mano.x},${q.mano.y})`}>{mano}</g>}
    </g>
  );

  const ancho = 52 * kw;
  const cintura = 42 * kw;
  const o = p.ojos;
  return (
    <g transform={`translate(0,${dy})`}>
      {piernaSVG(pi, c.abajoSombra, -1)}
      {piernaSVG(pd, c.abajo, 1)}
      <g transform={`rotate(${p.inclinar} 0 ${cadera})`}>
        {p.alHombro}
        <path d={`M ${-ancho},${top + 6} Q 0,${top - 6} ${ancho},${top + 6} L ${cintura},${cadera + 10 + largoBata} L ${-cintura},${cadera + 10 + largoBata} Z`} fill={c.arriba} />
        {!plano && (
          <>
            <path d={`M ${-ancho},${top + 6} Q ${-20 * kw},${top} ${-14 * kw},${top + 2} L ${-16 * kw},${cadera + 10 + largoBata} L ${-cintura},${cadera + 10 + largoBata} Z`} fill={c.arribaSombra} />
            <path d={`M ${-16 * kw},${top + 2} L 0,${top + 28 * k} L ${16 * kw},${top + 2}`} fill={c.pielSombra} stroke={c.arribaSombra} strokeWidth={3} />
            {ropa === "operario" && !p.nino && <image href={staticFile("logo_icon.png")} x={14} y={top + 46} width={24} height={24} />}
            {ropa === "salud" && <line x1={0} y1={top + 28 * k} x2={0} y2={cadera + 10 + largoBata} stroke={c.arribaSombra} strokeWidth={3} />}
          </>
        )}
        {/* cuello y cabeza */}
        <g transform={`rotate(${p.cabeza} 0 ${top})`}>
          <rect x={-12 * kw} y={top - 26 * kh} width={24 * kw} height={30 * kh} fill={c.pielSombra} />
          <g transform={`translate(0,${top - 60 * kh}) scale(${kh})`}>
            {p.ropa !== "operario" && p.pelo === "largo" && <path d="M -36,-10 C -44,40 -40,74 -30,92 L 30,92 C 40,74 44,40 36,-10 Z" fill={c.pelo} />}
            <ellipse cx={-31} cy={4} rx={6} ry={10} fill={c.pielSombra} />
            <ellipse cx={31} cy={4} rx={6} ry={10} fill={c.piel} />
            <ellipse cx={0} cy={0} rx={31} ry={38} fill={c.piel} />
            {!plano && (
              <g transform={`translate(${(p.mirar ?? 0) * 11},0)`}>
                <path d="M -31,0 C -30,24 -16,38 0,38 C -14,30 -22,18 -24,0 Z" fill={c.pielSombra} opacity={0.7} />
                {o > 0.15 ? (
                  <>
                    <ellipse cx={-12} cy={0} rx={3.4} ry={3.8 * o} fill={c.rasgos} />
                    <ellipse cx={12} cy={0} rx={3.4} ry={3.8 * o} fill={c.rasgos} />
                  </>
                ) : (
                  <g stroke={c.rasgos} strokeWidth={3} strokeLinecap="round">
                    <line x1={-16} y1={1} x2={-8} y2={1} />
                    <line x1={8} y1={1} x2={16} y2={1} />
                  </g>
                )}
                {p.expresion === "cansada" && (
                  <g stroke={c.pielSombra} strokeWidth={3} strokeLinecap="round">
                    <path d="M -17,7 Q -12,10 -7,7" fill="none" />
                    <path d="M 7,7 Q 12,10 17,7" fill="none" />
                  </g>
                )}
                <Cejas e={p.expresion} c={c.rasgos} x1={-12} x2={12} y={-12} w={13} />
                <path d="M -3,4 L -5,16 L 3,16" fill="none" stroke={c.pielSombra} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                <path
                  d={p.expresion === "sonrisa" ? "M -9,24 Q 0,30 9,24" : p.expresion === "triste" || p.expresion === "preocupada" ? "M -8,27 Q 0,23 8,27" : "M -8,25 L 8,25"}
                  fill="none"
                  stroke={sombra(c.piel, 0.35)}
                  strokeWidth={3.4}
                  strokeLinecap="round"
                />
              </g>
            )}
            {p.ropa === "operario" ? (
              <>
                <path d="M -36,2 C -40,-56 40,-56 36,2 C 20,-10 -20,-10 -36,2 Z" fill={plano ? c.arriba : "#FFFFFF"} />
                {!plano && <path d="M -36,0 C -20,-12 20,-12 36,0" fill="none" stroke="#D5D1C9" strokeWidth={3} />}
              </>
            ) : p.pelo === "rapado" ? (
              <path d="M -31,-4 C -30,-44 30,-44 31,-4 C 20,-22 -20,-22 -31,-4 Z" fill={c.pelo} opacity={0.7} />
            ) : (
              <>
                <path d="M -33,4 C -40,-50 40,-50 33,4 C 30,-14 20,-22 0,-22 C -14,-22 -28,-14 -33,4 Z" fill={c.pelo} />
                {p.pelo === "cola" && <circle cx={0} cy={-40} r={14} fill={c.pelo} />}
              </>
            )}
          </g>
        </g>
        {brazoSVG(bi, c.arribaSombra, p.enManoLejos)}
        {p.delante}
        {brazoSVG(bd, c.arriba, p.enManoCerca)}
      </g>
    </g>
  );
};
