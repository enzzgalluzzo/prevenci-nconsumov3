import React from "react";
import { AbsoluteFill } from "remotion";
import { Figura, ColoresFigura } from "./Figura";
import "../fuentes";

/**
 * Cuadros de estilo (style frames) para elegir un tono más adulto para los videos de Molino.
 * Misma escena y mismo texto en los cuatro: un operario con bulto junto al molino de rodillos.
 */
const ETIQUETA = "PREVENCIÓN DE CONSUMO";
const TITULO = "Un segundo de distracción en la planta no se corrige.";
const GOTHIC = "'Century Gothic', 'Calibri', sans-serif";
const CALIBRI = "'Calibri', sans-serif";

// Aleatorio determinista para polvo/partículas
const azar = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/* ───────────────────────── A · Ilustración editorial ───────────────────────── */

const MolinoA: React.FC<{ x: number; base: number; o: "color" | "silueta"; borde?: string }> = ({ x, base, o, borde }) => {
  const s = o === "silueta";
  const k = (col: string) => (s ? "#0C0C0D" : col);
  return (
    <g transform={`translate(${x},0)`}>
      <rect x={210} y={0} width={30} height={base - 520} fill={k("#B7BBBC")} />
      <rect x={300} y={0} width={22} height={base - 760} fill={k("#A9AEAF")} />
      {/* ciclón */}
      <rect x={250} y={base - 840} width={130} height={140} fill={k("#C9CDCE")} />
      <rect x={250} y={base - 840} width={40} height={140} fill={k("#DCE0E1")} />
      <path d={`M 250,${base - 700} L 380,${base - 700} L 330,${base - 600} L 300,${base - 600} Z`} fill={k("#B3B8B9")} />
      <rect x={306} y={base - 600} width={18} height={80} fill={k("#A3A8A9")} />
      {/* tolva */}
      <path d={`M 130,${base - 520} L 330,${base - 520} L 300,${base - 440} L 160,${base - 440} Z`} fill={k("#E3DED3")} />
      {/* cuerpo */}
      <rect x={30} y={base - 440} width={450} height={380} fill={k("#F3F0E9")} />
      <rect x={440} y={base - 440} width={40} height={380} fill={k("#D6D1C6")} />
      {!s && (
        <>
          <rect x={65} y={base - 400} width={170} height={170} fill="#5F8F8B" />
          <rect x={255} y={base - 400} width={170} height={170} fill="#5F8F8B" />
          <rect x={65} y={base - 400} width={170} height={18} fill="#4C7773" />
          <rect x={255} y={base - 400} width={170} height={18} fill="#4C7773" />
          <rect x={110} y={base - 350} width={80} height={50} fill="#2F4644" />
          <rect x={300} y={base - 350} width={80} height={50} fill="#2F4644" />
          <rect x={65} y={base - 200} width={360} height={10} fill="#D9D4C9" />
          <circle cx={400} cy={base - 140} r={14} fill="#D98B3A" />
        </>
      )}
      <rect x={20} y={base - 60} width={470} height={60} fill={k("#5E5A53")} />
      {s && borde && (
        <>
          <rect x={477} y={base - 440} width={4} height={380} fill={borde} />
          <rect x={377} y={base - 840} width={4} height={140} fill={borde} />
          <rect x={30} y={base - 443} width={450} height={3} fill={borde} opacity={0.6} />
        </>
      )}
    </g>
  );
};

const PilaBultos: React.FC<{ x: number; base: number }> = ({ x, base }) => (
  <g transform={`translate(${x},${base})`}>
    <rect x={0} y={-30} width={380} height={30} fill="#9C8366" />
    <rect x={0} y={-30} width={380} height={8} fill="#B39A7C" />
    {[0, 1, 2, 3].map((fila) =>
      [0, 1, 2].map((col) => {
        const bx = col * 122 + (fila % 2) * 14 + 4;
        const by = -30 - (fila + 1) * 58;
        return (
          <g key={`${fila}-${col}`}>
            <rect x={bx} y={by} width={116} height={56} rx={10} fill="#EFE8D8" />
            <rect x={bx} y={by + 36} width={116} height={20} rx={8} fill="#D9D0BC" />
            <rect x={bx + 44} y={by} width={26} height={56} fill="#E4A15A" opacity={0.85} />
          </g>
        );
      }),
    )}
  </g>
);

