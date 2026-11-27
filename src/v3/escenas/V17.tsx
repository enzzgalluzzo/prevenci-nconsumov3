import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, enInOut } from "../../componentes/utilidades";
import { Lienzo3 } from "../base/Escenario";
import { AcabadoC, Caja, PapelC, useP, vistaIso } from "../base/Iso";
import { TextoC } from "../base/Texto";
import { C3, F3 } from "../base/paleta";

/**
 * 17 (C · técnico, 3 s): el resultado (hoja) entra en un archivador isométrico; el cajón se cierra
 * y el candado hace clic (f48).
 */
export const V17: React.FC = () => {
  const f = useCurrentFrame();
  const v = vistaIso(1180, 460, 80);
  const i = v.iso;
  const ease = { ...clamp, easing: enInOut };
  const hojaZ = interpolate(f, [4, 30], [5.4, 2.3], ease);
  const hojaOp = interpolate(f, [28, 34], [1, 0], clamp);
  const cajon = interpolate(f, [8, 22, 34, 44], [0, 1.4, 1.4, 0], ease);
  const arco = interpolate(f, [42, 48], [-26, 0], ease);
  const clic = interpolate(f, [48, 60], [0, 1], clamp);
  const pTxt = useP(52, 16);
  const c = i(1.8, 2.75, 3.3);
  return (
    <AbsoluteFill>
      <Lienzo3 zoom={[1, 1.03]} centro={[1250, 600]}>
        <PapelC />
        {/* archivador */}
        <Caja v={v} x={0} y={0} w={3.6} d={2.6} h={4.4} arriba="#ECE9E2" izq="#D9D6CE" der="#C2BEB4" />
        {[0, 1].map((k) => (
          <Caja key={k} v={v} x={0.3} y={2.6} z={0.4 + k * 2.1} w={3} d={0.12} h={1.7} arriba="#F7F6F2" izq="#E4E1DA" der="#D0CCC3" />
        ))}
        {/* cajón superior que se abre */}
        <Caja v={v} x={0.3} y={2.6} z={2.5} w={3} d={0.12 + cajon} h={1.7} arriba="#F7F6F2" izq="#E4E1DA" der="#D0CCC3" />
        {/* hoja de resultado */}
        <g opacity={hojaOp}>
          <polygon points={`${i(0.8, 3.2, hojaZ).x},${i(0.8, 3.2, hojaZ).y} ${i(2.8, 3.2, hojaZ).x},${i(2.8, 3.2, hojaZ).y} ${i(2.8, 3.2, hojaZ + 1.6).x},${i(2.8, 3.2, hojaZ + 1.6).y} ${i(0.8, 3.2, hojaZ + 1.6).x},${i(0.8, 3.2, hojaZ + 1.6).y}`} fill="#FFFFFF" stroke={C3.tinta} strokeWidth={1.4} />
          {[0.3, 0.6, 0.9].map((dz) => {
            const a = i(1.1, 3.2, hojaZ + 1.6 - dz);
            const b = i(2.4, 3.2, hojaZ + 1.6 - dz);
            return <line key={dz} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={C3.tintaSuave} strokeWidth={2} />;
          })}
        </g>
        {/* candado */}
        <g transform={`translate(${c.x},${c.y}) scale(${1 + Math.sin(clic * Math.PI) * 0.12})`}>
          <path d={`M -22,-10 L -22,${-40 + arco} A 22 22 0 0 1 22,${-40 + arco} L 22,${-10 + Math.min(0, arco)}`} fill="none" stroke={C3.tinta} strokeWidth={9} />
          <rect x={-36} y={-12} width={72} height={58} rx={6} fill={C3.naranjaC} stroke={C3.tinta} strokeWidth={2} />
          <circle cx={0} cy={12} r={7} fill={C3.tinta} />
          <rect x={-3} y={14} width={6} height={16} fill={C3.tinta} />
          <circle r={60 + clic * 50} fill="none" stroke={C3.naranjaC} strokeWidth={4 * (1 - clic)} opacity={1 - clic} cy={16} />
        </g>
        <g opacity={pTxt}>
          <line x1={c.x - 50} y1={c.y + 10} x2={760} y2={c.y + 10} stroke={C3.tinta} strokeWidth={1.6} />
          <text x={740} y={c.y + 2} textAnchor="end" fontFamily={F3.apoyo} fontWeight={700} fontSize={26} letterSpacing={2} fill={C3.tinta}>
            ACCESO RESTRINGIDO
          </text>
          <text x={740} y={c.y + 34} textAnchor="end" fontFamily={F3.apoyo} fontSize={23} fill={C3.tintaSuave}>
            Solo personal autorizado
          </text>
        </g>
      </Lienzo3>
      <TextoC n={17} ancho={760} tamano={64} />
      <AcabadoC />
    </AbsoluteFill>
  );
};
