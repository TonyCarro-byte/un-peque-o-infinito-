# Un pequeño infinito

Landing page romántica e inmersiva inspirada en el universo. La experiencia
propone un pequeño viaje por el espacio para descubrir mensajes y culminar en
una dedicatoria final.

Este repositorio se encuentra en desarrollo incremental. La etapa 2 añade un
universo dinámico de fondo con estrellas, nebulosas, partículas y estrellas
fugaces. La etapa 3 incorpora la pantalla de bienvenida definitiva, con luna,
botón de inicio, animación de entrada y transición cinematográfica. La etapa 4
añade la narrativa romántica de tres capítulos. La etapa 5 convierte la
transición final en una constelación interactiva de siete estrellas con
dedicatorias, progreso y finalización. La etapa 6 añade el capítulo V, un sistema
planetario de cinco sentimientos y la transición hacia la dedicatoria final. La
etapa 7 añade el capítulo VI, un sobre celestial interactivo, la carta y la
escena de cierre con reinicio del viaje. La etapa 8 pule la legibilidad, las áreas
táctiles, la coherencia tipográfica y el rendimiento sin cambiar el contenido.

## Tecnologías

- React 19
- Vite 8
- JavaScript y JSX
- CSS tradicional
- Canvas API nativa
- GSAP (entrada y transiciones de interfaz)
- ESLint

No se utiliza TypeScript, Tailwind CSS, Bootstrap, Three.js, WebGL, backend ni
bases de datos.

## Requisitos previos

- Node.js `^20.19.0` o `>=22.12.0` (requisito de Vite 8).
- npm 10 o superior.

Comprobación:

```bash
node --version
npm --version
```

## Instalación

Desde la carpeta del proyecto:

```bash
npm install
```

## Ejecución

Servidor de desarrollo con recarga en caliente:

```bash
npm run dev
```

Vite mostrará en la terminal la URL local, normalmente
`http://localhost:5173/`.

Compilación de producción:

```bash
npm run build
```

Previsualización del build:

```bash
npm run preview
```

Revisión con ESLint:

```bash
npm run lint
```

En este equipo PowerShell bloquea `npm.ps1`, por lo que los comandos deben
ejecutarse con `npm.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
```

## Efectos del universo

- **Nebulosas:** tres capas de degradados radiales CSS con movimiento lento y
  opacidad configurable.
- **Estrellas:** un único Canvas con tres capas de profundidad, colores cálidos y
  violetas, titilación asíncrona y halos pre-renderizados.
- **Partículas ambientales:** pocas partículas de baja opacidad con deriva lenta.
- **Estrellas fugaces:** aparición aleatoria cada 6–14 segundos, estela degradada
  y máximo una simultánea.
- **Parallax:** desplazamiento suave de las capas de estrellas con el cursor,
  desactivado en táctil y con retorno progresivo.
- **Movimiento reducido:** fondo estático, sin bucle de animación, sin fugaces,
  sin parallax y sin deriva cuando el sistema lo solicita.

La configuración principal está en `src/utils/universe.js`. Los parámetros de
las nebulosas están en `src/styles/variables.css`.

## Pantalla de bienvenida

- **Composición:** luna, encabezado «Una dedicatoria para ti», título,
  separador, mensaje, botón «Iniciar viaje» y texto secundario, en orden
  vertical y centrado.
- **Luna:** SVG creciente con degradado blanco cálido a violeta, halo, dos
  órbitas elípticas, puntos luminosos y estrellas decorativas. Flota y respira
  lentamente, siempre oculta a lectores de pantalla.
- **Entrada:** una única línea temporal de GSAP de 2,85 segundos con opacidad,
  desplazamiento, escala y un desenfoque ligero, usando `gsap.context()`.
- **Transición:** al pulsar el botón, la bienvenida se desvanece, la luna se
  escala y un velo luminoso da paso a la narrativa. El botón «Volver al
  comienzo» recorre el camino inverso.
- **Fondo persistente:** `UniverseBackground` permanece montado durante toda la
  sesión; iniciar o volver no reinicia el Canvas ni las nebulosas.
- **Movimiento reducido:** el contenido aparece de inmediato, sin flotación,
  órbitas, escalados, desenfoques ni desplazamientos.

## Narrativa romántica

- **Tres capítulos:** «Una bonita coincidencia», «Una luz diferente» y «Un
  pequeño infinito», con sus textos principales y secundarios centralizados en
  `src/data/messages.js`.
- **Continuación:** la constelación interactiva de la etapa 5 sustituye la
  transición provisional y conserva «Hay algo escrito en las estrellas...» como
  preludio del capítulo IV.