const EstiloA: React.FC = () => {
  const piso = 840;
  const c: ColoresFigura = {
    piel: "#B9805A",
    pielSombra: "#94603F",
    uniforme: "#F4F2EE",
    uniformeSombra: "#CFCBC3",
    cofia: "#FFFFFF",
    botas: "#2C2A28",
    bulto: "#EFE8D8",
    bultoSombra: "#D6CCB7",
    franja: "#E4A15A",
    rasgos: "#3A2A22",
  };
  return (
    <AbsoluteFill style={{ background: "#E6DBC5" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* muro y ventanas altas */}
        <rect width={1920} height={piso} fill="#E6DBC5" />
        <rect y={0} width={1920} height={40} fill="#CFC2A8" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x={760 + i * 220} y={90} width={180} height={230} fill="#F6EFDF" />
            <rect x={760 + i * 220 + 86} y={90} width={8} height={230} fill="#CDBFA4" />
            <rect x={760 + i * 220} y={200} width={180} height={8} fill="#CDBFA4" />
            <polygon points={`${760 + i * 220},320 ${940 + i * 220},320 ${780 + i * 220},${piso} ${560 + i * 220},${piso}`} fill="#FFFFFF" opacity={0.16} />
          </g>
        ))}
        <rect x={700} y={40} width={26} height={piso - 40} fill="#BDB09A" />
        <rect x={1866} y={40} width={26} height={piso - 40} fill="#BDB09A" />
        {/* piso */}
        <rect y={piso} width={1920} height={1080 - piso} fill="#C7BBA5" />
        <rect y={piso} width={1920} height={6} fill="#B0A38B" />
        <rect y={piso + 70} width={1920} height={8} fill="#E0A651" opacity={0.8} />
        {/* sombras duras */}
        <polygon points={`640,${piso} 1040,${piso} 1180,${piso + 120} 760,${piso + 120}`} fill="#000" opacity={0.08} />
        <MolinoA x={140} base={piso} o="color" />
        <PilaBultos x={1420} base={piso} />
        <ellipse cx={990} cy={piso + 4} rx={110} ry={14} fill="#000" opacity={0.14} />
        <Figura c={c} x={990} y={piso} escala={1.02} />
        {/* bloque de texto editorial */}
        <defs>
          <linearGradient id="a-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1E1C19" stopOpacity={0} />
            <stop offset="0.55" stopColor="#1E1C19" stopOpacity={0.82} />
          </linearGradient>
        </defs>
        <rect y={760} width={1920} height={320} fill="url(#a-grad)" />
        <rect x={120} y={918} width={64} height={4} fill="#E4A15A" />
        <text x={200} y={928} fontFamily={CALIBRI} fontWeight={700} fontSize={22} letterSpacing={6} fill="#E4A15A">
          {ETIQUETA}
        </text>
        <text x={120} y={1000} fontFamily={GOTHIC} fontWeight={400} fontSize={54} fill="#FFFFFF">
          {TITULO}
        </text>
      </svg>
    </AbsoluteFill>
  );
};

/* ───────────────────────── B · Contraluz cinematográfico ───────────────────────── */

