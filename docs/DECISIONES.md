# Decisiones técnicas y de diseño

## Tecnologías seleccionadas

| Tecnología | Versión | Uso |
| --- | --- | --- |
| React | 19.3.1 | Construcción de la interfaz mediante componentes |
| React DOM | 19.3.1 | Renderizado en el navegador |
| Vite | 8.4.1 | Servidor de desarrollo y compilación |
| JavaScript / JSX | ES2022+ | Lenguaje del proyecto, sin TypeScript |
| CSS tradicional | — | Estilos globales, por sección y nebulosas |
| Canvas API | Nativa | Estrellas, partículas y estrellas fugaces |
| GSAP | 3.15.1 | Animación de entrada, transiciones y narrativa con `ScrollTrigger` |
| ESLint | 10.16.0 | Revisión estática del código |

No se han instalado librerías de interfaz, animación CSS, iconos ni utilidades
adicionales. Las únicas dependencias de ejecución siguen siendo React, React DOM
y GSAP. El fondo espacial usa APIs nativas del navegador.

## Arquitectura

Se mantiene una organización por responsabilidades:

- `src/components/effects/`: efectos visuales del fondo.
  - `UniverseBackground.jsx`: composición general y jerarquía de capas.
  - `NebulaBackground.jsx`: nebulosas CSS.
  - `StarField.jsx`: Canvas de estrellas, partículas y fugaces.
  - `UniverseBackground.css`: estilos y animaciones de las nebulosas.
  - `CelestialIllustration.jsx`: ilustraciones SVG de los capítulos.
  - `CelestialIllustration.css`: animación ambiental y modo reducido.
- `src/hooks/`: hooks reutilizables.
  - `useReducedMotion.js`: preferencia del sistema con `useSyncExternalStore`.
  - `useActiveChapter.js`: capítulo activo con `IntersectionObserver`.
  - `useInViewport.js`: visibilidad de sección para pausar animaciones decorativas.
  - `useConstellation.js`: estrellas seleccionadas, descubiertas y progreso.
- `src/utils/universe.js`: configuración, generación y matemáticas del universo.
- `src/components/layout/`:
  - `JourneyLayout.jsx`: estructura general de la narrativa y navegación.
- `src/components/ui/`: componentes de interfaz reutilizables.
  - `Moon.jsx`: luna creciente decorativa con SVG, halo, órbitas y estrellas.
  - `JourneyButton.jsx`: botón semántico con variante principal y discreta.
  - `ChapterIndicator.jsx`: indicador vertical de capítulos.
  - `ScrollHint.jsx`: pista «Desliza para continuar».
  - `constellation/ConstellationStar.jsx`: botón-estrella con halo y glifo.
  - `constellation/ConstellationMap.jsx`: mapa, aura y disposición de estrellas.
  - `constellation/ConstellationConnections.jsx`: conexiones SVG por estado.
  - `constellation/StarMessage.jsx`: panel de dedicatorias.
  - `constellation/ConstellationProgress.jsx`: progreso de estrellas.
- `src/sections/`: secciones de contenido.
  - `WelcomeSection.jsx`: pantalla de bienvenida definitiva y su entrada GSAP.
  - `NarrativeSection.jsx`: contenedor de capítulos y constelación.
  - `NarrativeChapter.jsx`: capítulo, ilustración y entrada con `ScrollTrigger`.
  - `ConstellationSection.jsx`: capítulo IV, mapa, panel, progreso y finalización.
- `src/data/`: contenido editorial centralizado.
- `src/styles/`: variables, estilos globales y animaciones compartidas.
- `docs/capturas/etapa-02/`: capturas de la validación del universo dinámico.
- `docs/capturas/etapa-03/`: capturas de la validación de la bienvenida.
- `docs/capturas/etapa-04/`: capturas de la validación de la narrativa.
- `docs/capturas/etapa-05/`: capturas de la validación de la constelación.
- `docs/capturas/etapa-06/`: capturas de la validación del sistema planetario.
- `docs/capturas/etapa-07/`: capturas de la validación de la dedicatoria.
- `docs/capturas/etapa-08/`: capturas de la validación del pulido final.

`App.jsx` compone el fondo global y alterna el contenido sin desmontar el fondo:

```text
App
├── UniverseBackground  (fijo, decorativo, z-index 0, siempre montado)
└── .app-shell          (contenido, z-index 1)
    ├── WelcomeSection | JourneyLayout
    │                      ├── ChapterIndicator
    │                      └── NarrativeSection
    │                          ├── NarrativeChapter (I–III)
    │                          └── ConstellationSection (IV)
    │                              ├── ConstellationProgress
    │                              ├── ConstellationMap
    │                              │   ├── ConstellationConnections
    │                              │   └── ConstellationStar × 7
    │                              └── StarMessage
    └── .journey-veil   (velo luminoso de transición)
```

Las carpetas todavía no utilizadas permanecen vacías con un `.gitkeep`.

## Paleta de colores

| Variable | Valor | Uso |
| --- | --- | --- |
| `--color-bg-primary` | `#080B19` | Fondo principal nocturno |
| `--color-bg-secondary` | `#201638` | Profundidad y halos |
| `--color-nebula` | `#8064BC` | Violeta nebulosa |
| `--color-rose` | `#DDA9CF` | Acentos románticos y foco |
| `--color-warm-white` | `#F4EEE8` | Texto principal |

Las estrellas usan blanco cálido, violeta suave y rosa en proporciones
ponderadas. Las nebulosas emplean violetas, azules profundos y rosas apagados con
transparencias. No se introdujeron colores saturados ajenos a la paleta.

## Decisiones de diseño

- Estética de espacio profundo, elegante y silenciosa.
- El fondo acompaña al texto: las zonas centrales se oscurecen ligeramente con un
  velo local para mejorar la legibilidad sin ocultar el universo.
- Composición vertical centrada, tipografía serif para títulos y sans-serif para
  textos secundarios.
- Nebulosas asimétricas, sin formas geométricas evidentes ni imágenes externas.
- Sin corazones, emojis ni elementos infantiles.
- Sin estilos inline.
- Durante la etapa 2 la pantalla de bienvenida no se rediseñó: solo se ajustaron
  el fondo, el velo de legibilidad, el halo y las sombras de texto. La etapa 3
  introduce la composición definitiva descrita más abajo.

## Organización de los mensajes

`src/data/messages.js` exporta `welcome`, `narrative`, `constellation`,
`planets` y `dedication`. La bienvenida consume `welcome` y la narrativa consume
`narrative`, que agrupa los tres capítulos y la transición final. Cada capítulo
incluye `id`, `chapter`, `title`, `message`, `secondary`, `visual`, `indicator` e
`indicatorLabel`. La navegación, la pista y el botón de regreso también están
centralizados.

`constellation` contiene el identificador, el capítulo IV, el título, el preludio
tomado de `narrative.transition.title`, la introducción, el indicador, las
etiquetas accesibles, el texto inicial del panel, el progreso, la finalización,
las siete estrellas y las ocho conexiones. Cada estrella incluye `id`, `title`,
`message`, `x` e `y`; cada conexión es un par de identificadores. Las categorías
de los planetas y la dedicatoria final siguen preparadas y vacías para no
inventar contenido personal.

Los textos originales de la etapa 1 se conservan literalmente; solo se añadieron
las claves nuevas necesarias para cada etapa. La clave `journeyPreview` de la
pantalla provisional se retiró al sustituirla por la narrativa.

## Universo dinámico (etapa 2)

### Composición y capas

El fondo se compone de tres capas visuales:

1. **Nebulosas CSS:** tres elementos absolutos con degradados radiales
   superpuestos, baja opacidad y movimiento muy lento.
2. **Canvas transparente:** estrellas, partículas y estrellas fugaces.
3. **Viñeta CSS:** oscurecimiento suave de bordes y extremos.

El orden del DOM garantiza que las nebulosas queden detrás del Canvas y que la
viñeta quede por encima de las estrellas. El contenido vive en `.app-shell` con
`z-index: 1`, por encima de todo el fondo.

### Canvas y bucle principal

`StarField` crea un único Canvas 2D. Todo el estado de la animación —estrellas,
partículas, fugaces, tiempo, parallax y dimensiones— se guarda en variables
locales del efecto. No se actualiza el estado de React en cada fotograma.

