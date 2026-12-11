# Informe de la etapa 4 — Narrativa romántica

**Proyecto:** Un pequeño infinito
**Fecha:** 4 de diciembre de 2026
**Estado:** Completada, pendiente de aprobación del usuario

## 1. Resumen ejecutivo

La etapa 4 sustituye la pantalla provisional posterior a «Iniciar viaje» por una
narrativa romántica vertical de tres capítulos y una transición hacia la etapa 5.
Cada capítulo combina una ilustración celestial propia, un texto principal y un
texto secundario. La transición final presenta «Hay algo escrito en las
estrellas...», «Y cada una guarda algo que quiero decirte.» y el botón discreto
«Volver al comienzo».

La narrativa se integra en la transición cinematográfica ya existente: la
bienvenida se desvanece, la luna se escala, el velo luminoso cubre la pantalla y
el contenido cambia a la narrativa. El fondo espacial, con su único Canvas,
permanece montado durante todo el recorrido. Al volver se restablece el scroll,
se limpian las animaciones y el viaje puede repetirse sin acumular recursos.

Las validaciones con ESLint, build de producción y Edge headless no registraron
excepciones ni errores de consola. Los seis viewports solicitados no presentan
scroll horizontal, el contenido no queda tapado por el indicador y el modo de
movimiento reducido muestra los textos de inmediato y desactiva las animaciones.

## 2. Objetivo y alcance

### Objetivo

Implementar la narrativa romántica de la etapa 4 conservando la identidad visual,
la bienvenida aprobada en la etapa 3 y el universo dinámico de la etapa 2.

### Incluido

- Tres capítulos con textos cerrados y una transición final.
- Contenido centralizado en `src/data/messages.js`.
- Componentes `CelestialIllustration`, `JourneyLayout`, `ChapterIndicator`,
  `ScrollHint`, `NarrativeSection`, `NarrativeChapter` y el hook
  `useActiveChapter`.
- Ilustraciones SVG/CSS diferenciadas, decorativas y adaptables.
- Scroll vertical natural con rueda, táctil y teclado.
- Animaciones de entrada con GSAP y `ScrollTrigger`, con limpieza por componente.
- Indicador vertical de capítulos con cuatro estados y navegación por clic y
  teclado.
- Variaciones locales de iluminación por capítulo sin Canvas adicional.
- Integración con la transición de inicio y el regreso al comienzo.
- Accesibilidad, movimiento reducido, validación responsive y documentación.

### Fuera de alcance

- Estrellas interactivas o constelación de la etapa 5.
- Planetas, sentimientos y dedicatoria final.
- Audio, persistencia, backend o rutas con React Router.
- Commits y despliegue.

## 3. Metodología de trabajo

1. Inspección de `docs/PROGRESO.md`, `docs/DECISIONES.md`, `docs/ERRORES.md`, los
   informes 1–3 y el código existente.
2. Diseño del modelo de datos narrativo y del reparto de componentes.
3. Ampliación de `messages.js` con capítulos, transición, navegación y etiquetas
   accesibles.
4. Implementación de los componentes y del hook de capítulo activo.
5. Integración en `App.jsx`, conservando el fondo, el velo y el foco.
6. Ajuste de estilos, iluminación, responsive y movimiento reducido.
7. Ejecución de ESLint, build de producción y servidor de desarrollo.
8. Validación automatizada con Edge headless y DevTools Protocol.
9. Revisión visual de las capturas reales y corrección de detalles.
10. Actualización de la documentación y del informe.

No se instalaron dependencias nuevas. GSAP y `ScrollTrigger` se usan desde la
dependencia existente.

## 4. Archivos creados

