import React from "react";
import { AbsoluteFill } from "remotion";
import { Persona, caminata } from "./base/Persona";
import { Bulto, NaveA } from "./base/Escenario";
import "../fuentes";

/** Hoja de prueba de poses del personaje v3. */
export const PruebaV3: React.FC = () => {
  const w = caminata(7, 30);
  return (
    <AbsoluteFill style={{ background: "#E6DBC5" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <NaveA />
        <Persona x={120} y={840} escala={0.9} />
        <Persona x={300} y={840} escala={0.9} {...w} />
        <Persona
          x={480}
          y={840}
          escala={0.9}
          {...w}
          brazoCerca={[-30, 150]}
          brazoLejos={[-40, 140]}
          cabeza={8}
          alHombro={<Bulto x={-10} y={-560} rot={-8} escala={1.4} />}
        />
        <Persona x={660} y={840} escala={0.9} piernaCerca={[85, -85]} piernaLejos={[80, -80]} anclar={false} expresion="cansada" cabeza={14} brazoCerca={[40, 40]} />
        <Persona x={880} y={840} escala={0.9} vista="frente" expresion="sonrisa" />
        <Persona x={1040} y={840} escala={0.9} vista="frente" expresion="preocupada" brazoCerca={[15, 120]} />
        <Persona x={1200} y={840} escala={0.9} vista="frente" ropa="civil" camisa="#6E7F5E" pelo="largo" colorPelo="#3A2418" piel="#D9A27A" expresion="neutra" />
        <Persona x={1360} y={840} escala={0.9} vista="frente" ropa="salud" pelo="cola" piel="#C98E66" brazoLejos={[10, 100]} />
        <Persona x={1500} y={840} escala={0.9} vista="frente" ropa="civil" camisa="#C9784A" pantalon="#4A5568" nino pelo="corto" expresion="sonrisa" piel="#B9805A" />
        <Persona x={1640} y={840} escala={0.9} ropa="civil" camisa="#7A8FA6" pelo="corto" espejo />
        <Persona x={1800} y={840} escala={0.9} silueta={{ color: "#111", borde: "#F2A85A" }} {...w} />
      </svg>
    </AbsoluteFill>
  );
};