El bucle usa `requestAnimationFrame` y calcula el tiempo transcurrido entre
fotogramas. El delta se limita a 50 ms para evitar saltos tras una pausa. La
lógica se separa en:

- `updateScene(delta)`: deriva de estrellas, partículas, fugaces y suavizado del
  parallax.
- `drawScene()`: limpieza y dibujo con composición aditiva.

No hay temporizadores independientes para las estrellas fugaces: su aparición se
comprueba dentro del mismo bucle.

### Capas de estrellas

Las estrellas se dividen en tres capas con proporciones, tamaños, opacidades,
velocidades de titilación y factores de parallax distintos:

| Capa | Proporción | Radio (px CSS) | Parallax | Halo |
| --- | --- | --- | --- | --- |
| Lejana | 58 % | 0.35–0.8 | 0.22 | No |
| Intermedia | 30 % | 0.6–1.25 | 0.55 | No |
| Cercana | 12 % | 1–1.9 | 1 | Sí, sutil |

La cantidad total se calcula por área y se limita entre 70 y 520 estrellas. En
móvil se usa menor densidad y un máximo de 240.

La titilación es una variación senoidal de opacidad con fase, velocidad y
amplitud propias por estrella. Esto evita que todas parpadeen a la vez.

Los halos de las estrellas cercanas se pre-renderizan una sola vez por color en
un canvas auxiliar de 64 × 64 px. Se dibujan con `drawImage` en lugar de crear un
degradado radial nuevo en cada fotograma.

### Nebulosas

`NebulaBackground` usa tres capas:

- violeta nebulosa;
- rosa romántico;
- azul profundo.

Cada capa combina varios degradados radiales elípticos en posiciones
asimétricas. La opacidad y la duración se controlan con variables CSS. La
animación solo modifica `transform` (`translate3d` y `scale`) con ritmos lentos
de 90, 120 y 150 segundos.

Con `prefers-reduced-motion: reduce`, la animación CSS se desactiva por completo.

### Partículas ambientales

Se generan 14 partículas en escritorio y 7 en móvil. Se mueven lentamente en
dirección predominantemente ascendente y diagonal, con un vaivén horizontal
suave. Su opacidad es baja y usan halos pre-renderizados. El movimiento busca
profundidad, no nieve, lluvia ni confeti.

### Estrellas fugaces

- Intervalo aleatorio de 6 a 14 segundos.
- Máximo una simultánea (`maxConcurrent: 1`).
- Trayectorias diagonales descendentes, con dirección izquierda o derecha.
- Estela con degradado de blanco cálido a rosa y violeta transparente.
- Desvanecimiento progresivo mediante una envolvente senoidal.
- Duración de 0.8 a 1.3 segundos.
- Dibujo dentro del mismo bucle del Canvas.

### Parallax

El parallax se activa solo si el dispositivo declara un puntero fino y hover
(`(pointer: fine) and (hover: hover)`). Los eventos táctiles se ignoran y no se
solicitan permisos de sensores.

La posición del cursor se normaliza a `[-1, 1]`. Cada capa de estrellas aplica un
factor distinto, con un desplazamiento máximo de 18 px para la capa cercana. La
interpolación usa una función exponencial dependiente del delta, de modo que la
respuesta es suave y no brusca.

El retorno a la posición original se activa al salir de la ventana mediante
`pointerleave`, `pointerout` con `relatedTarget` nulo y `blur`. El contenido
principal nunca se desplaza; solo se dibujan las estrellas con un offset.

### Movimiento reducido

`useReducedMotion` usa `useSyncExternalStore` para suscribirse a
`(prefers-reduced-motion: reduce)`. Cuando está activo:

- no se inicia el bucle de `requestAnimationFrame`;
- se dibuja un único fotograma estático;
- no hay estrellas fugaces, deriva, titilación, partículas en movimiento ni
  parallax;
- las nebulosas CSS no se animan;
- se conserva un fondo espacial estático con estrellas y halos.

El cambio de preferencia en caliente reinicia el efecto del Canvas y aplica el
nuevo modo sin recargar la página.

### Rendimiento, resize y ciclo de vida

- `devicePixelRatio` limitado a 2.
- Cantidad de estrellas y partículas adaptada al tamaño y al tipo de pantalla.
- Un único Canvas y un único bucle.
- `ResizeObserver` sobre el Canvas más evento `resize` de ventana con
  `requestAnimationFrame` para evitar múltiples recálculos.
- Pausa del bucle con `visibilitychange` cuando la pestaña no está visible.
- Limpieza de listeners, observador y fotogramas pendientes al desmontar.
- Compatibilidad con React StrictMode: el efecto se monta, se limpia y se vuelve
  a montar sin duplicar bucles.
- Sin actualizaciones de estado de React por fotograma.

### Parámetros configurables

Los parámetros de JavaScript están centralizados en `UNIVERSE_CONFIG`
(`src/utils/universe.js`):

| Grupo | Parámetros principales |
| --- | --- |
| `canvas` | `maxDevicePixelRatio` |
| `stars` | `desktopDensity`, `mobileDensity`, `mobileBreakpoint`, `minCount`, `maxCount`, `maxMobileCount` |
| `stars.layers` | `share`, `radius`, `alpha`, `twinkleSpeed`, `twinkleAmplitude`, `driftSpeed`, `parallax`, `haloScale` |
| `stars.colors` | `rgb`, `weight` |
| `particles` | `desktopCount`, `mobileCount`, `radius`, `alpha`, `speed`, `sway`, `swaySpeed`, `colors` |
| `parallax` | `maxOffset`, `smoothing`, `finePointerQuery` |
| `meteor` | `minDelay`, `maxDelay`, `minDuration`, `maxDuration`, `minSpeed`, `maxSpeed`, `minLength`, `maxLength`, `width`, `maxConcurrent` |

Los parámetros de las nebulosas están en `src/styles/variables.css`:

| Variable | Valor | Efecto |
| --- | --- | --- |
| `--universe-nebula-opacity` | `0.68` | Opacidad de la capa violeta |
| `--universe-nebula-rose-opacity` | `0.52` | Opacidad de la capa rosa |
| `--universe-nebula-deep-opacity` | `0.58` | Opacidad de la capa azul profunda |
| `--universe-nebula-duration` | `90s` | Deriva de la capa violeta |
| `--universe-nebula-rose-duration` | `120s` | Deriva de la capa rosa |
| `--universe-nebula-deep-duration` | `150s` | Deriva de la capa profunda |
| `--universe-vignette-opacity` | `0.7` | Intensidad de la viñeta |

## Pantalla de bienvenida (etapa 3)

### Composición

La bienvenida mantiene una composición vertical centrada, en este orden:

1. Luna creciente decorativa.
2. Encabezado «Una dedicatoria para ti».
3. Título principal «Un pequeño infinito».
4. Separador con rombo central.
5. Mensaje «En un universo tan inmenso, qué bonito fue coincidir contigo.».
6. Botón «Iniciar viaje».
7. Texto secundario «Hay algo que quiero mostrarte...».

El contenido se limita a `46rem` de ancho, usa `clamp()` para tipografía y
espaciado, y se centra con una cuadrícula de altura mínima `100svh`. El velo
local detrás del texto es un degradado radial que mejora la legibilidad sin
ocultar el fondo.

### Luna

`Moon` es un componente reutilizable y puramente decorativo:

- SVG con `viewBox="0 0 240 240"` y una máscara que recorta la fase creciente.
- Degradado radial de blanco cálido a violeta y una sombra lineal suave.
- Halo exterior con dos degradados radiales y respiración lenta.
- Dos órbitas elípticas con rotación de 140 segundos y tres puntos luminosos.
- Dos estrellas de cuatro puntas con titilación asíncrona.
- Flotación de 11 segundos y variación de luminosidad de 10 segundos.
- `aria-hidden="true"`, `pointer-events: none` y sin elementos enfocables.
- Sin filtros de área amplia: solo un `drop-shadow` pequeño en las estrellas.

El tamaño lo define el contenedor de la sección:

