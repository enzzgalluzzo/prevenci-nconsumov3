import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { Lienzo3 } from "../base/Escenario";
import { AcabadoC, Caja, Llamada, PapelC, Piso, PersonaIso, useP, vistaIso } from "../base/Iso";
import { TextoC } from "../base/Texto";
import { C3 } from "../base/paleta";

/**
 * 12 (C · técnico, 4 s): el turno en formación (vista isométrica). Un marcador salta de persona
 * en persona (barajado, f9) y se detiene en una (ding, f66). Cualquiera puede ser seleccionado.
 */
const PIELES = ["#B07A55", "#8D5A3B", "#D9A27A", "#C98E66", "#6E4430"];
const ELEGIDO = 6;

export const V12: React.FC = () => {
  const f = useCurrentFrame();
  const v = vistaIso(1180, 360, 46);
  const puestos: { x: number; y: number }[] = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) puestos.push({ x: 1.5 + c * 2.7, y: 1.4 + r * 2.4 });
  // salto del marcador: cada vez más lento hasta f66
  const saltos = [9, 14, 19, 24, 30, 36, 43, 51, 60, 66];
  let k = 0;
  for (let s = 0; s < saltos.length; s++) if (f >= saltos[s]) k = s;
  const actual = f < 9 ? -1 : k === saltos.length - 1 ? ELEGIDO : Math.floor(random(`v12-${k}`) * puestos.length);
  const fijo = f >= 66;
  const pulso = fijo ? 1 + Math.sin((f - 66) * 0.25) * 0.08 : 1;
  const pL = useP(72, 24);
  const el = v.iso(puestos[ELEGIDO].x, puestos[ELEGIDO].y, 2.2);
  return (
    <AbsoluteFill>
      <Lienzo3 zoom={[1, 1.04]} centro={[1300, 640]}>
        <PapelC />
        <Caja v={v} x={0} y={0} z={-0.35} w={11.8} d={7.4} h={0.35} arriba="#F7F6F2" izq="#D9D6CE" der="#C9C5BB" />
        <Piso v={v} x={0.4} y={0.4} w={11} d={6.6} fill="none" borde={C3.tintaSuave} guiones />
        {puestos.map((p, i) => (
          <PersonaIso key={i} v={v} x={p.x} y={p.y} piel={PIELES[i % PIELES.length]} escala={1.15} resalte={i === actual ? pulso : 0} op={fijo && i !== ELEGIDO ? 0.55 : 1} />
        ))}
        <Llamada desde={el} a={{ x: 1480, y: 250 }} n="" titulo="SELECCIÓN AL AZAR" p={pL} />
      </Lienzo3>
      <TextoC n={12} ancho={760} tamano={62} />
      <AcabadoC />
    </AbsoluteFill>
  );
};
