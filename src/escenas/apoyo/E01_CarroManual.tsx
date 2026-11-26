import React from "react";
import { oscurecer } from "../../componentes/utilidades";
import { Bulto } from "../../componentes/TorreBultos";

/**
 * Carro manual de carga (plataforma con asa), visto de lado. Origen: piso, centro del carro.
 * Frente hacia +x; el asa queda atrás (-x). `mirar={-1}` lo refleja.
 * El punto de agarre del asa está en (-125, -165).
 */
export const CarroManual: React.FC<{
  x?: number;
  y?: number;
  escala?: number;
  mirar?: 1 | -1;
  rueda?: number;
  carga?: boolean;
}> = ({ x = 0, y = 0, escala = 1, mirar = 1, rueda = 0, carga = true }) => {
  const metal = "#4F5C66";
  const metalOsc = oscurecer(metal, 0.3);
  const azul = "#2F6B9A";
  const llanta = (cx: number) => (
    <g transform={`translate(${cx} -22)`}>
      <circle r={22} fill="#1F2524" />
      <circle r={11} fill="#8C9894" />
      <g transform={`rotate(${rueda})`}>
        <rect x={-2} y={-10} width={4} height={20} fill="#5E6A66" />
        <rect x={-10} y={-2} width={20} height={4} fill="#5E6A66" />
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${escala * mirar} ${escala})`}>
      <ellipse cx={0} cy={0} rx={125} ry={11} fill="#000" opacity={0.2} />
      {/* riel lejano del asa */}
      <path d="M -70 -52 L -96 -165" stroke={metalOsc} strokeWidth={9} strokeLinecap="round" />
      {/* carga */}
      {carga && (
        <g>
          <Bulto x={-42} y={-84} ancho={86} alto={50} />
          <Bulto x={46} y={-84} ancho={86} alto={50} />
          <Bulto x={2} y={-134} ancho={90} alto={50} rot={-2} />
          <path d="M -88 -112 L 90 -112" stroke="#2B3A44" strokeWidth={4} opacity={0.55} />
        </g>
      )}
      {/* plataforma */}
      <rect x={-96} y={-60} width={192} height={14} rx={4} fill={azul} />
      <rect x={-96} y={-52} width={192} height={6} fill={oscurecer(azul, 0.25)} />
      <rect x={88} y={-104} width={9} height={48} rx={3} fill={metal} />
      {llanta(-62)}
      {llanta(66)}
      {/* riel cercano del asa y empuñadura */}
      <path d="M -92 -54 L -124 -165" stroke={metal} strokeWidth={10} strokeLinecap="round" />
      <path d="M -96 -165 L -124 -165" stroke={metalOsc} strokeWidth={13} strokeLinecap="round" />
    </g>
  );
};