| Contexto | Expresión | Rango real |
| --- | --- | --- |
| Escritorio | `clamp(7.5rem, 10.5vw, 10rem)` | 120–160 px |
| Móvil (≤ 480 px) | `clamp(5.3rem, 26vw, 7.5rem)` | 85–120 px |
| Poca altura (≤ 544 px) | `clamp(5.5rem, 22vh, 8rem)` | 88–128 px |

Con `prefers-reduced-motion: reduce` se desactivan la flotación, la respiración,
la rotación orbital, la titilación y el brillo pulsante.

### Botón de viaje

`JourneyButton` es un `<button type="button">` semántico con dos variantes:

- **Principal:** píldora con degradado violeta translúcido, borde rosa/violeta,
  texto cálido en mayúsculas y flecha SVG.
- **Discreta:** fondo más transparente, menor altura y mismo comportamiento,
  usada para «Volver al comienzo».

Incluye hover solo en dispositivos con puntero, estado activo, foco visible con
anillo rosa y estado deshabilitado durante la transición. La altura mínima es de
48 px (44 px en pantallas de poca altura) para mantener un área táctil cómoda.

### Entrada con GSAP

La entrada se resuelve con una única línea temporal de GSAP dentro de
`WelcomeSection`, creada con `useLayoutEffect` y limitada con `gsap.context()` al
elemento de la sección:

| Elemento | Inicio | Duración | Efecto |
| --- | --- | --- | --- |
| Luna | 0 s | 1,1 s | opacidad, escala y desplazamiento |
| Encabezado | 0,45 s | 0,7 s | opacidad y desplazamiento |
| Título | 0,65 s | 1 s | opacidad, desplazamiento y desenfoque ligero |
| Separador | 1,2 s | 0,7 s | opacidad y escala horizontal |
| Mensaje | 1,35 s | 0,9 s | opacidad y desplazamiento |
| Botón | 1,75 s | 0,8 s | opacidad y desplazamiento |
| Texto secundario | 2,05 s | 0,8 s | opacidad y desplazamiento |

La línea temporal termina a los 2,85 segundos. El desenfoque del título se
elimina con `clearProps: 'filter'` al terminar. La limpieza llama a
`context.revert()`, de modo que React StrictMode puede montar, limpiar y volver a
montar el efecto sin duplicar animaciones ni dejar estilos residuales.

Con movimiento reducido no se crea ninguna línea temporal: el contenido queda
visible desde el primer pintado.

### Transición a la narrativa

`App.jsx` mantiene dos estados de pantalla, `welcome` y `journey`, y una
referencia `busyRef` que bloquea activaciones repetidas mientras dura el cambio.
La transición de ida:

1. Desvanece y desplaza ligeramente `.welcome__content`.
2. Escala la luna hasta 1,12.
3. Sube la opacidad del velo luminoso.
4. Cambia el estado al completarse la línea temporal de GSAP.
5. La narrativa entra con una opacidad suave mientras el velo se retira.

La vuelta, disponible desde la transición final, desvanece `.journey`, sube el
velo, restablece el scroll y vuelve a la bienvenida. No se usan temporizadores
independientes ni React Router: la finalización la controla la propia línea
temporal. `UniverseBackground` permanece fuera del cambio condicional, por lo que
el Canvas y las nebulosas no se reinician.

El velo es un elemento fijo con `aria-hidden="true"`, `pointer-events: none` y
degradados radiales cálidos y violetas. Su opacidad la controla GSAP. Las
transiciones anteriores se revierten antes de crear una nueva para no acumular
contextos de GSAP.

### Gestión del foco

Cada pantalla contiene un único `<h1>` con `tabIndex="-1"`. Al cambiar de
pantalla, el título correspondiente recibe el foco con
`focus({ preventScroll: true })` para que los lectores de pantalla anuncien el
nuevo contexto. En la narrativa, navegar desde el indicador o desde la pista
traslada el foco al `h2` del capítulo de destino. Como los encabezados no son
controles interactivos, no dibujan anillo de foco; los botones sí conservan
`:focus-visible`. No hay controles ocultos ni enfocables fuera de pantalla.

### Responsive

La composición se validó con Edge headless en los viewports solicitados y en
móvil horizontal. En todos ellos `scrollWidth` coincide con el ancho del
viewport, no hay desbordamiento horizontal y el contenido cabe sin recortes. Si
la altura fuese aún más reducida, la página permite desplazamiento vertical
natural.

### Rendimiento

- La animación solo modifica `transform`, `opacity` y, de forma breve, `filter`
  en el título.
- Una sola línea temporal de entrada y una sola línea temporal por transición.
- Sin `setInterval` ni esperas artificiales.
- `gsap.context()` se revierte en cada limpieza y la transición se revierte al
  desmontar `App`.
- El fondo no se vuelve a montar: se conserva el mismo Canvas y el mismo bucle.

## Narrativa romántica (etapa 4)

### Composición y contenido

La pantalla posterior a «Iniciar viaje» es una narrativa vertical de tres
capítulos. En la etapa 4 terminaba con una transición provisional; la etapa 5 la
sustituyó por el capítulo IV. Todo el contenido narrativo vive en `narrative`
dentro de `src/data/messages.js`:

1. **Capítulo I — Una bonita coincidencia.** Composición centrada con dos
   estrellas unidas por una trayectoria.
2. **Capítulo II — Una luz diferente.** Texto a la izquierda e ilustración a la
   derecha en escritorio.
3. **Capítulo III — Un pequeño infinito.** Ilustración a la izquierda y texto a
   la derecha en escritorio.
4. **Transición (etapa 4, ya sustituida).** «Hay algo escrito en las estrellas...»,
   «Y cada una guarda algo que quiero decirte.», constelación de estrellas
   dispersas y botón «Volver al comienzo». Su texto principal se conserva como
   preludio del capítulo IV.

En móvil y tableta todos los capítulos se apilan en columna centrada. Cada
sección ocupa como mínimo el alto del viewport (`100svh`) y permite crecer si el
contenido lo necesita, de modo que el scroll vertical siempre es natural.

### Navegación e indicador

`JourneyLayout` contiene el `h1` accesible de la pantalla, el indicador y la
narrativa. La navegación no usa React Router:

- `ChapterIndicator` es un `nav` con cuatro botones nativos y etiquetas
  accesibles completas.
- El capítulo activo se marca con `aria-current="step"` y se distingue por
  tamaño, borde, fondo y brillo.
- `useActiveChapter` observa las secciones con una banda central del viewport
  (`-45%` superior e inferior) y solo actualiza el estado al cruzar un capítulo.
- Al navegar se fija el estado, se enfoca el `h2` de destino con
  `preventScroll` y se desplaza la sección con `scrollIntoView`.
- Con movimiento reducido, el desplazamiento programático es inmediato.

El indicador se sitúa antes de los capítulos en el DOM para que el teclado lo
alcance primero. En escritorio los botones miden 44 px. Hasta la etapa 7 se
compactaban a 32 px por debajo de 900 px; la etapa 8 mantiene el mínimo de 44 px
en todos los tamaños para cumplir el área táctil recomendada.

`ScrollHint` aparece solo mientras el capítulo I está activo. Se desvanece y
deshabilita al avanzar, conserva su espacio y, al pulsarla, desplaza realmente al
capítulo II.

### Ilustraciones

`CelestialIllustration` contiene cuatro variantes SVG generadas en el navegador.
Las tres primeras siguen en uso; la cuarta quedó disponible tras sustituir la
transición por la constelación:

| Variante | Capítulo | Elementos |
| --- | --- | --- |
| `coincidence` | I | Dos estrellas, trayectoria curva y halo |
| `light` | II | Estrella central, núcleo degradado y órbitas |
| `infinity` | III | Órbitas elípticas cruzadas y estrella |
| `constellation` | Transición de la etapa 4 | Cinco estrellas dispersas y partículas |

Cada instancia usa `useId()` para generar identificadores únicos de degradados.
Todas están ocultas a lectores de pantalla, no capturan interacciones y no usan
imágenes externas, Canvas ni WebGL. Los tamaños se adaptan con `clamp()` y con
reglas específicas para móvil y poca altura.

### Animaciones con ScrollTrigger

`NarrativeSection` registra `ScrollTrigger` una sola vez. Cada
`NarrativeChapter` crea un `gsap.context()` con una línea temporal y un trigger
`once: true` que se activa al entrar en el viewport (`top 82%`):

