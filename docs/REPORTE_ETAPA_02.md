# Reporte — Etapa 2: Universo dinámico

**Proyecto:** Un pequeño infinito
**Etapa:** 2 — Universo dinámico
**Fecha:** 3 de diciembre de 2026
**Estado:** Completada, pendiente de aprobación del usuario

---

## 1. Resumen del trabajo realizado

Se implementó el fondo espacial completo de la experiencia manteniendo intacta
la pantalla provisional de bienvenida y los textos centralizados de
`messages.js`. El universo se compone de:

- Tres capas de nebulosas CSS asimétricas con movimiento lento.
- Un único Canvas 2D con estrellas en tres capas de profundidad, partículas
  ambientales y estrellas fugaces.
- Titilación progresiva y asíncrona, halos pre-renderizados y deriva ambiental.
- Parallax suave con el cursor, desactivado en dispositivos táctiles.
- Modo de movimiento reducido con fondo estático y sin bucle de animación.
- Pausa del bucle al ocultar la pestaña.
- Adaptación a `devicePixelRatio` con límite de 2, resize y `ResizeObserver`.
- Limpieza completa de listeners, observadores y fotogramas al desmontar.
- Compatibilidad con React StrictMode sin bucles duplicados.

No se añadieron dependencias, no se modificó el contenido romántico, no se
realizaron commits y no se desplegó el proyecto.

---

## 2. Archivos creados y modificados

### Creados

- `src/components/effects/UniverseBackground.jsx`
- `src/components/effects/UniverseBackground.css`
- `src/components/effects/StarField.jsx`
- `src/components/effects/NebulaBackground.jsx`
- `src/hooks/useReducedMotion.js`
- `src/utils/universe.js`
- `docs/REPORTE_ETAPA_02.md`
- `docs/capturas/etapa-02/desktop-1440x900.png`
- `docs/capturas/etapa-02/estrella-fugaz.png`
- `docs/capturas/etapa-02/movimiento-reducido.png`
- `docs/capturas/etapa-02/movil-390x844.png`
- `docs/capturas/etapa-02/movil-320x640.png`

### Modificados

- `src/App.jsx`: integración de `UniverseBackground` y `.app-shell`.
- `src/sections/WelcomeSection.css`: fondo transparente, velo local de
  legibilidad, halo más sutil y sombras de texto.
- `src/styles/variables.css`: parámetros de opacidad y duración de nebulosas;
  eliminación de dos variables de degradado que quedaron sin uso.
- `src/styles/global.css`: capa `.app-shell` con `z-index: 1`.
- `src/styles/animations.css`: comentario actualizado; las animaciones del fondo
  viven en `UniverseBackground.css`.
- `docs/PROGRESO.md`
- `docs/DECISIONES.md`
- `docs/ERRORES.md`
- `README.md`

### Sin cambios

- `package.json` y `package-lock.json`: no se instalaron dependencias nuevas.
- `src/data/messages.js`: los textos de bienvenida se conservan literalmente.
- `src/sections/WelcomeSection.jsx`: no se rediseñó la pantalla.
- `vite.config.js`, `eslint.config.js` y `index.html`.

---

## 3. Estructura actualizada

