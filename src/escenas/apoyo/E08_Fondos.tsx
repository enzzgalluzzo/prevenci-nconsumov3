import React from "react";
import { Desenfoque } from "../../componentes/Cine";

/** Oficina cerrada, luz fría. Ocupa x 0..958. */
export const E08_Oficina: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <defs>
      <linearGradient id="e08-of-pared" x1="0" y1="0" x2="0" y2="720" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#4C6D8B" />
        <stop offset="1" stopColor="#86A3B9" />
      </linearGradient>
      <linearGradient id="e08-of-piso" x1="0" y1="720" x2="0" y2="1080" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#6E7F8C" />
        <stop offset="1" stopColor="#3E4B55" />
      </linearGradient>
      <linearGradient id="e08-of-luz" x1="0" y1="440" x2="0" y2="760" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#EAF4FF" stopOpacity={0.5} />
        <stop offset="1" stopColor="#EAF4FF" stopOpacity={0} />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={958} height={720} fill="url(#e08-of-pared)" />
    <rect x={0} y={720} width={958} height={360} fill="url(#e08-of-piso)" />
    <Desenfoque px={4}>
      {/* ventana con persiana */}
      <rect x={590} y={110} width={290} height={330} rx={8} fill="#2F4558" />
      <rect x={602} y={122} width={266} height={306} fill="#BFD9EE" />
      {Array.from({ length: 11 }).map((_, i) => (
        <rect key={i} x={602} y={122 + i * 28} width={266} height={20} fill="#E4EDF4" opacity={0.92} />
      ))}
      <path d="M 600 440 L 880 440 L 800 760 L 480 760 Z" fill="url(#e08-of-luz)" style={{ mixBlendMode: "screen" }} />
      {/* panel de luz del techo */}
      <rect x={250} y={0} width={420} height={36} rx={6} fill="#F2F8FF" opacity={0.9} />
      {/* escritorio */}
      <rect x={60} y={640} width={560} height={26} rx={6} fill="#C7CFD6" />
      <rect x={90} y={666} width={26} height={150} fill="#8A97A1" />
      <rect x={564} y={666} width={26} height={150} fill="#8A97A1" />
      <rect x={130} y={666} width={160} height={110} rx={6} fill="#A9B4BC" />
      {/* monitor */}
      <rect x={410} y={600} width={60} height={42} rx={4} fill="#3A4650" />
      <rect x={300} y={430} width={280} height={178} rx={10} fill="#27323B" />
      <rect x={312} y={442} width={256} height={154} rx={4} fill="#9CC7E8" opacity={0.75 + Math.sin(f * 0.08) * 0.05} />
      <rect x={312} y={442} width={256} height={50} fill="#FFFFFF" opacity={0.12} />
      {/* planta */}
      <path d="M 790 640 L 890 640 L 874 770 L 806 770 Z" fill="#B5694B" />
      {[-60, -30, 0, 30, 60].map((a, i) => (
        <ellipse key={i} cx={840} cy={560} rx={20} ry={78} fill={i % 2 ? "#3F8F5E" : "#2E7650"} transform={`rotate(${a + Math.sin(f * 0.05 + i) * 1.5} 840 640)`} />
      ))}
      {/* cuadro de pared sin texto */}
      <rect x={90} y={150} width={150} height={110} rx={6} fill="#D9E4EC" opacity={0.8} />
      <rect x={104} y={164} width={122} height={82} rx={4} fill="#7FA1BA" opacity={0.8} />
    </Desenfoque>
  </g>
);