- Ilustración: opacidad, desplazamiento y escala.
- Textos: opacidad y desplazamiento escalonado.
- Trayectoria del capítulo I: dibujo con `strokeDashoffset`.

La limpieza ejecuta `context.revert()`. Se refresca `ScrollTrigger` tras el primer
fotograma y la carga de fuentes, con protección ante desmontajes. El doble montaje
de StrictMode no duplica triggers ni animaciones.

### Iluminación local

Cada capítulo pinta un degradado radial en su `::before`:

- violeta tenue en el capítulo I;
- rosa cálido en el capítulo II;
- violeta profundo en el capítulo III;
- oscuridad con un punto de luz en la antigua transición, hoy sustituida por la
  iluminación propia de la constelación.

No se crea ningún Canvas por capítulo ni se reinicia el fondo. El único Canvas
sigue siendo el de `UniverseBackground`.

### Responsive

- **Escritorio (≥ 900 px):** capítulo I centrado; capítulos II y III
  asimétricos; la constelación usa mapa y panel en dos columnas.
- **Móvil y tableta (< 900 px):** columna vertical.
- El `padding-right` de cada capítulo reserva espacio para el indicador fijo.
- Se validaron 1440 × 900, 1366 × 768, 768 × 1024, 390 × 844, 320 × 640 y
  844 × 390 sin scroll horizontal ni solapamientos entre contenido e indicador.

### Movimiento reducido

Con `prefers-reduced-motion: reduce`:

- no se crean líneas temporales ni `ScrollTrigger`;
- los textos y las ilustraciones aparecen visibles desde el primer pintado;
- las animaciones CSS de las ilustraciones quedan en `none`;
- el indicador y la pista navegan de inmediato;
- el inicio y el regreso no aplican transiciones prolongadas.

### Accesibilidad

- Un único `h1` narrativo oculto visualmente con `.sr-only`.
- Un `h2` por capítulo y por la constelación, con `section` y `aria-labelledby`.
- Foco gestionado al iniciar, navegar y volver.
- Botones HTML nativos, etiquetas accesibles y foco visible en controles.
- Ilustraciones, fondo y pista oculta fuera del árbol accesible.
- La pista deshabilitada no recibe foco.

### Rendimiento

- Sin dependencias nuevas y sin Canvas adicional.
- Como máximo cuatro `ScrollTrigger` simultáneos, eliminados al desmontar.
- `IntersectionObserver` en lugar de cálculos por fotograma.
- Animaciones sobre `transform`, `opacity` y trazos SVG.
- Las transiciones anteriores se revierten antes de crear una nueva.
- Repetir el viaje no acumula triggers, Canvas ni animaciones.

## Constelación interactiva (etapa 5)

### Composición y contenido

La transición provisional de la etapa 4 se sustituye por un cuarto destino real:
«Capítulo IV — Tu constelación». La sección conserva el preludio «Hay algo
escrito en las estrellas...» como entrada natural, muestra el título, la
introducción «Cada estrella guarda algo que quiero decirte.», el progreso, el
mapa de siete estrellas, el panel de dedicatorias, la finalización y el botón
«Volver al comienzo».

Todo el contenido vive en `constellation` dentro de `src/data/messages.js`:

| Elemento | Contenido |
| --- | --- |
| Capítulo | `Capítulo IV` |
| Título | `Tu constelación` |
| Introducción | `Cada estrella guarda algo que quiero decirte.` |
| Panel inicial | `Selecciona una estrella para descubrir su mensaje.` |
| Progreso | `0 de 7 estrellas descubiertas` |
| Finalización | `Ahora todas brillan.` / `Y aun así, ninguna ilumina mi universo de la misma manera que tú.` |

Las siete dedicatorias y sus títulos también están centralizados. El componente
no duplica ningún texto en JSX.

### Modelo de estado

`useConstellation` mantiene dos estados: el identificador seleccionado y un
`Set` de identificadores descubiertos. El número de descubiertas y la
finalización se derivan del tamaño del conjunto. Seleccionar una estrella ya
descubierta actualiza la selección y el panel, pero no incrementa el progreso.

El estado vive en `ConstellationSection`, que permanece montada mientras el
visitante recorre los capítulos. Al volver a la bienvenida, `JourneyLayout` se
desmonta y el estado se reinicia; no se usa `localStorage` ni `sessionStorage`.

### Mapa, estrellas y conexiones

- Las coordenadas de las siete estrellas son porcentajes dentro del mapa.
- Las estrellas son botones HTML nativos de 44 × 44 px, posicionados con
  `left`, `top` y `translate(-50%, -50%)`.
- El SVG de conexiones ocupa todo el mapa y usa las mismas coordenadas
  porcentuales, de modo que las líneas siempre unen los centros.
- Hay ocho conexiones: el perímetro 1–2–3–4–5–6–7–1 y la diagonal 3–6.
- Cada conexión tiene una línea base tenue y otra luminosa. La luminosa pasa de
  inactiva a parcial cuando una de sus estrellas está descubierta y a completa
  cuando lo están las dos.
- Al completar las siete, el mapa recibe `constellation-map--complete`, todas
  las conexiones quedan encendidas y el aura celebra una sola vez.

### Panel, progreso y finalización

`StarMessage` reserva una altura mínima para que el cambio de dedicatoria no
mueva el mapa. `ConstellationProgress` muestra siete marcas y un
`role="progressbar"` con `aria-valuemin`, `aria-valuemax`, `aria-valuenow` y
`aria-valuetext`.

La finalización se renderiza una sola vez al alcanzar las siete estrellas, con
`role="status"`. La animación de celebración es CSS y se ejecuta una única vez
por recorrido; seleccionar de nuevo una estrella no la reinicia.

### Navegación y foco

`ChapterIndicator` incorpora el cuarto destino con el glifo `IV` y la etiqueta
«Capítulo IV: Tu constelación». `useActiveChapter` observa también
`#constelacion`. Al navegar desde el indicador se fija el capítulo activo, se
enfoca el `h2` de destino y se desplaza la sección. El estado de las estrellas se
conserva durante esos desplazamientos.

### Animaciones

- La entrada de la sección usa una única línea temporal de GSAP con
  `ScrollTrigger`, `once: true` y `gsap.context()`.
- Las estrellas pendientes titilan con CSS; las descubiertas tienen una
  transición de halo y anillo.
- Las conexiones luminosas transicionan su opacidad.
- La finalización y el aura usan animaciones CSS de una sola ejecución.
- Con `prefers-reduced-motion: reduce` no se crean animaciones de entrada, no hay
  titilación, desplazamientos ni escalados; los mensajes y las conexiones
  cambian de inmediato y toda la funcionalidad sigue disponible.

### Accesibilidad

- Siete botones nativos con nombre accesible «Estrella N: título. Estado.».
- `aria-current="true"` en la estrella seleccionada.
- El mapa es un `group` con la etiqueta «Mapa de la constelación».
- El progreso usa `role="progressbar"` y texto visible.
- Una única región `aria-live="polite"` anuncia la dedicatoria y el progreso.
- La finalización usa `role="status"` y se anuncia una sola vez.
- Foco visible en las estrellas, orden de tabulación 1 → 7 → «Volver al
  comienzo» y sin controles fuera de pantalla.
- No hay imágenes externas, emojis, corazones ni modales.

### Responsive

- **Escritorio (≥ 900 px):** mapa a la izquierda y panel a la derecha; el mapa se
  limita a `38rem` y usa una proporción 1.35.
- **Tableta y móvil (< 900 px):** columna centrada con el mapa y el panel
  apilados.
- **Móvil estrecho (≤ 480 px):** proporción 1.15 y tipografía compacta.
- **Horizontal de poca altura (≥ 768 px y ≤ 544 px de alto):** dos columnas para
  aprovechar el ancho.
- El `padding-right` reserva espacio para el indicador fijo en todos los casos.

Se validaron 1440 × 900, 1366 × 768, 768 × 1024, 390 × 844, 320 × 640 y
844 × 390 sin scroll horizontal, sin solapamientos entre contenido e indicador y
sin solapamientos internos. En 1440 × 900 la sección mide exactamente 900 px; en
390 × 844 mide 844 px.

### Rendimiento y ciclo de vida

