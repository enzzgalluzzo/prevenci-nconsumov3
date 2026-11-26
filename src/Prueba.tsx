import React from "react";
import { AbsoluteFill } from "remotion";
import { Acabado, Cielo, Desenfoque, HazLuz, Lienzo, Polvo, TINTES } from "./componentes/Cine";
import { Montacargas } from "./componentes/Montacargas";
import { TextoEscena } from "./componentes/TarjetaTexto";
import { TorreBultos } from "./componentes/TorreBultos";
import { Trabajador } from "./componentes/Trabajador";
import { PIELES, PELOS } from "./componentes/utilidades";
import { PALETA } from "./config";

/** Cuadro de prueba de estilo cinematográfico (no forma parte del video). */
export const Prueba: React.FC = () => (
  <AbsoluteFill>
    <Lienzo>
      <Cielo id="p-pared" arriba="#2E4B48" abajo="#5E7C74" y2={700} />
      <Cielo id="p-piso" arriba="#7D8F87" abajo="#4F5F59" y1={700} y2={1080} />
      {/* fondo desenfocado: estantería con bultos */}
      <Desenfoque px={5}>
        {[200, 520, 1300, 1620].map((x) => (
          <TorreBultos key={x} x={x} y={700} escala={0.7} filas={7} />
        ))}
        <Trabajador x={1450} y={700} escala={0.6} piel={PIELES.clara} paso={0.5} luzBorde={null} />
      </Desenfoque>
      <HazLuz id="p-luz" x={980} y={0} anchoArriba={260} anchoAbajo={720} largo={1000} inclinacion={-120} opacidad={0.4} />
      <Polvo semilla="p" x={620} y={60} ancho={700} alto={760} />
      <Montacargas x={620} y={1000} escala={1} altura={40} carga={<TorreBultos filas={4} />} operario={{ piel: PIELES.media, expresion: "atento" }} />
      <Trabajador x={1700} y={1010} escala={1.1} ropa="civil" casco={null} genero="m" piel={PIELES.clara} pelo={PELOS.castano} colorRopa="#E8D9C4" colorPantalon="#3E4A5C" expresion="atento" />
      <Trabajador x={1380} y={1010} escala={1.15} piel={PIELES.morena} genero="m" casco={PALETA.amarillo} pulgar brazoDer={{ hombro: 20, codo: -150 }} expresion="feliz" pelo={PELOS.negro} />
    </Lienzo>
    <Acabado tinte={TINTES.calida} />
    <TextoEscena n={5} />
  </AbsoluteFill>
);
