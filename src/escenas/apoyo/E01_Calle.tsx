import React from "react";
import { Easing, interpolate, random } from "remotion";
import { Cielo, Desenfoque, HazLuz, Lienzo } from "../../componentes/Cine";
import { Bulto } from "../../componentes/TorreBultos";
import { Trabajador } from "../../componentes/Trabajador";
import { REPARTO } from "../../componentes/reparto";
import { clamp, oscurecer } from "../../componentes/utilidades";
import { PlantaMolino } from "./PlantaMolino";

/** Cuadro (de la escena 1) en el que la imagen se congela justo antes del golpe. */
export const CONGELA = 126;

export type CalleProps = {
  /** Cuadro de la animación. */
  t: number;
  luz: "fria" | "calida";
  /**
   * true  = escena 1: bajo efectos, se echa el bulto al hombro del lado por donde vienen
   *         los carros, el bulto le tapa la vista y cruza sin ver el carro.
   * false = escena 2: sobrio, bulto en el otro hombro, se detiene, mira, deja pasar el carro y cruza.
   */
  riesgo: boolean;
};

const ACERA_LEJOS = 600; // borde de la acera de la planta
const CALLE_FIN = 830;
const enInOut = Easing.inOut(Easing.cubic);
const ip = (t: number, a: number[], b: number[], e: (x: number) => number = enInOut) => interpolate(t, a, b, { ...clamp, easing: e });

/** Carro particular de lado, mirando a la izquierda. Origen: centro entre las ruedas, a nivel del piso. */
const Carro: React.FC<{ x: number; y: number; escala?: number; giro: number; luces: number }> = ({ x, y, escala = 1, giro, luces }) => {
  const color = "#5C86B0";
  const rueda = (rx: number) => (
    <g transform={`translate(${rx} -34)`}>
      <circle r={36} fill="#1E2226" />
      <circle r={18} fill="#9AA3A8" />
      <g transform={`rotate(${giro})`}>
        <rect x={-3} y={-16} width={6} height={32} fill="#6E777C" />
        <rect x={-16} y={-3} width={32} height={6} fill="#6E777C" />
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <ellipse cx={0} cy={2} rx={240} ry={16} fill="#000" opacity={0.22} />
      {/* haz de los faros hacia la izquierda */}
      <path d="M -226 -70 L -620 -120 L -620 10 Z" fill="#FFF3C4" opacity={0.28 * luces} />
      {/* carrocería */}
      <path
        d="M -232 -40 Q -236 -86 -200 -92 L -130 -100 Q -96 -160 -40 -166 L 90 -166 Q 140 -164 170 -110 L 214 -104 Q 240 -98 238 -60 L 236 -40 Z"
        fill={color}
      />
      <path d="M -232 -62 L 238 -62 L 236 -40 L -232 -40 Z" fill={oscurecer(color, 0.18)} />
      {/* ventanas */}
      <path d="M -112 -104 Q -86 -150 -40 -154 L 12 -154 L 12 -104 Z" fill="#CFE1EE" />
      <path d="M 26 -154 L 88 -154 Q 128 -150 150 -106 L 26 -104 Z" fill="#B9D0E0" />
      <rect x={14} y={-156} width={10} height={54} fill={oscurecer(color, 0.25)} />
      {/* manija y faros */}
      <rect x={-20} y={-92} width={26} height={6} rx={3} fill={oscurecer(color, 0.3)} />
      <rect x={-236} y={-86} width={22} height={18} rx={5} fill="#FFF6D2" />
      <circle cx={-232} cy={-77} r={26} fill="#FFF3C4" opacity={0.35 * luces} />
      <rect x={222} y={-90} width={16} height={18} rx={4} fill="#D9644A" />
      {rueda(-140)}
      {rueda(150)}
    </g>
  );
};