- Sin dependencias nuevas y sin Canvas adicional: el único Canvas sigue siendo el
  del fondo.
- Un único `ScrollTrigger` para la entrada de la constelación, eliminado al
  desmontar.
- El estado se actualiza solo al seleccionar una estrella, nunca por fotograma.
- Las animaciones usan `opacity`, `scale`, `transform` y trazos SVG.
- `gsap.context()` se revierte en la limpieza y StrictMode no duplica triggers.
- Repetir el viaje reinicia el estado y no acumula Canvas, triggers ni
  animaciones.

## Sistema planetario (etapa 6)

### Composición y contenido

La constelación deja de ser el último destino y da paso al capítulo V, «Mi
pequeño universo». La sección conserva el cierre de la etapa 5 y añade:

- El epígrafe «Capítulo V».
- El título «Mi pequeño universo».
- La introducción «Si los sentimientos fueran planetas, así se vería mi
  universo.».
- Un sistema orbital decorativo con cinco planetas seleccionables.
- Una representación ampliada del planeta activo.
- Un panel con el nombre, la dedicatoria y la posición «1 / 5».
- Los controles «Anterior» y «Siguiente».
- Una transición final discreta con «Más allá de las estrellas...» y «Hay algo
  que todavía quiero decirte.».
- El botón «Volver al comienzo» al final del contenido.

Todo el contenido visible vive en `planets` dentro de `src/data/messages.js`. Los
cinco sentimientos son:

| Identificador | Nombre | Dedicatoria |
| --- | --- | --- |
| `affection` | Cariño | Hay pequeños detalles que, sin darte cuenta, hacen más bonito mi mundo. |
| `admiration` | Admiración | Hay algo maravilloso en tu manera de ser, incluso cuando tú no consigues verlo. |
| `peace` | Tranquilidad | Hay compañías que se sienten como un pequeño refugio en medio del ruido. |
| `hope` | Ilusión | Qué bonito pensar en todos esos momentos que todavía están por llegar. |
| `mystery` | Lo inexplicable | Hay cosas que ni siquiera todas las palabras del universo podrían explicar. |

### Separación entre contenido y arte

`src/data/planets.js` contiene solo la configuración visual: colores, variante de
textura, anillos y posición porcentual dentro del sistema. Los textos y las
etiquetas accesibles permanecen en `messages.js`. Esta separación permite editar
la dedicatoria sin tocar el SVG y ajustar el arte sin duplicar contenido.

Cada planeta conserva su pareja cromática principal:

| Planeta | Color medio | Color profundo |
| --- | --- | --- |
| Cariño | `#e5a2bb` | `#71334f` |
| Admiración | `#b99ae9` | `#503577` |
| Tranquilidad | `#91c9e7` | `#29446f` |
| Ilusión | `#f3ce94` | `#925943` |
| Lo inexplicable | `#d7a3ef` | `#44315e` |

Los degradados añaden un tono claro y una sombra para dar volumen, pero el color
medio y el profundo son exactamente los solicitados.

### Arte planetario

- Cada planeta se dibuja con SVG y CSS, sin imágenes externas, Canvas ni WebGL.
- La esfera usa un degradado radial con foco arriba a la izquierda y una sombra
  radial en el lado opuesto.
- Las texturas se recortan con `clipPath` para que nunca sobresalgan del círculo.
- Cada variante tiene una textura propia: bandas suaves en Cariño, líneas y
  partículas en Admiración, flujo ondulado en Tranquilidad, nubes cálidas en
  Ilusión y nebulosas internas en Lo inexplicable.
- Admiración incorpora dos grupos de anillos: el posterior se dibuja antes de la
  esfera y el frontal se recorta con un `clipPath` para pasar por delante. Así se
  obtiene profundidad real y no un simple óvalo superpuesto.
- `useId` genera prefijos únicos para degradados y recortes. Los identificadores
  se limpian de caracteres no válidos y se comprobó que no hay IDs duplicados.
- El halo es una capa CSS con `color-mix`, oculta a lectores de pantalla y sin
  captura de punteros.

### Sistema orbital y selectores

- El sistema es un contenedor con proporción estable y tres órbitas elípticas
  decorativas.
- Las órbitas giran lentamente (64 s, 48 s y 38 s) y llevan un punto luminoso.
- Los cinco planetas seleccionables no orbitan: mantienen posiciones porcentuales
  fijas para que el clic y el toque sean predecibles.
- Cada selector es un `<button type="button">` nativo. En escritorio mide 48 × 48
  px; en móvil, 44 × 44 px.
- El planeta activo se distingue por anillo, halo y nombre más luminoso. El estado
  se expone con `aria-pressed`.
- El nombre visible se oculta a lectores de pantalla porque el nombre accesible del
  botón ya incluye el planeta y su posición.

### Panel y controles

`PlanetMessage` reserva una altura mínima para que el cambio de dedicatoria no
desplace el sistema. El panel muestra «Sentimiento N de 5», el nombre, la
dedicatoria y la posición «N / 5». Los controles son botones nativos con nombre
accesible «Planeta anterior» y «Planeta siguiente».

La navegación es circular: desde el último planeta, «Siguiente» vuelve al primero;
desde el primero, «Anterior» va al último. Repetir el planeta activo no cambia el
identificador, no remonta el mensaje y no reinicia sus animaciones.

### Estado y reinicio

`usePlanetarySystem` guarda únicamente el identificador seleccionado. El planeta,
la posición y el mensaje se derivan de la lista. Cariño es el primer elemento y,
por tanto, el estado inicial.

El estado vive en `PlanetarySection`, que permanece montada mientras el visitante
recorre los capítulos. Al volver a la bienvenida, `JourneyLayout` se desmonta y el
estado desaparece; al iniciar otro viaje, Cariño vuelve a ser el planeta activo.
No se usa `localStorage`, `sessionStorage` ni ninguna otra persistencia.

### Ambientación local

La sección define `--planet-accent`, `--planet-accent-light` y
`--planet-accent-deep` a partir del planeta activo. Dos capas con máscaras
radiales tiñen suavemente el fondo de la sección y transicionan su color en
620 ms. La paleta global, el Canvas y los capítulos I–IV no cambian: las variables
se aplican solo dentro de `#planetas`.

### Transición final

Después del panel se muestra una transición discreta:

- «Más allá de las estrellas...»
- «Hay algo que todavía quiero decirte.»
- «Volver al comienzo»

La etapa 7 sustituyó este bloque por el capítulo VI real. El cierre provisional
ya no se renderiza y su botón de regreso desapareció; «Volver al comienzo» vive
ahora dentro de la dedicatoria, antes de abrir la carta. No quedan botones sin
función ni secciones redundantes.

### Animaciones y movimiento reducido

- La entrada de la sección usa una única línea temporal de GSAP con
  `ScrollTrigger`, `once: true` y `gsap.context()`.
- El planeta ampliado entra con una animación de 560 ms y flota suavemente.
- El halo respira en 8 s; las órbitas giran entre 38 s y 64 s.
- El mensaje entra con 420 ms y la ambientación transiciona en 620 ms.
- Las animaciones continuas se pausan cuando la sección sale del viewport.
- Con `prefers-reduced-motion: reduce` no se crea la entrada de GSAP, las órbitas,
  la flotación, el halo y el mensaje quedan sin animación, las transiciones son
  instantáneas y no hay escalados ni desplazamientos. La selección, la navegación
  y el reinicio siguen funcionando.

### Accesibilidad

- Cinco botones nativos con nombre «Planeta. Planeta N de 5».
- `aria-pressed` en el planeta activo.
- Grupos con etiqueta «Sistema planetario de los sentimientos» y «Selecciona un
  planeta».
- Una única región `aria-live="polite"` anuncia el nombre y la dedicatoria.
- Controles «Anterior» y «Siguiente» con nombres accesibles completos.
- Foco visible de 2 px con el color de foco global.
- Orden de tabulación: cinco planetas → «Anterior» → «Siguiente» → «Volver al
  comienzo».
- `Tab`, `Shift+Tab`, `Enter` y espacio funcionan.
- Halos, órbitas, puntos, texturas y SVG están ocultos a lectores de pantalla.
- No hay contador de descubrimientos, recompensas ni celebración final.

### Responsive