| Archivo | Responsabilidad |
| --- | --- |
| `src/components/effects/CelestialIllustration.jsx` | Ilustraciones SVG de los capítulos y la transición |
| `src/components/effects/CelestialIllustration.css` | Animación ambiental lenta y estática reducida |
| `src/components/layout/JourneyLayout.jsx` | Estructura de la narrativa, navegación y foco |
| `src/components/layout/JourneyLayout.css` | Altura mínima de la pantalla narrativa |
| `src/components/ui/ChapterIndicator.jsx` | Indicador vertical de capítulos |
| `src/components/ui/ChapterIndicator.css` | Estados, tamaños y adaptación móvil |
| `src/components/ui/ScrollHint.jsx` | Pista «Desliza para continuar» |
| `src/components/ui/ScrollHint.css` | Flecha animada, desvanecimiento y foco |
| `src/hooks/useActiveChapter.js` | Capítulo activo mediante `IntersectionObserver` |
| `src/sections/NarrativeSection.jsx` | Contenedor de capítulos y transición |
| `src/sections/NarrativeSection.css` | Estilos del contenedor narrativo |
| `src/sections/NarrativeChapter.jsx` | Capítulo, ilustración y animación de entrada |
| `src/sections/NarrativeChapter.css` | Composición, iluminación y responsive |
| `docs/REPORTE_ETAPA_04.md` | Este informe |
| `docs/capturas/etapa-04/*.png` | Doce capturas reales de la validación |

## 5. Archivos modificados

| Archivo | Cambio |
| --- | --- |
| `src/data/messages.js` | Capítulos, transición, navegación y etiquetas accesibles; se retiró `journeyPreview` |
| `src/App.jsx` | Estados `welcome`/`journey`, narrativa integrada, foco, scroll y limpieza de transiciones |
| `src/styles/global.css` | Utilidad `.sr-only` para el título narrativo accesible |
| `docs/PROGRESO.md` | Etapa 4 marcada como completada |
| `docs/DECISIONES.md` | Decisiones de narrativa, ScrollTrigger, indicador, iluminación y accesibilidad |
| `docs/ERRORES.md` | Incidencias reales de la etapa 4 |
| `README.md` | Estado, estructura, narrativa y documentación |

Los textos de bienvenida de las etapas anteriores se conservaron literalmente.

## 6. Archivos eliminados

| Archivo | Motivo |
| --- | --- |
| `src/sections/JourneyPreviewSection.jsx` | Sustituido por la narrativa definitiva |
| `src/sections/JourneyPreviewSection.css` | Estilos de la pantalla provisional ya retirada |

La clave `journeyPreview` se eliminó de `messages.js` al no tener consumidores.

## 7. Contenido narrativo

Todo el contenido visible vive en `src/data/messages.js`. Los capítulos incluyen
`id`, `chapter`, `title`, `message`, `secondary`, `visual`, `indicator` e
`indicatorLabel`.

| Capítulo | Título | Mensaje principal | Mensaje secundario |
| --- | --- | --- | --- |
| I | Una bonita coincidencia | Entre tantas personas, tantos lugares y tantos caminos, qué bonito fue encontrar el tuyo. | De todas las posibilidades que existían, hubo una que permitió que coincidiéramos. |
| II | Una luz diferente | Hay personas que llegan sin hacer ruido, pero terminan iluminándolo todo. | Y hay algo en tu forma de ser que hace que incluso lo más sencillo se sienta especial. |
| III | Un pequeño infinito | Quizás no necesitemos todo el universo, sino pequeños momentos que se sientan infinitos. | Porque a veces, las cosas más bonitas están en los detalles más pequeños. |

La transición final contiene:

- **Título:** Hay algo escrito en las estrellas...
- **Mensaje:** Y cada una guarda algo que quiero decirte.
- **Visual:** constelación de cinco estrellas y partículas.
- **Acción:** Volver al comienzo.

Los textos de navegación («Capítulos del viaje», «Desliza para continuar» y
«Volver al comienzo») y las etiquetas accesibles de los cuatro botones del
indicador también están centralizados. No se inventaron datos personales.

## 8. Arquitectura de componentes

```text
App
├── UniverseBackground            (siempre montado, un único Canvas)
└── .app-shell
    ├── WelcomeSection | JourneyLayout
    │                      ├── h1 narrativo (sr-only)
    │                      ├── ChapterIndicator
    │                      └── NarrativeSection
    │                          ├── NarrativeChapter × 3
    │                          │   └── CelestialIllustration + ScrollHint (I)
    │                          └── NarrativeChapter (transición + botón volver)
    └── .journey-veil
```

Responsabilidades:

