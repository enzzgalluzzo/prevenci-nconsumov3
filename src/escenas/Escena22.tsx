import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Acabado, Cielo, Lienzo, Polvo } from "../componentes/Cine";
import { TarjetaTexto } from "../componentes/TarjetaTexto";
import { clamp, ip } from "../componentes/utilidades";
import { PALETA } from "../config";

export const Escena22: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entra = spring({ frame: f - 6, fps, config: { damping: 22, stiffness: 70, mass: 1 } });
  const opacidad = interpolate(f, [4, 22], [0, 1], clamp);
  const respira = Math.sin(f * 0.05);
  const acorde = ip(f, [30, 42, 70], [0, 1, 0.6]);
  const oscuro = ip(f, [100, 119], [0, 0.88]);

  return (
    <AbsoluteFill>
      <Lienzo>
        <Cielo id="e22-fondo" arriba={PALETA.verdeMedio} abajo={PALETA.fondoOscuro} />
        <defs>
          <radialGradient id="e22-halo">
            <stop offset="0" stopColor={PALETA.menta} stopOpacity={0.55} />
            <stop offset="1" stopColor={PALETA.menta} stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle cx={960} cy={330} r={780 + respira * 14} fill="url(#e22-halo)" opacity={0.55 + 0.35 * acorde} />
        <circle cx={220} cy={900} r={300} fill={PALETA.acento} opacity={0.1} />
        <circle cx={1750} cy={140} r={240} fill={PALETA.menta} opacity={0.1} />
        <path d="M 0 900 Q 500 820 960 880 T 1920 840 L 1920 1080 L 0 1080 Z" fill={PALETA.fondoOscuro} opacity={0.55} />
        <Polvo semilla="e22" x={100} y={60} ancho={1720} alto={900} cantidad={30} color={PALETA.menta} opacidad={0.45} />
      </Lienzo>

      <TarjetaTexto n={22} fondo="transparent" tamano={64} y={300}>
        {/* tarjeta blanca con el logo, en la mitad superior */}
        <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center" }}>
          <div
            style={{
              marginTop: 120,
              width: 900,
              height: 420,
              borderRadius: 44,
              background: PALETA.blanco,
              boxShadow: `0 28px 60px rgba(0, 25, 17, 0.38), 0 0 ${60 + acorde * 50}px rgba(143, 232, 203, ${0.25 + acorde * 0.3})`,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              opacity: opacidad,
              transform: `translateY(${(1 - entra) * 50 + respira * 3}px) scale(${0.9 + 0.1 * entra})`,
            }}
          >
            <Img src={staticFile("logo_full.png")} style={{ width: 760, height: "auto" }} />
          </div>
        </AbsoluteFill>
      </TarjetaTexto>

      <Acabado vineta={0.35} />
      <AbsoluteFill style={{ background: PALETA.fondoOscuro, opacity: oscuro, pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
