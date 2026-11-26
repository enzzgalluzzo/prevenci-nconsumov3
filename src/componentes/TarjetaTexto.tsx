import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ESCENAS, entradaTexto, FUENTES, MARGEN_X, MARGEN_Y, PALETA, TAMANO_TEXTO, TAMANO_TITULO } from "../config";
import { clamp, suave } from "./utilidades";

/** Century Gothic no trae un "·" bien espaciado: ese carácter se dibuja con Calibri (el texto no cambia). */
const formatear = (t: string): React.ReactNode =>
  t.includes("·")
    ? t.split("·").flatMap((parte, i) => (i === 0 ? [parte] : [<span key={i} style={{ fontFamily: FUENTES.apoyo }}>·</span>, parte]))
    : t;

/** Entrada común: fundido + desplazamiento corto (10 cuadros). */
export const useEntrada = (desde: number, distancia = 14, dur = 10) => {
  const f = useCurrentFrame();
  const opacity = interpolate(f, [desde, desde + dur], [0, 1], clamp);
  const dy = interpolate(f, [desde, desde + dur], [distancia, 0], { ...clamp, easing: suave });
  return { opacity, dy };
};

/**
 * Texto de escena en una banda inferior (panel verde oscuro con barra de acento).
 * Saca el texto exacto de config.ts por número de escena y entra en el cuadro que fija la tabla.
 * Ocupa desde y≈780 hasta y=1026 (margen seguro); la ilustración va por encima.
 */
export const TextoEscena: React.FC<{
  n: number;
  posicion?: "abajo" | "arriba";
  acento?: string;
}> = ({ n, posicion = "abajo", acento = PALETA.acento }) => {
  const e = ESCENAS.find((s) => s.n === n)!;
  const { opacity, dy } = useEntrada(entradaTexto(e));
  return (
    <>
    <AbsoluteFill
      style={{
        opacity,
        pointerEvents: "none",
        background:
          posicion === "abajo"
            ? `linear-gradient(to top, rgba(${PALETA.bandaDegradado},0.78) 0%, rgba(${PALETA.bandaDegradado},0.45) 26%, rgba(${PALETA.bandaDegradado},0) 46%)`
            : `linear-gradient(to bottom, rgba(${PALETA.bandaDegradado},0.78) 0%, rgba(${PALETA.bandaDegradado},0.45) 26%, rgba(${PALETA.bandaDegradado},0) 46%)`,
      }}
    />
    <AbsoluteFill
      style={{
        justifyContent: posicion === "abajo" ? "flex-end" : "flex-start",
        alignItems: "flex-start",
        padding: `${MARGEN_Y}px ${MARGEN_X}px`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          opacity,
          transform: `translateY(${dy}px)`,
          maxWidth: 1920 - MARGEN_X * 2,
          background: PALETA.bandaFondo,
          borderLeft: `14px solid ${acento}`,
          borderRadius: 18,
          padding: "26px 48px 30px 40px",
          boxShadow: `0 10px 0 ${PALETA.bandaSombra}`,
        }}
      >
        <div
          style={{
            fontFamily: FUENTES.titulo,
            fontWeight: 700,
            fontSize: TAMANO_TEXTO,
            lineHeight: 1.12,
            color: PALETA.bandaTexto,
            letterSpacing: -0.5,
          }}
        >
          {formatear(e.texto)}
        </div>
      </div>
    </AbsoluteFill>
    </>
  );
};

/**
 * Tarjeta a pantalla completa con un título grande (escenas 3, 10, 11 y 22).
 * El texto sale de config.ts y entra deslizándose.
 */
export const TarjetaTexto: React.FC<{
  n: number;
  fondo?: string;
  colorTexto?: string;
  tamano?: number;
  deslizar?: "izquierda" | "abajo";
  children?: React.ReactNode;
  alinear?: "centro" | "izquierda";
  y?: number;
}> = ({
  n,
  fondo = PALETA.fondoOscuro,
  colorTexto = PALETA.textoTarjeta,
  tamano = TAMANO_TITULO,
  deslizar = "abajo",
  children,
  alinear = "centro",
  y = 0,
}) => {
  const e = ESCENAS.find((s) => s.n === n)!;
  const f = useCurrentFrame();
  const desde = entradaTexto(e) + 4;
  const opacity = interpolate(f, [desde, desde + 12], [0, 1], clamp);
  const d = interpolate(f, [desde, desde + 12], [deslizar === "izquierda" ? -60 : 24, 0], { ...clamp, easing: suave });
  return (
    <AbsoluteFill style={{ background: fondo }}>
      {children}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: alinear === "centro" ? "center" : "flex-start",
          padding: `${MARGEN_Y}px ${MARGEN_X * 1.6}px`,
        }}
      >
        <div
          style={{
            opacity,
            transform: deslizar === "izquierda" ? `translate(${d}px, ${y}px)` : `translateY(${d + y}px)`,
            fontFamily: FUENTES.titulo,
            fontWeight: 700,
            fontSize: tamano,
            lineHeight: 1.1,
            color: colorTexto,
            textAlign: alinear === "centro" ? "center" : "left",
            maxWidth: 1920 - MARGEN_X * 3.2,
            letterSpacing: -1,
          }}
        >
          {formatear(e.texto)}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
