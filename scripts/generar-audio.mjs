// Sintetiza la música y los efectos del video sin archivos externos (solo osciladores y ruido).
// Uso: node scripts/generar-audio.mjs   → escribe .wav en public/audio/
// Si en public/audio/ existe un .mp3 con el mismo nombre (pista con licencia), el video usa el .mp3.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SR = 44100;
const OUT = path.join(raiz, "public/audio");
fs.mkdirSync(OUT, { recursive: true });

// ---------------- utilidades ----------------
const TAU = Math.PI * 2;
const buf = (s) => new Float32Array(Math.ceil(s * SR));
let semilla = 20261126;
const rnd = () => {
  semilla = (semilla * 16807) % 2147483647;
  return (semilla / 2147483647) * 2 - 1;
};
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const sumar = (dst, t, src, g = 1, envolver = false) => {
  const o = Math.round(t * SR);
  for (let i = 0; i < src.length; i++) {
    let j = o + i;
    if (envolver) j = ((j % dst.length) + dst.length) % dst.length;
    if (j >= 0 && j < dst.length) dst[j] += src[i] * g;
  }
};

function guardar(nombre, data, picoDb = -1) {
  let m = 0;
  for (const v of data) m = Math.max(m, Math.abs(v));
  const pico = Math.pow(10, picoDb / 20);
  const k = m > 0 ? pico / m : 1;
  let rms = 0;
  const b = Buffer.alloc(44 + data.length * 2);
  b.write("RIFF", 0);
  b.writeUInt32LE(36 + data.length * 2, 4);
  b.write("WAVEfmt ", 8);
  b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20);
  b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24);
  b.writeUInt32LE(SR * 2, 28);
  b.writeUInt16LE(2, 32);
  b.writeUInt16LE(16, 34);
  b.write("data", 36);
  b.writeUInt32LE(data.length * 2, 40);
  for (let i = 0; i < data.length; i++) {
    const v = Math.max(-1, Math.min(1, data[i] * k));
    rms += v * v;
    b.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  fs.writeFileSync(path.join(OUT, nombre), b);
  const rmsDb = 10 * Math.log10(rms / data.length);
  console.log(`✔ ${nombre.padEnd(26)} ${(data.length / SR).toFixed(2).padStart(6)} s  pico ${picoDb} dB  RMS ${rmsDb.toFixed(1)} dB`);
}

