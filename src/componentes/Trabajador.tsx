import React from "react";
import { staticFile } from "remotion";
import { PALETA } from "../config";
import { aclarar, oscurecer, PIELES, PELOS } from "./utilidades";

/**
 * Personaje base. Se dibuja con los pies en (0,0) y mide ~385 unidades de alto (escala 1).
 * Vista frontal 3/4. Todo el cuerpo se refleja con `mirar={-1}`.
 *
 * Brazos: ángulos en grados. 0 = colgando. Positivo = el brazo sube hacia afuera
 * (hacia su lado). `codo` dobla el antebrazo hacia adentro/arriba sobre el brazo.
 * Codo positivo dobla el antebrazo hacia el pecho; negativo, hacia afuera/arriba.
 * Ejemplo pulgar arriba: brazoDer={{ hombro: 20, codo: -150 }} pulgar.
 * Ejemplo mano en el hombro de alguien a su lado: brazoDer={{ hombro: 80, codo: -20 }}.
 */
export type Expresion =
  | "neutral"
  | "feliz"
  | "preocupado"
  | "tranquilo"
  | "duda"
  | "mareado"
  | "sorpresa"
  | "atento";

export type Brazo = { hombro: number; codo: number };

export type TrabajadorProps = {
  x?: number;
  y?: number;
  escala?: number;
  mirar?: 1 | -1;
  piel?: string;
  pelo?: string;
  genero?: "h" | "m";
  expresion?: Expresion;
  /** overol y camisa = uniforme operativo COMPLETO BLANCO con logo. civil = administrativo smart casual. bata = salud. */
  ropa?: "overol" | "camisa" | "bata" | "civil";
  colorRopa?: string;
  colorPantalon?: string;
  casco?: string | null; // color de la COFIA (gorro de malla de planta de alimentos) o null sin cofia
  logo?: boolean; // logo en el pecho
  brazoIzq?: Brazo;
  brazoDer?: Brazo;
  /** Fase de caminata en radianes (Math.sin). undefined = quieto. */
  paso?: number;
  sentado?: boolean;
  /** Inclinación de la cabeza en grados (+ hacia su frente). */
  cabezaGiro?: number;
  /** Desplazamiento vertical de la cabeza (asentir). */
  cabezaY?: number;
  /** Inclinación del torso completo en grados (hacia adelante +). */
  torsoGiro?: number;
  /** Mirada: desplazamiento de las pupilas en x,y (-1..1). */
  mirada?: [number, number];
  pulgar?: boolean;
  /** Algo que sostiene en la mano derecha (coordenadas locales de la mano). */
  objetoMano?: React.ReactNode;
  /** Algo que sostiene en la mano izquierda. */
  objetoManoIzq?: React.ReactNode;
  sombraPiso?: boolean;
  nuevo?: boolean; // dotación sin estrenar (brillos)
  opacidad?: number;
  /** Color del borde de luz (rim light) del lado izquierdo. null = sin borde. */
  luzBorde?: string | null;
};

const BOTAS = "#3B2F27";

