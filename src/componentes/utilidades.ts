import { Easing, interpolate } from "remotion";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const suave = Easing.bezier(0.16, 1, 0.3, 1);
export const enOut = Easing.out(Easing.cubic);
export const enInOut = Easing.inOut(Easing.cubic);

/** Oscurece (f>0) o aclara (f<0) un color hex. f entre -1 y 1. */
export const oscurecer = (hex: string, f = 0.18): string => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  let r = (n >> 16) & 255;
  let g = (n >> 8) & 255;
  let b = n & 255;
  if (f >= 0) {
    r = Math.round(r * (1 - f));
    g = Math.round(g * (1 - f));
    b = Math.round(b * (1 - f));
  } else {
    const a = -f;
    r = Math.round(r + (255 - r) * a);
    g = Math.round(g + (255 - g) * a);
    b = Math.round(b + (255 - b) * a);
  }
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
};

export const aclarar = (hex: string, f = 0.2) => oscurecer(hex, -f);

/** Interpolación con clamp y easing opcional. */
export const ip = (
  frame: number,
  entrada: number[],
  salida: number[],
  easing: (t: number) => number = enInOut,
) => interpolate(frame, entrada, salida, { ...clamp, easing });

/** Tonos de piel disponibles. */
export const PIELES = {
  clara: "#F2CDAE",
  trigueña: "#D9A27A",
  media: "#B97A52",
  morena: "#8D5A3B",
  oscura: "#5E3B27",
} as const;

export const PELOS = {
  negro: "#2B211C",
  castano: "#5A3A26",
  canoso: "#9A948C",
  rubio: "#C79A4A",
} as const;