// Filtro biquad RBJ (lp, hp, bp) con frecuencia variable por muestra
function biquad(tipo) {
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  return (x, fc, q = 0.707) => {
    const w = (TAU * Math.min(Math.max(fc, 20), SR * 0.45)) / SR;
    const al = Math.sin(w) / (2 * q);
    const c = Math.cos(w);
    let b0, b1, b2;
    if (tipo === "bp") { b0 = al; b1 = 0; b2 = -al; }
    else if (tipo === "hp") { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = (1 + c) / 2; }
    else { b0 = (1 - c) / 2; b1 = 1 - c; b2 = (1 - c) / 2; }
    const a0 = 1 + al, a1 = -2 * c, a2 = 1 - al;
    const y = (b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0;
    x2 = x1; x1 = x; y2 = y1; y1 = y;
    return y;
  };
}

/** Reverb sencilla (peines + paso-todo, estilo Schroeder) para dar espacio. */
function reverb(data, mezcla = 0.25, tam = 1) {
  const peines = [1557, 1617, 1491, 1422].map((d) => ({ d: Math.round(d * tam), b: null, i: 0, fb: 0.78 }));
  peines.forEach((p) => (p.b = new Float32Array(p.d)));
  const pasos = [225, 556].map((d) => ({ d, b: new Float32Array(d), i: 0 }));
  const out = new Float32Array(data.length);
  for (let n = 0; n < data.length; n++) {
    let s = 0;
    for (const p of peines) {
      const y = p.b[p.i];
      p.b[p.i] = data[n] + y * p.fb;
      p.i = (p.i + 1) % p.d;
      s += y;
    }
    s /= peines.length;
    for (const a of pasos) {
      const y = a.b[a.i];
      a.b[a.i] = s + y * 0.5;
      a.i = (a.i + 1) % a.d;
      s = y - s * 0.5;
    }
    out[n] = data[n] * (1 - mezcla) + s * mezcla;
  }
  return out;
}

const env = (t, a, d, dur) => (t < a ? t / a : t < dur ? Math.exp(-(t - a) / d) : 0);

// ---------------- instrumentos ----------------
/** Nota tipo piano eléctrico/marimba: senos con armónicos y caída exponencial. */
function pluck(m, dur = 1.2, brillo = 1, caida = 0.45) {
  const o = buf(dur);
  const f = mtof(m);
  for (let i = 0; i < o.length; i++) {
    const t = i / SR;
    const e = env(t, 0.004, caida, dur) * Math.min(1, (dur - t) / 0.05);
    o[i] =
      e *
      (Math.sin(TAU * f * t) +
        0.35 * brillo * Math.sin(TAU * f * 2 * t) * Math.exp(-t / 0.18) +
        0.12 * brillo * Math.sin(TAU * f * 3.01 * t) * Math.exp(-t / 0.08));
  }
  return o;
}

/** Piano suave para la música cálida. */
function piano(m, dur = 2.5, vel = 1) {
  const o = buf(dur);
  const f = mtof(m);
  for (let i = 0; i < o.length; i++) {
    const t = i / SR;
    const e = (t < 0.006 ? t / 0.006 : Math.exp(-(t - 0.006) / 1.1)) * Math.min(1, (dur - t) / 0.2);
    let s = 0;
    for (let k = 1; k <= 6; k++) s += (Math.sin(TAU * f * k * (1 + 0.0004 * k * k) * t) / (k * k)) * Math.exp(-t * k * 0.6);
    o[i] = vel * e * s;
  }
  return o;
}

/** Colchón (pad) de acorde, con detune y filtro paso-bajo. */
function pad(notas, dur, ataque = 0.6, salida = 1, corte = 1800) {
  const o = buf(dur);
  const lp = biquad("lp");
  for (let i = 0; i < o.length; i++) {
    const t = i / SR;
    const e = Math.min(1, t / ataque) * Math.min(1, (dur - t) / salida);
    let s = 0;
    for (const n of notas) {
      const f = mtof(n);
      for (const d of [0.996, 1.004]) for (let k = 1; k <= 4; k++) s += Math.sin(TAU * f * d * k * t + k) / Math.pow(k, 1.6);
    }
    o[i] = lp(s * e, corte + 300 * Math.sin(TAU * 0.15 * t));
  }
  return o;
}

/** Bajo redondo. */
function bajo(m, dur = 0.5) {
  const o = buf(dur);
  const f = mtof(m);
  const lp = biquad("lp");
  for (let i = 0; i < o.length; i++) {
    const t = i / SR;
    const e = Math.min(1, t / 0.006) * Math.exp(-t / 0.35) * Math.min(1, (dur - t) / 0.03);
    const saw = 2 * ((f * t) % 1) - 1;
    o[i] = lp(0.6 * Math.sin(TAU * f * t) + 0.4 * saw, 500 + 900 * Math.exp(-t / 0.06)) * e;
  }
  return o;
}

function bombo(g = 1) {
  const o = buf(0.35);
  let fase = 0;
  for (let i = 0; i < o.length; i++) {
    const t = i / SR;
    fase += (TAU * (48 + 90 * Math.exp(-t / 0.035))) / SR;
    o[i] = g * Math.sin(fase) * Math.exp(-t / 0.12);
  }
  return o;
}

function palmas(g = 1) {
  const o = buf(0.25);
  const bp = biquad("bp");
  for (let i = 0; i < o.length; i++) {
    const t = i / SR;
    const e = [0, 0.011, 0.022].reduce((acc, d) => acc + (t >= d ? Math.exp(-(t - d) / 0.012) : 0), 0) * 0.5 + Math.exp(-t / 0.09) * 0.6;
    o[i] = g * bp(rnd(), 1500, 0.9) * e;
  }
  return o;
}

function platillo(g = 1, largo = 0.05) {
  const o = buf(largo * 5);
  const hp = biquad("hp");
  for (let i = 0; i < o.length; i++) {
    const t = i / SR;
    o[i] = g * hp(rnd(), 8000) * Math.exp(-t / largo);
  }
  return o;
}

function campana(m, dur = 1.6, g = 1) {
  const o = buf(dur);
  const f = mtof(m);
  const parciales = [[1, 1, 1.2], [2.76, 0.45, 0.5], [5.4, 0.25, 0.25], [8.93, 0.12, 0.12]];
  for (let i = 0; i < o.length; i++) {
    const t = i / SR;
    let s = 0;
    for (const [r, a, d] of parciales) s += a * Math.sin(TAU * f * r * t) * Math.exp(-t / d);
    o[i] = g * s * Math.min(1, t / 0.002) * Math.min(1, (dur - t) / 0.05);
  }
  return o;
}

function ruidoFiltrado(dur, fcFn, q, envFn, tipo = "bp") {
  const o = buf(dur);
  const fl = biquad(tipo);
  for (let i = 0; i < o.length; i++) {
    const t = i / SR;
    o[i] = fl(rnd(), fcFn(t), q) * envFn(t);
  }
  return o;
}

// ---------------- MÚSICA ----------------
// Progresión I–V–vi–IV en Do mayor (optimista, corporativa), 100 BPM.
const BPM = 100;
const NEGRA = 60 / BPM; // 0,6 s
const COMPAS = NEGRA * 4; // 2,4 s
const ACORDES = [
  { raiz: 48, notas: [60, 64, 67] }, // Do
  { raiz: 43, notas: [59, 62, 67] }, // Sol
  { raiz: 45, notas: [60, 64, 69] }, // Lam
  { raiz: 41, notas: [60, 65, 69] }, // Fa
];

function musicaPrincipal() {
  const compases = 16; // 38,4 s, se repite en bucle sin corte
  const total = buf(compases * COMPAS);
  const L = total.length;
  for (let c = 0; c < compases; c++) {
    const ac = ACORDES[c % 4];
    const t0 = c * COMPAS;
    const seccionB = c >= 8; // segunda mitad con más energía
    // colchón
    sumar(total, t0, pad(ac.notas, COMPAS + 0.4, 0.3, 0.4, seccionB ? 2200 : 1500), 0.05, true);
    // bajo en corcheas con acento
    for (let k = 0; k < 8; k++) {
      const nota = k === 7 && c % 4 === 3 ? ac.raiz + 2 : ac.raiz;
      sumar(total, t0 + (k * NEGRA) / 2, bajo(nota, NEGRA / 2 - 0.01), k % 2 === 0 ? 0.42 : 0.3, true);
    }
    // arpegio tipo marimba (semicorcheas en la parte B, corcheas en la A)
    const arp = [0, 1, 2, 1, 2, 0, 1, 2];
    const pasos = seccionB ? 16 : 8;
    for (let k = 0; k < pasos; k++) {
      const n = ac.notas[arp[k % 8]] + 12;
      sumar(total, t0 + (k * COMPAS) / pasos, pluck(n, 0.6, 1, 0.22), seccionB ? 0.13 : 0.16, true);
    }
    // percusión suave
    for (let b = 0; b < 4; b++) {
      const tb = t0 + b * NEGRA;
      if (b === 0 || b === 2) sumar(total, tb, bombo(), 0.55, true);
      if (b === 1 || b === 3) sumar(total, tb, palmas(), 0.22, true);
      sumar(total, tb + NEGRA / 2, platillo(1, 0.03), 0.12, true);
      if (seccionB) sumar(total, tb, platillo(1, 0.02), 0.07, true);
    }
    // melodía sencilla en la parte B
    if (seccionB) {
      const mel = [[0, 2], [1.5, 1], [2, 0], [3, 1]];
      mel.forEach(([pos, idx]) => sumar(total, t0 + pos * NEGRA, pluck(ac.notas[idx] + 24, 1.0, 0.6, 0.35), 0.1, true));
    }
  }
  return reverb(total, 0.18).slice(0, L);
}

function musicaTension() {
  // 5 s: pulso grave como latido, dron disonante que sube y ruido que crece.
  const o = buf(5);
  const lp = biquad("lp");
  for (let i = 0; i < o.length; i++) {
    const t = i / SR;
    const sube = t / 5;
    const dron = (Math.sin(TAU * 55 * t) + 0.6 * Math.sin(TAU * 58.3 * t) + 0.3 * Math.sin(TAU * 110.5 * t)) * (0.25 + 0.35 * sube);
    const aire = lp(rnd(), 300 + 900 * sube) * 0.25 * sube;
    const tremolo = 0.75 + 0.25 * Math.sin(TAU * (2 + 4 * sube) * t);
    o[i] = (dron + aire) * tremolo * Math.min(1, t / 0.3);
  }
  // latidos (dos golpes cortos), cada vez más rápidos
  let tb = 0.1;
  let periodo = 0.85;
  while (tb < 4.9) {
    sumar(o, tb, bombo(1), 0.9);
    sumar(o, tb + 0.18, bombo(0.7), 0.6);
    tb += periodo;
    periodo = Math.max(0.5, periodo * 0.9);
  }
  // nota aguda disonante que entra al final
  sumar(o, 2.6, pad([82, 83], 2.4, 1.2, 0.05, 3000), 0.04);
  return o;
}

function musicaCalida() {
  // ~19 s, 72 BPM, piano y colchón cálido: Do – Lam – Fa – Sol (se repite en bucle).
  const negra = 60 / 72;
  const compas = negra * 4;
  const ac = [
    { raiz: 36, notas: [60, 64, 67, 72] },
    { raiz: 33, notas: [57, 60, 64, 69] },
    { raiz: 29, notas: [53, 57, 60, 65] },
    { raiz: 31, notas: [55, 59, 62, 67] },
  ];
  const total = buf(ac.length * compas);
  ac.forEach((a, c) => {
    const t0 = c * compas;
    sumar(total, t0, pad(a.notas.map((n) => n - 12), compas + 0.5, 1.2, 1, 1100), 0.05, true);
    sumar(total, t0, piano(a.raiz + 12, compas + 0.5, 0.5), 0.35, true);
    const fig = [0, 2, 1, 3, 2, 1];
    fig.forEach((idx, k) => sumar(total, t0 + k * (compas / 6), piano(a.notas[idx] + 12, 2.2, k === 0 ? 0.9 : 0.6), 0.22, true));
  });
  return reverb(total, 0.32, 1.3);
}

// ---------------- EFECTOS ----------------
const sfx = {
  golpe: () => {
    // golpe sordo grave + cola corta
    const o = buf(1.2);
    let fase = 0;
    const lp = biquad("lp");
    for (let i = 0; i < o.length; i++) {
      const t = i / SR;
      fase += (TAU * (38 + 70 * Math.exp(-t / 0.05))) / SR;
      o[i] = Math.sin(fase) * Math.exp(-t / 0.28) + lp(rnd(), 400) * Math.exp(-t / 0.08) * 0.7;
    }
    return reverb(o, 0.2);
  },
  rebobinado: () => {
    // cinta que rebobina: chillido que sube y vibra + siseo, 0,85 s
    const dur = 0.85;
    const o = buf(dur);
    const bp = biquad("bp");
    let fase = 0;
    for (let i = 0; i < o.length; i++) {
      const t = i / SR;
      const p = t / dur;
      const f = 300 + 2600 * Math.pow(p, 1.4) + 120 * Math.sin(TAU * 23 * t);
      fase += (TAU * f) / SR;
      const chirrido = Math.sin(fase) * 0.35 + Math.sin(fase * 2.01) * 0.15;
      const siseo = bp(rnd(), 1500 + 3500 * p, 1.2) * 0.9;
      const e = Math.min(1, t / 0.03) * Math.min(1, (dur - t) / 0.06);
      o[i] = (chirrido + siseo) * e * (0.8 + 0.2 * Math.sin(TAU * 31 * t));
    }
    return o;
  },
  transicion: () => {
    // whoosh suave + golpe blando
    const w = ruidoFiltrado(0.7, (t) => 400 + 3000 * (t / 0.7), 0.8, (t) => Math.sin(Math.PI * Math.min(1, t / 0.7)) * 0.5);
    const o = buf(1.2);
    sumar(o, 0, w);
    sumar(o, 0.55, bombo(0.8), 0.7);
    return reverb(o, 0.25);
  },
  distorsion: () => {
    // tono que ondula y se desafina (sensación de mareo), 1,6 s
    const dur = 1.6;
    const o = buf(dur);
    for (let i = 0; i < o.length; i++) {
      const t = i / SR;
      const f = 330 * (1 + 0.04 * Math.sin(TAU * 3.2 * t));
      const ring = Math.sin(TAU * f * t) * Math.sin(TAU * (f * 1.5 + 7) * t);
      o[i] = ring * Math.sin(Math.PI * (t / dur)) * (0.6 + 0.4 * Math.sin(TAU * 5 * t));
    }
    return reverb(o, 0.35);
  },
  tictac_lento: () => {
    // tic-tac de reloj que se va ralentizando, 3,6 s
    const o = buf(3.6);
    let t = 0;
    let intervalo = 0.25;
    let alto = true;
    while (t < 3.4) {
      const clic = ruidoFiltrado(0.06, () => (alto ? 3200 : 2400), 6, (x) => Math.exp(-x / 0.008));
      sumar(o, t, clic, 1);
      alto = !alto;
      t += intervalo;
      intervalo *= 1.16;
    }
    return o;
  },
  clic: () => {
    const o = buf(0.12);
    const bp = biquad("bp");
    for (let i = 0; i < o.length; i++) {
      const t = i / SR;
      o[i] = bp(rnd(), 2600, 4) * Math.exp(-t / 0.01) + Math.sin(TAU * 1800 * t) * Math.exp(-t / 0.006) * 0.5;
    }
    return o;
  },
  festivo: () => {
    // arpegio alegre de campanitas + maraca, 2,2 s
    const o = buf(2.4);
    [72, 76, 79, 84, 79, 84, 88].forEach((n, k) => sumar(o, k * 0.15, campana(n, 1.2), 0.25));
    for (let k = 0; k < 12; k++) sumar(o, k * 0.15, platillo(1, 0.025), 0.15);
    return reverb(o, 0.25);
  },
  humo: () => ruidoFiltrado(1.5, (t) => 2500 - 1700 * (t / 1.5), 0.7, (t) => Math.min(1, t / 0.08) * Math.exp(-t / 0.5) * 0.8),
  acierto: () => {
    const o = buf(1.6);
    sumar(o, 0, campana(76, 1.2), 0.5);
    sumar(o, 0.13, campana(83, 1.4), 0.5);
    return reverb(o, 0.25);
  },
  barajado: () => {
    // pasadas de cartas: ráfagas cortas de ruido rápidas, 1,4 s
    const o = buf(1.5);
    for (let k = 0; k < 22; k++) {
      const t = k * 0.06 + (rnd() * 0.01);
      sumar(o, t, ruidoFiltrado(0.05, () => 3000 + rnd() * 1500, 1.5, (x) => Math.exp(-x / 0.012)), 0.7 + 0.3 * Math.sin(k));
    }
    return o;
  },
  ding: () => reverb(campana(88, 1.8, 1), 0.2),
  saco: () => {
    // caída de saco: golpe grave apagado + roce de tela
    const o = buf(1.0);
    sumar(o, 0, bombo(1), 0.9);
    sumar(o, 0, ruidoFiltrado(0.4, () => 600, 0.8, (t) => Math.exp(-t / 0.06)), 1.2);
    sumar(o, 0.05, ruidoFiltrado(0.6, () => 2200, 1.2, (t) => Math.exp(-t / 0.15) * 0.4), 1);
    return o;
  },
  nota_ascendente: () => {
    const o = buf(1.8);
    [67, 72, 76, 79].forEach((n, k) => sumar(o, k * 0.11, campana(n, 1.3), 0.35));
    return reverb(o, 0.3);
  },
  empaque: () => {
    // bolsa plástica que se rasga: crujido granular + rasgado
    const o = buf(0.7);
    for (let k = 0; k < 40; k++) {
      const t = Math.pow(k / 40, 0.8) * 0.45;
      sumar(o, t, ruidoFiltrado(0.03, () => 4000 + rnd() * 3000, 2, (x) => Math.exp(-x / 0.006)), 0.6);
    }
    sumar(o, 0.1, ruidoFiltrado(0.3, (t) => 2500 + 4000 * t, 1, (t) => Math.sin(Math.PI * Math.min(1, t / 0.3)) * 0.6), 1);
    return o;
  },
  candado: () => {
    // dos clics metálicos (argolla que baja y cierra)
    const o = buf(0.6);
    const metal = (g) => {
      const c = buf(0.25);
      for (let i = 0; i < c.length; i++) {
        const t = i / SR;
        c[i] = g * (Math.sin(TAU * 2900 * t) * Math.exp(-t / 0.02) + Math.sin(TAU * 4700 * t) * Math.exp(-t / 0.012) * 0.6 + rnd() * Math.exp(-t / 0.004));
      }
      return c;
    };
    sumar(o, 0, metal(0.6));
    sumar(o, 0.07, metal(1));
    return reverb(o, 0.12);
  },
  pad: () => reverb(pad([60, 64, 67, 71], 3.5, 1.0, 1.4, 1400), 0.35, 1.3),
  acorde_final: () => {
    // acorde de Do que se desvanece; termina grave para enlazar con el pulso de la escena 1
    const o = buf(3.4);
    sumar(o, 0, pad([48, 55, 60, 64, 67], 3.4, 0.05, 2.6, 2000), 0.5);
    [48, 60, 64, 67, 72].forEach((n, k) => sumar(o, k * 0.03, piano(n, 3.3, 0.8), 0.25));
    return reverb(o, 0.35, 1.3);
  },
};

// ---------------- generar ----------------
console.log("Generando música…");
guardar("musica_principal.wav", musicaPrincipal(), -3);
guardar("musica_tension.wav", musicaTension(), -2);
guardar("musica_calida.wav", musicaCalida(), -3);
console.log("Generando efectos…");
for (const [nombre, fn] of Object.entries(sfx)) guardar(`sfx_${nombre}.wav`, fn(), -1);
