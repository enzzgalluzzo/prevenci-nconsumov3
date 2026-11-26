import React from "react";
import { Easing, interpolate, random } from "remotion";
import { Cielo, Desenfoque, HazLuz, Lienzo } from "../../componentes/Cine";
import { Montacargas } from "../../componentes/Montacargas";
import { Bulto, TorreBultos } from "../../componentes/TorreBultos";
import { Trabajador } from "../../componentes/Trabajador";
import { PIELES, clamp, oscurecer } from "../../componentes/utilidades";
import { REPARTO } from "../../componentes/reparto";
import { CarroManual } from "./E01_CarroManual";

/** Cuadro (de la escena 1) en el que la imagen se congela justo antes del choque. */
export const CONGELA = 126;

export type BodegaProps = {
  /** Cuadro de la animación. */
  t: number;
  luz: "fria" | "calida";
  /** true = montacargas desbalanceado y compañera cruzando (escena 1). false = maniobra precisa (escena 2). */
  riesgo: boolean;
};

const PISO_Y = 660; // horizonte
const RUEDAS_Y = 745; // las ruedas del montacargas
const ESC = 0.85;

const PAL = {
  fria: { paredA: "#16263C", paredB: "#3F5D7A", pisoA: "#566A77", pisoB: "#2B3944", viga: "#0D1826", pilar: "#2A3E52" },
  calida: { paredA: "#80644A", paredB: "#D6B185", pisoA: "#CDB08A", pisoB: "#8E7053", viga: "#4D3A2A", pilar: "#9C7B58" },
} as const;

const easeOut = Easing.out(Easing.cubic);
const easeInOut = Easing.inOut(Easing.cubic);
const ip = (t: number, a: number[], b: number[], e: (x: number) => number = easeInOut) =>
  interpolate(t, a, b, { ...clamp, easing: e });

/** Polvo / harina en suspensión, dependiente de `t` (para poder congelarlo). */
const PolvoT: React.FC<{
  semilla: string;
  t: number;
  x: number;
  y: number;
  ancho: number;
  alto: number;
  cantidad?: number;
  color?: string;
  opacidad?: number;
}> = ({ semilla, t, x, y, ancho, alto, cantidad = 30, color = "#FFFFFF", opacidad = 0.5 }) => (
  <g style={{ mixBlendMode: "screen" }}>
    {Array.from({ length: cantidad }).map((_, i) => {
      const px = random(`${semilla}x${i}`) * ancho;
      const py = random(`${semilla}y${i}`) * alto;
      const r = 1.5 + random(`${semilla}r${i}`) * 3;
      const vel = 0.2 + random(`${semilla}v${i}`) * 0.5;
      const dx = Math.sin(t * 0.02 * vel + i) * 18;
      const dy = (((py - t * vel) % alto) + alto) % alto;
      return (
        <circle key={i} cx={x + px + dx} cy={y + dy} r={r} fill={color} opacity={opacidad * (0.4 + 0.6 * random(`${semilla}o${i}`))} />
      );
    })}
  </g>
);

/** Estantería con bultos (para el fondo). */
const Estanteria: React.FC<{ x: number; semilla: string; fria: boolean }> = ({ x, semilla, fria }) => {
  const poste = fria ? "#27598A" : "#3F6E96";
  const viga = fria ? "#B8651F" : "#D9822B";
  const niveles = [650, 540, 430, 320];
  return (
    <g>
      {[0, 1].map((k) => (
        <rect key={k} x={x + k * 336} y={230} width={14} height={430} fill={poste} />
      ))}
      {niveles.map((ny, ni) => (
        <g key={ny}>
          {ni < 3 &&
            [0, 1, 2].map((i) => {
              if (random(`${semilla}n${ni}${i}`) < 0.18) return null;
              const alto = random(`${semilla}a${ni}${i}`) < 0.5 ? 2 : 1;
              return (
                <g key={i}>
                  {Array.from({ length: alto }).map((_, h) => (
                    <Bulto key={h} x={x + 62 + i * 108} y={ny - 32 - h * 48} ancho={100} alto={50} />
                  ))}
                </g>
              );
            })}
          <rect x={x} y={ny - 10} width={350} height={12} fill={viga} />
        </g>
      ))}
    </g>
  );
};

const Lampara: React.FC<{ x: number; encendida: number }> = ({ x, encendida }) => (
  <g>
    <path d={`M ${x} 56 L ${x} 104`} stroke="#0B1119" strokeWidth={4} />
    <path d={`M ${x - 58} 148 Q ${x - 50} 106 ${x} 102 Q ${x + 50} 106 ${x + 58} 148 Z`} fill="#26323E" />
    <ellipse cx={x} cy={150} rx={52} ry={9} fill="#FFFFFF" opacity={0.35 + 0.65 * encendida} />
    <ellipse cx={x} cy={150} rx={90} ry={26} fill="#DDEBFF" opacity={0.12 * encendida} />
  </g>
);