/** Cabina de vehículo. Ocupa x 962..1920. */
export const E08_Cabina: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <defs>
      <linearGradient id="e08-cb-cielo" x1="0" y1="60" x2="0" y2="470" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#8EC3EA" />
        <stop offset="1" stopColor="#F7E2B5" />
      </linearGradient>
      <linearGradient id="e08-cb-via" x1="0" y1="470" x2="0" y2="660" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#8E8F90" />
        <stop offset="1" stopColor="#4A4D50" />
      </linearGradient>
      <linearGradient id="e08-cb-tablero" x1="0" y1="620" x2="0" y2="1080" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#3B3F44" />
        <stop offset="1" stopColor="#15181B" />
      </linearGradient>
      <radialGradient id="e08-cb-sol" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#FFF3C9" stopOpacity={0.85} />
        <stop offset="1" stopColor="#FFF3C9" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={962} y={0} width={958} height={1080} fill="#1E2227" />
    <Desenfoque px={7}>
      <rect x={1000} y={50} width={880} height={600} fill="url(#e08-cb-cielo)" />
      <ellipse cx={1250} cy={190} rx={150} ry={34} fill="#FFFFFF" opacity={0.6} />
      <ellipse cx={1620} cy={140} rx={120} ry={28} fill="#FFFFFF" opacity={0.5} />
      <path d="M 1000 470 Q 1180 400 1330 460 Q 1500 380 1700 450 Q 1800 420 1880 460 L 1880 480 L 1000 480 Z" fill="#6E9A74" />
      {[1060, 1130, 1210, 1700, 1770, 1840].map((x, i) => (
        <circle key={x} cx={x} cy={440 + (i % 2) * 8} r={34 + (i % 3) * 8} fill="#4E8658" />
      ))}
      <path d="M 1000 650 L 1420 470 L 1500 470 L 1880 650 Z" fill="url(#e08-cb-via)" />
      <path d="M 1458 470 L 1462 470 L 1478 650 L 1442 650 Z" fill="#F3E7B0" opacity={0.8} />
      <circle cx={1650} cy={190} r={150} fill="url(#e08-cb-sol)" style={{ mixBlendMode: "screen" }} />
    </Desenfoque>
    {/* postes del parabrisas */}
    <path d="M 962 0 L 1062 0 L 1000 660 L 962 660 Z" fill="#1B1F23" />
    <path d="M 1920 0 L 1820 0 L 1884 660 L 1920 660 Z" fill="#1B1F23" />
    <path d="M 962 0 L 1920 0 L 1920 52 L 962 52 Z" fill="#23282D" />
    {/* espejo retrovisor */}
    <rect x={1400} y={52} width={14} height={34} fill="#14171A" />
    <rect x={1340} y={84} width={130} height={46} rx={14} fill="#1B1F23" />
    <rect x={1348} y={90} width={114} height={30} rx={10} fill="#8DB4CF" opacity={0.7} />
    {/* tablero */}
    <path d="M 962 640 Q 1420 580 1920 640 L 1920 1080 L 962 1080 Z" fill="url(#e08-cb-tablero)" />
    <path d="M 962 640 Q 1420 580 1920 640" stroke="#6B7077" strokeWidth={4} fill="none" opacity={0.7} />
    <path d="M 1500 620 Q 1700 600 1900 636 L 1900 660 Q 1700 628 1500 646 Z" fill="#FFE9B0" opacity={0.25} />
    <rect x={1500} y={700} width={90} height={30} rx={8} fill="#0F1214" />
    <rect x={1620} y={700} width={90} height={30} rx={8} fill="#0F1214" />
    {/* volante */}
    <g transform={`translate(1230 840) rotate(${Math.sin(f * 0.03) * 1.2})`}>
      <ellipse cx={0} cy={6} rx={225} ry={205} fill="#000" opacity={0.25} />
      <ellipse cx={0} cy={0} rx={220} ry={200} fill="none" stroke="#0E1012" strokeWidth={34} />
      <ellipse cx={-6} cy={-6} rx={220} ry={200} fill="none" stroke="#474C52" strokeWidth={6} opacity={0.8} />
      <path d="M -210 20 L -50 0 L 50 0 L 210 20 L 60 70 L 40 190 L -40 190 L -60 70 Z" fill="#14171A" />
      <circle cx={0} cy={26} r={52} fill="#22262A" />
      <circle cx={0} cy={26} r={52} fill="none" stroke="#4A5057" strokeWidth={3} />
    </g>
  </g>
);
