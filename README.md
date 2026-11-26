# Con todos los sentidos

Video de sensibilización sobre la prevención del consumo de alcohol, tabaco y sustancias psicoactivas en Molino de Oriente S.A. Formato: 84 s, 1920×1080, 30 fps, H.264, pensado para pasar en bucle en las pantallas de la planta.

## Comandos

```bash
npm i
node scripts/copiar-fuentes.mjs      # copia Century Gothic y Calibri desde C:\Windows\Fonts (no van en el repo)
npm run dev                          # Remotion Studio para previsualizar
node scripts/stills.mjs              # stills/: el cuadro central de cada una de las 22 escenas
node scripts/stills.mjs 4@0.2 4@0.8  # stills de revisión de la escena 4 al 20 % y al 80 %
npx remotion render src/index.ts Video out/prevencion-consumo_v1.mp4 --codec h264 --crf 20
node scripts/verificar.mjs out/prevencion-consumo_v1.mp4
```

## Dónde está cada cosa

- `src/config.ts`: la paleta, las fuentes, los tiempos y los textos exactos de cada escena, el interruptor `CON_AUDIO` y la lista de pistas y efectos de sonido.
- `src/escenas/EscenaNN.tsx`: una escena por archivo. En `src/escenas/apoyo/` están las piezas propias de cada escena.
- `src/componentes/`: el personaje `Trabajador`, el `Montacargas`, la `TorreBultos`, la `Porteria`, la `TarjetaTexto`, la capa cinematográfica (`Cine.tsx`), el reparto de personajes y el audio.
- `GUIA_ESCENAS.md`: las reglas de estilo para construir o modificar escenas.

## Audio

El video ya trae música y efectos **sintetizados por código** (`node scripts/generar-audio.mjs` los escribe como .wav en `public/audio/`). Para reemplazar cualquiera por una pista con licencia, pon un .mp3 con el mismo nombre: tiene prioridad sobre el .wav.

Pon los archivos con licencia en `public/audio/` con estos nombres. Si falta alguno, el render funciona igual y ese tramo queda en silencio.

| Archivo | Uso |
|---|---|
| `musica_tension.mp3` | Escena 1 (se corta en seco a los 4,2 s) |
| `musica_principal.mp3` | Escenas 2 a 17 y 21 a 22 (~100 BPM, sin letra; se repite en bucle si es corta) |
| `musica_calida.mp3` | Bloque 4 (64–76 s), piano o guitarra |
| `sfx_golpe.mp3` | 4,2 s: golpe sordo al congelarse la imagen |
| `sfx_rebobinado.mp3` | 5,0 s: rebobinado |
| `sfx_transicion.mp3` | 10,0 s: golpe suave de transición |
| `sfx_distorsion.mp3` | 13,3 s: distorsión sutil |
| `sfx_tictac_lento.mp3` | 17,2 s: tic de reloj que se ralentiza |
| `sfx_clic.mp3` | 21,8 / 22,5 / 23,2 / 23,9 s: cuatro clics |
| `sfx_festivo.mp3` | 25,0 s: música festiva breve |
| `sfx_humo.mp3` | 30,3 s: humo que se disipa |
| `sfx_acierto.mp3` | 35,6 s: nota de acierto |
| `sfx_barajado.mp3` / `sfx_ding.mp3` | 43,3 s / 45,2 s |
| `sfx_saco.mp3` | 50,4 s: caída de saco |
| `sfx_nota_ascendente.mp3` | 54,5 s y 73,5 s |
| `sfx_empaque.mp3` | 58,0 s: empaque que se rasga |
| `sfx_candado.mp3` | 62,6 s: clic de candado |
| `sfx_pad.mp3` | 68,2 s: pad cálido |
| `sfx_acorde_final.mp3` | 81,0 s: acorde final |

Los tiempos y volúmenes se ajustan en `EFECTOS` (`src/config.ts`) y las curvas de la música en `src/componentes/Sonido.tsx`. Entre bloques hay fundidos cruzados de 15 cuadros.
