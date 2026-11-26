# Guía para construir escenas

Video Remotion 1920×1080, 30 fps. Cada escena es `src/escenas/EscenaNN.tsx` y exporta `export const EscenaNN: React.FC = () => …`.
`useCurrentFrame()` dentro de la escena empieza en 0 al inicio de la escena (el contenedor ya maneja el fundido cruzado entre escenas).

## Estilo: 2D semiplano cinematográfico

- Formas planas con **degradados lineales simples** para la luz y **una sombra suave por objeto** (un tono más oscuro del mismo color, con `oscurecer()` de `componentes/utilidades.ts`). Nada de desenfoques fuertes en primer plano.
- **Luz con intención** y un **tinte por escena**: fría y azulada para el riesgo, cálida o dorada para la solución, atardecer naranja para el cierre.
- **Profundidad**: el fondo va desenfocado (`<Desenfoque px={4..6}>`) y con personajes pequeños; hay sombras en el piso, viñeta y haces de luz con polvo (`<HazLuz>`, `<Polvo>`).
- **Ambiente con detalles**: estanterías, tuberías, ventanas, plantas, señalización sin texto, lámparas.
- Los personajes no hablan: sin globos ni texto extra en la ilustración. Se cuenta todo con acciones, gestos y expresiones.
- Animación con `interpolate`, `spring` y `Easing`. El movimiento debe ser suave y continuo (que no haya cuadros quietos sin vida: respiración, polvo, luces que titilan levemente).

## Composición de una escena (orden de capas)

```tsx
<AbsoluteFill>
  <Lienzo>            {/* SVG 1920x1080 de Cine.tsx */}
    <Cielo .../>        fondo con degradado
    <Desenfoque>…</Desenfoque>   fondo lejano
    … escenario, personajes, objetos …
    <HazLuz …/> <Polvo …/>
  </Lienzo>
  <Acabado tinte={TINTES.calida} />   {/* tinte + viñeta + grano (Cine.tsx) */}
  <TextoEscena n={NN} />             {/* SIEMPRE al final */}
</AbsoluteFill>
```

## Reglas obligatorias

1. **Texto**: usa solo `<TextoEscena n={NN} />` (banda inferior) o `<TarjetaTexto n={NN} …/>` (tarjeta a pantalla completa) de `componentes/TarjetaTexto.tsx`. Ya toman el texto exacto de `config.ts` y entran en el cuadro correcto. **No escribas ningún otro texto en pantalla.** Las únicas excepciones son las siglas que el guion pide dentro de un ícono: "EPS", "ARL" e "IPS".
2. **Zona del texto**: la banda inferior ocupa más o menos desde y=780 hasta y=1026. La acción importante (caras, manos, íconos clave) va **por encima de y≈760**. Para el piso, el horizonte suele quedar en y≈650–720.
3. **Margen seguro del 5 %**: nada importante fuera de x 96–1824 ni de y 54–1026.
4. **Personajes**: usa `<Trabajador>` (de `componentes/Trabajador.tsx`) con los presets de `componentes/reparto.ts`, así: `<Trabajador {...REPARTO.operador} x={…} y={…} escala={…} expresion="…" />`. Los operativos llevan **uniforme completo blanco** con el logo; los administrativos, **smart casual** (`ropa="civil"`). Lee los comentarios de los props (brazos, `paso` para caminar, `sentado`, `cabezaGiro`, `cabezaY`, `mirada`, `pulgar`, `objetoMano`). Los pies quedan en (x,y) y el personaje mide unas 385 unidades × escala. Para escenas de primer plano usa escala 1.3–2.0.
5. **Componentes base disponibles**: `Montacargas`, `TorreBultos`/`Bulto`/`Estiba`, `Porteria`/`Torniquete`, y en `Cine.tsx`: `Lienzo`, `Cielo`, `HazLuz`, `Polvo`, `Desenfoque`, `Tinte`, `Vineta`, `Grano`, `Acabado`, `TINTES`. Paleta y fuentes en `config.ts` (`PALETA`). Íconos: `react-icons/fa` (Font Awesome) se puede usar dentro del SVG (`<FaPills x={…} y={…} size={120} color=… />`) o dibujarlos en SVG.
6. **IDs de SVG** (degradados, filtros) únicos por escena: usa el prefijo `eNN-` (por ejemplo `id="e04-cielo"`).
7. **Contenido**: nada de vapeadores ni cigarrillos electrónicos. No se muestra a nadie consumiendo de forma explícita ni atractiva; el riesgo se sugiere con imagen borrosa, ondas o íconos. Tono de cuidado: nada de calaveras, sangre, heridos ni amenazas. Ninguna marca ni personaje reales. Para el logo usa `staticFile("logo_icon.png")` o `staticFile("logo_full.png")` (`<image href=…>` en SVG o `<Img>`); no lo redibujes.
8. **Rojo** `#D64545` solo en las líneas que tachan.
9. **No edites** `config.ts`, `Video.tsx`, `Root.tsx` ni nada de `componentes/`. Si necesitas una pieza nueva, créala en `src/escenas/apoyo/` con un nombre propio de tu escena (por ejemplo `apoyo/E08_Cabina.tsx`). Si un componente base tiene un error, **avísalo en tu informe** y no lo modifiques.

## Revisión

- `npx tsc --noEmit -p .` debe pasar sin errores.
- Stills de revisión: `node scripts/stills.mjs 4@0.15 4@0.5 4@0.9` renderiza la escena 4 al 15 %, 50 % y 90 % de su duración en `stills/revision/`. Abre los PNG y revísalos: que el texto se lea, que nada quede cortado, que no haya piezas flotando ni brazos atravesando objetos y que la luz y la profundidad se vean.
- Corrige y vuelve a renderizar hasta que se vea bien (máximo 4 rondas por escena).
