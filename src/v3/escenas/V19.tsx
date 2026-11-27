import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, enInOut } from "../../componentes/utilidades";
import { Persona } from "../base/Persona";
import { Acabado3, Lienzo3, NaveB, Polvo3 } from "../base/Escenario";
import { FranjasCine, TextoB } from "../base/Texto";
import { C3 } from "../base/paleta";

/**
 * 19 (B · contraluz, 4 s): una persona sentada frente a la ventana, con la cabeza baja. La luz pasa
 * de fría a cálida (amanecer, pad en f6) y ella levanta la cabeza: la dependencia se trata como salud.
 */
export const V19: React.FC = () => {
  const f = useCurrentFrame();
  const piso = 880;
  const ease = { ...clamp, easing: enInOut };
  const calido = interpolate(f, [6, 100], [0, 1], ease);
  const cabeza = interpolate(f, [40, 96], [30, 2], ease);
  const borde = calido > 0.5 ? C3.ambarClaro : "#BFD6EA";
  return (
    <AbsoluteFill style={{ background: C3.noche }}>
      <Lienzo3 zoom={[1.06, 1]} centro={[900, 600]}>
        <g opacity={1 - calido}>
          <NaveB id="v19f" piso={piso} vx={1000} vw={700} vh={600} tono="frio" luz={0.7} />
        </g>
        <g opacity={calido}>
          <NaveB id="v19c" piso={piso} vx={1000} vw={700} vh={600} luz={0.4 + calido * 0.6} />
        </g>
        <Polvo3 semilla="v19" x={300} y={140} ancho={1300} alto={680} n={60} op={0.3 + calido * 0.4} inclinacion={0.3} />
        {/* banco */}
        <rect x={560} y={piso - 162} width={300} height={24} fill={C3.sombraB} />
        <rect x={580} y={piso - 138} width={20} height={138} fill={C3.sombraB} />
        <rect x={820} y={piso - 138} width={20} height={138} fill={C3.sombraB} />
        <rect x={560} y={piso - 165} width={300} height={3} fill={borde} opacity={0.7} />
        <Persona
          x={760}
          y={piso + 149}
          escala={1.12}
          ropa="civil"
          piernaCerca={[84, -84]}
          piernaLejos={[80, -80]}
          anclar={false}
          brazoCerca={[18, 34]}
          brazoLejos={[14, 36]}
          inclinar={interpolate(f, [40, 96], [14, 2], ease)}
          cabeza={cabeza}
          silueta={{ color: C3.sombraB, borde, grosor: 4 }}
        />
      </Lienzo3>
      <Acabado3 vineta={0.6} />
      <FranjasCine />
      <TextoB n={19} />
    </AbsoluteFill>
  );
};
