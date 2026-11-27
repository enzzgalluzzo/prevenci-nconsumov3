import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, enInOut } from "../../componentes/utilidades";
import { Persona } from "../base/Persona";
import { Acabado3, Lienzo3 } from "../base/Escenario";
import { TextoA } from "../base/Texto";
import { C3 } from "../base/paleta";

/**
 * 16 (A · editorial, 4 s): consultorio. La profesional de salud (con su licencia en SST enmarcada
 * en la pared) abre frente al trabajador una boquilla nueva y sellada (empaque, f30) y la monta
 * en el alcohosensor. El trabajador asiente.
 */
const Alcohosensor: React.FC<{ boquilla: number }> = ({ boquilla }) => (
  <g transform="translate(-6,-50)">
    <rect x={-20} y={-50} width={40} height={96} rx={10} fill="#3B4246" />
    <rect x={-13} y={-36} width={26} height={20} rx={3} fill="#9ED0C4" />
    <rect x={-9} y={-31} width={18} height={4} fill="#2F4644" opacity={0.6} />
    <circle cx={0} cy={12} r={6} fill="#E0843A" />
    <g transform={`translate(0,${-50 - 26 * boquilla})`} opacity={boquilla > 0 ? 1 : 0}>
      <rect x={-5} y={-28} width={10} height={30} rx={3} fill="#F4F2EE" stroke="#B8B2A6" strokeWidth={1.5} />
    </g>
  </g>
);

const Empaque: React.FC<{ abierto: number }> = ({ abierto }) => (
  <g transform="translate(4,-14)">
    <rect x={-10} y={-40} width={20} height={44} rx={3} fill="#E9F0F2" stroke="#A9B6BA" strokeWidth={1.5} opacity={1 - abierto * 0.4} />
    <rect x={-6} y={-36} width={12} height={30} rx={2} fill="#F4F2EE" opacity={1 - abierto} />
    <path d={`M -10,-40 L ${-10 + abierto * 8},${-52 - abierto * 6} L 10,-40`} fill="#E9F0F2" stroke="#A9B6BA" strokeWidth={1.5} />
  </g>
);

export const V16: React.FC = () => {
  const f = useCurrentFrame();
  const piso = 860;
  const ease = { ...clamp, easing: enInOut };
  const abre = interpolate(f, [26, 36], [0, 1], ease);
  const monta = interpolate(f, [46, 70], [0, 1], ease);
  // brazo de la profesional que sostiene el empaque y luego la boquilla
  const bLejos: [number, number] = [interpolate(f, [0, 20, 70, 86], [6, 30, 30, 8], ease), interpolate(f, [0, 20, 70, 86], [10, 110, 110, 14], ease)];
  const asiente = f > 74 ? Math.sin((f - 74) * 0.5) * 6 * interpolate(f, [74, 110], [1, 0], clamp) : 0;
  return (
    <AbsoluteFill>
      <Lienzo3 zoom={[1, 1.04]} centro={[980, 520]}>
        <rect width={1920} height={piso} fill="#E7E2D6" />
        <rect width={1920} height={140} fill="#DCD5C5" />
        <rect y={560} width={1920} height={10} fill="#D3CBB9" />
        {/* ventana con persiana */}
        <rect x={1360} y={180} width={420} height={330} fill="#F4F0E6" />
        {Array.from({ length: 11 }).map((_, i) => (
          <rect key={i} x={1360} y={186 + i * 30} width={420} height={12} fill="#DDD5C3" />
        ))}
        <rect x={1360} y={180} width={420} height={330} fill="none" stroke="#C8BEA8" strokeWidth={10} />
        {/* licencia enmarcada y repisa */}
        <rect x={250} y={210} width={190} height={240} fill="#FFFFFF" stroke={C3.madera} strokeWidth={10} />
        <rect x={280} y={250} width={130} height={10} fill="#C9C2B4" />
        <rect x={280} y={275} width={100} height={6} fill="#DCD5C5" />
        <rect x={280} y={292} width={115} height={6} fill="#DCD5C5" />
        <circle cx={345} cy={380} r={26} fill="none" stroke={C3.naranja} strokeWidth={5} />
        <rect x={500} y={300} width={300} height={12} fill="#BFB49F" />
        <rect x={520} y={240} width={40} height={60} fill="#5F8F8B" />
        <rect x={570} y={258} width={30} height={42} fill="#E4A15A" />
        <rect x={610} y={250} width={60} height={50} fill="#FFFFFF" stroke="#C9C2B4" strokeWidth={3} />
        {/* piso */}
        <rect y={piso} width={1920} height={1080 - piso} fill="#CFC6B4" />
        {/* trabajador sentado de perfil (mira a la derecha) */}
        <rect x={620} y={piso - 150} width={150} height={22} fill="#4A5258" />
        <rect x={620} y={piso - 350} width={22} height={200} fill="#4A5258" />
        <rect x={680} y={piso - 128} width={16} height={128} fill="#4A5258" />
        <Persona x={700} y={piso + 136} escala={1.02} piernaCerca={[86, -84]} piernaLejos={[82, -86]} anclar={false} brazoCerca={[34, 46]} brazoLejos={[30, 50]} cabeza={6 + asiente} expresion="seria" />
        {/* escritorio */}
        <rect x={880} y={piso - 265} width={560} height={26} fill="#B79C7C" />
        <rect x={900} y={piso - 239} width={24} height={239} fill="#9C8366" />
        <rect x={1390} y={piso - 239} width={24} height={239} fill="#9C8366" />
        <rect x={1180} y={piso - 315} width={150} height={50} rx={6} fill="#ECE8DF" />
        {/* profesional de salud de frente-perfil (mira a la izquierda) */}
        <Persona
          x={1230}
          y={piso}
          escala={1.08}
          espejo
          ropa="salud"
          piel="#C98E66"
          pelo="cola"
          colorPelo="#2B211C"
          brazoCerca={[52, 62]}
          brazoLejos={bLejos}
          expresion="neutra"
          enManoCerca={<Alcohosensor boquilla={monta} />}
          enManoLejos={f < 46 ? <Empaque abierto={abre} /> : undefined}
        />
      </Lienzo3>
      <Acabado3 vineta={0.3} />
      <TextoA n={16} />
    </AbsoluteFill>
  );
};