const EstiloB: React.FC = () => {
  const piso = 860;
  const negro: ColoresFigura = {
    piel: "#0B0B0C",
    pielSombra: "#0B0B0C",
    uniforme: "#0B0B0C",
    uniformeSombra: "#0B0B0C",
    cofia: "#0B0B0C",
    botas: "#0B0B0C",
    bulto: "#0B0B0C",
    bultoSombra: "#0B0B0C",
    franja: "#0B0B0C",
    rasgos: null,
  };
  const borde: ColoresFigura = { ...negro, piel: "#F2A85A", pielSombra: "#F2A85A", uniforme: "#F7C27E", uniformeSombra: "#F7C27E", cofia: "#FFE2B0", botas: "#C9782F", bulto: "#F7C27E", bultoSombra: "#F7C27E", franja: "#F7C27E" };
  return (
    <AbsoluteFill style={{ background: "#121113" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <radialGradient id="b-ventana" cx="0.55" cy="0.45" r="0.7">
            <stop offset="0" stopColor="#FFE1A8" />
            <stop offset="0.5" stopColor="#F2A253" />
            <stop offset="1" stopColor="#B95A22" />
          </radialGradient>
          <linearGradient id="b-haz" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F7B86A" stopOpacity={0.42} />
            <stop offset="1" stopColor="#F7B86A" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="b-piso" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3A2618" />
            <stop offset="1" stopColor="#0E0C0B" />
          </linearGradient>
          <radialGradient id="b-vin" cx="0.5" cy="0.5" r="0.75">
            <stop offset="0.55" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.75} />
          </radialGradient>
          <filter id="b-desenfoque">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>
        <rect width={1920} height={piso} fill="#1A1819" />
        {/* ventanal */}
        <rect x={980} y={70} width={820} height={600} fill="url(#b-ventana)" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={`v${i}`} x={980 + i * 205 - 6} y={70} width={14} height={600} fill="#1A1819" />
        ))}
        <rect x={1794} y={70} width={14} height={600} fill="#1A1819" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={`h${i}`} x={980} y={70 + i * 200 - 6} width={828} height={14} fill="#1A1819" />
        ))}
        <rect x={980} y={70} width={828} height={600} fill="#FFD59A" opacity={0.25} filter="url(#b-desenfoque)" />
        {/* haces de luz */}
        <polygon points={`980,90 1800,90 1200,${piso} 120,${piso}`} fill="url(#b-haz)" />
        <polygon points={`1180,90 1500,90 900,${piso} 520,${piso}`} fill="url(#b-haz)" opacity={0.7} />
        {/* piso con reflejo */}
        <rect y={piso} width={1920} height={1080 - piso} fill="url(#b-piso)" />
        <ellipse cx={1150} cy={piso + 20} rx={700} ry={40} fill="#F2A253" opacity={0.18} filter="url(#b-desenfoque)" />
        <MolinoA x={60} base={piso} o="silueta" borde="#E99A4E" />
        {/* polvo de harina en el haz */}
        {Array.from({ length: 140 }).map((_, i) => {
          const t = azar(i);
          const u = azar(i + 500);
          const yy = 100 + u * (piso - 120);
          const xx = 200 + t * 1500 + (piso - yy) * 0.4;
          return <circle key={i} cx={xx} cy={yy} r={1 + azar(i + 900) * 2.6} fill="#FFE2B5" opacity={0.15 + azar(i + 77) * 0.55} />;
        })}
        {/* operario en contraluz: capa de borde + silueta desplazada */}
        <Figura c={borde} x={824} y={piso} escala={1.08} />
        <Figura c={negro} x={818} y={piso + 2} escala={1.08} />
        <rect width={1920} height={1080} fill="url(#b-vin)" />
        {/* franjas de cine */}
        <rect width={1920} height={86} fill="#000" />
        <rect y={940} width={1920} height={140} fill="#000" />
        <text x={960} y={990} textAnchor="middle" fontFamily={CALIBRI} fontWeight={700} fontSize={18} letterSpacing={9} fill="#E99A4E">
          {ETIQUETA}
        </text>
        <text x={960} y={1042} textAnchor="middle" fontFamily={GOTHIC} fontWeight={400} fontSize={40} letterSpacing={1} fill="#F3E8D6">
          {TITULO}
        </text>
      </svg>
    </AbsoluteFill>
  );
};

/* ───────────────────────── C · Isométrico técnico ───────────────────────── */

const S = 50;
const O = { x: 880, y: 300 };
const iso = (x: number, y: number, z = 0) => ({ x: O.x + (x - y) * 0.866 * S, y: O.y + (x + y) * 0.5 * S - z * S });
const pts = (...p: { x: number; y: number }[]) => p.map((q) => `${q.x},${q.y}`).join(" ");