- **Escritorio (≥ 900 px):** sistema a la izquierda y panel a la derecha.
- **Tableta y móvil (< 900 px):** columna centrada; el sistema, la vista ampliada
  y el panel se apilan.
- **Móvil estrecho (≤ 480 px):** se recupera el margen derecho amplio para que el
  indicador fijo no se superponga al sistema.
- **Horizontal de poca altura (≥ 768 px y ≤ 544 px de alto):** dos columnas
  compactas.

La vista ampliada mide 240 px en escritorio, 176 px en tableta y móvil, y 128 px
en horizontal de poca altura, dentro de los rangos solicitados.

Se validaron 1440 × 900, 1366 × 768, 768 × 1024, 390 × 844, 320 × 640 y
844 × 390 sin scroll horizontal, sin solapamientos internos y sin solapamientos
con el indicador. La sección puede superar la altura del viewport y desplazarse
verticalmente de forma natural; el contenido nunca se recorta horizontalmente.

### Rendimiento y ciclo de vida

- Sin dependencias nuevas y sin Canvas adicional: el único Canvas sigue siendo el
  del fondo.
- Un único `ScrollTrigger` para la entrada de la sección, revertido al desmontar.
- El estado se actualiza solo al seleccionar o navegar, nunca por fotograma.
- Las animaciones usan `opacity`, `transform`, `scale`, `background-color` y
  trazos SVG.
- `IntersectionObserver` pausa las animaciones continuas fuera del viewport.
- Repetir el viaje deja 0 triggers al volver a la bienvenida y 1 al regresar a los
  planetas, sin acumulación.
- El Canvas conserva la misma instancia durante toda la sesión.

## Dedicatoria final (etapa 7)

### Composición y contenido

La etapa 7 sustituye la transición provisional de la etapa 6 por el capítulo VI,
«Más allá de las estrellas». La sección conserva la ambientación del sistema
planetario y añade:

- El epígrafe «Capítulo VI».
- Una estrella decorativa de acompañamiento.
- El título «Más allá de las estrellas».
- La introducción «Hemos recorrido un pequeño universo, pero todavía hay algo que
  quiero decirte.».
- El mensaje «Un pequeño mensaje reservado para ti.».
- El sobre celestial con el botón «Abrir carta».
- La carta completa y la escena de cierre.

Todo el contenido visible vive en `dedication` dentro de
`src/data/messages.js`. La carta conserva literalmente el saludo «Para ti...»,
los cinco párrafos, «Gracias por ser tú.» y «Con cariño, para ti.». La escena
final usa «Entre infinitas posibilidades...», «Qué bonito fue coincidir
contigo.», «Este pequeño universo siempre tendrá un lugar para ti.» y «Hecho
especialmente para ti.». No se modificó ningún mensaje de las etapas 1–6.

### Sobre celestial

`CelestialEnvelope` es un único `<button type="button">`. Todo el objeto se
activa con clic, toque, `Enter` o espacio, y el foco visible rodea la composición
completa. Las capas internas son `span` decorativos con `aria-hidden="true"` y
sin elementos enfocables.

El sobre se dibuja solo con HTML, CSS y SVG:

- Sombra elíptica, cuerpo posterior y carta asomada con dos líneas.
- Cuerpo frontal, solapas laterales y solapa inferior con `clip-path`.
- Solapa superior con perspectiva 3D, bisagra en el borde superior y sombra
  propia.
- Sello celestial con aro dorado, cuerpo violeta, aro punteado, estrella de
  cuatro puntas y tres puntos luminosos.
- Aura ambiental con respiración lenta y destello radial para la apertura.

El tamaño se adapta sin imágenes externas:

| Contexto | Ancho | Tamaño real medido |
| --- | --- | --- |
| Escritorio | `min(100%, 21rem)` | 336 px |
| Móvil y tableta (≤ 30 rem) | `min(100%, 16rem)` | 256 px en 390 px; 232 px en 320 px por el margen de la sección |
| Horizontal de poca altura (≥ 48 rem de ancho y ≤ 34 rem de alto) | `min(100%, 14rem)` | 224 px |

La altura del objeto se deriva de una proporción 1.42, dentro del rango
solicitado de 280–360 px en escritorio y 200–260 px en móvil. El botón «Abrir
carta» mide al menos 44 px de alto y mantiene el área táctil mínima.

### Secuencia de apertura

La apertura solo se inicia con una acción explícita. `useDedication` mantiene el
estado `closed`, `opening` o `opened` y una referencia con el estado actual. La
guarda por referencia impide que dos activaciones consecutivas —antes de que
React vuelva a renderizar— abran la carta dos veces. Mientras dura la secuencia,
el botón queda deshabilitado y el escenario expone `aria-busy="true"`.

La línea temporal de GSAP dura 2,5 segundos aproximadamente (2.527 ms medidos) y
encadena:

| Elemento | Inicio | Duración | Efecto |
| --- | --- | --- | --- |
| Destello | 0 s | 0,2 s | opacidad de 0 a 1 |
| Destello de salida | 0,2 s | 0,6 s | opacidad de 1 a 0 |
| Aura | 0 s | 0,7 s | opacidad y escala 1,1 |
| Sello | 0,08 s | 0,45 s | opacidad, escala y rotación |
| Botón «Abrir carta» | 0 s | 0,35 s | opacidad y desplazamiento |
| Mensaje reservado | 0 s | 0,3 s | opacidad de 1 a 0 |
| Sobre | 0,2 s | 0,6 s | desplazamiento vertical de 50 px |
| Solapa superior | 0,3 s | 0,9 s | `rotateX(-168deg)` |
| Carta asomada | 0,55 s | 0,85 s | desplazamiento y opacidad |
| Objeto | 0,35 s | 0,8 s | escala 1,03 |
| Salida del sobre | 1,65 s | 0,85 s | desplazamiento y opacidad |

Al completarse, `reveal()` fija el estado `opened`: el sobre se desmonta, la
carta pasa a ocupar su lugar en el flujo y el foco se traslada al `h3`
`carta-title` con `preventScroll: true`. No se usa efecto de máquina de escribir
ni se bloquea el scroll. La limpieza ejecuta `context.revert()`, de modo que
StrictMode puede montar, limpiar y volver a montar sin duplicar animaciones.

Si `prefers-reduced-motion` está activo al pulsar, `open()` y `reveal()` se
ejecutan en el mismo evento: la carta aparece de inmediato, sin destello, sello,
solapa, desplazamientos ni halo animado. Si la preferencia cambia durante la
apertura, el efecto se revierte y `reveal()` completa el estado final.

### Carta

`LoveLetter` es un `<article>` con `aria-labelledby="carta-title"`:

- Encabezado con ornamento decorativo y saludo «Para ti...».
- Cinco párrafos en `<p>` independientes.
- Pie con la despedida y la firma.
- Sin modal, sin `dialog`, sin scroll interno y sin altura fija.
- Texto seleccionable y copiable.
- Decoración oculta a lectores de pantalla.
- Ancho máximo de 44 rem; 704 px en escritorio, 644 px en tableta, 295 px en
  390 × 844 y 232 px en 320 × 640.

La carta admite contenido más largo: una prueba con un párrafo adicional pasó de
796 a 1.036 px de alto sin recortes. Al cambiar la altura se refresca
`ScrollTrigger` en el siguiente fotograma para que los límites de la sección
sigan siendo correctos.

### Escena final

`FinalCelestialScene` se renderiza solo cuando la carta está abierta. Incluye una
luna creciente, dos estrellas de cuatro puntas, una trayectoria punteada, dos
órbitas elípticas, un halo central y cinco partículas discretas. El SVG usa
`useId()` para generar identificadores únicos de degradados y máscaras, y queda
oculto a lectores de pantalla.

Debajo se muestran el título, el mensaje principal, el mensaje secundario y la
firma, seguidos del botón «Volver a vivir este viaje». La ilustración respira y
flota lentamente; con movimiento reducido queda completamente estática.

### Estado, conservación y reinicio

El estado de la carta vive en `DedicationSection`, que permanece montada durante
todo el recorrido. Al navegar a otro capítulo y volver, la carta sigue abierta,
el sobre no reaparece y la apertura no se reproduce de nuevo. No se usa
`localStorage`, `sessionStorage` ni ninguna otra persistencia.

