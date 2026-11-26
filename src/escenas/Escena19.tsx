import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Acabado, Cielo, Desenfoque, HazLuz, Lienzo, Polvo, TINTES } from "../componentes/Cine";
import { TextoEscena } from "../componentes/TarjetaTexto";
import { Trabajador } from "../componentes/Trabajador";
import { REPARTO } from "../componentes/reparto";
import { ip, oscurecer } from "../componentes/utilidades";
import { PALETA } from "../config";

/** Cruz médica redondeada centrada en (0,0). */
const Cruz: React.FC<{ r: number }> = ({ r }) => {
  const a = r * 0.34; // semi ancho del brazo
  const d = `M ${-a} ${-r} L ${a} ${-r} L ${a} ${-a} L ${r} ${-a} L ${r} ${a} L ${a} ${a} L ${a} ${r} L ${-a} ${r} L ${-a} ${a} L ${-r} ${a} L ${-r} ${-a} L ${-a} ${-a} Z`;
  return (
    <g>
      <path d={d} fill="#000" opacity={0.18} transform="translate(0 12)" strokeLinejoin="round" stroke="#000" strokeWidth={26} />
      <path d={d} fill={PALETA.acento} stroke={PALETA.menta} strokeWidth={14} strokeLinejoin="round" />
      <path d={d} fill="none" stroke={oscurecer(PALETA.acento, 0.2)} strokeWidth={0} />
      <rect x={a * 0.1} y={-r + 22} width={a * 0.9} height={2 * r - 44} rx={8} fill={oscurecer(PALETA.acento, 0.14)} opacity={0.45} />
      <path d={`M ${-a + 10} ${-r + 26} L ${-a + 10} ${-a - 4}`} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.45} />
    </g>
  );
};

export const Escena19: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const crece = spring({ frame: f - 10, fps, config: { damping: 13, stiffness: 90, mass: 0.9 } });
  const respira = Math.sin(f * 0.07);
  const relaja = ip(f, [10, 80], [0, 1]);
  const cerrarOjos = f >= 30;

  const dibujo1 = ip(f, [34, 78], [1, 0]);
  const dibujo2 = ip(f, [42, 86], [1, 0]);
  const halo = ip(f, [40, 90], [0, 1]);
  const calor = ip(f, [0, 6], [0.0, 1]);

  // posición del trabajador (busto)
  const PX = 700;
  const PY = 1146;
  const CX = 1370;
  const CY = 450;

  return (
    <AbsoluteFill>
      <Lienzo>
        <Cielo id="e19-fondo" arriba="#F1DDB9" abajo="#D9B88C" />
        {/* fondo cálido desenfocado: ventana y bokeh */}
        <Desenfoque px={22}>
          <rect x={980} y={60} width={520} height={460} rx={20} fill="#FFF3CF" />
          <rect x={150} y={420} width={300} height={380} fill="#8FB89C" opacity={0.7} />
          <circle cx={300} cy={330} r={160} fill="#6FA586" opacity={0.65} />
          <circle cx={1650} cy={720} r={190} fill="#E6B880" opacity={0.7} />
          <circle cx={1180} cy={820} r={130} fill="#FFE4A8" opacity={0.7} />
          <circle cx={520} cy={150} r={90} fill="#FFF0C6" opacity={0.8} />
        </Desenfoque>
        <rect width={1920} height={1080} fill="#FFE9B8" opacity={0.18 * calor} />
        <HazLuz id="e19-haz" x={1240} y={80} anchoArriba={460} anchoAbajo={900} largo={900} inclinacion={-420} color="#FFE7A8" opacidad={0.5} />

        {/* halo suave tras ambos */}
        <circle cx={1040} cy={470} r={620} fill="url(#e19-halo)" opacity={halo} />
        <defs>
          <radialGradient id="e19-halo">
            <stop offset="0" stopColor={PALETA.menta} stopOpacity={0.5} />
            <stop offset="1" stopColor={PALETA.menta} stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* trabajador en busto */}
        <Trabajador
          {...REPARTO.trabajador}
          casco={null}
          x={PX}
          y={PY + respira * 2}
          escala={2.2}
          expresion={cerrarOjos ? "tranquilo" : "duda"}
          sombraPiso={false}
          luzBorde="#FFE2A8"
          torsoGiro={3 * (1 - relaja)}
          cabezaGiro={-5 + 10 * relaja}
          cabezaY={respira * 2 + 3 * (1 - relaja)}
          mirada={[0.6, 0.2]}
          brazoIzq={{ hombro: 14 - 8 * relaja, codo: 14 }}
          brazoDer={{ hombro: 16 - 9 * relaja, codo: 14 }}
        />

        {/* mostrador cálido que oculta las piernas */}
        <rect x={0} y={836} width={1920} height={260} fill="#9A6D49" />
        <rect x={0} y={836} width={1920} height={16} fill="#C59A6C" />

        {/* arcos del abrazo */}
        <g fill="none" strokeLinecap="round">
          <path
            d={`M ${CX - 20} ${CY - 100} C 1230 90, 740 70, 520 330 C 470 400, 470 470, 480 540`}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={dibujo1}
            stroke={PALETA.menta}
            strokeWidth={22}
          />
          <path
            d={`M ${CX - 20} ${CY + 100} C 1230 800, 720 840, 520 640 C 490 600, 480 570, 480 540`}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={dibujo2}
            stroke={PALETA.menta}
            strokeWidth={22}
          />
          <path
            d={`M ${CX - 20} ${CY - 100} C 1230 90, 740 70, 520 330 C 470 400, 470 470, 480 540`}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={dibujo1}
            stroke="#FFFFFF"
            strokeWidth={6}
            opacity={0.6}
          />
        </g>

        {/* cruz médica que crece */}
        <g transform={`translate(${CX} ${CY}) scale(${crece}) rotate(${(1 - crece) * -20})`}>
          <circle r={230} fill="url(#e19-halo)" opacity={0.9} />
          <Cruz r={150 + respira * 3} />
        </g>

        <Polvo semilla="e19" x={300} y={80} ancho={1400} alto={760} cantidad={40} color="#FFE7A8" opacidad={0.7} />
      </Lienzo>
      <Acabado tinte={TINTES.calida} tinteOpacidad={0.28} vineta={0.38} />
      <TextoEscena n={19} />
    </AbsoluteFill>
  );
};
