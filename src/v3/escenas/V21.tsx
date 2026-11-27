import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, enInOut } from "../../componentes/utilidades";
import { caminata, Persona } from "../base/Persona";
import { Acabado3, Lienzo3, Polvo3, SombraPiso } from "../base/Escenario";
import { TextoA } from "../base/Texto";

/**
 * 21 (A · editorial, atardecer, 4 s): el papá llega a casa caminando (0–56). Su hija sale corriendo
 * (18–60) y lo abraza; él se agacha (56–72). La pareja los mira desde la puerta, sonriendo.
 */
export const V21: React.FC = () => {
  const f = useCurrentFrame();
  const piso = 860;
  const ease = { ...clamp, easing: enInOut };
  const px = interpolate(f, [0, 56], [220, 800], ease);
  const caminaP = f < 56 ? caminata(f, 32, 0.9) : null;
  const agacha = interpolate(f, [54, 72], [0, 1], ease);
  const nx = interpolate(f, [18, 60], [1330, 1010], ease);
  const corre = f >= 18 && f < 60 ? caminata(f - 18, 18, 1.2) : null;
  const abrazo = interpolate(f, [58, 70], [0, 1], ease);
  return (
    <AbsoluteFill>
      <Lienzo3 zoom={[1, 1.05]} centro={[900, 620]}>
        <defs>
          <linearGradient id="v21-cielo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E9A27A" />
            <stop offset="0.6" stopColor="#F4C99A" />
            <stop offset="1" stopColor="#F7E0BC" />
          </linearGradient>
          <radialGradient id="v21-sol" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#FFF1CF" stopOpacity={0.95} />
            <stop offset="1" stopColor="#FFF1CF" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={1920} height={piso} fill="url(#v21-cielo)" />
        <circle cx={300} cy={560} r={260} fill="url(#v21-sol)" />
        {/* casas vecinas al fondo */}
        <path d="M 0,620 L 0,480 L 120,400 L 240,480 L 240,620 Z" fill="#D8A988" />
        <rect x={250} y={520} width={200} height={100} fill="#D2A283" />
        {/* casa */}
        <polygon points="1060,300 1420,140 1780,300" fill="#B2665A" />
        <rect x={1100} y={300} width={640} height={piso - 300} fill="#F1DDBF" />
        <rect x={1100} y={300} width={640} height={18} fill="#DCC29E" />
        <rect x={1180} y={380} width={180} height={150} fill="#F9D38E" />
        <rect x={1266} y={380} width={8} height={150} fill="#C9A77C" />
        <rect x={1180} y={380} width={180} height={150} fill="none" stroke="#C9A77C" strokeWidth={10} />
        <rect x={1460} y={420} width={170} height={piso - 420} fill="#FFE2A6" />
        <rect x={1460} y={420} width={170} height={piso - 420} fill="none" stroke="#B48D63" strokeWidth={10} />
        <rect y={piso} width={1920} height={1080 - piso} fill="#C9AE8E" />
        <polygon points={`1460,${piso} 1630,${piso} 1720,1080 1380,1080`} fill="#FFE2A6" opacity={0.25} />
        <Polvo3 semilla="v21" x={100} y={300} ancho={1200} alto={500} n={30} color="#FFF4DC" op={0.5} />
        {/* pareja en la puerta */}
        <Persona x={1545} y={piso} escala={1.02} vista="frente" ropa="civil" camisa="#5F8F8B" pantalon="#3B3F46" pelo="largo" colorPelo="#2B1B14" piel="#C98E66" brazoCerca={[8, 30]} brazoLejos={[14, 120]} expresion="sonrisa" />
        <SombraPiso x={px} y={piso} ancho={100} op={0.12} />
        <SombraPiso x={nx} y={piso} ancho={60} op={0.12} />
        {/* papá (mira a la derecha) */}
        <Persona
          x={px}
          y={piso}
          escala={1.08}
          ropa="civil"
          camisa="#6B7F95"
          pantalon="#3B3F46"
          pelo="corto"
          piel="#B9805A"
          {...(caminaP ?? {})}
          piernaCerca={caminaP ? caminaP.piernaCerca : [interpolate(agacha, [0, 1], [3, 82]), interpolate(agacha, [0, 1], [0, -82])]}
          piernaLejos={caminaP ? caminaP.piernaLejos : [interpolate(agacha, [0, 1], [-3, 0]), interpolate(agacha, [0, 1], [0, -90])]}
          brazoCerca={caminaP ? caminaP.brazoCerca : [interpolate(abrazo, [0, 1], [6, 62]), interpolate(abrazo, [0, 1], [10, 40])]}
          brazoLejos={caminaP ? caminaP.brazoLejos : [interpolate(abrazo, [0, 1], [-4, 50]), interpolate(abrazo, [0, 1], [10, 50])]}
          inclinar={agacha * 10}
          cabeza={agacha * 12}
          expresion="sonrisa"
        />
        {/* hija (mira a la izquierda) */}
        <Persona
          x={nx}
          y={piso}
          escala={1.08}
          espejo
          nino
          ropa="civil"
          camisa="#E4A15A"
          pantalon="#5A6475"
          pelo="cola"
          piel="#B9805A"
          {...(corre ?? {})}
          brazoCerca={corre ? corre.brazoCerca : [interpolate(abrazo, [0, 1], [10, 125]), interpolate(abrazo, [0, 1], [20, 30])]}
          brazoLejos={corre ? corre.brazoLejos : [interpolate(abrazo, [0, 1], [10, 115]), interpolate(abrazo, [0, 1], [20, 30])]}
          inclinar={corre ? 10 : abrazo * 6}
          cabeza={-abrazo * 10}
          expresion="sonrisa"
        />
      </Lienzo3>
      <Acabado3 vineta={0.3} color="60,30,10" />
      <TextoA n={21} />
    </AbsoluteFill>
  );
};