El reinicio reutiliza `App.handleRestart`:

1. Desvanece la pantalla de viaje y sube el velo luminoso.
2. Desmonta `JourneyLayout`, con lo que la constelación, los planetas y la carta
   vuelven a su estado inicial.
3. Restablece el scroll al principio.
4. Muestra de nuevo la bienvenida.
5. Conserva `UniverseBackground` montado y el mismo Canvas.

No se llama a `window.location.reload()` ni se recrea el fondo. «Volver al
comienzo» permite regresar antes de abrir la carta, sin dejar controles sin
función.

### Integración con las etapas anteriores

- La sección se renderiza después de `PlanetarySection` dentro de
  `NarrativeSection`; el orden es I → II → III → constelación → planetas →
  dedicatoria.
- `JourneyLayout` incorpora `dedication` como sexto destino; el indicador muestra
  «VI» con la etiqueta «Capítulo VI: Más allá de las estrellas».
- `useActiveChapter` observa también `#dedicatoria` y actualiza el indicador.
- La transición provisional de la etapa 6 se retiró de `PlanetarySection`; no se
  duplica el cierre ni queda un botón sin función.
- No se exige descubrir estrellas ni seleccionar planetas para abrir la carta.
- La selección de planetas y el progreso de la constelación se conservan al ir y
  volver entre capítulos.

### Accesibilidad

- Un `<button>` nativo para el sobre, con nombre accesible «Abrir carta» y
  «Abriendo la carta...» durante la secuencia.
- `Tab` y `Shift+Tab` alcanzan el sobre y el botón de regreso; `Enter` y espacio
  abren la carta.
- Foco visible de 2 px con el color de foco global.
- Jerarquía: `h1` de la pantalla, `h2` del capítulo VI y `h3` de la carta.
- El `h3` recibe el foco al abrir para anunciar el contenido nuevo.
- La carta está en el flujo natural, sin trampa de foco ni controles invisibles.
- El escenario usa `aria-busy` durante la apertura.
- Decoración, sobre, sello, carta asomada y escena final están ocultos a lectores
  de pantalla.
- Los textos de la carta son seleccionables y copiables.
- Contraste de texto cálido sobre papel claro y de controles sobre el fondo
  oscuro.

### Movimiento reducido

Con `prefers-reduced-motion: reduce`:

- no hay flotación del sobre, respiración del aura, latido del sello, órbitas,
  estrellas animadas ni partículas en movimiento;
- la carta se abre de inmediato, sin línea temporal de GSAP;
- la escena final aparece sin animaciones prolongadas;
- el reinicio y la navegación siguen funcionando;
- las transiciones CSS del sobre y del botón quedan en `none`.

La auditoría final midió cero animaciones en ejecución antes y después de abrir
la carta.

### Responsive

| Viewport | Sobre | Carta | Scroll horizontal | Recortes |
| --- | --- | --- | --- | --- |
| 1440 × 900 | 336 px | 704 px | No | 0 |
| 1366 × 768 | 336 px | 704 px | No | 0 |
| 768 × 1024 | 336 px | 644 px | No | 0 |
| 390 × 844 | 256 px | 295 px | No | 0 |
| 320 × 640 | 232 px | 232 px | No | 0 |
| 844 × 390 | 224 px | 704 px | No | 0 |

En 320 px se recupera el margen derecho amplio para que el indicador fijo no se
superponga a la carta. En horizontal de poca altura se reduce el sobre y el
espaciado vertical, y la página permite desplazamiento vertical natural. Ningún
control baja de 44 × 44 px.

### Rendimiento y ciclo de vida

- Sin dependencias nuevas y sin Canvas adicional: el único Canvas sigue siendo el
  del fondo.
- Una línea temporal de entrada por recorrido y una de apertura, revertidas con
  `gsap.context()`.
- Un único `ScrollTrigger` para la entrada de la sección, refrescado al cambiar
  el estado de la carta y eliminado al desmontar.
- Las animaciones usan `opacity`, `transform`, `scale` y rotación 3D.
- Las animaciones continuas se pausan cuando la sección sale del viewport.
- El estado se actualiza solo al abrir o cerrar la carta, nunca por fotograma.
- Repetir el viaje deja el estado en `closed` y no acumula triggers, Canvas ni
  animaciones.

## Pulido visual y optimización (etapa 8)

### Alcance

La etapa 8 revisa la aplicación completa sin cambiar su contenido ni su orden. El
objetivo es corregir problemas reales de accesibilidad, contraste, responsive y
trabajo innecesario. No se añaden secciones, dependencias, Canvas, WebGL ni
imágenes externas. Los textos de las etapas 1–7 y la identidad violeta, rosada y
dorada se conservan.

### Escala tipográfica compartida

Los títulos e introducciones de los capítulos, la constelación, los planetas y la
dedicatoria usaban valores `clamp()` ligeramente distintos. Se centralizaron en
`src/styles/variables.css`:

| Token | Valor |
| --- | --- |
| `--font-size-section-title` | `clamp(2.5rem, 5.2vw, 4.6rem)` |
| `--font-size-section-title-mobile` | `clamp(2.2rem, 9.5vw, 3rem)` |
| `--font-size-section-intro` | `clamp(1.08rem, 1.9vw, 1.4rem)` |
| `--font-size-section-intro-mobile` | `clamp(1.02rem, 4.5vw, 1.2rem)` |

Se mantienen la serif para títulos, la sans para textos secundarios y la cursiva
para las introducciones. La unificación no altera la jerarquía ni el carácter de
cada sección.

### Color y contraste

- `--color-text-body` se añade con opacidad 0,86 para los párrafos principales.
- `--color-text-muted` sube de 0,72 a 0,76 y `--color-text-subtle` de 0,5 a 0,6.
- El indicador inactivo pasa de opacidad 0,48 a 0,62 y usa el color muted.
- `color-scheme: dark` se declara en `:root` y con una meta en `index.html` para
  que la barra de desplazamiento y los controles nativos sigan la paleta oscura.

### Navegación táctil

En `max-width: 56.25rem`, los botones del indicador miden 44 × 44 px, con 0,25 rem
de separación y un margen derecho de 0,5 rem. El glifo sigue siendo pequeño. Las
secciones reservan `--page-gutter + 2.75rem` a la derecha para que el indicador no
tape contenido. La pista «Desliza para continuar» mantiene una altura mínima de
44 px y `touch-action: manipulation`. El indicador usa `touch-action:
manipulation` para evitar retrasos de doble toque.

### Visibilidad y pausa

`src/hooks/useInViewport.js` centraliza la observación de visibilidad:

```js
const observer = new IntersectionObserver(
  ([entry]) =>
    setIsInViewport(entry.isIntersecting && entry.intersectionRatio > 0),
  { threshold, rootMargin: '-1px 0px -1px 0px' },
)
```

Chrome considera «intersectando» una sección que solo toca el borde del viewport,
con proporción 0. El margen negativo y la proporción mayor que cero exigen un
solapamiento real. El hook solo cambia un booleano al cruzar el umbral, no genera
trabajo por fotograma y se desconecta al desmontar.

Se aplica a los capítulos, la constelación, los planetas y la dedicatoria. Cada
sección recibe una clase `--visible` y las animaciones decorativas usan
`animation-play-state: paused` cuando no está visible. El estado, el progreso, las
conexiones y la accesibilidad no se modifican.

### Canvas y listeners

`StarField.resize()` compara ancho, alto y DPR antes de reinicializar. Si no
cambian, conserva estrellas, partículas y meteoros. Esto evita perder posiciones
cuando el navegador notifica un `resize` sin cambio real, por ejemplo al mostrar u
ocultar su barra. Los listeners de `resize`, `pointermove`, `pointerout` y
`pointerleave` se registran con `{ passive: true }`. Se mantienen el DPR máximo de
2, la pausa con pestaña oculta, la limpieza de rAF, observadores y listeners, y la
compatibilidad con StrictMode.

### Microinteracciones y movimiento reducido

- El indicador, las estrellas y el sobre tienen estados `:active` discretos.
- Con `prefers-reduced-motion: reduce` se eliminan los escalados y
  desplazamientos de esos estados; se conservan los cambios de color, borde y
  opacidad.
