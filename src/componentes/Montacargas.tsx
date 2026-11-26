import React from "react";
import { PALETA } from "../config";
import { Trabajador, TrabajadorProps } from "./Trabajador";
import { oscurecer } from "./utilidades";

/**
 * Montacargas visto de lado, mirando a la derecha. Origen: piso, centro de la máquina.
 * Mide ~560 de largo (sin horquillas) y ~400 de alto (mástil).
 * `altura` sube las horquillas (0 = al piso). `carga` se dibuja sobre las horquillas
 * con origen en el centro inferior de la carga (x relativo a la punta del mástil).
 * `operario`: props para el Trabajador sentado (o false para la máquina vacía).
 * `rueda`: ángulo de giro de las ruedas en grados.
 */
export const Montacargas: React.FC<{
  x?: number;
  y?: number;
  escala?: number;
  mirar?: 1 | -1;
  altura?: number;
  carga?: React.ReactNode;
  operario?: Partial<TrabajadorProps> | false;
  rueda?: number;
  color?: string;
}> = ({ x = 0, y = 0, escala = 1, mirar = 1, altura = 0, carga, operario = {}, rueda = 0, color = PALETA.amarillo }) => {
  const cuerpo = color;
  const cuerpoOsc = oscurecer(cuerpo, 0.18);
  const metal = "#4A5552";
  const metalOsc = "#2E3634";
  const llanta = (cx: number, r: number) => (
    <g transform={`translate(${cx} ${-r})`}>
      <circle r={r} fill="#232827" />
      <circle r={r * 0.55} fill="#8C9894" />
      <g transform={`rotate(${rueda})`}>
        <rect x={-3} y={-r * 0.5} width={6} height={r} fill="#5E6A66" />
        <rect x={-r * 0.5} y={-3} width={r} height={6} fill="#5E6A66" />
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${escala * mirar} ${escala})`}>
      <ellipse cx={20} cy={0} rx={300} ry={18} fill="#000" opacity={0.18} />
      {/* contrapeso trasero */}
      <path d="M -270 -60 Q -280 -170 -230 -180 L -150 -180 L -150 -60 Z" fill={cuerpoOsc} />
      {/* operario sentado */}
      {operario !== false && (
        <Trabajador
          x={-120}
          y={-112}
          escala={0.78}
          sentado
          sombraPiso={false}
          brazoDer={{ hombro: 40, codo: 70 }}
          brazoIzq={{ hombro: 30, codo: 60 }}
          {...operario}
        />
      )}
      {/* chasis */}
      <path d="M -260 -60 L -260 -150 L 120 -150 L 170 -110 L 170 -60 Z" fill={cuerpo} />
      <rect x={-260} y={-150} width={430} height={20} fill={oscurecer(cuerpo, -0.15)} opacity={0.6} />
      <path d="M -260 -95 L 170 -95 L 170 -60 L -260 -60 Z" fill={cuerpoOsc} />
      {/* franja */}
      <rect x={-250} y={-122} width={400} height={10} fill={PALETA.fondoOscuro} opacity={0.35} />
      {/* techo de protección */}
      <rect x={-210} y={-370} width={14} height={222} fill={metal} />
      <rect x={60} y={-370} width={14} height={222} fill={metal} />
      <rect x={-224} y={-382} width={312} height={16} rx={4} fill={metalOsc} />
      {/* volante */}
      <rect x={20} y={-250} width={10} height={100} fill={metalOsc} transform="rotate(-25 25 -150)" />
      <ellipse cx={-20} cy={-245} rx={26} ry={8} fill={metalOsc} transform="rotate(-30 -20 -245)" />
      {/* mástil */}
      <rect x={180} y={-420} width={22} height={360} fill={metal} />
      <rect x={206} y={-420} width={22} height={360} fill={metalOsc} />
      <rect x={176} y={-424} width={56} height={12} fill={metalOsc} />
      {/* carro y horquillas */}
      <g transform={`translate(0 ${-altura})`}>
        <rect x={226} y={-130} width={18} height={110} fill="#232827" />
        <rect x={226} y={-26} width={190} height={12} fill="#232827" />
        {carga && <g transform="translate(325 -26)">{carga}</g>}
      </g>
      {llanta(-180, 50)}
      {llanta(110, 58)}
    </g>
  );
};
