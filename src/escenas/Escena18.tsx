import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Acabado, Cielo, Desenfoque, HazLuz, Lienzo, Polvo, TINTES } from "../componentes/Cine";
import { TextoEscena } from "../componentes/TarjetaTexto";
import { Trabajador } from "../componentes/Trabajador";
import { REPARTO } from "../componentes/reparto";
import { enInOut, ip } from "../componentes/utilidades";
import { E18_Escritorio, E18_Planta, E18_Portatil, E18_Silla } from "./apoyo/E18_Oficina";

const PISO = 740;
const ESC = 1.05;

export const Escena18: React.FC = () => {
  const f = useCurrentFrame();
  const respira = Math.sin(f * 0.08);

  // Trabajador: duda (0-22), camina (22-80), se sienta (80-90)
  const x = interpolate(f, [22, 80], [250, 950], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: enInOut });
  const caminando = f >= 22 && f < 82;
  const sentadoOp = ip(f, [80, 90], [0, 1]);
  const dudando = f < 22;
  const expTrab = f < 94 ? "duda" : "tranquilo";
  const baja = Math.sin(Math.min(1, Math.max(0, (f - 80) / 10)) * Math.PI) * 6;

  const comun = {
    ...REPARTO.trabajador,
    casco: null,
    escala: ESC,
    y: PISO + 22,
    luzBorde: "#FFE2A8",
  };

  // Talento Humano: se inclina hacia él
  const inclina = ip(f, [20, 70], [3, 15]);

  return (
    <AbsoluteFill>
      <Lienzo>
        <Cielo id="e18-pared" arriba="#EBD7B6" abajo="#D8B88C" y2={PISO} />
        <Cielo id="e18-piso" arriba="#A97E58" abajo="#6F4C33" y1={PISO} />
        <rect x={0} y={PISO - 22} width={1920} height={22} fill="#C9A47A" />

        <Desenfoque px={2}>
          {/* puerta */}
          <rect x={120} y={250} width={260} height={PISO - 250} fill="#7A5638" />
          <rect x={140} y={270} width={220} height={PISO - 270} fill="#3A2A22" />
          <rect x={150} y={280} width={200} height={PISO - 280} fill="#53392A" opacity={0.7} />
          <circle cx={330} cy={520} r={9} fill="#E8D0A0" />
          {/* ventana */}
          <rect x={780} y={96} width={400} height={380} rx={10} fill="#8A6A48" />
          <rect x={796} y={112} width={368} height={348} rx={4} fill="#FFF1CC" />
          <path d="M 796 112 L 960 112 L 796 300 Z" fill="#FFFFFF" opacity={0.5} />
          <rect x={974} y={112} width={12} height={348} fill="#8A6A48" />
          <rect x={796} y={280} width={368} height={12} fill="#8A6A48" />
          <rect x={766} y={470} width={428} height={18} rx={6} fill="#A07E58" />
          {/* cuadro */}
          <rect x={1440} y={150} width={260} height={190} rx={6} fill="#6E4F36" />
          <rect x={1456} y={166} width={228} height={158} fill="#E9F0E4" />
          <path d="M 1456 324 L 1530 230 L 1580 290 L 1620 240 L 1684 324 Z" fill="#6FA586" />
          <circle cx={1630} cy={206} r={20} fill="#F2B200" />
        </Desenfoque>

        <E18_Planta x={1760} y={PISO + 36} escala={1.15} fase={f * 0.05} />
        <E18_Planta x={500} y={PISO - 6} escala={0.7} fase={f * 0.05 + 2} />

        <HazLuz id="e18-haz" x={980} y={470} anchoArriba={400} anchoAbajo={620} largo={420} inclinacion={-260} color="#FFE7A8" opacidad={0.55} />
        <path d="M 820 740 L 1260 740 L 900 900 L 440 900 Z" fill="#FFE7A8" opacity={0.16} style={{ mixBlendMode: "screen" }} />

        {/* sillas */}
        <E18_Silla x={935} piso={PISO + 20} asiento={PISO - 100} />
        <E18_Silla x={1560} piso={PISO + 20} asiento={PISO - 100} mirar={-1} color="#5C7F6B" />

        {/* Talento Humano (al otro lado) */}
        <Trabajador
          {...REPARTO.talentoHumano}
          x={1545}
          y={PISO + 22}
          escala={ESC}
          mirar={-1}
          sentado
          expresion="atento"
          torsoGiro={inclina}
          cabezaGiro={3 + Math.sin(f * 0.12) * 1.5}
          cabezaY={Math.sin(f * 0.09) * 2}
          brazoDer={{ hombro: 10, codo: 60 }}
          brazoIzq={{ hombro: 10, codo: 50 }}
          luzBorde={null}
        />

        {/* Trabajador */}
        {sentadoOp < 1 && (
          <Trabajador
            {...comun}
            x={x}
            expresion={expTrab}
            opacidad={1 - sentadoOp}
            paso={caminando ? f * 0.5 : undefined}
            mirada={dudando ? [Math.sin(f * 0.1) * 0.8, 0.6] : [0.7, 0.2]}
            torsoGiro={dudando ? Math.sin(f * 0.14) * 2.5 : 1}
            cabezaGiro={dudando ? Math.sin(f * 0.14 + 1) * 3 - 3 : 0}
            brazoIzq={dudando ? { hombro: 6, codo: 70 } : { hombro: 8, codo: 8 }}
            brazoDer={dudando ? { hombro: 14, codo: 80 } : { hombro: 8, codo: 8 }}
          />
        )}
        {sentadoOp > 0 && (
          <g transform={`translate(0 ${baja})`}>
            <Trabajador
              {...comun}
              x={950}
              sentado
              expresion={expTrab}
              opacidad={sentadoOp}
              mirada={[0.8, 0.1]}
              torsoGiro={f > 94 ? 0 : 2}
              cabezaGiro={f > 94 ? 3 + respira : -4}
              cabezaY={respira * 2}
              brazoIzq={{ hombro: 6, codo: 55 }}
              brazoDer={{ hombro: 12, codo: 60 }}
            />
          </g>
        )}

        {/* escritorio por delante de las piernas */}
        <E18_Escritorio x={1000} y={PISO - 110} ancho={400} piso={PISO + 24} />
        <E18_Portatil x={1210} y={PISO - 112} />
        <rect x={1290} y={PISO - 132} width={26} height={20} rx={4} fill="#F4F6F5" />
        <rect x={1296} y={PISO - 140} width={14} height={10} rx={3} fill="#F4F6F5" />

        <Polvo semilla="e18" x={420} y={380} ancho={820} alto={420} cantidad={34} color="#FFE7A8" opacidad={0.7} />
      </Lienzo>
      <Acabado tinte={TINTES.calida} tinteOpacidad={0.3} vineta={0.4} />
      <TextoEscena n={18} />
    </AbsoluteFill>
  );
};
