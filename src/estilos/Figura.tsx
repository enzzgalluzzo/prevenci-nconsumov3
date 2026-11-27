import React from "react";

/**
 * Operario de perfil (mira a la derecha) caminando con un bulto al hombro.
 * Proporciones de adulto (~7,5 cabezas). Coordenadas locales: pies en y=0, centro en x=0.
 */
export type ColoresFigura = {
  piel: string;
  pielSombra: string;
  uniforme: string;
  uniformeSombra: string;
  cofia: string;
  botas: string;
  bulto: string;
  bultoSombra: string;
  franja: string;
  rasgos: string | null; // null = sin rasgos (silueta)
};

export const Figura: React.FC<{ c: ColoresFigura; x: number; y: number; escala?: number }> = ({ c, x, y, escala = 1 }) => {
  const pierna = (d: string, color: string) => (
    <path d={d} fill="none" stroke={color} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" />
  );
  return (
    <g transform={`translate(${x},${y}) scale(${escala})`}>
      {/* pierna trasera */}
      {pierna("M -14,-296 L -30,-160 L -66,-34", c.uniformeSombra)}
      <path d="M -98,-40 L -44,-52 Q -30,-40 -36,-16 L -92,-10 Q -104,-22 -98,-40 Z" fill={c.botas} />
      {/* brazo trasero (sujeta el bulto por detrás) */}
      <path d="M -20,-500 L -56,-540 L -40,-588" fill="none" stroke={c.uniformeSombra} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
      {/* bulto sobre el hombro lejano */}
      <g transform="rotate(-9 -10 -548)">
        <rect x={-110} y={-588} width={210} height={78} rx={14} fill={c.bulto} />
        <rect x={-110} y={-540} width={210} height={30} rx={10} fill={c.bultoSombra} />
        <rect x={-30} y={-588} width={34} height={78} fill={c.franja} opacity={0.9} />
      </g>
      {/* pierna delantera */}
      {pierna("M 14,-296 L 44,-158 L 46,-30", c.uniforme)}
      <path d="M 22,-44 L 70,-44 Q 100,-36 102,-10 L 102,0 L 22,0 Z" fill={c.botas} />
      {/* torso */}
      <path d="M -32,-518 C -48,-506 -50,-452 -46,-382 L -42,-292 L 40,-292 L 42,-382 C 46,-444 48,-502 30,-518 Z" fill={c.uniforme} />
      <path d="M -32,-518 C -48,-506 -50,-452 -46,-382 L -42,-292 L -8,-292 L -12,-400 C -14,-462 -8,-502 -2,-514 Z" fill={c.uniformeSombra} />
      {c.rasgos && <path d="M 4,-516 L 20,-488 L 34,-516" fill="none" stroke={c.uniformeSombra} strokeWidth={3} />}
      {c.rasgos && <circle cx={24} cy={-468} r={7} fill={c.franja} />}
      {/* cuello */}
      <rect x={-6} y={-548} width={24} height={34} fill={c.pielSombra} />
      {/* cabeza, inclinada hacia adelante por el peso */}
      <g transform="rotate(8 4 -540)">
        <ellipse cx={6} cy={-584} rx={31} ry={39} fill={c.piel} />
        <path d="M 30,-592 L 44,-572 L 32,-566 Z" fill={c.piel} />
        <path d="M -25,-574 C -22,-556 -8,-546 6,-546 L -10,-560 Z" fill={c.pielSombra} />
        {c.rasgos && (
          <>
            <ellipse cx={-6} cy={-582} rx={6} ry={9} fill={c.pielSombra} />
            <path d="M 18,-594 L 30,-596" stroke={c.rasgos} strokeWidth={4} strokeLinecap="round" />
            <path d="M 24,-586 L 29,-586" stroke={c.rasgos} strokeWidth={4} strokeLinecap="round" />
            <path d="M 26,-556 L 34,-557" stroke={c.pielSombra} strokeWidth={3} strokeLinecap="round" />
          </>
        )}
        {/* cofia de malla */}
        <path d="M -30,-578 C -40,-636 26,-646 40,-600 C 22,-606 -6,-606 -30,-578 Z" fill={c.cofia} />
        {c.rasgos && <path d="M -30,-580 C -6,-604 22,-606 40,-600" fill="none" stroke={c.uniformeSombra} strokeWidth={3} />}
      </g>
      {/* brazo cercano levantado sujetando el bulto */}
      <path d="M 10,-500 L 62,-488 L 86,-570" fill="none" stroke={c.uniforme} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 10,-490 L 58,-478" fill="none" stroke={c.uniformeSombra} strokeWidth={6} strokeLinecap="round" />
      <circle cx={88} cy={-582} r={14} fill={c.piel} />
    </g>
  );
};
