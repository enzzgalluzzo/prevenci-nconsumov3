import React from "react";
import { AbsoluteFill } from "remotion";
import { PALETA } from "../config";
import { TextoEscena } from "../componentes/TarjetaTexto";

// Provisional: se reemplaza al construir la escena.
export const Escena19: React.FC = () => (
  <AbsoluteFill style={{ background: PALETA.verdePalido }}>
    <TextoEscena n={19} />
  </AbsoluteFill>
);