- **Ilustraciones:** tres composiciones SVG/CSS diferenciadas para los capítulos,
  con degradados, halos, partículas y animación ambiental lenta. Son decorativas
  y no usan imágenes externas, Canvas ni WebGL.
- **Animaciones:** entrada con GSAP y `ScrollTrigger` al aparecer cada capítulo,
  con `gsap.context()` y limpieza por componente.
- **Navegación:** scroll vertical natural con rueda, tacto y teclado; indicador
  fijo con estados I a VI, navegable con clic y teclado.
- **Pista:** «Desliza para continuar» aparece en el primer capítulo, se desvanece
  al avanzar y desplaza realmente al segundo capítulo.
- **Iluminación:** variaciones locales violeta, rosa y violeta profundo según el
  capítulo, sin Canvas adicional ni reinicio de las estrellas.
- **Movimiento reducido:** textos e ilustraciones inmediatos, sin `ScrollTrigger`,
  animaciones CSS desactivadas y navegación instantánea.

## Constelación interactiva

- **Capítulo IV:** «Tu constelación», con el preludio «Hay algo escrito en las
  estrellas...», la introducción «Cada estrella guarda algo que quiero
  decirte.» y siete estrellas seleccionables.
- **Mapa:** siete estrellas distribuidas con coordenadas porcentuales, unidas por
  ocho conexiones SVG que se iluminan según las estrellas descubiertas.
- **Panel:** dedicatoria de la estrella seleccionada; el estado inicial muestra
  «Selecciona una estrella para descubrir su mensaje.».
- **Progreso:** «0 de 7 estrellas descubiertas», sin incremento al repetir una
  estrella y con siete marcas visuales.
- **Finalización:** al descubrir las siete aparece «Ahora todas brillan.» y «Y aun
  así, ninguna ilumina mi universo de la misma manera que tú.», una sola vez por
  recorrido.
- **Interacción:** clic, toque, Tab, Enter y espacio; botones de 44 × 44 px,
  nombres accesibles, foco visible y estados semánticos.
- **Estado:** se conserva al navegar entre capítulos y se reinicia al volver a la
  bienvenida e iniciar otro viaje. No se usa almacenamiento del navegador.
- **Movimiento reducido:** sin titilación, desplazamientos ni escalados; los
  mensajes y las conexiones cambian de inmediato.

## Sistema planetario

- **Capítulo V:** «Mi pequeño universo», con la introducción «Si los sentimientos
  fueran planetas, así se vería mi universo.».
- **Cinco planetas:** Cariño, Admiración, Tranquilidad, Ilusión y Lo inexplicable,
  cada uno con su dedicatoria y su pareja cromática.
- **Sistema orbital:** tres órbitas elípticas decorativas, puntos ambientales y
  movimiento lento; los selectores mantienen posiciones fijas para que el clic y
  el toque sean predecibles.
- **Arte:** esferas SVG con degradado radial, iluminación coherente, texturas
  recortadas y halo. Admiración tiene anillos que pasan por delante y por detrás
  de la esfera. Sin imágenes externas, WebGL ni Canvas adicional.
- **Selección:** clic, toque, Tab, Shift+Tab, Enter y espacio. Cariño es el planeta
  inicial; «Anterior» y «Siguiente» recorren los cinco de forma circular.
- **Panel:** nombre, dedicatoria, posición «N / 5» y controles de 44 × 44 px como
  mínimo. Repetir el planeta activo no reinicia sus animaciones.
- **Ambientación:** cada planeta tiñe suavemente la sección con su color, sin
  alterar la paleta global ni los capítulos anteriores.
- **Estado:** se conserva al navegar entre capítulos y se reinicia al volver a la
  bienvenida e iniciar otro viaje. No se usa almacenamiento del navegador.
- **Cierre:** el capítulo V da paso directamente al capítulo VI, «Más allá de las
  estrellas», sin una transición redundante.
- **Movimiento reducido:** sin órbitas animadas, flotación, rotación, escalados ni
  desplazamientos; la selección y la navegación funcionan de inmediato.

## Dedicatoria final

- **Capítulo VI:** «Más allá de las estrellas», con la introducción «Hemos
  recorrido un pequeño universo, pero todavía hay algo que quiero decirte.».
- **Sobre celestial:** sobre SVG/CSS de 336 px en escritorio, 256 px en móvil y
  224 px en horizontal de poca altura, con cuerpo, solapas, sello violeta y
  dorado, aura, destello y sombras. Sin imágenes externas.
- **Apertura:** solo con acción explícita; secuencia GSAP de unos 2,5 segundos con
  destello, sello, solapa, emergencia de la carta y transición a la escena final.
  Las activaciones repetidas se ignoran.