- `JourneyLayout`: título accesible, capítulo activo, navegación y foco.
- `NarrativeSection`: capítulos y transición; refresco de `ScrollTrigger`.
- `NarrativeChapter`: estructura semántica, ilustración y entrada GSAP.
- `CelestialIllustration`: SVG decorativo distinto por variante.
- `ChapterIndicator`: navegación vertical fija.
- `ScrollHint`: pista del primer capítulo.
- `useActiveChapter`: observación del capítulo visible.

La navegación sigue sin React Router: el documento se desplaza de forma nativa y
los botones son elementos HTML.

## 9. Ilustraciones celestiales

Cada capítulo utiliza una composición SVG propia, generada en el navegador:

| Variante | Composición |
| --- | --- |
| `coincidence` | Dos estrellas unidas por una trayectoria curva y un halo elíptico |
| `light` | Estrella central grande con núcleo degradado, órbitas y destellos secundarios |
| `infinity` | Dos sistemas de órbitas elípticas cruzadas alrededor de una estrella |
| `constellation` | Cinco estrellas dispersas en un arco amplio con partículas |

Características comunes:

- SVG con `viewBox`, sin imágenes externas, Canvas ni WebGL.
- Degradados radiales y lineales con `useId()` para evitar identificadores
  duplicados entre instancias.
- `aria-hidden="true"`, sin elementos enfocables y con `pointer-events: none`.
- Tamaño adaptable con `clamp()` y variantes específicas en móvil y poca altura.
- Animación ambiental lenta de respiración, pulsación y rotación orbital.
- Con movimiento reducido, todas las animaciones quedan en `none` y la
  trayectoria se muestra completa.

La validación confirmó cuatro ilustraciones, un SVG por capítulo y cero
identificadores duplicados.

## 10. Animaciones y ScrollTrigger

`ScrollTrigger` se registra una sola vez desde `NarrativeSection`. Cada
`NarrativeChapter` crea su propio `gsap.context()` y su propia línea temporal con
un trigger `once: true`:

| Elemento | Animación |
| --- | --- |
| Ilustración | Opacidad, desplazamiento vertical y escala |
| Encabezado, título, mensaje y secundario | Opacidad y desplazamiento con retardo escalonado |
| Trayectoria SVG | Dibujo progresivo mediante `strokeDashoffset` |

La animación se activa cuando la sección entra en el viewport (`top 82%`), no en
cada fotograma. La limpieza ejecuta `context.revert()`, de modo que se eliminan
tweens, estilos inline y triggers asociados.

Resultados medidos:

| Comprobación | Resultado |
| --- | --- |
| Triggers al montar la narrativa | 4 (tres capítulos y transición) |
| Opacidad del capítulo I al iniciar | 1 |
| Opacidad de los capítulos II, III y transición antes de entrar | 0 |
| Opacidad tras desplazarse al capítulo II | 1 |
| Triggers tras desmontar la narrativa | 0 |
| Triggers tras dos viajes completos | 4 → 0 en cada viaje |
| Errores o excepciones de GSAP | 0 |

Se llama a `ScrollTrigger.refresh()` tras el primer fotograma y cuando las fuentes
terminan de cargar, con protección para no refrescar tras el desmontaje. El
código es compatible con React StrictMode: el doble montaje de desarrollo no
duplica triggers.

## 11. Navegación, indicador y pista

### Indicador de capítulos

- `nav` con lista ordenada y un botón nativo por estado: I, II, III y ✦.
- Posición fija a la derecha, centrado verticalmente.
- Activo distinguido por tamaño (escala 1,12), borde, fondo, brillo y
  `aria-current="step"`, no solo por color.
- Etiquetas accesibles completas, por ejemplo
  «Capítulo II: Una luz diferente».
- En escritorio los botones miden 44 px; en pantallas de hasta 900 px se
  compactan a 32 px y se acercan al borde.
- El indicador se coloca antes de los capítulos en el DOM para que la navegación
  por teclado lo alcance primero.

### Capítulo activo

`useActiveChapter` observa las cuatro secciones con una banda estrecha en el
centro del viewport (`rootMargin: -45% 0px -45% 0px`). El estado solo cambia al
cruzar un capítulo; no se actualiza por fotograma. Al pulsar un botón se fija el
estado, se enfoca el `h2` de destino con `preventScroll` y se desplaza la sección
a la parte superior.