const Caja: React.FC<{ x: number; y: number; z?: number; w: number; d: number; h: number; arriba: string; izq: string; der: string; borde?: string }> = ({ x, y, z = 0, w, d, h, arriba, izq, der, borde = "#2B2D30" }) => {
  const sw = 1.4;
  return (
    <g stroke={borde} strokeWidth={sw} strokeLinejoin="round">
      <polygon points={pts(iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h))} fill={izq} />
      <polygon points={pts(iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h))} fill={der} />
      <polygon points={pts(iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h))} fill={arriba} />
    </g>
  );
};

const Cilindro: React.FC<{ x: number; y: number; z: number; r: number; h: number }> = ({ x, y, z, r, h }) => {
  const b = iso(x, y, z);
  const t = iso(x, y, z + h);
  const rx = r * S * 1.2247;
  const ry = r * S * 0.7071;
  const v = iso(x, y, z - 1.3);
  return (
    <g stroke="#2B2D30" strokeWidth={1.4}>
      <polygon points={`${b.x - rx},${b.y} ${b.x + rx},${b.y} ${v.x + 8},${v.y} ${v.x - 8},${v.y}`} fill="#C3C8CB" />
      <path d={`M ${b.x - rx},${b.y} L ${t.x - rx},${t.y} L ${t.x + rx},${t.y} L ${b.x + rx},${b.y} A ${rx} ${ry} 0 0 1 ${b.x - rx},${b.y} Z`} fill="#D7DBDD" />
      <ellipse cx={t.x} cy={t.y} rx={rx} ry={ry} fill="#EEF0F1" />
      <line x1={t.x} y1={t.y} x2={t.x} y2={t.y - 260} stroke="#9EA4A8" strokeWidth={10} />
    </g>
  );
};

const Persona: React.FC<{ x: number; y: number; bulto?: boolean }> = ({ x, y, bulto }) => {
  const p = iso(x, y);
  return (
    <g transform={`translate(${p.x},${p.y})`} stroke="#2B2D30" strokeWidth={1.4}>
      <ellipse cx={0} cy={0} rx={16} ry={7} fill="#000" opacity={0.12} stroke="none" />
      <rect x={-8} y={-42} width={7} height={42} fill="#E9E7E2" />
      <rect x={1} y={-42} width={7} height={42} fill="#FFFFFF" />
      <rect x={-11} y={-78} width={22} height={40} rx={5} fill="#FFFFFF" />
      <circle cx={0} cy={-88} r={9} fill="#B07A55" />
      <path d="M -9,-90 A 9 9 0 0 1 9,-90 Z" fill="#FFFFFF" />
      {bulto && <rect x={-20} y={-96} width={30} height={14} rx={4} fill="#EFE8D8" transform="rotate(-12 -5 -89)" />}
    </g>
  );
};

const Llamada: React.FC<{ desde: { x: number; y: number }; a: { x: number; y: number }; n: string; titulo: string; sub: string; izquierda?: boolean }> = ({ desde, a, n, titulo, sub, izquierda }) => {
  const dx = izquierda ? -1 : 1;
  return (
    <g>
      <circle cx={desde.x} cy={desde.y} r={6} fill="#E0843A" />
      <polyline points={`${desde.x},${desde.y} ${a.x},${a.y} ${a.x + dx * 40},${a.y}`} fill="none" stroke="#2B2D30" strokeWidth={1.6} />
      <g transform={`translate(${a.x + dx * 52},${a.y})`}>
        <text x={0} y={-6} textAnchor={izquierda ? "end" : "start"} fontFamily={CALIBRI} fontWeight={700} fontSize={22} fill="#E0843A" letterSpacing={2}>
          {n}
        </text>
        <text x={izquierda ? -42 : 42} y={-6} textAnchor={izquierda ? "end" : "start"} fontFamily={CALIBRI} fontWeight={700} fontSize={22} fill="#22252A" letterSpacing={1.5}>
          {titulo}
        </text>
        <text x={izquierda ? -42 : 42} y={22} textAnchor={izquierda ? "end" : "start"} fontFamily={CALIBRI} fontSize={20} fill="#5C6167">
          {sub}
        </text>
      </g>
    </g>
  );
};

