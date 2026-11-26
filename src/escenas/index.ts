import React from "react";
import { Escena01 } from "./Escena01";
import { Escena02 } from "./Escena02";
import { Escena03 } from "./Escena03";
import { Escena04 } from "./Escena04";
import { Escena05 } from "./Escena05";
import { Escena06 } from "./Escena06";
import { Escena08 } from "./Escena08";
import { Escena09 } from "./Escena09";
import { Escena10 } from "./Escena10";
import { Escena11 } from "./Escena11";
import { Escena12 } from "./Escena12";
import { Escena13 } from "./Escena13";
import { Escena14 } from "./Escena14";
import { Escena15 } from "./Escena15";
import { Escena16 } from "./Escena16";
import { Escena17 } from "./Escena17";
import { Escena18 } from "./Escena18";
import { Escena19 } from "./Escena19";
import { Escena20 } from "./Escena20";
import { Escena21 } from "./Escena21";
import { Escena22 } from "./Escena22";
import { Escena23 } from "./Escena23";
import { ESCENAS } from "../config";

/** Componente de cada escena por su número (la 7 ya no está; la 23 es la de familia). */
export const ESCENA_POR_N: Record<number, React.FC> = {
  1: Escena01, 2: Escena02, 3: Escena03, 4: Escena04, 5: Escena05, 6: Escena06, 8: Escena08, 9: Escena09,
  10: Escena10, 11: Escena11, 12: Escena12, 13: Escena13, 14: Escena14, 15: Escena15, 16: Escena16, 17: Escena17,
  18: Escena18, 19: Escena19, 20: Escena20, 21: Escena21, 22: Escena22, 23: Escena23,
};

/** En el orden de la línea de tiempo (config.ts). */
export const COMPONENTES_ESCENAS: React.FC[] = ESCENAS.map((e) => ESCENA_POR_N[e.n]);
