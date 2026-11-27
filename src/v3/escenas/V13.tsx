import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, enInOut } from "../../componentes/utilidades";
import { caminata, Persona } from "../base/Persona";
import { Acabado3, Lienzo3, Molino, NaveB, Polvo3 } from "../base/Escenario";
import { FranjasCine, TextoB } from "../base/Texto";
import { C3 } from "../base/paleta";

/**
 * 13 (B · contraluz frío, 4 s): sospecha razonable. Un operario mareado, frente al molino en marcha,
 * acerca la mano a la boca de alimentación sin darse cuenta (distorsión en f30). El supervisor
 * llega, le pone la mano en el hombro (f62) y lo retira de la máquina.
 */
const S = C3.sombraB;
const BORDE = "#BFD6EA";

export const V13: React.FC = () => {
  const f = useCurrentFrame();
  const piso = 880;
  const ease = { ...clamp, easing: enInOut };
  // operario (mira a la izquierda, hacia el molino)
  const retiro = interpolate(f, [66, 104], [0, 150], ease);
  const ox = 800 + retiro;
  const alcance = interpolate(f, [14, 58, 66, 92], [8, 44, 44, 8], ease);
  const mareo = Math.sin(f * 0.11) * 5 * interpolate(f, [66, 100], [1, 0.3], clamp);
  const pasoAtras = f > 66 && f < 104 ? caminata(f - 66, 26, 0.6) : null;
  // supervisor (entra por la derecha)
  const sx = interpolate(f, [0, 60], [1980, 1030], ease) + retiro;
  const camina = f < 60 ? caminata(f, 30) : null;
  const mano = interpolate(f, [56, 64], [10, 84], ease);
  // halo de la boca del molino
  const halo = interpolate(alcance, [8, 44], [0.15, 1], clamp) * (0.85 + 0.15 * Math.sin(f * 0.5));
  return (
    <AbsoluteFill style={{ background: C3.noche }}>
      <Lienzo3 zoom={[1, 1.05]} centro={[800, 560]}>
        <NaveB id="v13" piso={piso} vx={1040} vw={760} tono="frio" />
        <Polvo3 semilla="v13" x={300} y={120} ancho={1400} alto={700} n={90} color="#DCE8F2" inclinacion={0.3} />
        <Molino x={160} base={piso} silueta borde={BORDE} escala={1.05} />
        {/* boca de alimentación con luz de aviso */}
        <defs>
          <radialGradient id="v13-halo" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#F2A253" stopOpacity={0.9} />
            <stop offset="1" stopColor="#F2A253" stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle cx={628} cy={530} r={150} fill="url(#v13-halo)" opacity={halo} />
        <rect x={610} y={500} width={24} height={60} fill="#F7C27E" opacity={0.4 + 0.6 * halo} />
        <rect x={610} y={528} width={24} height={4} fill={S} />
        <Persona
          x={ox}
          y={piso}
          escala={1.06}
          espejo
          brazoCerca={[alcance, 6]}
          brazoLejos={[-6, 14]}
          inclinar={mareo + alcance * 0.08}
          cabeza={12}
          {...(pasoAtras ? { piernaCerca: pasoAtras.piernaCerca, piernaLejos: pasoAtras.piernaLejos } : {})}
          silueta={{ color: S, borde: BORDE, ladoLuz: 1 }}
        />
        <Persona
          x={sx}
          y={piso}
          escala={1.1}
          espejo
          ropa="civil"
          {...(camina ?? {})}
          brazoCerca={[mano, 0]}
          silueta={{ color: S, borde: BORDE, ladoLuz: 1 }}
        />
      </Lienzo3>
      <AbsoluteFill style={{ filter: "none", opacity: interpolate(f, [30, 40, 60, 70], [0, 0.18, 0.18, 0], clamp), background: "radial-gradient(circle at 40% 45%, rgba(242,162,83,0.6), rgba(0,0,0,0) 60%)" }} />
      <Acabado3 vineta={0.6} color="8,12,18" />
      <FranjasCine />
      <TextoB n={13} />
    </AbsoluteFill>
  );
};