### Pista de desplazamiento

`ScrollHint` aparece solo en el capítulo I:

- Texto «Desliza para continuar» y flecha SVG animada.
- Se desvanece y deshabilita cuando el capítulo I deja de estar activo.
- Conserva su espacio para evitar saltos de maquetación.
- Al pulsarla desplaza realmente al capítulo II.
- Con movimiento reducido la flecha no se mueve.

### Desplazamiento

- Rueda: validada de 0 a 1800 y 2700 px.
- Teclado: `PageDown` y `ArrowDown` desplazan el documento.
- Táctil: un gesto real de arrastre desplazó 525 px.
- Sin `scroll-snap`, sin secuestro de rueda y sin desplazamiento horizontal.
- Todo el contenido esencial es alcanzable con scroll vertical natural.

## 12. Transición de inicio y regreso

La transición de la etapa 3 se conserva y ahora termina en la narrativa:

1. Se desvanece y desplaza `.welcome__content`.
2. La luna se escala hasta 1,12.
3. El velo luminoso sube de opacidad.
4. Al completarse la línea temporal, `App` cambia el estado a `journey`.
5. La narrativa aparece con una entrada suave y el velo se retira.
6. El scroll se restablece al inicio y el `h1` narrativo recibe el foco.

El regreso desde la transición:

1. Se desvanece `.journey`.
2. El velo vuelve a cubrir la pantalla.
3. Se restablece el scroll y se muestra la bienvenida.
4. El contenido de bienvenida entra de nuevo y el velo se retira.
5. El foco pasa al `h1` de bienvenida.

`busyRef` bloquea activaciones repetidas mientras dura un cambio. Las
transiciones anteriores se revierten antes de crear una nueva, y
`UniverseBackground` permanece fuera del cambio condicional.

Resultados medidos:

| Comprobación | Resultado |
| --- | --- |
| Inicio del viaje con ratón | Correcto |
| Inicio con teclado | Correcto |
| Scroll tras iniciar | 0 |
| Scroll tras volver | 0 |
| Foco tras iniciar | `#journey-title` |
| Foco tras volver | `#welcome-title` |
| Canvas tras ida y vuelta | Único, con marca `kept` |
| Canvas tras dos viajes completos | Único, con marca `kept` |

## 13. Accesibilidad y foco

- Un único `h1` narrativo, visualmente oculto con `.sr-only`, y un `h2` por
  capítulo y transición.
- Cada capítulo es una `section` con `id` y `aria-labelledby` propio.
- Botones HTML nativos para la pista, el indicador y el regreso.
- Foco programático en el `h1` al iniciar y volver, y en el `h2` al navegar
  entre capítulos.
- Los títulos no dibujan anillo de foco; los controles conservan
  `:focus-visible`.
- Etiquetas accesibles completas en los cuatro botones del indicador.
- Ilustraciones, fondo, velo y pista oculta quedan fuera del árbol accesible.
- La pista deshabilitada no recibe foco.
- Orden de tabulación verificado: `h1` → indicador I → indicador II → … →
  pista del capítulo I → botón de regreso.

Pruebas de teclado realizadas con CDP:

1. `Tab` desde el `h1` enfoca el indicador del capítulo I.
2. `Tab` de nuevo y `Enter` navega al capítulo II.
3. El foco pasa a `#capitulo-2-title` y `aria-current` cambia a II.
4. Un `Tab` desde el título del capítulo I enfoca la pista.
5. `Enter` en la pista navega al capítulo II.
6. `Enter` en «Volver al comienzo» devuelve a la bienvenida y enfoca
   `#welcome-title`.

## 14. Movimiento reducido

Con `prefers-reduced-motion: reduce`:

- `NarrativeChapter` no crea líneas temporales ni `ScrollTrigger`.
- Los textos y las ilustraciones aparecen visibles desde el primer pintado.
- Las animaciones CSS de las ilustraciones quedan en `none`.
- La navegación del indicador usa desplazamiento inmediato.
- Inicio y regreso son inmediatos, sin transiciones prolongadas.
- El scroll se restablece igualmente al inicio.