export const Bodega: React.FC<BodegaProps> = ({ t, luz, riesgo }) => {
  const fria = luz === "fria";
  const pal = PAL[luz];

  // ---------- animación ----------
  let tx: number;
  let altura: number;
  let balanceo: number;
  let rotTruck = 0;
  let opExpr: "mareado" | "feliz" | "atento" = "atento";
  let opCabezaGiro = 0;
  let opMirada: [number, number] = [0.4, 0];
  let opCabezaY = 0;
  let comp: {
    x: number;
    y: number;
    esc: number;
    paso?: number;
    expresion: "atento" | "sorpresa" | "feliz";
    brazoDer: { hombro: number; codo: number };
    brazoIzq: { hombro: number; codo: number };
    pulgar: boolean;
    torso: number;
  };

  if (riesgo) {
    const p = Math.min(1, Math.max(0, t / CONGELA));
    tx = 380 + 545 * (0.55 * p + 0.45 * p * p);
    altura = 34 + Math.sin(t * 0.21) * 4 * p;
    const amp = 2 + 13 * Math.pow(p, 1.4);
    balanceo = amp * Math.sin(t * 0.17 + 0.6);
    rotTruck = Math.sin(t * 0.17 + 0.6) * 0.9 * p;
    opExpr = "mareado";
    opCabezaGiro = Math.sin(t * 0.11) * 7;
    opMirada = [Math.sin(t * 0.13) * 0.8, Math.cos(t * 0.09) * 0.6];
    opCabezaY = Math.sin(t * 0.2) * 3;
    const e = easeInOut(p);
    comp = {
      x: 1800 - 195 * p,
      y: 698 + 47 * e,
      esc: 0.64 + 0.21 * e,
      paso: t * 0.24,
      expresion: t > 96 ? "sorpresa" : "atento",
      brazoDer: { hombro: 50, codo: 20 },
      brazoIzq: { hombro: -70, codo: -30 },
      pulgar: false,
      torso: 6,
    };
  } else {
    const p = ip(t, [0, 46], [0, 1], easeOut);
    tx = 430 + (840 - 430) * p;
    altura = ip(t, [40, 84], [60, -14]);
    balanceo = 0;
    const sonrisa = t > 70;
    opExpr = sonrisa ? "feliz" : "atento";
    opMirada = [0.5, 0.1];
    opCabezaY = sonrisa ? Math.sin((t - 70) * 0.25) * 2 * Math.max(0, 1 - (t - 70) / 40) : 0;
    const pul = ip(t, [76, 94], [0, 1], easeOut);
    comp = {
      x: 1745,
      y: 765,
      esc: 0.88,
      paso: undefined,
      expresion: "feliz",
      brazoDer: { hombro: 8 + 12 * pul, codo: 8 - 158 * pul },
      brazoIzq: { hombro: 8, codo: 8 },
      pulgar: pul > 0.5,
      torso: 0,
    };
  }
  const rueda = tx * 0.99;
  const respira = Math.sin(t * 0.1) * 1.2;

  // ---------- luces ----------
  const parpadeo = (i: number) =>
    0.88 + 0.12 * Math.sin(t * 0.37 + i * 2.1) * (random(`pp${i}${Math.floor(t / 6)}`) > 0.8 ? 1.6 : 0.6);
  const lamparas = [300, 760, 1220, 1680];

  return (
    <Lienzo>
      <Cielo id="e01-pared" arriba={pal.paredA} abajo={pal.paredB} y2={PISO_Y + 4} />
      <Cielo id="e01-piso" arriba={pal.pisoA} abajo={pal.pisoB} y1={PISO_Y} y2={1080} />

      {/* ---------- fondo desenfocado ---------- */}
      <Desenfoque px={5}>
        {/* vigas del techo */}
        <rect x={0} y={0} width={1920} height={64} fill={pal.viga} />
        {Array.from({ length: 13 }).map((_, i) => (
          <path key={i} d={`M ${i * 160} 64 L ${i * 160 + 80} 0 L ${i * 160 + 160} 64`} stroke={pal.viga} strokeWidth={8} fill="none" />
        ))}
        {/* tuberías */}
        <rect x={0} y={150} width={1920} height={16} fill={oscurecer(pal.pilar, 0.2)} />
        <rect x={0} y={178} width={1920} height={10} fill={pal.pilar} />
        {/* ventana alta */}
        <rect x={1120} y={96} width={290} height={232} fill={fria ? "#0B1830" : "#FFF0C4"} />
        {fria && <ellipse cx={1180} cy={150} rx={60} ry={40} fill="#6C8FBF" opacity={0.25} />}
        {[1216, 1313].map((vx) => (
          <rect key={vx} x={vx - 4} y={96} width={8} height={232} fill={pal.viga} />
        ))}
        <rect x={1120} y={206} width={290} height={8} fill={pal.viga} />
        <rect x={1112} y={90} width={306} height={10} fill={pal.viga} />
        <rect x={1112} y={326} width={306} height={10} fill={pal.viga} />
        {/* estanterías */}
        {[20, 420, 820, 1220, 1620].map((x, i) => (
          <Estanteria key={x} x={x} semilla={`e${i}`} fria={fria} />
        ))}
        {/* operario lejano */}
        <Trabajador x={140 + ((t * 0.5) % 120)} y={664} escala={0.42} paso={t * 0.16} luzBorde={null} piel={PIELES.clara} />
        {/* lámparas */}
        {lamparas.map((x, i) => (
          <Lampara key={x} x={x} encendida={fria ? parpadeo(i) : 0.55} />
        ))}
      </Desenfoque>

      {/* juntas del piso en perspectiva */}
      <g opacity={0.12}>
        {Array.from({ length: 15 }).map((_, i) => (
          <path key={i} d={`M 960 560 L ${-900 + i * 230} 1080`} stroke="#000" strokeWidth={2} />
        ))}
        {[700, 735, 790, 880, 1010].map((y) => (
          <path key={y} d={`M 0 ${y} L 1920 ${y}`} stroke="#000" strokeWidth={2} />
        ))}
      </g>
      {/* franja de seguridad */}
      <rect x={0} y={778} width={1920} height={10} fill="#E0B21E" opacity={0.75} />
      {/* charcos de luz en el piso */}
      {lamparas.map((x, i) => (
        <ellipse
          key={x}
          cx={x + 20}
          cy={730}
          rx={250}
          ry={28}
          fill={fria ? "#CFE4FF" : "#FFE2A8"}
          opacity={fria ? 0.1 * parpadeo(i) : 0.05}
          style={{ mixBlendMode: "screen" }}
        />
      ))}
      {lamparas.map((x, i) => (
        <HazLuz
          key={x}
          id={`e01-lamp${i}`}
          x={x}
          y={150}
          anchoArriba={fria ? 100 : 90}
          anchoAbajo={fria ? 440 : 300}
          largo={fria ? 600 : 500}
          color={fria ? "#BFDDFF" : "#FFE2A8"}
          opacidad={fria ? 0.3 * parpadeo(i) : 0.08}
        />
      ))}

      {/* marca de lugar en el piso y arrume almacenado (escena 2) */}
      {!riesgo && (
        <g>
          <path d="M 985 733 L 1255 733 L 1275 756 L 965 756 Z" fill="none" stroke="#F2B200" strokeWidth={4} opacity={0.8} />
          <TorreBultos x={1380} y={741} escala={ESC} filas={5} />
          <TorreBultos x={1600} y={741} escala={ESC} filas={4} />
        </g>
      )}

      {/* ---------- compañera con carro (escena 1: detrás del montacargas) ---------- */}
      {riesgo && (
        <g>
          <CarroManual x={comp.x - 240 * comp.esc} y={comp.y} escala={comp.esc} mirar={-1} rueda={-t * 4} />
          <Trabajador
            {...REPARTO.companera}
            x={comp.x}
            y={comp.y}
            escala={comp.esc}
            mirar={-1}
            paso={comp.paso}
            expresion={comp.expresion}
            brazoDer={comp.brazoDer}
            brazoIzq={comp.brazoIzq}
            torsoGiro={comp.torso}
            mirada={[-0.8, 0]}
          />
        </g>
      )}

      {/* ---------- montacargas ---------- */}
      <g transform={`rotate(${rotTruck} ${tx} ${RUEDAS_Y})`}>
        <Montacargas
          x={tx}
          y={RUEDAS_Y}
          escala={ESC}
          altura={altura}
          rueda={rueda}
          carga={
            <g transform={`rotate(${balanceo * 0.35})`}>
              <TorreBultos filas={7} balanceo={balanceo} />
            </g>
          }
          operario={{
            ...REPARTO.operador,
            expresion: opExpr,
            mirada: opMirada,
            cabezaGiro: opCabezaGiro + (opExpr === "feliz" ? 3 : 0),
            cabezaY: opCabezaY + respira * 0.4,
            luzBorde: fria ? "#BFDDFF" : "#FFF4DC",
          }}
        />
      </g>

      {/* ---------- compañera a salvo (escena 2) ---------- */}
      {!riesgo && (
        <Trabajador
          {...REPARTO.companera}
          x={comp.x}
          y={comp.y}
          escala={comp.esc}
          mirar={-1}
          expresion="feliz"
          brazoDer={comp.brazoDer}
          brazoIzq={comp.brazoIzq}
          pulgar={comp.pulgar}
          cabezaY={respira * 0.5}
          mirada={[-0.6, 0]}
        />
      )}

      {/* ---------- luz de ventana y polvo ---------- */}
      {!riesgo && (
        <>
          <HazLuz id="e01-ventana" x={1265} y={330} anchoArriba={300} anchoAbajo={640} largo={520} inclinacion={-380} color="#FFE7A8" opacidad={0.45} />
          <HazLuz id="e01-ventana2" x={1180} y={330} anchoArriba={90} anchoAbajo={190} largo={470} inclinacion={-330} color="#FFF4D0" opacidad={0.3} />
          <PolvoT semilla="e02-oro" t={t} x={560} y={330} ancho={720} alto={430} cantidad={46} color="#FFD98A" opacidad={0.75} />
        </>
      )}
      {fria && <PolvoT semilla="e01-pol" t={t} x={320} y={120} ancho={1100} alto={640} cantidad={34} color="#D8E8FF" opacidad={0.45} />}
    </Lienzo>
  );
};
