// Configuración central del video "Con todos los sentidos".
// Todos los tiempos salen de la tabla del guion (sección 5 del documento).

export const FPS = 30;
export const ANCHO = 1920;
export const ALTO = 1080;

/** Interruptor general de audio. Si es false, el video se renderiza mudo. */
export const CON_AUDIO = true;

/** Frames de fundido cruzado entre escenas (video) y entre bloques (audio). */
export const FUNDIDO_ESCENA = 8;
export const FUNDIDO_AUDIO = 15;

/**
 * Tema de color. "calido" = colores institucionales de Molino de Oriente (amarillos y naranjas
 * pastel, como la fachada de la planta). "verde" = la paleta de la v1, por si hay que volver.
 * Los nombres de las claves se conservan para no tocar cada escena.
 */
export const TEMA: "calido" | "verde" = "calido";

const PALETA_VERDE = {
  fondoOscuro: "#003D29",
  acento: "#03BB83",
  verdeMedio: "#007743",
  fondoClaro: "#F6F8F7",
  verdePalido: "#E6F2EC",
  texto: "#1E3D32",
  textoSecundario: "#5C6E68",
  menta: "#8FE8CB",
  gris: "#A9B7B1",
  amarillo: "#F2B200",
  rojo: "#D64545",
  blanco: "#FFFFFF",
  /** texto de las tarjetas a pantalla completa */
  textoTarjeta: "#FFFFFF",
  /** banda inferior del texto: fondo, texto, sombra y degradado de apoyo (r,g,b) */
  bandaFondo: "rgba(0, 61, 41, 0.94)",
  bandaTexto: "#FFFFFF",
  bandaSombra: "rgba(0, 38, 25, 0.45)",
  bandaDegradado: "0,32,21",
  /** velo para el bucle y el final */
  velo: "#003D29",
  /** ribete del cuello del uniforme */
  ribete: "#007743",
  /** color (r,g,b) de la viñeta de los bordes */
  vineta: "0,25,17",
};

const PALETA_CALIDA: typeof PALETA_VERDE = {
  fondoOscuro: "#EE9A55", // naranja pastel profundo (fondos de tarjeta)
  acento: "#EE913F", // naranja de la fachada
  verdeMedio: "#F8CF7A", // amarillo pastel
  fondoClaro: "#FFF9EE",
  verdePalido: "#FDF1DA",
  texto: "#4A2C12",
  textoSecundario: "#7A5A3A",
  menta: "#FFF1CC", // crema (halos, brillos)
  gris: "#B8AE9F",
  amarillo: "#F2B200",
  rojo: "#D64545",
  blanco: "#FFFFFF",
  textoTarjeta: "#4A2C12",
  bandaFondo: "rgba(255, 247, 230, 0.96)",
  bandaTexto: "#4A2C12",
  bandaSombra: "rgba(150, 80, 20, 0.35)",
  bandaDegradado: "70,40,12",
  velo: "#3A230E",
  ribete: "#EE913F",
  vineta: "38,22,8",
};

export const PALETA = TEMA === "calido" ? PALETA_CALIDA : PALETA_VERDE;

export const FUENTES = {
  titulo: "'Century Gothic', 'Questrial', 'Didact Gothic', sans-serif",
  apoyo: "Calibri, 'Carlito', sans-serif",
} as const;

/** Tamaños mínimos de letra (px de font-size). */
export const TAMANO_TEXTO = 80; // texto de escena (≥ 64 px de alto)
export const TAMANO_TITULO = 112; // títulos de bloque (≥ 90 px)

/** Margen seguro del 5 %. */
export const MARGEN_X = ANCHO * 0.05; // 96
export const MARGEN_Y = ALTO * 0.05; // 54

export type Escena = {
  n: number;
  bloque: 1 | 2 | 3 | 4 | 5;
  inicio: number; // segundos
  fin: number; // segundos
  texto: string;
  textoSeg: number; // segundos que el texto queda en pantalla (hasta el final de la escena)
};