const Cara: React.FC<{
  expresion: Expresion;
  mirada: [number, number];
  genero: "h" | "m";
}> = ({ expresion, mirada, genero }) => {
  const ojo = "#1F1A17";
  const mx = mirada[0] * 4;
  const my = mirada[1] * 3;
  // Cejas: [x1,y1,x2,y2] para la derecha del espectador; la izquierda se refleja.
  const cejas: Record<Expresion, [number, number, number, number]> = {
    neutral: [8, -20, 26, -20],
    feliz: [8, -26, 26, -25],
    preocupado: [8, -25, 26, -18],
    tranquilo: [8, -21, 26, -22],
    duda: [8, -22, 26, -19],
    mareado: [8, -19, 26, -15],
    sorpresa: [8, -28, 26, -29],
    atento: [8, -22, 26, -22],
  };
  const [a, b, c, d] = cejas[expresion];
  const ojosCerrados = expresion === "tranquilo";
  const ojosMedio = expresion === "mareado";
  const boca: Record<Expresion, string> = {
    neutral: "M -10 18 L 10 18",
    feliz: "M -15 13 Q 0 30 15 13",
    preocupado: "M -11 21 Q 0 14 11 21",
    tranquilo: "M -10 16 Q 0 23 10 16",
    duda: "M -10 19 Q -2 16 10 17",
    mareado: "M -12 19 Q -6 14 0 19 Q 6 24 12 19",
    sorpresa: "M -6 18 A 6 7 0 1 0 6 18 A 6 7 0 1 0 -6 18",
    atento: "M -11 16 Q 0 22 11 16",
  };
  return (
    <g>
      {/* cejas */}
      <path d={`M ${a} ${b} L ${c} ${d}`} stroke={ojo} strokeWidth={4.5} strokeLinecap="round" />
      <path d={`M ${-a} ${b} L ${-c} ${d}`} stroke={ojo} strokeWidth={4.5} strokeLinecap="round" />
      {/* ojos */}
      {ojosCerrados ? (
        <>
          <path d="M 10 -6 Q 17 -1 24 -6" stroke={ojo} strokeWidth={4} fill="none" strokeLinecap="round" />
          <path d="M -10 -6 Q -17 -1 -24 -6" stroke={ojo} strokeWidth={4} fill="none" strokeLinecap="round" />
        </>
      ) : ojosMedio ? (
        <>
          <path d="M 11 -5 L 23 -5" stroke={ojo} strokeWidth={4.5} strokeLinecap="round" />
          <path d="M -11 -5 L -23 -5" stroke={ojo} strokeWidth={4.5} strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={17 + mx} cy={-6 + my} r={expresion === "sorpresa" ? 6.5 : 5.5} fill={ojo} />
          <circle cx={-17 + mx} cy={-6 + my} r={expresion === "sorpresa" ? 6.5 : 5.5} fill={ojo} />
          {genero === "m" && (
            <>
              <path d={`M ${23 + mx} ${-11 + my} l 5 -4`} stroke={ojo} strokeWidth={2.5} strokeLinecap="round" />
              <path d={`M ${-23 + mx} ${-11 + my} l -5 -4`} stroke={ojo} strokeWidth={2.5} strokeLinecap="round" />
            </>
          )}
        </>
      )}
      {/* mejillas */}
      {(expresion === "feliz" || expresion === "tranquilo") && (
        <>
          <ellipse cx={28} cy={10} rx={8} ry={5} fill="#E07A6A" opacity={0.35} />
          <ellipse cx={-28} cy={10} rx={8} ry={5} fill="#E07A6A" opacity={0.35} />
        </>
      )}
      {/* boca */}
      <path
        d={boca[expresion]}
        stroke={ojo}
        strokeWidth={4}
        fill={expresion === "sorpresa" ? ojo : "none"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
};

const BrazoSVG: React.FC<{
  lado: 1 | -1; // 1 = derecha del espectador
  brazo: Brazo;
  manga: string;
  piel: string;
  pulgar?: boolean;
  objeto?: React.ReactNode;
}> = ({ lado, brazo, manga, piel, pulgar, objeto }) => {
  const largo1 = 70;
  const largo2 = 66;
  const rot1 = -lado * brazo.hombro;
  const rot2 = lado * brazo.codo;
  const mangaOsc = oscurecer(manga, 0.15);
  return (
    <g transform={`rotate(${rot1})`}>
      <rect x={-15} y={-8} width={30} height={largo1 + 12} rx={15} fill={manga} />
      <rect x={lado > 0 ? 2 : -15} y={-8} width={13} height={largo1 + 12} rx={7} fill={mangaOsc} opacity={0.6} />
      <g transform={`translate(0 ${largo1}) rotate(${rot2})`}>
        <rect x={-13} y={-6} width={26} height={largo2} rx={13} fill={manga} />
        <rect x={-11} y={largo2 - 22} width={22} height={14} rx={4} fill={oscurecer(manga, 0.25)} />
        <g transform={`translate(0 ${largo2 + 4})`}>
          <circle r={15} fill={piel} />
          {pulgar && (
            <rect x={-6} y={-36} width={12} height={26} rx={6} fill={piel} transform={`rotate(${-rot1 - rot2})`} />
          )}
          {objeto}
        </g>
      </g>
    </g>
  );
};

export const Trabajador: React.FC<TrabajadorProps> = ({
  x = 0,
  y = 0,
  escala = 1,
  mirar = 1,
  piel = PIELES.media,
  pelo = PELOS.negro,
  genero = "h",
  expresion = "neutral",
  ropa = "overol",
  colorRopa,
  colorPantalon,
  casco = PALETA.blanco,
  logo = true,
  brazoIzq = { hombro: 8, codo: 8 },
  brazoDer = { hombro: 8, codo: 8 },
  paso,
  sentado = false,
  cabezaGiro = 0,
  cabezaY = 0,
  torsoGiro = 0,
  mirada = [0, 0],
  pulgar = false,
  objetoMano,
  objetoManoIzq,
  sombraPiso = true,
  nuevo = false,
  opacidad = 1,
  luzBorde = "#FFF4DC",
}) => {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const idRopa = `ropa${uid}`;
  const idPiel = `piel${uid}`;
  // Operativos: uniforme completo blanco. Administrativos (civil): smart casual.
  const ropaColor = colorRopa ?? (ropa === "civil" ? "#7FA7D6" : "#F4F6F5");
  const pantalon = colorPantalon ?? (ropa === "bata" ? "#4A5A66" : ropa === "civil" ? "#B79E78" : "#E6EBE9");
  const blanca = ropa !== "civil" && !colorRopa;
  const ropaOsc = blanca ? "#CBD5D1" : oscurecer(ropaColor, 0.18);
  const pielOsc = oscurecer(piel, 0.14);

  const swing = paso !== undefined ? Math.sin(paso) : 0;
  const bob = paso !== undefined ? -Math.abs(Math.cos(paso)) * 6 : 0;
  const piernaRot = swing * 22;

  const caderaY = sentado ? -112 : -150;
  const hombroY = caderaY - 128;
  const cabezaCY = hombroY - 60;

  // brazos con balanceo al caminar
  const bIzq = paso !== undefined ? { hombro: brazoIzq.hombro + swing * 14, codo: brazoIzq.codo } : brazoIzq;
  const bDer = paso !== undefined ? { hombro: brazoDer.hombro - swing * 14, codo: brazoDer.codo } : brazoDer;

  const pierna = (lado: 1 | -1, rot: number) => {
    if (sentado) {
      // muslo hacia el frente (vista 3/4: hacia la derecha), pantorrilla hacia abajo
      return (
        <g transform={`translate(${lado * 22} ${caderaY})`}>
          <rect x={-18} y={-16} width={86} height={36} rx={17} fill={lado > 0 ? pantalon : oscurecer(pantalon, 0.12)} />
          <g transform="translate(58 0)">
            <rect x={-17} y={0} width={34} height={96} rx={15} fill={lado > 0 ? pantalon : oscurecer(pantalon, 0.12)} />
            <rect x={-19} y={88} width={52} height={24} rx={9} fill={BOTAS} />
          </g>
        </g>
      );
    }
    return (
      <g transform={`translate(${lado * 24} ${caderaY}) rotate(${rot})`}>
        <rect x={-19} y={-6} width={38} height={142} rx={16} fill={lado > 0 ? pantalon : oscurecer(pantalon, 0.12)} />
        {ropa === "overol" && (
          <rect x={-19} y={96} width={38} height={9} fill="#C3CEC9" />
        )}
        <rect x={-21} y={124} width={48} height={26} rx={10} fill={BOTAS} />
      </g>
    );
  };

  return (
    <g transform={`translate(${x} ${y}) scale(${escala * mirar} ${escala})`} opacity={opacidad}>
      <defs>
        <linearGradient id={idRopa} x1="-64" y1="0" x2="64" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={aclarar(ropaColor, 0.14)} />
          <stop offset="0.55" stopColor={ropaColor} />
          <stop offset="1" stopColor={oscurecer(ropaColor, 0.1)} />
        </linearGradient>
        <radialGradient id={idPiel} cx="-16" cy="-22" r="70" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={aclarar(piel, 0.14)} />
          <stop offset="0.6" stopColor={piel} />
          <stop offset="1" stopColor={oscurecer(piel, 0.08)} />
        </radialGradient>
      </defs>
      {sombraPiso && <ellipse cx={sentado ? 40 : 0} cy={0} rx={sentado ? 110 : 80} ry={14} fill="#000" opacity={0.16} />}
      <g transform={`translate(0 ${bob})`}>
        {/* piernas */}
        {!sentado && pierna(-1, -piernaRot)}
        {!sentado && pierna(1, piernaRot)}

        <g transform={`rotate(${torsoGiro} 0 ${caderaY})`}>
          {/* cola de caballo detrás */}
          {genero === "m" && !casco && (
            <g transform={`translate(0 ${cabezaCY + cabezaY}) rotate(${cabezaGiro})`}>
              <path d="M -34 6 Q -62 50 -40 92 Q -26 60 -12 30 Z" fill={pelo} />
            </g>
          )}

          {/* brazo izquierdo (atrás) */}
          <g transform={`translate(-62 ${hombroY + 12})`}>
            <BrazoSVG lado={-1} brazo={bIzq} manga={oscurecer(ropaColor, 0.08)} piel={pielOsc} objeto={objetoManoIzq} />
          </g>

          {/* torso */}
          <g>
            <path
              d={`M -64 ${hombroY + 4} Q -66 ${hombroY - 6} -50 ${hombroY - 8} L 50 ${hombroY - 8} Q 66 ${hombroY - 6} 64 ${hombroY + 4} L 58 ${caderaY + 10} L -58 ${caderaY + 10} Z`}
              fill={`url(#${idRopa})`}
            />
            {/* sombra lateral, un tono más oscuro */}
            <path
              d={`M 22 ${hombroY - 8} L 50 ${hombroY - 8} Q 66 ${hombroY - 6} 64 ${hombroY + 4} L 58 ${caderaY + 10} L 26 ${caderaY + 10} Z`}
              fill={ropaOsc}
            />
            {luzBorde && (
              <path d={`M -62 ${hombroY + 6} L -57 ${caderaY + 6}`} stroke={luzBorde} strokeWidth={4} opacity={0.45} strokeLinecap="round" />
            )}
            {ropa === "overol" && (
              <>
                {/* uniforme blanco: cuello con ribete verde, cremallera, bolsillo y pretina */}
                <path d={`M -26 ${hombroY - 8} L 0 ${hombroY + 18} L 26 ${hombroY - 8}`} stroke={PALETA.ribete} strokeWidth={5} fill="none" strokeLinejoin="round" />
                <path d={`M 0 ${hombroY + 18} L 0 ${caderaY + 8}`} stroke="#C3CEC9" strokeWidth={3} />
                <rect x={12} y={hombroY + 40} width={34} height={30} rx={5} fill="none" stroke="#C3CEC9" strokeWidth={3} />
                <rect x={-58} y={caderaY - 6} width={116} height={10} fill="#DCE3E0" />
              </>
            )}
            {ropa === "camisa" && (
              <>
                <path d={`M -26 ${hombroY - 8} L -6 ${hombroY + 20} L 0 ${hombroY + 6} L 6 ${hombroY + 20} L 26 ${hombroY - 8}`} stroke={PALETA.ribete} strokeWidth={5} fill="none" strokeLinejoin="round" />
                <path d={`M 0 ${hombroY + 14} L 0 ${caderaY + 8}`} stroke="#C3CEC9" strokeWidth={3} />
                {[30, 60, 90].map((d) => (
                  <circle key={d} cx={6} cy={hombroY + d} r={3} fill="#C3CEC9" />
                ))}
              </>
            )}
            {ropa === "civil" && (
              <>
                {/* smart casual: cuello de camisa, botonadura y cinturón */}
                <path
                  d={`M -26 ${hombroY - 10} L -4 ${hombroY + 16} L -14 ${hombroY + 22} L -32 ${hombroY - 2} Z M 26 ${hombroY - 10} L 4 ${hombroY + 16} L 14 ${hombroY + 22} L 32 ${hombroY - 2} Z`}
                  fill={aclarar(ropaColor, 0.35)}
                />
                <path d={`M 0 ${hombroY + 12} L 0 ${caderaY + 8}`} stroke={oscurecer(ropaColor, 0.2)} strokeWidth={3} />
                <rect x={-58} y={caderaY - 2} width={116} height={12} fill="#5A4636" />
              </>
            )}
            {ropa === "bata" && (
              <>
                <path d={`M -22 ${hombroY - 8} L 0 ${hombroY + 30} L 22 ${hombroY - 8} Z`} fill="#8FE8CB" />
                <path d={`M 0 ${hombroY + 30} L 0 ${caderaY + 10}`} stroke="#D5DCD9" strokeWidth={3} />
                <rect x={-62} y={caderaY - 4} width={124} height={44} rx={6} fill="#FFFFFF" />
                <rect x={18} y={caderaY - 4} width={44} height={44} rx={6} fill="#EEF1F0" />
                <rect x={24} y={hombroY + 30} width={26} height={30} rx={3} fill="#EEF1F0" />
              </>
            )}
            {logo && ropa !== "bata" && ropa !== "civil" && (
              <g>
                <circle cx={-26} cy={hombroY + 40} r={17} fill="#FFFFFF" />
                <image
                  href={staticFile("logo_icon.png")}
                  x={-40}
                  y={hombroY + 26}
                  width={28}
                  height={29.8}
                />
              </g>
            )}
            {nuevo && (
              <g fill="#FFFFFF" opacity={0.9}>
                <path d={`M 40 ${hombroY + 20} l 4 10 l 10 4 l -10 4 l -4 10 l -4 -10 l -10 -4 l 10 -4 z`} />
              </g>
            )}
          </g>

          {/* cuello y cabeza */}
          {/* el cuello se estira con la cabeza para que no quede hueco al asentir */}
          <rect x={-14} y={hombroY - 22 + Math.min(cabezaY, 0)} width={28} height={26 + Math.abs(cabezaY)} fill={pielOsc} />
          <g transform={`translate(0 ${cabezaY})`}>
            <g transform={`translate(0 ${cabezaCY}) rotate(${cabezaGiro})`}>
              {/* pelo detrás */}
              {genero === "m" ? (
                !casco && <path d="M -50 -6 Q -54 46 -34 56 L 34 56 Q 54 46 50 -6 Z" fill={pelo} />
              ) : (
                !casco && <path d="M -50 -4 Q -50 -52 0 -54 Q 50 -52 50 -4 Z" fill={pelo} />
              )}
              <circle r={50} fill={`url(#${idPiel})`} />
              {luzBorde && <path d="M -30 -40 A 50 50 0 0 0 -36 34" stroke={luzBorde} strokeWidth={4} fill="none" opacity={0.55} strokeLinecap="round" />}
              {/* sombra suave de la cara: mitad derecha un tono más oscuro */}
              <path d="M 18 -46 A 50 50 0 0 1 18 46 A 60 60 0 0 0 18 -46 Z" fill={pielOsc} opacity={0.7} />
              {/* orejas */}
              <ellipse cx={-50} cy={4} rx={8} ry={12} fill={pielOsc} />
              <ellipse cx={50} cy={4} rx={8} ry={12} fill={pielOsc} />
              {/* pelo visible */}
              {casco ? (
                genero === "m" ? (
                  <path d="M -48 -14 Q -50 20 -40 30 L -36 -14 Z M 48 -14 Q 50 20 40 30 L 36 -14 Z" fill={pelo} />
                ) : (
                  <path d="M -48 -16 L -42 4 L -38 -16 Z M 48 -16 L 42 4 L 38 -16 Z" fill={pelo} />
                )
              ) : genero === "m" ? (
                <path d="M -52 4 Q -56 -58 0 -56 Q 56 -58 52 4 Q 40 -30 0 -32 Q -36 -30 -52 4 Z" fill={pelo} />
              ) : (
                <path d="M -50 -6 Q -48 -56 0 -55 Q 48 -56 50 -6 Q 30 -34 -6 -30 Q -34 -28 -50 -6 Z" fill={pelo} />
              )}
              <Cara expresion={expresion} mirada={mirada} genero={genero} />
              {/* cofia: gorro de malla abullonado con borde elástico fruncido (no casco) */}
              {casco && (
                <g>
                  <path d="M -57 -10 Q -68 -58 -30 -78 Q 0 -92 30 -78 Q 68 -58 57 -10 Z" fill={casco} />
                  <path d="M 16 -84 Q 66 -62 57 -10 L 28 -10 Q 40 -46 16 -84 Z" fill={oscurecer(casco, 0.07)} />
                  <path d="M -34 -16 Q -42 -48 -20 -74 M -4 -14 Q -8 -52 2 -84 M 26 -16 Q 34 -48 22 -76" stroke={oscurecer(casco, 0.13)} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.75} />
                  <path d="M -58 -18 L 58 -18 L 58 -12 q -5.8 9 -11.6 0 q -5.8 9 -11.6 0 q -5.8 9 -11.6 0 q -5.8 9 -11.6 0 q -5.8 9 -11.6 0 q -5.8 9 -11.6 0 q -5.8 9 -11.6 0 q -5.8 9 -11.6 0 q -5.8 9 -11.6 0 q -5.8 9 -11.6 0 Z" fill={casco} stroke={oscurecer(casco, 0.14)} strokeWidth={2.5} strokeLinejoin="round" />
                  {nuevo && <path d="M -32 -58 Q -22 -72 -6 -76" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.85} />}
                </g>
              )}
            </g>
          </g>

          {/* sentado: muslos por delante del torso */}
          {sentado && pierna(-1, 0)}
          {sentado && pierna(1, 0)}

          {/* brazo derecho (adelante) */}
          <g transform={`translate(62 ${hombroY + 12})`}>
            <BrazoSVG lado={1} brazo={bDer} manga={ropaColor} piel={piel} pulgar={pulgar} objeto={objetoMano} />
          </g>
        </g>
      </g>
    </g>
  );
};