```text
un-pequeño-infinito/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/{images,fonts,icons}/
│   ├── components/
│   │   ├── layout/
│   │   ├── effects/
│   │   │   ├── UniverseBackground.jsx
│   │   │   ├── UniverseBackground.css
│   │   │   ├── StarField.jsx
│   │   │   └── NebulaBackground.jsx
│   │   └── ui/
│   ├── sections/
│   │   ├── WelcomeSection.jsx
│   │   └── WelcomeSection.css
│   ├── hooks/
│   │   └── useReducedMotion.js
│   ├── data/
│   │   └── messages.js
│   ├── utils/
│   │   └── universe.js
│   ├── styles/
│   │   ├── variables.css
│   │   ├── global.css
│   │   └── animations.css
│   ├── App.jsx
│   └── main.jsx
├── docs/
│   ├── PROGRESO.md
│   ├── DECISIONES.md
│   ├── ERRORES.md
│   ├── REPORTE_ETAPA_01.md
│   ├── REPORTE_ETAPA_02.md
│   └── capturas/etapa-02/
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 4. Funcionamiento de cada efecto

### UniverseBackground

Es un contenedor `position: fixed` que cubre la ventana con
`aria-hidden="true"`, `pointer-events: none` y `z-index: 0`. Compone, en orden:

1. `NebulaBackground`.
2. `StarField`.
3. Una viñeta CSS.

El contenido se envuelve en `.app-shell` con `position: relative` y
`z-index: 1`, por lo que el fondo nunca captura clics ni interfiere con futuros
botones.

### NebulaBackground

Tres elementos absolutos con degradados radiales elípticos:

- violeta nebulosa;
- rosa apagado;
- azul profundo.

Se distribuyen de forma asimétrica, con opacidades entre 0.52 y 0.68 y
animaciones de 90, 120 y 150 segundos que solo modifican `transform`. La
viñeta refuerza los bordes y deja el centro despejado para el texto.

### StarField

Un único Canvas transparente. El estado interno se guarda en variables locales
del efecto y en `useRef`; no hay estado de React por fotograma.

El bucle:

1. Calcula el delta de tiempo, limitado a 50 ms.
2. Actualiza deriva de estrellas, partículas, fugaces y parallax.
3. Limpia el Canvas.
4. Dibuja con composición aditiva (`lighter`).

Las estrellas se generan por área y se reparten en tres capas:

| Capa | Proporción | Radio | Parallax | Halo |
| --- | --- | --- | --- | --- |
| Lejana | 58 % | 0.35–0.8 px | 0.22 | No |
| Intermedia | 30 % | 0.6–1.25 px | 0.55 | No |
| Cercana | 12 % | 1–1.9 px | 1 | Sí |

Los halos se pre-renderizan una vez por color en un canvas auxiliar y se dibujan
con `drawImage`, evitando crear degradados radiales en cada fotograma.

La titilación usa una onda senoidal con fase, velocidad y amplitud propias. Las
estrellas cercanas añaden un halo sutil; las lejanas son pequeñas y discretas.

### Partículas ambientales

Son 14 en escritorio y 7 en móvil. Se mueven lentamente en dirección ascendente y
diagonal, con vaivén horizontal y opacidad baja. Comparten el Canvas de las
estrellas para no crear otro bucle ni otro contexto.

### Estrellas fugaces

Se comprueban dentro del mismo bucle. El intervalo es de 6 a 14 segundos, la
duración de 0.8 a 1.3 segundos y la estela de 130 a 260 px. La trayectoria es
diagonal, con dirección aleatoria, y el degradado va de blanco cálido a rosa y
violeta transparente. `maxConcurrent: 1` garantiza una sola fugaz simultánea.

### Parallax

Se activa solo con puntero fino y hover. La posición del cursor se normaliza y se
interpola de forma exponencial. La capa cercana se desplaza hasta 18 px; las
capas media y lejana, proporcionalmente menos. El contenido no se mueve.

El retorno a cero se activa con `pointerleave`, `pointerout` sin `relatedTarget`
y `blur`. En táctil no se añaden listeners de parallax y no se solicitan permisos
de sensores.

### Movimiento reducido

`useReducedMotion` usa `useSyncExternalStore` sobre
`(prefers-reduced-motion: reduce)`. En ese modo:

- no se inicia el bucle;
- se dibuja un fotograma estático;
- no hay fugaces, deriva, titilación, partículas en movimiento ni parallax;
- las nebulosas no se animan;
- se conserva el fondo estrellado.

El cambio de preferencia en caliente vuelve a montar el efecto y aplica el modo
sin recargar.

### Resize, visibilidad y StrictMode

- `ResizeObserver` sobre el Canvas y `resize` de ventana, ambos coalescidos con
  `requestAnimationFrame`.
- `visibilitychange` detiene el bucle al ocultar y lo reanuda al volver.
- La limpieza cancela `requestAnimationFrame`, desconecta el observador y elimina
  todos los listeners.
- En StrictMode no se observaron bucles duplicados: la medición dio 121
  callbacks de `requestAnimationFrame` en 2 segundos (~60/s), no ~120/s.

---

## 5. Parámetros disponibles para personalización

### JavaScript (`src/utils/universe.js`)

| Parámetro | Valor actual | Efecto |
| --- | --- | --- |
| `canvas.maxDevicePixelRatio` | `2` | Limita la resolución del Canvas |
| `stars.desktopDensity` | `0.00032` | Estrellas por px² en escritorio |
| `stars.mobileDensity` | `0.00028` | Estrellas por px² en móvil |
| `stars.mobileBreakpoint` | `768` | Ancho a partir del cual se considera móvil |
| `stars.minCount` | `70` | Mínimo de estrellas |
| `stars.maxCount` | `520` | Máximo en escritorio |
| `stars.maxMobileCount` | `240` | Máximo en móvil |
| `stars.layers.far.share` | `0.58` | Proporción de estrellas lejanas |
| `stars.layers.mid.share` | `0.3` | Proporción de estrellas intermedias |
| `stars.layers.near.share` | `0.12` | Proporción de estrellas cercanas |
| `stars.layers.*.radius` | según capa | Rango de radios |
| `stars.layers.*.alpha` | según capa | Rango de opacidad base |
| `stars.layers.*.twinkleSpeed` | según capa | Velocidad de titilación (rad/s) |
| `stars.layers.*.twinkleAmplitude` | según capa | Amplitud de titilación |
| `stars.layers.*.driftSpeed` | según capa | Deriva ambiental (px/s) |
| `stars.layers.*.parallax` | `0.22 / 0.55 / 1` | Factor de parallax por capa |
| `stars.layers.*.haloScale` | `0 / 0 / 6.5` | Tamaño relativo del halo |
| `stars.colors` | blanco, violeta, rosa | Colores y pesos relativos |
| `particles.desktopCount` | `14` | Partículas en escritorio |
| `particles.mobileCount` | `7` | Partículas en móvil |
| `particles.radius` | `0.8–2.1` | Radio de partículas |
| `particles.alpha` | `0.06–0.18` | Opacidad de partículas |
| `particles.speed` | `1.5–4.5` | Velocidad de deriva (px/s) |
| `particles.sway` | `5–12` | Amplitud del vaivén (px) |
| `particles.swaySpeed` | `0.12–0.32` | Velocidad del vaivén (rad/s) |
| `parallax.maxOffset` | `18` | Desplazamiento máximo (px) |
| `parallax.smoothing` | `4.5` | Velocidad de interpolación (1/s) |
| `meteor.minDelay` / `maxDelay` | `6` / `14` | Intervalo entre fugaces (s) |
| `meteor.minDuration` / `maxDuration` | `0.8` / `1.3` | Duración visible (s) |
| `meteor.minSpeed` / `maxSpeed` | `380` / `620` | Velocidad (px/s) |
| `meteor.minLength` / `maxLength` | `130` / `260` | Longitud de estela (px) |
| `meteor.width` | `1–2.2` | Grosor de estela (px) |
| `meteor.maxConcurrent` | `1` | Fugaces simultáneas |

### CSS (`src/styles/variables.css`)

| Variable | Valor | Efecto |
| --- | --- | --- |
| `--universe-nebula-opacity` | `0.68` | Opacidad de la nebulosa violeta |
| `--universe-nebula-rose-opacity` | `0.52` | Opacidad de la nebulosa rosa |
| `--universe-nebula-deep-opacity` | `0.58` | Opacidad de la nebulosa profunda |
| `--universe-nebula-duration` | `90s` | Deriva violeta |
| `--universe-nebula-rose-duration` | `120s` | Deriva rosa |
| `--universe-nebula-deep-duration` | `150s` | Deriva profunda |
| `--universe-vignette-opacity` | `0.7` | Intensidad de la viñeta |

---

## 6. Decisiones técnicas

1. **Un único Canvas.** Estrellas, partículas y fugaces comparten contexto y
   bucle para reducir overhead y evitar temporizadores independientes.
2. **Estado fuera de React.** La animación no provoca renders; todo vive en
   variables del efecto.
3. **Halos pre-renderizados.** Se evita crear degradados radiales por estrella en
   cada fotograma.
4. **Tres capas de profundidad.** Permiten parallax, tamaños y velocidades
   distintas con una sola lista de estrellas.
5. **Densidad adaptativa.** La cantidad se calcula por área, con límites y menor
   densidad en móvil.
6. **DPR limitado a 2.** Equilibrio entre nitidez y coste de memoria.
7. **`useSyncExternalStore`.** Es la forma recomendada de suscribirse a una media
   query sin `setState` dentro de un efecto.
8. **`ResizeObserver`.** Corrige cambios de tamaño que no generan `resize` de
   ventana, como la aparición de la barra de desplazamiento.
9. **Movimiento reducido real.** No se limita a bajar la velocidad: se detiene el
   bucle y se dibuja un único fotograma estático.
10. **Sin nuevas dependencias.** Canvas API y CSS cubren todos los requisitos.
11. **Nebulosas en CSS.** Evitan imágenes externas y permiten ajustar opacidad y
    ritmo con variables.
12. **Contenido independiente.** El fondo es decorativo y no altera la jerarquía
    semántica ni los textos existentes.

---

## 7. Comandos ejecutados

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

También se ejecutaron comprobaciones automatizadas con Microsoft Edge headless
y DevTools Protocol:

- emulación de viewports 1440 × 900, 390 × 844 y 320 × 640;
- captura de pantalla en cada viewport;
- medición de `scrollWidth`/`clientWidth`;
- verificación de la posición y tamaño del Canvas;
- lectura de píxeles del Canvas;
- instrumentación de `requestAnimationFrame`, `arc` y `stroke`;
- prueba de parallax con movimiento de cursor;
- espera y captura de una estrella fugaz;
- emulación de `prefers-reduced-motion: reduce`;
- cambio dinámico de la preferencia;
- emulación de pantalla 3x;
- redimensionado sin recargar;
- simulación de `document.hidden` y `visibilitychange`;
- emulación táctil.

---

## 8. Resultados reales de las validaciones

| Validación | Resultado |
| --- | --- |
| `npm.cmd run lint` | ✅ Exit code 0, sin errores ni advertencias |
| `npm.cmd run build` | ✅ Exit code 0, 27 módulos, 256 ms |
| `npm.cmd run dev` | ✅ Vite listo en 258 ms, HTTP 200 |
| Canvas cubre la ventana | ✅ 1440×900, 390×844 y 320×640 |
| Estrellas renderizadas | ✅ 1112 muestras no transparentes de 81 000 en escritorio |
| Nebulosas y legibilidad | ✅ Capturas revisadas; texto legible |
| Estrella fugaz | ✅ Detectada; 12 trazos degradados; captura obtenida |
| Parallax | ✅ Desplazamiento medio de 14.10 px entre cursor izquierdo y derecho |
| Retorno del parallax | ✅ Diferencia de 0.07 px tras salir de la ventana |
| Sin scroll horizontal | ✅ 1440, 390, 320 y 800 px |
| Sin errores de consola | ✅ 0 excepciones, 0 errores de consola, 0 errores de log |
| Movimiento reducido | ✅ `rafCallbacksIn1600ms: 0`, sin fugaces, nebulosas sin animación |
| Cambio dinámico de movimiento | ✅ 61 callbacks/s → 0 → 61 callbacks/s |
| Pausa por visibilidad simulada | ✅ 0 callbacks mientras `document.hidden`; 60 al volver |
| Táctil | ✅ `pointer: fine` falso, `pointer: coarse` verdadero, 5 puntos táctiles |
| DPR 3x | ✅ Canvas 780 px para 390 px CSS (límite 2) |
| Resize a 800×600 | ✅ Canvas 800×600, sin desbordamiento |
| StrictMode / bucles duplicados | ✅ 121 callbacks en 2 s (~60/s), no ~120/s |
| Textos originales | ✅ Título, mensaje y texto secundario intactos |
| Dependencias | ✅ Sin cambios ni instalaciones nuevas |

### Salida del build

```text
dist/index.html                   1.08 kB │ gzip:  0.57 kB
dist/assets/index-BG9Bm9D3.css    6.14 kB │ gzip:  2.21 kB
dist/assets/index-r0g-OiKM.js   228.11 kB │ gzip: 71.78 kB
✓ built in 256ms
```

### Detalle por viewport

| Viewport | Canvas | Arcos por fotograma | Píxeles no transparentes (muestreo) | Scroll horizontal |
| --- | --- | --- | --- | --- |
| 1440 × 900 | 1440 × 900 | 429 | 1112 / 81 000 | No |
| 390 × 844 | 390 × 844 | 99 | 265 / 20 573 | No |
| 320 × 640 | 320 × 640 | 77 | 124 / 12 800 | No |

Los arcos incluyen estrellas y partículas. La reducción en móvil confirma la
adaptación de densidad.

### Capturas

- [Escritorio 1440×900](capturas/etapa-02/desktop-1440x900.png)
- [Móvil 390×844](capturas/etapa-02/movil-390x844.png)
- [Móvil 320×640](capturas/etapa-02/movil-320x640.png)
- [Movimiento reducido](capturas/etapa-02/movimiento-reducido.png)
- [Estrella fugaz](capturas/etapa-02/estrella-fugaz.png)

---

## 9. Errores encontrados y soluciones

### Error 1 — `setState` síncrono dentro de un efecto

- **Descripción:** ESLint reportó `react-hooks/set-state-in-effect` en
  `useReducedMotion.js`.
- **Causa:** la regla desaconseja sincronizar estado de React manualmente dentro
  de un efecto cuando existe una fuente externa observable.
- **Solución:** reescribir el hook con `useSyncExternalStore`.
- **Estado:** resuelto; lint sin errores.

### Error 2 — Canvas desincronizado tras cambios de layout

- **Descripción:** en la prueba de movimiento reducido el Canvas medía 1425 px
  mientras el contenedor medía 1440 px.
- **Causa:** cambios de layout que no disparan `resize` de ventana.
- **Solución:** añadir `ResizeObserver` sobre el Canvas y mantener el listener de
  `resize`, ambos coalescidos con `requestAnimationFrame`.
- **Estado:** resuelto; `backingStoreMatchesCss: true` en todas las pruebas
  posteriores.

No se encontraron otros errores. El detalle está en `docs/ERRORES.md`.

---

## 10. Limitaciones detectadas

- Las pruebas visuales se hicieron con Microsoft Edge headless (Chromium), no en
  dispositivos físicos ni en Safari o Firefox.
- No se ejecutó Lighthouse, axe ni un generador de perfiles de CPU/GPU/memoria.
  No se declaran métricas de rendimiento que no se hayan medido.
- La pausa por visibilidad se validó simulando `document.hidden` y
  `visibilitychange`, no ocultando una pestaña real. La prueba con
  `Page.setWebLifecycleState` reinició el contador y no se usó como evidencia.
- La estrella fugaz se observó y capturó en una aparición real, pero no se midió
  estadísticamente la distribución de intervalos durante periodos largos.
- El máximo de una fugaz simultánea se garantiza por código y configuración; no
  se observó una secuencia prolongada de múltiples apariciones.
- No se probó con lectores de pantalla reales.
- No se probó el parallax con un ratón físico; se validó con eventos de cursor
  emulados por DevTools y midiendo el desplazamiento de los núcleos de estrella.
- No se realizaron commits ni despliegues.

---

## 11. Pruebas manuales recomendadas

1. Ejecutar `npm.cmd run dev` y abrir la URL local.
2. Observar el fondo durante 20–30 segundos: estrellas, titilación suave,
   partículas y al menos una estrella fugaz.
3. Mover el cursor por los bordes y el centro: el fondo debe desplazarse muy
   sutilmente y volver a su sitio al salir de la ventana.
4. Comprobar que el texto sigue siendo legible y que el cursor puede interactuar
   con el contenido (aunque todavía no haya botones).
5. Redimensionar la ventana y comprobar que las estrellas se recalculan y el
   Canvas cubre todo el viewport.
6. Activar “reducir movimiento” en el sistema y recargar: no debe haber
   titilación, deriva, fugaces ni parallax; el fondo debe quedar estático.
7. Cambiar la preferencia de movimiento sin recargar y comprobar que se aplica.
8. Cambiar a una pestaña y volver: la animación debe pausarse y reanudarse.
9. Probar en un teléfono real: sin parallax, con densidad reducida y sin
   desbordamiento horizontal.
10. Revisar la consola del navegador: no debe haber errores.
11. Ejecutar `npm.cmd run lint` y `npm.cmd run build`.
12. Revisar las capturas de `docs/capturas/etapa-02/`.

---

## 12. Tareas pendientes

- **Etapa 3:** pantalla de bienvenida definitiva y transición de entrada.
- **Etapa 4:** narrativa romántica y navegación entre secciones.
- **Etapa 5:** constelación interactiva.
- **Etapa 6:** planetas y sentimientos.
- **Etapa 7:** dedicatoria final y carta interactiva.
- **Etapa 8:** pulido visual, rendimiento y accesibilidad.
- **Etapa 9:** publicación en GitHub Pages.
- Sustituir los textos provisionales de `messages.js` cuando el usuario
  proporcione el contenido final.
- Valorar el autoalojamiento de las fuentes si se quiere evitar Google Fonts.
- Añadir pruebas automatizadas permanentes si el proyecto las requiere.
- Validar en dispositivos físicos, Safari/Firefox y con lector de pantalla.

**No se ha continuado con la etapa 3. Se espera la aprobación del usuario.**