const EstiloC: React.FC = () => {
  const lineas = [];
  for (let i = -30; i < 60; i++) {
    lineas.push(<line key={`a${i}`} x1={i * 86.6} y1={0} x2={i * 86.6 + 1080 * 1.732} y2={1080} stroke="#E1DED6" strokeWidth={1} />);
    lineas.push(<line key={`b${i}`} x1={i * 86.6} y1={0} x2={i * 86.6 - 1080 * 1.732} y2={1080} stroke="#E1DED6" strokeWidth={1} />);
  }
  return (
    <AbsoluteFill style={{ background: "#EEECE7" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {lineas}
        {/* losa */}
        <Caja x={0} y={0} z={-0.35} w={15} d={9} h={0.35} arriba="#F7F6F2" izq="#D9D6CE" der="#C9C5BB" />
        {/* zona de molienda marcada */}
        <polygon points={pts(iso(1.2, 0.6), iso(11.8, 0.6), iso(11.8, 4.6), iso(1.2, 4.6))} fill="#E0843A" opacity={0.08} stroke="#E0843A" strokeWidth={2.5} strokeDasharray="12 8" />
        {/* pasillo peatonal */}
        <polygon points={pts(iso(0.4, 5.6), iso(14.6, 5.6), iso(14.6, 6.6), iso(0.4, 6.6))} fill="#F0C86A" opacity={0.35} />
        {/* molinos */}
        {[1.8, 5.4, 9.0].map((mx) => (
          <g key={mx}>
            <Caja x={mx} y={1.2} w={2.4} d={2.2} h={2.8} arriba="#FBFAF6" izq="#ECE9E2" der="#D9D5CB" />
            <polygon points={pts(iso(mx + 0.25, 3.4, 0.9), iso(mx + 2.15, 3.4, 0.9), iso(mx + 2.15, 3.4, 2.3), iso(mx + 0.25, 3.4, 2.3))} fill="#5F8F8B" stroke="#2B2D30" strokeWidth={1.2} />
            <Cilindro x={mx + 1.2} y={2.3} z={4.6} r={0.6} h={1.2} />
          </g>
        ))}
        {/* estiba de bultos */}
        <Caja x={12.2} y={6.9} w={2.2} d={1.6} h={0.2} arriba="#B39A7C" izq="#9C8366" der="#8A7257" />
        {[0, 1, 2].map((k) => (
          <Caja key={k} x={12.3} y={7.0} z={0.2 + k * 0.42} w={2.0} d={1.4} h={0.42} arriba="#F3EDE0" izq="#E7DFCC" der="#D6CCB7" />
        ))}
        <Persona x={4.6} y={5.0} bulto />
        <Persona x={9.4} y={6.1} />
        <Persona x={12.0} y={5.2} bulto />
        <Persona x={7.2} y={4.4} />
        {/* llamadas */}
        <Llamada desde={iso(6.6, 3.4, 2.0)} a={{ x: 1300, y: 200 }} n="01" titulo="MOLINOS DE RODILLOS" sub="Riesgo de atrapamiento: atención total" />
        <Llamada desde={iso(12.0, 5.2, 1.4)} a={{ x: 1420, y: 470 }} n="02" titulo="CARGUE MANUAL" sub="Fuerza, equilibrio y reflejos al 100 %" />
        <Llamada desde={iso(3, 6.1)} a={{ x: 360, y: 860 }} n="03" titulo="TRÁNSITO PEATONAL" sub="Ver, oír y reaccionar a tiempo" izquierda />
        {/* encabezado */}
        <rect x={110} y={96} width={64} height={4} fill="#E0843A" />
        <text x={190} y={106} fontFamily={CALIBRI} fontWeight={700} fontSize={22} letterSpacing={6} fill="#E0843A">
          {ETIQUETA}
        </text>
        <text x={110} y={176} fontFamily={GOTHIC} fontWeight={700} fontSize={50} fill="#22252A">
          Un segundo de distracción
        </text>
        <text x={110} y={240} fontFamily={GOTHIC} fontWeight={700} fontSize={50} fill="#22252A">
          en la planta no se corrige.
        </text>
        <text x={1810} y={1030} textAnchor="end" fontFamily={CALIBRI} fontSize={18} letterSpacing={3} fill="#8A8E93">
          PLANTA GIRÓN · ÁREA DE MOLIENDA
        </text>
      </svg>
    </AbsoluteFill>
  );
};

/* ───────────────────────── D · Señalética industrial ───────────────────────── */

const EstiloD: React.FC = () => {
  const negro = "#1C1D1F";
  const ambar = "#EFAE3E";
  const t = 30;
  return (
    <AbsoluteFill style={{ background: negro }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <pattern id="d-rayas" width={56} height={56} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width={28} height={56} fill={negro} />
          </pattern>
        </defs>
        {/* panel ámbar con pictograma */}
        <rect x={0} y={0} width={860} height={1080} fill={ambar} />
        <rect x={0} y={1000} width={860} height={80} fill="url(#d-rayas)" />
        <rect x={0} y={0} width={860} height={1080} fill="none" />
        <g transform="translate(300,860)" stroke={negro} strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* pictograma: persona con bulto */}
          <circle cx={30} cy={-470} r={44} fill={negro} stroke="none" />
          <path d="M 20,-400 L 0,-230" strokeWidth={t * 2} />
          <path d="M 0,-230 L 60,-120 L 70,0" strokeWidth={t * 1.4} />
          <path d="M 0,-230 L -50,-120 L -110,-20" strokeWidth={t * 1.4} />
          <path d="M 25,-385 L 105,-360 L 95,-445" strokeWidth={t} />
          <rect x={-120} y={-470} width={190} height={74} rx={18} fill={negro} stroke="none" transform="rotate(-10 -25 -433)" />
        </g>
        {/* símbolo de rodillos (atrapamiento) */}
        <g transform="translate(640,560)" fill="none" stroke={negro} strokeWidth={22} strokeLinecap="round">
          <circle cx={0} cy={-80} r={72} />
          <circle cx={0} cy={80} r={72} />
          <circle cx={0} cy={-80} r={12} fill={negro} />
          <circle cx={0} cy={80} r={12} fill={negro} />
          <path d="M -150,-20 L -100,0 L -150,20" />
          <path d="M -200,0 L -104,0" />
        </g>
        <rect x={40} y={40} width={780} height={1000} fill="none" stroke={negro} strokeWidth={6} />
        {/* texto */}
        <text x={960} y={300} fontFamily={GOTHIC} fontWeight={700} fontSize={190} fill="none" stroke="#3A3C40" strokeWidth={3}>
          01
        </text>
        <rect x={960} y={370} width={64} height={5} fill={ambar} />
        <text x={1042} y={382} fontFamily={CALIBRI} fontWeight={700} fontSize={24} letterSpacing={7} fill={ambar}>
          {ETIQUETA}
        </text>
        {["UN SEGUNDO DE", "DISTRACCIÓN EN LA", "PLANTA NO SE", "CORRIGE."].map((l, i) => (
          <text key={l} x={960} y={490 + i * 82} fontFamily={GOTHIC} fontWeight={700} fontSize={70} fill="#F4F2EE">
            {l}
          </text>
        ))}
        <text x={960} y={850} fontFamily={CALIBRI} fontSize={30} fill="#A7A9AD">
          Cero alcohol y sustancias psicoactivas
        </text>
        <text x={960} y={890} fontFamily={CALIBRI} fontSize={30} fill="#A7A9AD">
          antes y durante el turno.
        </text>
        <rect x={960} y={960} width={860} height={2} fill="#3A3C40" />
        <text x={960} y={1010} fontFamily={CALIBRI} fontWeight={700} fontSize={20} letterSpacing={4} fill="#6E7175">
          MOLINO DE ORIENTE · SEGURIDAD Y SALUD EN EL TRABAJO
        </text>
      </svg>
    </AbsoluteFill>
  );
};

export const Estilos: React.FC<{ n: "A" | "B" | "C" | "D" }> = ({ n }) => {
  if (n === "A") return <EstiloA />;
  if (n === "B") return <EstiloB />;
  if (n === "C") return <EstiloC />;
  return <EstiloD />;
};