Resultados medidos:

| Comprobación | Resultado |
| --- | --- |
| `matchMedia('(prefers-reduced-motion: reduce)')` | `true` |
| `ScrollTrigger` activos | 0 |
| Animaciones CSS activas en las ilustraciones | 0 |
| Texto del capítulo II tras navegar | Opacidad 1 |
| Scroll tras pulsar el indicador | 900 px, inmediato |
| Inicio del viaje | Correcto |
| Regreso al comienzo | Correcto, scroll 0 |
| Cambio en caliente de la preferencia | Triggers eliminados y recreados correctamente |

## 15. Diseño responsive

La composición alterna entre:

- **Escritorio (≥ 900 px):** capítulo I centrado; capítulos II y III
  asimétricos, con texto e ilustración en lados opuestos; transición centrada.
- **Móvil y tableta (< 900 px):** columna vertical centrada, ilustración sobre
  el texto.

Resultados por viewport:

| Viewport | Ancho de scroll | Alto de página | Alto del capítulo I | Botones del indicador | Scroll horizontal |
| --- | --- | --- | --- | --- | --- |
| 1440 × 900 | 1425 px | 3600 px | 900 px | 44 px (activo 49,2) | No |
| 1366 × 768 | 1351 px | 3124 px | 819,8 px | 44 px (activo 49,3) | No |
| 768 × 1024 | 768 px | 4096 px | 1024 px | 32 px (activo 35,8) | No |
| 390 × 844 | 390 px | 3376 px | 844 px | 32 px (activo 35,8) | No |
| 320 × 640 | 320 px | 2560 px | 640 px | 32 px (activo 35,8) | No |
| 844 × 390 | 844 px | 1560 px | 390 px | 32 px (activo 35,8) | No |

En 1440 × 900 y 1366 × 768 el ancho de scroll es menor que el viewport porque la
barra de desplazamiento ocupa el resto; no existe desbordamiento horizontal. En
todos los casos se comprobó que ningún bloque de contenido se solapa con el
indicador.

Capturas reales en `docs/capturas/etapa-04/`:

| Archivo | Contenido |
| --- | --- |
| `capitulo-01-desktop.png` | Capítulo I en 1440 × 900 |
| `capitulo-02-desktop.png` | Capítulo II en 1440 × 900 |
| `capitulo-03-desktop.png` | Capítulo III en 1440 × 900 |
| `transicion-final-desktop.png` | Transición final en 1440 × 900 |
| `capitulo-01-movil.png` | Capítulo I en 390 × 844 |
| `capitulo-02-movil.png` | Capítulo II en 390 × 844 |
| `capitulo-03-movil.png` | Capítulo III en 390 × 844 |
| `transicion-final-movil.png` | Transición final en 390 × 844 |
| `movimiento-reducido.png` | Capítulo I con movimiento reducido |
| `movil-320x640.png` | Capítulo I en 320 × 640 |
| `movil-horizontal-844x390.png` | Capítulo I en 844 × 390 |
| `narrativa-completa.png` | Captura completa de la narrativa |

## 16. Iluminación y fondo

Cada capítulo aplica una variación local de iluminación con un degradado radial
CSS en su pseudo-elemento `::before`:

- **Capítulo I:** violeta tenue en la zona superior central.
- **Capítulo II:** rosa cálido desplazado hacia la ilustración.
- **Capítulo III:** violeta profundo en la zona izquierda.
- **Transición:** oscuridad con un punto de luz central.

Estas capas no crean Canvas adicionales ni reinician las estrellas. El único
Canvas sigue siendo el de `UniverseBackground`, con su DPR máximo de 2, su pausa
por visibilidad y su modo estático con movimiento reducido. La marca de prueba
sobre el Canvas se conservó tras iniciar, volver y repetir el viaje.

## 17. Rendimiento y ciclo de vida

- Sin dependencias nuevas.
- Un solo Canvas y un solo bucle de fondo, heredados de la etapa 2.
- GSAP se reutiliza desde la instalación existente.
- Como máximo cuatro `ScrollTrigger` simultáneos y limpieza completa al salir.
- Animaciones sobre `transform`, `opacity` y trazos SVG; sin filtros de área
  amplia.
