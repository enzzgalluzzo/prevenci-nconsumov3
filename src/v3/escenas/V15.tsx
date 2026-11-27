import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp } from "../../componentes/utilidades";
import { Lienzo3 } from "../base/Escenario";
import { AcabadoC, Caja, EdificioIso, Llamada, PanelY, PapelC, Piso, PersonaIso, useP, vistaIso } from "../base/Iso";
import { TextoC } from "../base/Texto";
import { C3 } from "../base/paleta";

/**
 * 15 (C · técnico, 3 s): la portería en isométrico. Una persona nueva sigue el recorrido punteado
 * hasta la entrada (nota ascendente en f15).
 */
export const V15: React.FC = () => {
  const f = useCurrentFrame();
  const v = vistaIso(1180, 360, 42);
  const i = v.iso;
  const t = interpolate(f, [0, 80], [0, 1], clamp);
  // recorrido: desde (13,10) hasta el torniquete (6.2, 6.6)
  const px = 13 - t * 6.8;
  const py = 10.2 - t * 3.6;
  const pL = useP(15, 22);
  const ruta = [i(13, 10.2), i(6.2, 6.6)];
  return (
    <AbsoluteFill>
      <Lienzo3 zoom={[1, 1.03]} centro={[1200, 620]}>
        <PapelC />
        <Caja v={v} x={0} y={0} z={-0.35} w={15} d={12} h={0.35} arriba="#F7F6F2" izq="#D9D6CE" der="#C9C5BB" />
        {/* edificio (torre y ala, según la foto) */}
        <EdificioIso v={v} x={0.8} y={0.8} torre={[3, 3.4, 5]} ala={[7, 3, 2.8]} />
        {/* cerca y portería */}
        <Caja v={v} x={0.3} y={6.4} w={4.6} d={0.15} h={1.2} arriba="#B9BDBF" izq="#C9CDCF" der="#A9AEB0" />
        <Caja v={v} x={7.6} y={6.4} w={7} d={0.15} h={1.2} arriba="#B9BDBF" izq="#C9CDCF" der="#A9AEB0" />
        <Caja v={v} x={5.2} y={5.8} w={0.5} d={0.8} h={1.1} arriba="#5E6C70" izq="#6F7E82" der="#4F5C60" />
        <Caja v={v} x={6.9} y={5.8} w={0.5} d={0.8} h={1.1} arriba="#5E6C70" izq="#6F7E82" der="#4F5C60" />
        <Caja v={v} x={10.6} y={7.4} w={2.2} d={2} h={2.4} arriba="#FBFAF6" izq="#ECE9E2" der="#D9D5CB" />
        <PanelY v={v} x={10.9} y={9.4} z={1.2} w={1.6} h={0.8} fill="#F2C46C" />
        <Piso v={v} x={5.8} y={6.6} w={1} d={5} fill="#F0C86A" op={0.35} />
        <line x1={ruta[0].x} y1={ruta[0].y} x2={ruta[1].x} y2={ruta[1].y} stroke={C3.naranjaC} strokeWidth={3} strokeDasharray="10 9" strokeDashoffset={-f * 1.5} />
        <PersonaIso v={v} x={px} y={py} escala={1.3} resalte={0.9} />
        <Llamada desde={i(px, py, 2.4)} a={{ x: 640, y: 820 }} n="" titulo="PERSONAL NUEVO" izquierda p={pL} />
      </Lienzo3>
      <TextoC n={15} ancho={820} tamano={64} />
      <AcabadoC />
    </AbsoluteFill>
  );
};