- **Carta:** «Para ti...», los cinco párrafos, «Gracias por ser tú.» y «Con cariño,
  para ti.», en el flujo natural, sin modal ni scroll interno. El texto es
  seleccionable y admite contenido más largo sin recortes.
- **Escena final:** luna creciente, dos estrellas, trayectoria, órbitas, halo y
  partículas; «Entre infinitas posibilidades...», «Qué bonito fue coincidir
  contigo.» y «Este pequeño universo siempre tendrá un lugar para ti.».
- **Reinicio:** «Volver a vivir este viaje» reutiliza la transición existente,
  vuelve a la bienvenida, restablece el scroll, deja la constelación a cero y
  Cariño activo, cierra la carta y conserva el Canvas. No recarga la página.
- **Estado:** la carta abierta se conserva al cambiar de capítulo y no se
  reproduce la apertura al volver; se reinicia solo al comenzar un viaje nuevo.
- **Accesibilidad y movimiento reducido:** botón nativo, Tab y Shift+Tab, Enter y
  espacio, foco al encabezado de la carta, `aria-busy` durante la apertura y
  decoración oculta. Con movimiento reducido la carta se abre de inmediato y no
  hay animaciones prolongadas.

## Pulido visual y rendimiento

- **Escala tipográfica:** títulos e introducciones de capítulos, constelación,
  planetas y dedicatoria comparten tokens de tamaño en `src/styles/variables.css`.
- **Legibilidad:** los textos secundarios y el indicador inactivo tienen más
  contraste; la paleta, las tipografías y la identidad no cambian.
- **Áreas táctiles:** el indicador de capítulos mide 44 × 44 px también en móvil y
  tableta, y las secciones reservan espacio para que no tape contenido. La pista
  «Desliza para continuar» mantiene 44 px de altura mínima.
- **Pulsación:** indicador, estrellas y sobre responden al toque; con movimiento
  reducido se eliminan escalados y desplazamientos.
- **Pausa fuera de pantalla:** `useInViewport` pausa las animaciones decorativas de
  capítulos, constelación, planetas y dedicatoria cuando no se ven. El estado y la
  funcionalidad se conservan.
- **Canvas:** `StarField` no regenera estrellas si un `resize` no cambia el tamaño
  real ni el DPR, y registra los listeners como pasivos.
- **Controles nativos:** `color-scheme: dark` alinea la barra de desplazamiento con
  la paleta nocturna.
- **Rendimiento:** un único Canvas, sin estado de React por fotograma, con DPR
  máximo de 2, pausa con pestaña oculta y limpieza completa.

La etapa 8 no añadió dependencias ni modificó `package-lock.json`. Los textos
aprobados, el orden narrativo y las 16 funcionalidades se conservan.

## Publicación en GitHub Pages

La publicación está preparada, pero **todavía no ejecutada**. El proyecto ya tiene
un repositorio Git propio en `main`, conectado a
`https://github.com/TonyCarro-byte/un-peque-o-infinito-` como `origin`. Queda
pendiente el primer commit, el push y la activación de Pages.

- **Base de Vite:** `vite.config.js` lee `VITE_BASE`, que el workflow alimenta con
  `base_path` de `actions/configure-pages`. Sin variable usa `./` para el build
  local.
- **Workflow:** `.github/workflows/deploy.yml` instala con `npm ci`, ejecuta lint y
  build, y publica `dist` con las acciones oficiales de Pages, fijadas por SHA.
- **Configuración manual:** en GitHub, **Settings → Pages → Build and deployment →
  Source: GitHub Actions**.
- **Sin `gh-pages`:** no se publica `dist` en la rama principal ni en una rama
  alternativa.

No hay una URL pública verificada y no se ha realizado ningún commit ni push.

## Estructura

