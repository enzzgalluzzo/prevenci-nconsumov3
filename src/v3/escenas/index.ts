import React from "react";
import { V01 } from "./V01";
import { V02 } from "./V02";
import { V03 } from "./V03";
import { V04 } from "./V04";
import { V05 } from "./V05";
import { V06 } from "./V06";
import { V08 } from "./V08";
import { V09 } from "./V09";
import { V10 } from "./V10";
import { V11 } from "./V11";
import { V12 } from "./V12";
import { V13 } from "./V13";
import { V14 } from "./V14";
import { V15 } from "./V15";
import { V16 } from "./V16";
import { V17 } from "./V17";
import { V18 } from "./V18";
import { V19 } from "./V19";
import { V20 } from "./V20";
import { V21 } from "./V21";
import { V22 } from "./V22";
import { V23 } from "./V23";

/**
 * Escenas de la v3 por número. Mezcla de tres estilos:
 *  A · editorial (personas haciendo lo correcto): 2, 9, 16, 18, 21
 *  B · contraluz (riesgo y consecuencias): 1, 4, 10, 13, 14, 19, 23
 *  C · isométrico técnico (normas e información): 3, 5, 6, 8, 11, 12, 15, 17, 20, 22
 */
export const ESCENAS_V3: Record<number, React.FC> = {
  1: V01, 2: V02, 3: V03, 4: V04, 5: V05, 6: V06, 8: V08, 9: V09, 10: V10, 11: V11, 12: V12,
  13: V13, 14: V14, 15: V15, 16: V16, 17: V17, 18: V18, 19: V19, 20: V20, 21: V21, 22: V22, 23: V23,
};