- «Volver al comienzo» se deshabilita mientras la carta se está abriendo para no
  interrumpir la secuencia.

### Validación

- `npm.cmd run lint`: sin errores.
- `npm.cmd run build`: 83 módulos, CSS 61,63 kB (gzip 11,62 kB), JS 402,40 kB
  (gzip 129,70 kB) y HTML 1,12 kB (gzip 0,58 kB).
- 50 comprobaciones automatizadas superadas con Edge headless y CDP.
- Seis viewports sin scroll horizontal, sin solapes y sin controles menores de
  44 px.
- Toque real en 390 × 844, Enter y espacio, y movimiento reducido sin
  animaciones.
- Consola sin errores y reinicio sin acumular `ScrollTrigger` (6 → 6).

### Rendimiento

El CSS crece 2,22 kB sin comprimir (0,23 kB gzip) por los tokens, las reglas de
pausa y los estados de pulsación. El JavaScript crece 0,05 kB (0,08 kB gzip)
porque el hook nuevo sustituye lógica que ya existía. El beneficio está en menos
pintura continua fuera de pantalla y en menos regeneración del Canvas. No se
instalaron dependencias ni se modificó `package-lock.json`.

## Publicación en GitHub Pages (etapa 9)

### Base de Vite

`vite.config.js` no escribe el nombre del repositorio. Lee `VITE_BASE` y normaliza
la barra final:

```js
const configuredBase = process.env.VITE_BASE
const base = configuredBase
  ? configuredBase.endsWith('/')
    ? configuredBase
    : `${configuredBase}/`
  : './'
```

En GitHub Actions, `VITE_BASE` se alimenta de `steps.pages.outputs.base_path` de
`actions/configure-pages`, que devuelve `/nombre-repositorio`, la raíz o la ruta
de un dominio personalizado. Sin variable, el build local conserva `./`.

No se usa `base: './'` como única estrategia para producción: la ruta se toma de
la configuración real de Pages. Tampoco se hardcodea el nombre del repositorio,
porque todavía no se conoce.

### Workflow

`.github/workflows/deploy.yml` usa las acciones oficiales fijadas por SHA:

| Acción | Versión | SHA |
| --- | --- | --- |
| `actions/checkout` | v7.0.1 | `3d3c42e5aac5ba805825da76410c181273ba90b1` |
| `actions/setup-node` | v7.2.0 | `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce` |
| `actions/configure-pages` | v6.0.0 | `45bfe0192ca1faeb007ade9deae92b16b8254a0d` |
| `actions/upload-pages-artifact` | v5.0.0 | `fc324d3547104276b827a68afc52ff2a11cc49c9` |
| `actions/deploy-pages` | v5.0.1 | `368f82528645a54fb793d4d04e342629a3f51346` |

El job de build instala con `npm ci`, ejecuta lint y build, y sube `dist`. El job
de deploy usa el entorno `github-pages` y publica el artefacto. Los permisos son
`contents: read`, `pages: write` e `id-token: write`. La concurrencia usa el grupo
`pages` con `cancel-in-progress: false`.

Node.js 24 LTS (Krypton) se elige por coincidir con la línea usada en la
validación local. El workflow se activa con `workflow_dispatch` y con `push` a
`main` o `master`; esta doble rama es provisional hasta confirmar la rama real.

No se usa la rama `gh-pages`, no se commitea `dist` y no se publica desde una rama
manualmente.

### Configuración manual de Pages

El repositorio debe configurarse en **Settings → Pages → Build and deployment →
Source: GitHub Actions**. Es un ajuste de la interfaz de GitHub que no puede
versionarse. No se modificó la visibilidad del repositorio ni ningún permiso.

### Seguridad

- `.gitignore` excluye `node_modules`, `dist`, `.env`, `.env.*` y la nota local
  `run_dev.txt`.
- No se encontraron `.env`, tokens, claves privadas ni credenciales.
- Solo se publica el artefacto `dist`, generado por el workflow.
- No se introduce ninguna dependencia nueva.

### Estado

La etapa 9 está preparada pero no publicada. El repositorio propio ya existe en
`https://github.com/TonyCarro-byte/un-peque-o-infinito-`, está conectado como
`origin` y la rama principal es `main`. El `origin` antiguo de
`EVA_web_silenthill` no se reutiliza. Todavía no se ejecutó ningún commit ni push
y no hay ninguna URL pública verificada.

## Ausencia de backend

El proyecto sigue siendo completamente estático. No necesita servidor, base de
datos ni API. El fondo se genera en el navegador y no envía datos a terceros.

## Accesibilidad

- El fondo completo está marcado con `aria-hidden="true"` y el Canvas también.
- El fondo no recibe foco, no tiene elementos interactivos y usa
  `pointer-events: none`.
- La luna, las órbitas, los puntos y las estrellas decorativas están ocultos a
  lectores de pantalla y no capturan interacciones.
- Cada pantalla contiene un único `h1` y una estructura semántica clara.
- La narrativa añade un `h2` por capítulo y por la constelación, con secciones
  identificables.
- La constelación usa botones nativos con nombre y estado, un grupo para el mapa,
  un `progressbar`, una región `aria-live` y un `role="status"` para la
  finalización.
- Los botones son elementos HTML nativos y conservan el foco visible.
- El indicador usa `aria-current="step"` y etiquetas accesibles completas.
- La pista deshabilitada no recibe foco.
- El cambio de pantalla traslada el foco al título para anunciar el contexto,
  sin dibujar un anillo sobre un encabezado no interactivo.
- Al navegar entre capítulos, el foco pasa al `h2` de destino.
- No hay controles ocultos ni elementos enfocables fuera de pantalla.
- `prefers-reduced-motion` desactiva movimiento, fugaces, parallax, flotación,
  órbitas, escalados, desenfoques y desplazamientos.
- El sobre es un botón nativo con nombre accesible, foco visible y área táctil
  mínima; la carta usa `article`, `h3` enfocable y texto seleccionable.
- La apertura expone `aria-busy` y la decoración del sobre, la carta y la escena
  final queda oculta a lectores de pantalla.
- El velo local y las sombras de texto refuerzan la legibilidad sobre las
  estrellas.

## Rendimiento

- Sin imágenes de fondo ni WebGL: Canvas 2D y degradados CSS.
- Un solo Canvas y un solo bucle de animación.
- Halos pre-renderizados.
- DPR limitado y densidad adaptativa.
- Pausa al ocultar la pestaña.
- Limpieza completa en desmontaje.
- GSAP se usa solo para la entrada, las transiciones y los capítulos, con
  contextos limitados y revertidos; no interviene en el bucle del fondo.
- `ScrollTrigger` se registra una sola vez y cada capítulo elimina el suyo al
  desmontarse.
- La constelación añade un único trigger de entrada y animaciones CSS de estado;
  no crea Canvas ni bucles.
- `IntersectionObserver` actualiza el capítulo activo sin estado por fotograma.
- La dedicatoria añade un `ScrollTrigger` de entrada, una línea temporal de
  apertura y animaciones CSS de estado; no crea Canvas ni bucles.
- Las animaciones continuas de la dedicatoria se pausan fuera del viewport.
- La etapa 8 pausa también las animaciones de los capítulos y de la constelación
  fuera del viewport mediante un hook compartido.
- El Canvas no se regenera si un `resize` no cambia el tamaño real ni el DPR.
- Los listeners de `resize` y puntero son pasivos cuando el navegador lo admite.
- La pantalla de viaje no reinicia el Canvas ni crea un segundo bucle.

## Preparación para GitHub Pages

`vite.config.js` toma la ruta base de `VITE_BASE`, que el workflow alimenta con la
salida `base_path` de `actions/configure-pages`. La configuración normaliza la
barra final y usa `./` cuando la variable no existe, de modo que el desarrollo y
el build local siguen funcionando sin conocer el repositorio. El despliegue se
resuelve con `.github/workflows/deploy.yml`, que publica `dist` mediante las
acciones oficiales de Pages, sin rama `gh-pages` ni commits del build.

La publicación no se ha ejecutado: el primer commit y el push siguen pendientes de
autorización. El repositorio
`https://github.com/TonyCarro-byte/un-peque-o-infinito-` está conectado como
`origin` en la rama `main`. No hay una URL pública verificada.