- `IntersectionObserver` para el capítulo activo, sin estado por fotograma.
- Listeners y observadores con limpieza en sus efectos.
- Las transiciones anteriores se revierten antes de crear una nueva.
- Repetir el viaje no acumula triggers, Canvas ni animaciones.

Build de producción:

| Métrica | Valor |
| --- | --- |
| Módulos transformados | 49 |
| CSS | 19,20 kB (4,91 kB gzip) |
| JavaScript | 365,55 kB (121,62 kB gzip) |
| Tiempo de build | 155–159 ms |

## 18. Validaciones realizadas e incidencias

### Validaciones realizadas

| Comprobación | Resultado |
| --- | --- |
| `npm.cmd run lint` | Sin errores ni advertencias |
| `npm.cmd run build` | Correcto, 49 módulos |
| `npm.cmd run dev` | Correcto, HTTP 200 |
| Edge headless + CDP | Correcto en todos los escenarios |
| Textos de capítulos y transición | Coinciden literalmente |
| `h1` / `h2` | 1 `h1` y 4 `h2` (tres capítulos y transición) |
| IDs SVG duplicados | 0 |
| Solapamiento contenido/indicador | 0 en los seis viewports |
| Scroll horizontal | No en los seis viewports |
| Rueda, teclado y táctil | Correctos |
| Indicador por clic y teclado | Correcto, con `aria-current` |
| Pista del capítulo I | Visible al inicio, se oculta al avanzar y desplaza al pulsarla |
| Foco al iniciar, navegar y volver | Correcto |
| Fondo persistente | Confirmado con marca en el Canvas |
| Repetición del viaje | Sin triggers ni Canvas acumulados |
| Movimiento reducido | Sin animaciones y con navegación funcional |
| Excepciones de JavaScript | 0 |
| Errores de consola | 0 |
| Errores del registro del navegador | 0 |

### Incidencias

1. **Importaciones relativas incorrectas en `JourneyLayout.jsx`:** el primer
   build falló con cinco módulos no resueltos. Se corrigieron las rutas y el
   build pasó a transformar 49 módulos.
2. **Contextos de GSAP acumulados al repetir el viaje:** se guardó la transición
   activa y se revierte antes de crear otra o al desmontar `App`. Dos viajes
   completos no acumulan contextos ni animaciones.
3. **Orden de tabulación del indicador:** se movió antes de la narrativa para que
   el teclado lo alcance justo después del `h1`, antes de la pista y del botón de
   regreso.
4. **`useRef` residual en `NarrativeSection`:** una versión intermedia del módulo
   provocó `ReferenceError: useRef is not defined`; se confirmó el componente
   final sin esa dependencia y se reinició el servidor de desarrollo.
5. **Gesto táctil sintético en CDP:** `Input.synthesizeScrollGesture` no produjo
   desplazamiento en Edge headless. Se sustituyó por eventos táctiles reales
   (`Input.dispatchTouchEvent`), que confirmaron el scroll natural de 0 a 525 px.
6. **Falso positivo del detector de solapamientos:** el primer arnés comparaba
   los botones del indicador consigo mismos. Se ajustó la prueba para comparar
   solo contenido y se confirmó que no hay solapamientos reales.

Las incidencias están documentadas en `docs/ERRORES.md`.

## 19. Pruebas pendientes y conclusión

### Pruebas pendientes

- Revisión visual en Firefox y Safari.
- Prueba con un lector de pantalla real.
- Prueba en dispositivos táctiles físicos y con distintos sistemas operativos.
- Medición de rendimiento en equipos de gama baja.
- Validación del despliegue en GitHub Pages, fuera del alcance de esta etapa.

### Conclusión

La etapa 4 cumple los objetivos narrativos, visuales, responsive, de
accesibilidad y rendimiento solicitados. La narrativa se integra con la
bienvenida y la transición existentes, el fondo permanece estable, la navegación
funciona con ratón, teclado y tacto, y el modo de movimiento reducido ofrece una
experiencia inmediata y estática. La etapa queda detenida a la espera de
aprobación para continuar con la etapa 5.