/** Calle frente a la planta (fachada real de Molino de Oriente al fondo). */
export const Calle: React.FC<CalleProps> = ({ t, luz, riesgo }) => {
  const fria = luz === "fria";

  // ---------- trabajador ----------
  let wx: number;
  let wy: number;
  let we: number;
  let caminando: boolean;
  let cabezaGiro = 0;
  let mirada: [number, number] = [0, 0];
  if (riesgo) {
    // sale de la acera y cruza en diagonal hacia la cámara, sin detenerse
    wx = ip(t, [0, CONGELA], [720, 860], (x) => x);
    wy = ip(t, [0, CONGELA], [ACERA_LEJOS - 6, 812], (x) => x);
    we = ip(t, [0, CONGELA], [0.48, 0.8], (x) => x);
    caminando = true;
  } else {
    // camina hasta el borde, se detiene, mira hacia los carros, deja pasar y cruza
    wx = ip(t, [0, 18, 62, 118], [740, 770, 770, 880]);
    wy = ip(t, [0, 18, 62, 118], [ACERA_LEJOS - 20, ACERA_LEJOS - 4, ACERA_LEJOS - 4, 740]);
    we = ip(t, [0, 18, 62, 118], [0.46, 0.48, 0.48, 0.66]);
    caminando = t < 18 || t > 62;
    cabezaGiro = ip(t, [18, 28, 52, 60], [0, 12, 12, 0]);
    mirada = [ip(t, [18, 28, 52, 60], [0, 1, 1, 0]), 0];
  }
  // vaivén de mareo (solo en riesgo)
  const vaiven = riesgo ? 6 * Math.sin(t * 0.21) + 3 * Math.sin(t * 0.47) : 0;
  const tropiezo = riesgo ? 5 * Math.sin(t * 0.13 + 1) : 0;

  // ---------- carro ----------
  // escena 1: viene por el carril cercano desde la derecha, del lado que tapa el bulto.
  // escena 2: el mismo carro pasa de largo mientras él espera en la acera.
  const cx = riesgo ? ip(t, [30, CONGELA], [2800, 1370], (x) => x) : ip(t, [2, 58], [2600, -700], (x) => x);
  const cy = riesgo ? 818 : 740;
  const giro = -(riesgo ? (2450 - cx) : (2450 - cx)) * 0.9;

  const bultoOscila = riesgo ? 4 * Math.sin(t * 0.3) : 1.2 * Math.sin(t * 0.25);

  const pal = fria
    ? { cieloA: "#4B76A8", cieloB: "#A9C6DD", asfaltoA: "#5C6468", asfaltoB: "#3A4146", acera: "#A7A49C", sol: 0.35 }
    : { cieloA: "#6FA8DC", cieloB: "#DDEBF3", asfaltoA: "#6E7174", asfaltoB: "#4A4E52", acera: "#C9C2B2", sol: 0.75 };

  const trabajador = (
    <g>
      <Trabajador
        {...REPARTO.operador}
        x={wx}
        y={wy}
        escala={we}
        expresion={riesgo ? "mareado" : t > 18 && t < 62 ? "atento" : "feliz"}
        paso={caminando ? t * 0.42 : undefined}
        torsoGiro={vaiven + tropiezo}
        cabezaGiro={cabezaGiro + (riesgo ? vaiven * 0.6 : 0)}
        mirada={mirada}
        // riesgo: el brazo de adelante sube a sostener el bulto (hombro del lado de los carros)
        brazoDer={riesgo ? { hombro: 168, codo: 34 } : { hombro: 12, codo: 10 }}
        // sin riesgo: el bulto va en el otro hombro y lo sostiene el brazo de atrás
        brazoIzq={riesgo ? { hombro: 10, codo: 8 } : { hombro: 166, codo: 34 }}
      />
      {/* bulto al hombro */}
      <g transform={`translate(${wx} ${wy}) scale(${we}) rotate(${vaiven + tropiezo} 0 -150)`}>
        {riesgo ? (
          // sobre el hombro derecho del cuadro: le tapa media cara y la vista hacia la derecha
          <Bulto x={78} y={-338 + bultoOscila} ancho={176} alto={96} rot={-74} />
        ) : (
          // en el otro hombro, lejos de la cara: la vista hacia los carros queda libre
          <Bulto x={-92} y={-330 + bultoOscila} ancho={176} alto={96} rot={74} />
        )}
      </g>
    </g>
  );

  return (
    <Lienzo>
      <Cielo id={`e01c-cielo-${luz}`} arriba={pal.cieloA} abajo={pal.cieloB} y2={ACERA_LEJOS} />
      {/* nubes */}
      <Desenfoque px={8}>
        <ellipse cx={260 + t * 0.15} cy={170} rx={210} ry={44} fill="#FFFFFF" opacity={0.75} />
        <ellipse cx={1580 - t * 0.1} cy={120} rx={260} ry={50} fill="#FFFFFF" opacity={0.6} />
      </Desenfoque>

      {/* árboles y planta al fondo */}
      <Desenfoque px={2.5}>
        <circle cx={120} cy={470} r={90} fill="#6E9A62" />
        <circle cx={40} cy={500} r={70} fill="#5F8A55" />
        <PlantaMolino id={`e01c-planta-${luz}`} x={60} y={ACERA_LEJOS - 40} escala={0.86} />
        {/* poste de luz */}
        <rect x={1620} y={250} width={10} height={310} fill="#7B8186" />
        <path d="M 1625 250 Q 1640 220 1700 226" stroke="#7B8186" strokeWidth={8} fill="none" />
        <rect x={1690} y={222} width={44} height={12} rx={5} fill="#CBD0D2" />
      </Desenfoque>
      {/* cerramiento bajo frente a la planta */}
      <rect x={0} y={ACERA_LEJOS - 40} width={1920} height={40} fill="#B5AE9E" />
      <rect x={0} y={ACERA_LEJOS - 40} width={1920} height={6} fill="#CFC8B7" />

      {/* acera de la planta */}
      <rect x={0} y={ACERA_LEJOS} width={1920} height={22} fill={pal.acera} />
      <rect x={0} y={ACERA_LEJOS + 22} width={1920} height={8} fill={oscurecer(pal.acera, 0.25)} />

      {/* calle */}
      <defs>
        <linearGradient id={`e01c-asfalto-${luz}`} x1="0" y1={ACERA_LEJOS + 30} x2="0" y2={1080} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={pal.asfaltoA} />
          <stop offset="1" stopColor={pal.asfaltoB} />
        </linearGradient>
      </defs>
      <rect x={0} y={ACERA_LEJOS + 30} width={1920} height={1080 - ACERA_LEJOS - 30} fill={`url(#e01c-asfalto-${luz})`} />
      {/* línea central discontinua */}
      {Array.from({ length: 9 }).map((_, i) => (
        <rect key={i} x={i * 240 - 40} y={700} width={140} height={8} rx={3} fill="#E9D9A6" opacity={0.8} />
      ))}
      {/* acera cercana (bajo la banda de texto) */}
      <rect x={0} y={CALLE_FIN + 40} width={1920} height={200} fill={oscurecer(pal.acera, 0.1)} />

      {/* sol de mediodía, como en la foto */}
      <HazLuz id={`e01c-sol-${luz}`} x={1260} y={-20} anchoArriba={120} anchoAbajo={700} largo={760} inclinacion={-240} color="#FFF6D8" opacidad={0.3 * pal.sol} />
      <circle cx={1260} cy={30} r={90} fill="#FFFBEA" opacity={0.5 * pal.sol} />

      {/* el carro va detrás del trabajador cuando aún no lo alcanza */}
      {/* escala real: el carro mide ~0,85 de la altura de una persona y ~2,5 veces de largo */}
      <Carro x={cx} y={cy} escala={riesgo ? 1.55 : 1.15} giro={giro} luces={0} />
      {trabajador}

      {/* polvo ligero en el aire */}
      {Array.from({ length: 18 }).map((_, i) => {
        const px = random(`e01c${i}`) * 1920;
        const py = 80 + random(`e01cy${i}`) * 600;
        return <circle key={i} cx={px + Math.sin(t * 0.02 + i) * 14} cy={py - ((t * 0.3) % 40)} r={2 + random(`e01cr${i}`) * 2} fill="#FFFFFF" opacity={0.35} />;
      })}
    </Lienzo>
  );
};
