import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ESCENAS, entradaTexto } from "../../config";
import { clamp, suave } from "../../componentes/utilidades";
import { C3, F3 } from "./paleta";

/** Rótulo pequeño de cada bloque (va encima del texto de la escena). */
export const ROTULO: Record<number, string> = {
  1: "PREVENCIÓN DE CONSUMO",
  2: "LO QUE ESTÁ PROHIBIDO",
  3: "PRUEBAS DE ALCOHOL Y SUSTANCIAS",
  4: "APOYO",
  5: "PREVENCIÓN DE CONSUMO",
};

const datos = (n: number) => ESCENAS.find((s) => s.n === n)!;

/** Century Gothic no trae un "·" bien espaciado: ese carácter se dibuja con Calibri. */
export const formatear = (t: string): React.ReactNode =>
  t.includes("·") ? t.split("·").flatMap((parte, i) => (i === 0 ? [parte] : [<span key={i} style={{ fontFamily: F3.apoyo }}>·</span>, parte])) : t;

const useEntrada = (n: number, retraso = 0) => {
  const f = useCurrentFrame();
  const d = entradaTexto(datos(n)) + retraso;
  return {
    op: interpolate(f, [d, d + 12], [0, 1], clamp),
    dy: interpolate(f, [d, d + 14], [18, 0], { ...clamp, easing: suave }),
    linea: interpolate(f, [d, d + 18], [0, 1], { ...clamp, easing: suave }),
  };
};

/** A · tercio inferior editorial: degradado oscuro, rótulo naranja con línea y titular blanco. */
export const TextoA: React.FC<{ n: number }> = ({ n }) => {
  const e = datos(n);
  const { op, dy, linea } = useEntrada(n);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ opacity: op, background: "linear-gradient(to top, rgba(28,25,21,0.92) 0%, rgba(28,25,21,0.78) 20%, rgba(28,25,21,0) 42%)" }} />
      <div style={{ position: "absolute", left: 120, right: 120, bottom: 70, opacity: op, transform: `translateY(${dy}px)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 16 }}>
          <div style={{ width: 64 * linea, height: 4, background: C3.naranja }} />
          <div style={{ fontFamily: F3.apoyo, fontWeight: 700, fontSize: 24, letterSpacing: 6, color: C3.naranja }}>{ROTULO[e.bloque]}</div>
        </div>
        <div style={{ fontFamily: F3.titulo, fontWeight: 400, fontSize: 66, lineHeight: 1.12, color: "#FFFFFF", maxWidth: 1600 }}>{formatear(e.texto)}</div>
      </div>
    </AbsoluteFill>
  );
};

/** B · subtítulo de cine en la franja negra inferior. Las franjas las dibuja <FranjasCine/>. */
export const TextoB: React.FC<{ n: number }> = ({ n }) => {
  const e = datos(n);
  const { op, dy } = useEntrada(n);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 100, right: 100, bottom: 0, height: 170, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: op, transform: `translateY(${dy * 0.5}px)` }}>
        <div style={{ fontFamily: F3.apoyo, fontWeight: 700, fontSize: 20, letterSpacing: 9, color: C3.ambar, marginBottom: 10 }}>{ROTULO[e.bloque]}</div>
        <div style={{ fontFamily: F3.titulo, fontWeight: 400, fontSize: 54, lineHeight: 1.1, color: "#F3E8D6", textAlign: "center" }}>{formatear(e.texto)}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Franjas negras de cine (arriba 80, abajo 170) para el estilo B. */
export const FranjasCine: React.FC<{ abajo?: number }> = ({ abajo = 170 }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 80, background: "#000" }} />
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: abajo, background: "#000" }} />
  </AbsoluteFill>
);

/** C · encabezado técnico arriba a la izquierda (texto oscuro sobre fondo claro). */
export const TextoC: React.FC<{ n: number; ancho?: number; tamano?: number; claro?: boolean }> = ({ n, ancho = 860, tamano = 66, claro }) => {
  const e = datos(n);
  const { op, dy, linea } = useEntrada(n);
  return (
    <div style={{ position: "absolute", left: 110, top: 96, width: ancho, opacity: op, transform: `translateY(${dy}px)`, pointerEvents: "none" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 22 }}>
        <div style={{ width: 64 * linea, height: 4, background: C3.naranjaC }} />
        <div style={{ fontFamily: F3.apoyo, fontWeight: 700, fontSize: 24, letterSpacing: 6, color: C3.naranjaC }}>{ROTULO[e.bloque]}</div>
      </div>
      <div style={{ fontFamily: F3.titulo, fontWeight: 700, fontSize: tamano, lineHeight: 1.1, color: claro ? "#FFFFFF" : C3.tinta, letterSpacing: -0.5 }}>{formatear(e.texto)}</div>
    </div>
  );
};

/** Tarjeta de título a pantalla completa (C claro o B oscuro). Los hijos van detrás del texto. */
export const TarjetaV3: React.FC<{ n: number; modo: "claro" | "oscuro"; children?: React.ReactNode; tamano?: number; alinear?: "izquierda" | "centro"; ancho?: number }> = ({
  n,
  modo,
  children,
  tamano = 104,
  alinear = "izquierda",
  ancho = 1500,
}) => {
  const e = datos(n);
  const { op, dy, linea } = useEntrada(n, 4);
  const oscuro = modo === "oscuro";
  const centro = alinear === "centro";
  return (
    <AbsoluteFill>
      {children}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: centro ? "center" : "flex-start", padding: "0 170px" }}>
        <div style={{ opacity: op, transform: `translateY(${dy}px)`, textAlign: centro ? "center" : "left", maxWidth: ancho }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 34, justifyContent: centro ? "center" : "flex-start" }}>
            <div style={{ width: 80 * linea, height: 5, background: oscuro ? C3.ambar : C3.naranjaC }} />
            <div style={{ fontFamily: F3.apoyo, fontWeight: 700, fontSize: 28, letterSpacing: 8, color: oscuro ? C3.ambar : C3.naranjaC }}>{ROTULO[e.bloque]}</div>
          </div>
          <div style={{ fontFamily: F3.titulo, fontWeight: 700, fontSize: tamano, lineHeight: 1.08, color: oscuro ? "#F4EFE6" : C3.tinta, letterSpacing: -1 }}>{formatear(e.texto)}</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