// Escena 7 (eventos de la empresa) se quitó en la v2. La 23 (familia) es nueva y va antes del cierre.
export const ESCENAS: Escena[] = [
  { n: 1, bloque: 1, inicio: 0, fin: 5, texto: "Un descuido aquí no tiene reversa.", textoSeg: 3 },
  { n: 2, bloque: 1, inicio: 5, fin: 10, texto: "Aquí se trabaja con todos los sentidos.", textoSeg: 4 },
  { n: 3, bloque: 2, inicio: 10, fin: 13, texto: "En Molino de Oriente está prohibido:", textoSeg: 3 },
  { n: 4, bloque: 2, inicio: 13, fin: 17, texto: "Llegar o seguir trabajando bajo efectos", textoSeg: 4 },
  { n: 5, bloque: 2, inicio: 17, fin: 21, texto: "Incluye medicamentos que alteren tus capacidades", textoSeg: 4 },
  { n: 6, bloque: 2, inicio: 21, fin: 25, texto: "No portar, consumir, distribuir ni vender", textoSeg: 4 },
  { n: 8, bloque: 2, inicio: 25, fin: 29, texto: "No se puede fumar dentro de la empresa ni sus vehículos.", textoSeg: 4 },
  { n: 9, bloque: 2, inicio: 29, fin: 33, texto: "Con uniforme, tampoco se fuma afuera", textoSeg: 4 },
  { n: 10, bloque: 2, inicio: 33, fin: 36, texto: "Incumplir esta política es falta grave", textoSeg: 3 },
  { n: 11, bloque: 3, inicio: 36, fin: 39, texto: "¿Cuándo se hacen las pruebas?", textoSeg: 3 },
  { n: 12, bloque: 3, inicio: 39, fin: 43, texto: "Aleatoria: cualquiera puede ser seleccionado", textoSeg: 4 },
  { n: 13, bloque: 3, inicio: 43, fin: 47, texto: "Por sospecha razonable", textoSeg: 3 },
  { n: 14, bloque: 3, inicio: 47, fin: 51, texto: "Después de un incidente o accidente", textoSeg: 4 },
  { n: 15, bloque: 3, inicio: 51, fin: 54, texto: "Al ingresar a la empresa", textoSeg: 3 },
  { n: 16, bloque: 3, inicio: 54, fin: 58, texto: "La practica personal de salud con licencia SST", textoSeg: 4 },
  { n: 17, bloque: 3, inicio: 58, fin: 61, texto: "Tus resultados son confidenciales", textoSeg: 3 },
  { n: 18, bloque: 4, inicio: 61, fin: 65, texto: "¿Necesitas ayuda? Pídela.", textoSeg: 4 },
  { n: 19, bloque: 4, inicio: 65, fin: 69, texto: "La dependencia también es un tema de salud", textoSeg: 4 },
  { n: 20, bloque: 4, inicio: 69, fin: 73, texto: "Te orientamos hacia tu EPS y ARL", textoSeg: 4 },
  { n: 23, bloque: 5, inicio: 73, fin: 78, texto: "Tus hijos te esperan. Ese tiempo no vuelve.", textoSeg: 3 },
  { n: 21, bloque: 5, inicio: 78, fin: 82, texto: "Trabaja sobrio. Vuelve completo a casa.", textoSeg: 4 },
  { n: 22, bloque: 5, inicio: 82, fin: 86, texto: "Molino de Oriente · Política SIG-TH-POL-01-01", textoSeg: 4 },
];

export const DURACION_TOTAL = 86 * FPS; // 2580 cuadros

export const seg = (s: number) => Math.round(s * FPS);
export const duracionEscena = (e: Escena) => seg(e.fin - e.inicio);
/** Frame (relativo a la escena) en el que entra el texto. */
export const entradaTexto = (e: Escena) => seg(e.fin - e.inicio - e.textoSeg);

/** Pistas de audio esperadas en public/audio/. Si falta alguna, ese tramo queda en silencio. */
export const PISTAS = {
  tension: "audio/musica_tension.mp3",
  principal: "audio/musica_principal.mp3",
  calida: "audio/musica_calida.mp3",
} as const;

export type Efecto = { archivo: string; seg: number; volumen?: number };

/** Efectos de sonido, en segundos absolutos del video. */
export const EFECTOS: Efecto[] = [
  { archivo: "audio/sfx_golpe.mp3", seg: 4.2 }, // 1: congelado, golpe sordo
  { archivo: "audio/sfx_rebobinado.mp3", seg: 4.95, volumen: 0.9 }, // 1→2: rebobinado (sincronizado con el efecto visual de 5,0 a 5,8 s)
  { archivo: "audio/sfx_transicion.mp3", seg: 10.0 }, // 3: golpe suave de transición
  { archivo: "audio/sfx_distorsion.mp3", seg: 13.3, volumen: 0.5 }, // 4
  { archivo: "audio/sfx_tictac_lento.mp3", seg: 17.2 }, // 5
  { archivo: "audio/sfx_clic.mp3", seg: 21.8 }, // 6: cuatro clics
  { archivo: "audio/sfx_clic.mp3", seg: 22.5 },
  { archivo: "audio/sfx_clic.mp3", seg: 23.2 },
  { archivo: "audio/sfx_clic.mp3", seg: 23.9 },
  { archivo: "audio/sfx_humo.mp3", seg: 26.3 }, // 8
  { archivo: "audio/sfx_acierto.mp3", seg: 31.6 }, // 9
  { archivo: "audio/sfx_barajado.mp3", seg: 39.3 }, // 12
  { archivo: "audio/sfx_ding.mp3", seg: 41.2 },
  { archivo: "audio/sfx_distorsion.mp3", seg: 44.0, volumen: 0.35 }, // 13: la mano se acerca al molino
  { archivo: "audio/sfx_saco.mp3", seg: 47.4 }, // 14
  { archivo: "audio/sfx_nota_ascendente.mp3", seg: 51.5 }, // 15
  { archivo: "audio/sfx_empaque.mp3", seg: 55.0 }, // 16
  { archivo: "audio/sfx_candado.mp3", seg: 59.6 }, // 17
  { archivo: "audio/sfx_pad.mp3", seg: 65.2, volumen: 0.6 }, // 19
  { archivo: "audio/sfx_nota_ascendente.mp3", seg: 70.5 }, // 20
  { archivo: "audio/sfx_tictac_lento.mp3", seg: 73.4, volumen: 0.7 }, // 23: el reloj de la casa
  { archivo: "audio/sfx_acorde_final.mp3", seg: 83.0 }, // 22
];
