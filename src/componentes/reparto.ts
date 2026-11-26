import { PALETA } from "../config";
import { TrabajadorProps } from "./Trabajador";
import { PIELES, PELOS } from "./utilidades";

/**
 * Reparto fijo para que los personajes se reconozcan entre escenas.
 * Operativos: uniforme completo blanco (ropa "overol" o "camisa") con logo.
 * Administrativos: smart casual (ropa "civil"), sin cofia. Todos los operativos usan cofia blanca (no casco).
 */
export const REPARTO = {
  /** Operario del montacargas: escenas 1, 2 y 21 (es el mismo). */
  operador: { piel: PIELES.media, pelo: PELOS.negro, genero: "h", ropa: "overol", casco: PALETA.blanco } as Partial<TrabajadorProps>,
  /** Compañera con el carro manual: escenas 1 y 2. */
  companera: { piel: PIELES.oscura, pelo: PELOS.negro, genero: "m", ropa: "overol", casco: PALETA.blanco } as Partial<TrabajadorProps>,
  /** Trabajador en riesgo / que pide ayuda (escenas 4, 9, 13, 16, 18, 19, 20). */
  trabajador: { piel: PIELES.trigueña, pelo: PELOS.castano, genero: "h", ropa: "overol", casco: PALETA.blanco } as Partial<TrabajadorProps>,
  /** Supervisor (escena 13): misma cofia blanca, camisa en vez de overol. */
  supervisor: { piel: PIELES.clara, pelo: PELOS.canoso, genero: "h", ropa: "camisa", casco: PALETA.blanco } as Partial<TrabajadorProps>,
  /** Persona nueva (escena 15): dotación sin estrenar. */
  nueva: { piel: PIELES.morena, pelo: PELOS.negro, genero: "m", ropa: "overol", casco: PALETA.blanco, nuevo: true } as Partial<TrabajadorProps>,
  /** Profesional de salud con bata (escena 16). */
  salud: { piel: PIELES.clara, pelo: PELOS.castano, genero: "m", ropa: "bata", casco: null, logo: false } as Partial<TrabajadorProps>,
  /** Persona de Talento Humano (escena 18): smart casual. */
  talentoHumano: { piel: PIELES.trigueña, pelo: PELOS.negro, genero: "m", ropa: "civil", casco: null, colorRopa: "#E8D9C4", colorPantalon: "#3E4A5C" } as Partial<TrabajadorProps>,
  /** Familia del operador (escena 21). */
  pareja: { piel: PIELES.trigueña, pelo: PELOS.castano, genero: "m", ropa: "civil", casco: null, colorRopa: "#D97B66", colorPantalon: "#3E4A5C" } as Partial<TrabajadorProps>,
} as const;
