import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, enInOut } from "../../componentes/utilidades";
import { caminata, Persona } from "../base/Persona";
import { Acabado3, Lienzo3, SombraPiso } from "../base/Escenario";
import { TextoA } from "../base/Texto";
import { C3 } from "../base/paleta";

/**
 * 18 (A · editorial, 4 s): oficina de Talento Humano. El operario duda en la puerta (0–22),
 * entra (22–80) y se sienta (80–92). La persona de Talento Humano se inclina hacia él.
 */
export const V18: React.FC = () => {
  const f = useCurrentFrame();
  const piso = 860;
  const ease = { ...clamp, easing: enInOut };
  const x = interpolate(f, [22, 80, 92], [330, 790, 770], ease);
  const camina = f >= 22 && f < 80 ? caminata(f - 22, 30, 0.9) : null;
  const sienta = interpolate(f, [80, 92], [0, 1], ease);
  const duda = f < 22 ? Math.sin(f * 0.3) * 4 : 0;
  const inclina = interpolate(f, [70, 96], [0, 12], ease);
  const piernas = (a: number, b: number): [number, number] => [interpolate(sienta, [0, 1], [a, 86]), interpolate(sienta, [0, 1], [b, -84])];
  return (
    <AbsoluteFill>
      <Lienzo3 zoom={[1, 1.04]} centro={[960, 560]}>
        <rect width={1920} height={piso} fill="#E9E1CF" />
        <rect width={1920} height={120} fill="#DED3BC" />
        {/* puerta */}
        <rect x={120} y={220} width={260} height={piso - 220} fill="#D2C3A5" />
        <rect x={140} y={240} width={220} height={piso - 240} fill="#F1E8D6" />
        <rect x={150} y={250} width={200} height={piso - 250} fill="#F7F1E4" />
        {/* ventana */}
        <rect x={1080} y={170} width={520} height={340} fill="#F6EFDF" />
        <rect x={1336} y={170} width={8} height={340} fill={C3.marco} />
        <rect x={1080} y={170} width={520} height={340} fill="none" stroke={C3.marco} strokeWidth={12} />
        <polygon points="1080,510 1600,510 1500,860 900,860" fill="#FFFFFF" opacity={0.18} />
        {/* repisa y planta */}
        <rect x={1660} y={330} width={220} height={12} fill="#BFB49F" />
        <rect x={1680} y={280} width={50} height={50} fill={C3.verdeAzul} />
        <rect x={1740} y={290} width={60} height={40} fill="#E4A15A" />
        <path d="M 1760,700 C 1720,600 1700,560 1720,520 M 1770,700 C 1790,620 1820,580 1830,540 M 1765,700 C 1760,620 1770,580 1760,500" stroke="#6E8C6A" strokeWidth={14} fill="none" strokeLinecap="round" />
        <rect x={1730} y={700} width={80} height={100} fill="#C8A27A" />
        <rect y={piso} width={1920} height={1080 - piso} fill={C3.piso} />
        {/* silla del visitante */}
        <rect x={700} y={piso - 152} width={150} height={22} fill="#59626B" />
        <rect x={700} y={piso - 352} width={22} height={200} fill="#59626B" />
        <rect x={760} y={piso - 130} width={16} height={130} fill="#59626B" />
        {/* Talento Humano detrás del escritorio */}
        <Persona
          x={1360}
          y={piso + 140}
          escala={1.05}
          espejo
          ropa="civil"
          camisa="#8B6F8E"
          pantalon="#3E3A44"
          pelo="largo"
          colorPelo="#3A2418"
          piel="#D9A27A"
          piernaCerca={[86, -84]}
          piernaLejos={[82, -86]}
          anclar={false}
          brazoCerca={[40 + inclina, 50]}
          brazoLejos={[34, 50]}
          inclinar={inclina}
          expresion="sonrisa"
        />
        <rect x={1000} y={piso - 265} width={560} height={26} fill="#B79C7C" />
        <rect x={1000} y={piso - 239} width={560} height={200} fill="#A88C6C" />
        <rect x={1060} y={piso - 315} width={120} height={50} rx={4} fill="#ECE8DF" />
        <SombraPiso x={x} y={piso} ancho={90} op={0.1 * (1 - sienta)} />
        <Persona
          x={x}
          y={interpolate(sienta, [0, 1], [piso, piso + 140])}
          escala={1.05}
          anclar={sienta === 0}
          {...(camina ?? {})}
          piernaCerca={camina && sienta === 0 ? camina.piernaCerca : piernas(3, 0)}
          piernaLejos={camina && sienta === 0 ? camina.piernaLejos : piernas(-3, 0)}
          brazoCerca={sienta > 0 ? [interpolate(sienta, [0, 1], [4, 34]), interpolate(sienta, [0, 1], [12, 46])] : camina ? camina.brazoCerca : [8, 40]}
          cabeza={f < 22 ? 14 : 6}
          inclinar={duda}
          expresion={f < 22 ? "preocupada" : "seria"}
        />
      </Lienzo3>
      <Acabado3 vineta={0.3} />
      <TextoA n={18} />
    </AbsoluteFill>
  );
};