```text
un-pequeño-infinito/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── images/
│   │   ├── fonts/
│   │   └── icons/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── JourneyLayout.jsx
│   │   │   └── JourneyLayout.css
│   │   ├── effects/
│   │   │   ├── UniverseBackground.jsx
│   │   │   ├── UniverseBackground.css
│   │   │   ├── StarField.jsx
│   │   │   ├── NebulaBackground.jsx
│   │   │   ├── CelestialIllustration.jsx
│   │   │   └── CelestialIllustration.css
│   │   └── ui/
│   │       ├── Moon.jsx
│   │       ├── Moon.css
│   │       ├── JourneyButton.jsx
│   │       ├── JourneyButton.css
│   │       ├── ChapterIndicator.jsx
│   │       ├── ChapterIndicator.css
│   │       ├── ScrollHint.jsx
│   │       ├── ScrollHint.css
│   │       ├── constellation/
│   │       │   ├── ConstellationStar.jsx
│   │       │   ├── ConstellationMap.jsx
│   │       │   ├── ConstellationMap.css
│   │       │   ├── ConstellationConnections.jsx
│   │       │   ├── StarMessage.jsx
│   │       │   ├── StarMessage.css
│   │       │   ├── ConstellationProgress.jsx
│   │       │   └── ConstellationProgress.css
│   │       ├── planetary/
│   │       │   ├── Planet.jsx
│   │       │   ├── Planet.css
│   │       │   ├── PlanetSelector.jsx
│   │       │   ├── PlanetSelector.css
│   │       │   ├── PlanetarySystem.jsx
│   │       │   ├── PlanetarySystem.css
│   │       │   ├── PlanetMessage.jsx
│   │       │   └── PlanetMessage.css
│   │       └── dedication/
│   │           ├── CelestialEnvelope.jsx
│   │           ├── CelestialEnvelope.css
│   │           ├── CelestialSeal.jsx
│   │           ├── LoveLetter.jsx
│   │           ├── LoveLetter.css
│   │           ├── FinalCelestialScene.jsx
│   │           └── FinalCelestialScene.css
│   ├── sections/
│   │   ├── WelcomeSection.jsx
│   │   ├── WelcomeSection.css
│   │   ├── NarrativeSection.jsx
│   │   ├── NarrativeSection.css
│   │   ├── NarrativeChapter.jsx
│   │   ├── NarrativeChapter.css
│   │   ├── ConstellationSection.jsx
│   │   ├── ConstellationSection.css
│   │   ├── PlanetarySection.jsx
│   │   ├── PlanetarySection.css
│   │   ├── DedicationSection.jsx
│   │   └── DedicationSection.css
│   ├── hooks/
│   │   ├── useReducedMotion.js
│   │   ├── useActiveChapter.js
│   │   ├── useConstellation.js
│   │   ├── usePlanetarySystem.js
│   │   ├── useDedication.js
│   │   └── useInViewport.js
│   ├── data/
│   │   ├── messages.js
│   │   └── planets.js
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
│   ├── REPORTE_ETAPA_03.md
│   ├── REPORTE_ETAPA_04.md
│   ├── REPORTE_ETAPA_05.md
│   ├── REPORTE_ETAPA_06.md
│   ├── REPORTE_ETAPA_07.md
│   ├── REPORTE_ETAPA_08.md
│   ├── REPORTE_ETAPA_09.md
│   └── capturas/
│       ├── etapa-02/
│       │   ├── desktop-1440x900.png
│       │   ├── estrella-fugaz.png
│       │   ├── movimiento-reducido.png
│       │   ├── movil-390x844.png
│       │   └── movil-320x640.png
│       ├── etapa-03/
│       │   ├── desktop-1440x900.png
│       │   ├── desktop-1366x768.png
│       │   ├── tablet-768x1024.png
│       │   ├── movil-390x844.png
│       │   ├── movil-320x640.png
│       │   ├── movil-horizontal-844x390.png
│       │   ├── viaje-iniciado.png
│       │   └── movimiento-reducido.png
│       ├── etapa-04/
│       │   ├── capitulo-01-desktop.png
│       │   ├── capitulo-02-desktop.png
│       │   ├── capitulo-03-desktop.png
│       │   ├── transicion-final-desktop.png
│       │   ├── capitulo-01-movil.png
│       │   ├── capitulo-02-movil.png
│       │   ├── capitulo-03-movil.png
│       │   ├── transicion-final-movil.png
│       │   ├── movimiento-reducido.png
│       │   ├── movil-320x640.png
│       │   ├── movil-horizontal-844x390.png
│       │   └── narrativa-completa.png
│       ├── etapa-05/
│       │   ├── constelacion-inicial-desktop.png
│       │   ├── primera-estrella-descubierta.png
│       │   ├── constelacion-progreso-parcial.png
│       │   ├── constelacion-completada.png
│       │   ├── constelacion-inicial-movil.png
│       │   ├── constelacion-completada-movil.png
│       │   ├── constelacion-movil-320x640.png
│       │   └── movimiento-reducido.png
│       ├── etapa-06/
│       │   ├── sistema-planetario-desktop.png
│       │   ├── planeta-carino.png
│       │   ├── planeta-admiracion.png
│       │   ├── planeta-tranquilidad.png
│       │   ├── planeta-ilusion.png
│       │   ├── planeta-misterio.png
│       │   ├── sistema-planetario-movil.png
│       │   ├── sistema-planetario-320x640.png
│       │   ├── movimiento-reducido.png
│       │   └── transicion-final.png
│       ├── etapa-07/
│       │   ├── dedicatoria-inicial-desktop.png
│       │   ├── sobre-cerrado.png
│       │   ├── sobre-en-apertura.png
│       │   ├── carta-abierta-desktop.png
│       │   ├── carta-completa.png
│       │   ├── escena-final.png
│       │   ├── sobre-cerrado-movil.png
│       │   ├── carta-abierta-movil.png
│       │   ├── carta-movil-320x640.png
│       │   └── movimiento-reducido.png
│       └── etapa-08/
│           ├── 01-bienvenida-escritorio.png
│           ├── 02-capitulo-i-escritorio.png
│           ├── 03-constelacion-progreso.png
│           ├── 04-planetas-escritorio.png
│           ├── 05-sobre-cerrado-escritorio.png
│           ├── 06-carta-abierta-escritorio.png
│           ├── 07-escena-final-escritorio.png
│           ├── 08-capitulo-i-movil.png
│           ├── 09-planetas-movil.png
│           ├── 10-sobre-cerrado-movil.png
│           ├── 11-carta-abierta-movil.png
│           ├── 12-capitulo-320x640.png
│           ├── 13-capitulo-844x390.png
│           └── 14-movimiento-reducido.png
├── .github/
│   └── workflows/
│       └── deploy.yml
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

Las carpetas vacías conservan un `.gitkeep` para mantener la estructura prevista
para las siguientes etapas.

## Estado actual

**Etapa 1 — Fundación del proyecto: completada.**
**Etapa 2 — Universo dinámico: completada.**
**Etapa 3 — Pantalla de bienvenida: completada.**
**Etapa 4 — Narrativa romántica: completada.**
**Etapa 5 — Constelación interactiva: completada.**
**Etapa 6 — Planetas y sentimientos: completada.**
**Etapa 7 — Dedicatoria final: completada.**
**Etapa 8 — Pulido visual y optimización: completada.**
**Etapa 9 — Publicación en GitHub Pages: repositorio conectado, pendiente de primer commit y autorización.**

La etapa 9 dejó lista la configuración de Vite, el workflow de GitHub Actions, la
revisión de seguridad y la validación local del artefacto bajo una subcarpeta
(18/18 comprobaciones, sin 404 ni errores de consola). El repositorio
`TonyCarro-byte/un-peque-o-infinito-` ya está conectado como `origin` en la rama
`main`. Todavía no hay una URL pública verificada y no se ha realizado ningún
commit ni push.

## Documentación

- [`docs/PROGRESO.md`](docs/PROGRESO.md): estado de las nueve etapas.
- [`docs/DECISIONES.md`](docs/DECISIONES.md): decisiones técnicas y de diseño.
- [`docs/ERRORES.md`](docs/ERRORES.md): incidencias y soluciones.
- [`docs/REPORTE_ETAPA_01.md`](docs/REPORTE_ETAPA_01.md): informe de la etapa 1.
- [`docs/REPORTE_ETAPA_02.md`](docs/REPORTE_ETAPA_02.md): informe de la etapa 2.
- [`docs/REPORTE_ETAPA_03.md`](docs/REPORTE_ETAPA_03.md): informe de la etapa 3.
- [`docs/REPORTE_ETAPA_04.md`](docs/REPORTE_ETAPA_04.md): informe de la etapa 4.
- [`docs/REPORTE_ETAPA_05.md`](docs/REPORTE_ETAPA_05.md): informe de la etapa 5.
- [`docs/REPORTE_ETAPA_06.md`](docs/REPORTE_ETAPA_06.md): informe de la etapa 6.
- [`docs/REPORTE_ETAPA_07.md`](docs/REPORTE_ETAPA_07.md): informe de la etapa 7.
- [`docs/REPORTE_ETAPA_08.md`](docs/REPORTE_ETAPA_08.md): informe de la etapa 8.
- [`docs/REPORTE_ETAPA_09.md`](docs/REPORTE_ETAPA_09.md): informe de la etapa 9.

## Personalización del contenido

Los textos visibles se encuentran en `src/data/messages.js`. La bienvenida
consume `welcome`, la narrativa consume `narrative`, la constelación consume
`constellation`, el sistema planetario consume `planets` y la dedicatoria final
consume `dedication`. Los colores, las texturas y las posiciones de los planetas
se ajustan en `src/data/planets.js`. La carta, la escena final, el sello y el
sobre se pueden personalizar desde `dedication` y sus estilos, sin tocar la
lógica de navegación.
