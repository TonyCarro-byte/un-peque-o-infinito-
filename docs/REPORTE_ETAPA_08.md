# Informe de la etapa 8 — Pulido visual y optimización

**Proyecto:** Un pequeño infinito
**Fecha:** 9 de diciembre de 2026
**Estado:** Completada, pendiente de aprobación del usuario

## 1. Resumen ejecutivo

La etapa 8 no reconstruye la aplicación ni añade contenido: refina la experiencia
existente. Se revisaron la bienvenida, los capítulos I–III, la constelación, los
planetas, la dedicatoria y la navegación global. Las mejoras se centraron en
cuatro frentes: legibilidad, áreas táctiles, coherencia visual y trabajo
innecesario fuera de pantalla.

Los cambios visibles más relevantes son la unificación de la escala tipográfica
de las secciones, el aumento del contraste de los textos secundarios y del
indicador inactivo, y la ampliación del área táctil del indicador de capítulos de
32 a 44 px en móvil y tableta. También se añadieron respuestas de pulsación
discretas y `color-scheme: dark` para que los controles nativos y la barra de
desplazamiento acompañen la paleta oscura.

En el plano técnico se creó el hook `useInViewport`, que sustituye la lógica
duplicada de `IntersectionObserver` en planetas y dedicatoria y extiende la pausa
de animaciones decorativas a los capítulos y a la constelación. `StarField` evita
regenerar estrellas cuando un `resize` no cambia las dimensiones reales y marca
como pasivos los listeners de desplazamiento y puntero. El botón «Volver al
comienzo» queda deshabilitado mientras la carta se está abriendo.

La validación final superó 50 comprobaciones automatizadas con Edge headless y
DevTools Protocol, incluidos los seis viewports, el toque real en móvil, el
movimiento reducido, la consola sin errores y las 16 funcionalidades protegidas.
ESLint y el build de producción terminan sin errores. Se generaron 14 capturas
reales en `docs/capturas/etapa-08/`. No se modificó ningún texto aprobado, no se
instalaron dependencias, no se tocó `package-lock.json` y no se hizo ningún
commit ni despliegue.

## 2. Objetivos y alcance

### Objetivos

- Auditar visual y técnicamente toda la aplicación sin alterar su identidad.
- Corregir problemas reales de accesibilidad, contraste, responsive y rendimiento.
- Unificar decisiones visuales repetidas sin cambiar el orden narrativo.
- Reducir trabajo de animación y pintura cuando el contenido no está visible.
- Validar el resultado en los seis viewports y con movimiento reducido.
- Documentar el estado final y dejar la etapa 9 como única tarea pendiente.

### Incluido

- Revisión A–F: bienvenida, capítulos I–III, constelación, planetas, dedicatoria
  y navegación global.
- Tokens tipográficos y de color compartidos.
- Ajustes de contraste, foco, pulsación y áreas táctiles.
- Pausa de animaciones decorativas fuera del viewport.
- Optimizaciones puntuales en `StarField` y en los observadores de visibilidad.
- Validación automatizada real, capturas y documentación.

### Fuera de alcance

- Etapa 9, publicación en GitHub Pages, commits o despliegues.
- Cambios en textos, orden narrativo o contenido romántico.
- Nuevas secciones, fotos, música, backend, autenticación o persistencia.
- React Router, Canvas adicional, WebGL o imágenes externas.
- Dependencias nuevas o actualizaciones de paquetes.

## 3. Auditoría inicial

Antes de editar se registró una línea base real:

| Comprobación | Resultado inicial |
| --- | --- |
| `npm.cmd run lint` | Sin errores |
| `npm.cmd run build` | 82 módulos transformados |
| CSS | 59,41 kB · gzip 11,39 kB |
| JavaScript | 402,35 kB · gzip 129,62 kB |
| HTML | 1,08 kB · gzip 0,57 kB |
| Canvas | Uno solo, global y persistente |
| Viewports revisados | 1440×900, 1366×768, 768×1024, 390×844, 320×640, 844×390 |

La auditoría recorrió los estilos globales y de sección, la estructura de
`App.jsx` y `JourneyLayout`, la navegación del indicador, las animaciones de cada
capítulo, el Canvas, los hooks existentes y la documentación de las etapas 1–7.
Se comprobó que la arquitectura aprobada —React 19, Vite 8, GSAP, SVG/CSS, un
único Canvas y `gsap.context()`— se mantiene intacta.

## 4. Problemas identificados

| # | Problema | Impacto | Solución |
| --- | --- | --- | --- |
| 1 | El indicador medía 32 × 32 px en `max-width: 56.25rem` | Área táctil por debajo del mínimo de 44 px | Botones de 2,75 rem (44 px) en móvil y tableta |
| 2 | El indicador inactivo usaba opacidad 0,48 | Contraste bajo sobre el fondo estrellado | Opacidad 0,62, color `--color-text-muted` y borde más legible |
| 3 | Títulos e introducciones de sección usaban escalas distintas | Saltos tipográficos entre capítulos y cierre | Tokens `--font-size-section-*` compartidos |
| 4 | Animaciones de la constelación seguían activas fuera del viewport | Pintura y composición innecesarias | Pausa con `animation-play-state` y `useInViewport` |
| 5 | Ilustraciones de los capítulos seguían animándose fuera de pantalla | Trabajo continuo durante todo el recorrido | Pausa de respiración, pulsos, órbitas y flecha |
| 6 | `StarField` regeneraba estrellas y partículas en `resize` sin cambio real | Pérdida de posiciones y coste de generación | Guarda de dimensiones y DPR antes de reinicializar |
| 7 | Listeners de `resize` y puntero no declaraban `passive` | Advertencias y peor respuesta al desplazar | `{ passive: true }` en los listeners compatibles |
| 8 | Indicador, estrellas y sobre no tenían respuesta de pulsación | Sensación menos tangible en táctil | Estados `:active` discretos y `touch-action: manipulation` |
| 9 | El movimiento reducido conservaba escalados de hover y pulsación | Movimiento residual no deseado | Reglas `reduce` que eliminan `transform` |
| 10 | Los controles nativos podían renderizarse con esquema claro | Barra de desplazamiento discordante | `color-scheme: dark` en `:root` y meta |
| 11 | Planetas y dedicatoria duplicaban el observador de visibilidad | Código repetido y difícil de mantener | Hook `useInViewport` reutilizable |
| 12 | «Volver al comienzo» seguía activo durante la apertura de la carta | Podía interrumpir la secuencia | Se deshabilita mientras `isOpening` es verdadero |

Durante la validación apareció además un detalle real del observador: Chrome
considera «intersectando» una sección que solo toca el borde del viewport, con
proporción 0. Eso mantenía animándose el capítulo contiguo. El hook exige ahora
una proporción mayor que cero y aplica un `rootMargin` vertical de −1 px.

## 5. Mejoras visuales

### Escala tipográfica compartida

Se añadieron cuatro tokens en `src/styles/variables.css` y se aplicaron a los
capítulos, la constelación, los planetas y la dedicatoria:

| Token | Valor | Uso |
| --- | --- | --- |
| `--font-size-section-title` | `clamp(2.5rem, 5.2vw, 4.6rem)` | Títulos de sección en escritorio |
| `--font-size-section-title-mobile` | `clamp(2.2rem, 9.5vw, 3rem)` | Títulos en ≤ 30 rem |
| `--font-size-section-intro` | `clamp(1.08rem, 1.9vw, 1.4rem)` | Introducciones en cursiva |
| `--font-size-section-intro-mobile` | `clamp(1.02rem, 4.5vw, 1.2rem)` | Introducciones en ≤ 30 rem |

La identidad se conserva: serif para títulos, sans para textos secundarios,
cursiva para las introducciones y la misma paleta. Lo que cambia es la
consistencia entre secciones, no el carácter visual.

### Legibilidad y contraste

- Se añadió `--color-text-body` (0,86) para los párrafos principales.
- `--color-text-muted` pasó de 0,72 a 0,76 y `--color-text-subtle` de 0,5 a 0,6.
- Los mensajes de capítulo, las introducciones y los textos de apoyo usan ahora
  los tokens en lugar de valores literales repetidos.
- El indicador inactivo aumentó su opacidad de 0,48 a 0,62 y usa el color muted.

### Navegación y áreas táctiles

En `max-width: 56.25rem`, los botones del indicador pasan a 44 × 44 px, con
0,25 rem de separación y un margen derecho de 0,5 rem. Para que el indicador más
ancho no tape contenido, las secciones reservan ahora `--page-gutter + 2.75rem`
en capítulos, constelación, planetas y dedicatoria. La pista «Desliza para
continuar» mantiene una altura mínima de 44 px y `touch-action: manipulation`.

### Microinteracciones y movimiento reducido

- El indicador escala al pulsar y recupera su tamaño al soltar.
- Las estrellas de la constelación tienen un `:active` contenido.
- El sobre se hunde ligeramente al pulsarlo.
- Con `prefers-reduced-motion: reduce` se eliminan los desplazamientos y
  escalados de botones, indicador, estrellas y sobre; se conservan los cambios de
  color, borde y opacidad.
- `color-scheme: dark` y la meta correspondiente alinean la barra de
  desplazamiento y los controles nativos con la paleta nocturna.

## 6. Mejoras técnicas

### Hook `useInViewport`

Nuevo `src/hooks/useInViewport.js`. Observa una referencia y devuelve un booleano.
Solo cambia el estado al cruzar el umbral, se desconecta al desmontar y no genera
trabajo por fotograma. Sustituye el observador duplicado de `PlanetarySection` y
`DedicationSection`, y añade la pausa a `NarrativeChapter` y
`ConstellationSection`.

```js
const observer = new IntersectionObserver(
  ([entry]) =>
    setIsInViewport(entry.isIntersecting && entry.intersectionRatio > 0),
  { threshold, rootMargin: '-1px 0px -1px 0px' },
)
```

La proporción mayor que cero y el margen negativo evitan que una sección que solo
toca el borde se considere visible y siga animándose.

### Pausa de animaciones decorativas

- **Capítulos:** respiración, pulsos, órbitas y flecha de la pista.
- **Constelación:** glifo de estrellas pendientes, aura y chispas de la
  finalización.
- **Planetas y dedicatoria:** conservan la pausa que ya tenían, ahora mediante el
  hook compartido.

La pausa no altera el estado, las conexiones, el progreso ni la accesibilidad.

### Canvas

`StarField.resize()` compara ancho, alto y DPR antes de reinicializar. Si no
cambian, conserva estrellas, partículas y meteoros. Esto evita perder posiciones
cuando el navegador móvil muestra u oculta su barra y notifica un `resize` sin
cambio real de tamaño. Los listeners de `resize`, `pointermove`, `pointerout` y
`pointerleave` se registran como pasivos. Se mantienen el DPR máximo de 2, la
pausa con pestaña oculta, la limpieza de rAF, observadores y listeners, y la
compatibilidad con StrictMode.

### Ciclo de vida

- `NarrativeChapter`, `PlanetarySection` y `DedicationSection` dejaron de importar
  `useState`/`useEffect` cuando ya no los necesitaban.
- El observador se crea una vez por sección y se desconecta al desmontar.
- `gsap.context()` y `ScrollTrigger` conservan su limpieza y su comportamiento.
- No se añadió estado de React por fotograma ni se duplicó el Canvas.

## 7. Archivos modificados

| Archivo | Cambio |
| --- | --- |
| `src/styles/variables.css` | `color-scheme`, tokens de texto y escala tipográfica |
| `src/sections/NarrativeChapter.jsx` | Visibilidad con `useInViewport` y clase `chapter--visible` |
| `src/sections/NarrativeChapter.css` | Tokens, espacio del indicador y pausa de animaciones |
| `src/sections/ConstellationSection.jsx` | Visibilidad con `useInViewport` y clase `constellation--visible` |
| `src/sections/ConstellationSection.css` | Tokens, espacio del indicador y pausa de animaciones |
| `src/sections/PlanetarySection.jsx` | Observador sustituido por `useInViewport` |
| `src/sections/PlanetarySection.css` | Tokens y espacio del indicador |
| `src/sections/DedicationSection.jsx` | Observador compartido y botón de regreso deshabilitado al abrir |
| `src/sections/DedicationSection.css` | Tokens y espacio del indicador |
| `src/components/ui/ChapterIndicator.css` | 44 px en móvil, contraste, pulsación y movimiento reducido |
| `src/components/ui/constellation/ConstellationMap.css` | Pulsación de estrellas y movimiento reducido |
| `src/components/ui/JourneyButton.css` | Movimiento reducido sin desplazamientos |
| `src/components/ui/ScrollHint.css` | Altura mínima táctil y `touch-action` |
| `src/components/ui/dedication/CelestialEnvelope.css` | Pulsación del sobre y movimiento reducido |
| `src/components/effects/StarField.jsx` | Guarda de resize y listeners pasivos |
| `index.html` | Meta `color-scheme` oscuro |

No se modificaron los textos de `src/data/messages.js`, el orden narrativo, las
dependencias ni `package-lock.json`.

## 8. Archivos creados y eliminados

### Creados

| Archivo | Responsabilidad |
| --- | --- |
| `src/hooks/useInViewport.js` | Visibilidad de sección con `IntersectionObserver` |
| `docs/REPORTE_ETAPA_08.md` | Este informe |
| `docs/capturas/etapa-08/*.png` | 14 capturas reales de la validación |

### Eliminados

No se eliminó ningún archivo. Tampoco se retiraron funcionalidades, controles ni
textos. La estructura de carpetas y los recursos de las etapas 1–7 se conservan.

## 9. Validaciones realizadas

### Comandos

- `npm.cmd run lint`: sin errores.
- `npm.cmd run build`: correcto, 83 módulos transformados.
- Servidor de desarrollo propio en `127.0.0.1:5173` y Edge headless 158 con CDP
  en `127.0.0.1:9222`.

### 50 comprobaciones automatizadas

Se superaron las 50 comprobaciones del arnés, entre ellas:

- Canvas único, bienvenida, inicio y reinicio sin recargar.
- Orden narrativo y los seis destinos del indicador.
- Desplazamiento con rueda y teclado.
- Siete estrellas, progreso, finalización y conservación.
- Cinco planetas, Cariño inicial, navegación circular y ambientación.
- Sobre cerrado, apertura de 2.520 ms, foco, carta exacta, escena final y
  conservación.
- Estructura semántica de la carta.
- Seis viewports sin scroll horizontal, sin solapes y con áreas táctiles de 44 px.
- Toque real en 390 × 844.
- Movimiento reducido: cero animaciones, apertura en 14 ms, reinicio en 7 ms.
- Enter y espacio abren el sobre.
- Consola sin errores durante toda la auditoría.

### Resultado por viewport

| Viewport | Scroll horizontal | Solapes | Controles < 44 px |
| --- | --- | --- | --- |
| 1440 × 900 | No | No | 0 |
| 1366 × 768 | No | No | 0 |
| 768 × 1024 | No | No | 0 |
| 390 × 844 | No | No | 0 |
| 320 × 640 | No | No | 0 |
| 844 × 390 | No | No | 0 |

### 16 funcionalidades protegidas

| # | Funcionalidad | Resultado |
| --- | --- | --- |
| 1 | Inicio y regreso | Correcto |
| 2 | Capítulos I–III | Correcto |
| 3 | Scroll con rueda y teclado | Correcto |
| 4 | Indicador de capítulos | Correcto |
| 5 | Siete estrellas | Correcto |
| 6 | Progreso de constelación | Correcto |
| 7 | Cinco planetas | Correcto |
| 8 | Navegación circular | Correcto |
| 9 | Sobre y apertura | Correcto |
| 10 | Conservación de la carta | Correcto |
| 11 | Escena final | Correcto |
| 12 | Reinicio del viaje | Correcto |
| 13 | Constelación a cero | Correcto |
| 14 | Cariño inicial | Correcto |
| 15 | Canvas único | Correcto |
| 16 | Movimiento reducido | Correcto |

## 10. Comparación de rendimiento

### Tamaños de producción

| Recurso | Etapa 7 | Etapa 8 | Diferencia |
| --- | --- | --- | --- |
| CSS | 59,41 kB · 11,39 kB gzip | 61,63 kB · 11,62 kB gzip | +2,22 kB · +0,23 kB |
| JavaScript | 402,35 kB · 129,62 kB gzip | 402,40 kB · 129,70 kB gzip | +0,05 kB · +0,08 kB |
| HTML | 1,08 kB · 0,57 kB gzip | 1,12 kB · 0,58 kB gzip | +0,04 kB · +0,01 kB |
| Módulos | 82 | 83 | +1 |

El aumento de CSS corresponde a los tokens, las reglas de pausa, las áreas
táctiles, los estados de pulsación y los comentarios que los justifican. El
JavaScript apenas cambia porque el hook nuevo sustituye código que ya existía en
dos secciones. El HTML crece por la meta `color-scheme`.

### Trabajo en ejecución

- Un único Canvas y un único bucle, sin cambios.
- Seis observadores ligeros, uno por sección, que solo actualizan un booleano.
- Animaciones decorativas pausadas fuera del viewport en capítulos,
  constelación, planetas y dedicatoria.
- `StarField` conserva sus estrellas si el tamaño real no cambia.
- Con movimiento reducido: cero animaciones en ejecución.
- Tras un viaje completo y un reinicio: 6 → 6 `ScrollTrigger`, sin acumulación.
- Sin estado de React por fotograma y sin listeners duplicados.

La comparación es honesta: el CSS crece ligeramente y hay más observadores porque
ahora también se pausan capítulos y constelación. El beneficio está en menos
pintura continua fuera de pantalla y en menos regeneración del Canvas.

## 11. Capturas generadas

Todas las capturas son reales, tomadas con `Page.captureScreenshot` sobre Edge
headless, sin montajes ni imágenes sintéticas. Están en
`docs/capturas/etapa-08/`.

| Archivo | Contenido |
| --- | --- |
| `01-bienvenida-escritorio.png` | Bienvenida en 1440 × 900 |
| `02-capitulo-i-escritorio.png` | Capítulo I en escritorio |
| `03-constelacion-progreso.png` | Constelación con tres estrellas descubiertas |
| `04-planetas-escritorio.png` | Sistema planetario con Admiración activa |
| `05-sobre-cerrado-escritorio.png` | Dedicatoria cerrada |
| `06-carta-abierta-escritorio.png` | Carta abierta en escritorio |
| `07-escena-final-escritorio.png` | Escena final y reinicio |
| `08-capitulo-i-movil.png` | Capítulo I en 390 × 844 con el indicador de 44 px |
| `09-planetas-movil.png` | Planetas en móvil |
| `10-sobre-cerrado-movil.png` | Sobre cerrado en móvil |
| `11-carta-abierta-movil.png` | Carta abierta en móvil |
| `12-capitulo-320x640.png` | Capítulo I en 320 × 640 |
| `13-capitulo-844x390.png` | Capítulo I en horizontal de poca altura |
| `14-movimiento-reducido.png` | Capítulo I con movimiento reducido |

## 12. Limitaciones

- No se instalaron herramientas de perfilado ni Lighthouse. La mejora de
  rendimiento se apoya en las rutas de código, el número de animaciones y las
  mediciones del arnés, no en una captura de CPU.
- Las pruebas se ejecutaron en Edge/Chromium headless. No se cubrieron Firefox,
  Safari ni dispositivos físicos.
- La emulación móvil no reproduce al cien por cien la barra del navegador ni los
  gestos del sistema; por eso las secciones usan `100svh` y el layout se validó
  también en 320 × 640 y 844 × 390.
- Si el navegador no implementa `IntersectionObserver`, el hook devuelve
  `true` y las animaciones siguen activas; la funcionalidad no se rompe.
- El ancho de la barra de desplazamiento varía entre sistemas. Las mediciones
  reflejan el Chrome/Edge headless de este equipo.
- `color-scheme: dark` cambia la apariencia de controles nativos y barra de
  desplazamiento; es intencionado, pero puede diferir entre navegadores.
- Siguen fuera de alcance la persistencia, el backend, la música, las fotos y el
  despliegue.

## 13. Pruebas manuales recomendadas

1. Abrir la bienvenida y comprobar que la luna, el texto y el botón mantienen su
   composición y su entrada suave.
2. Iniciar el viaje y recorrer los capítulos I–III con rueda, tacto y teclado.
3. En 390 × 844, pulsar cada punto del indicador y verificar que el área táctil
   es cómoda y que no tapa el contenido.
4. Descubrir una estrella, comprobar el progreso y completar las siete para ver
   la celebración.
5. Recorrer los cinco planetas con «Anterior» y «Siguiente», incluidos los saltos
   circulares, y observar la ambientación.
6. Abrir la carta, comprobar el foco en «Para ti...», leer los cinco párrafos y
   usar «Volver a vivir este viaje».
7. Navegar fuera de la dedicatoria y volver: la carta debe seguir abierta sin
   repetir la apertura.
8. Activar «Reducir movimiento» en el sistema y repetir el recorrido: sin
   animaciones decorativas, apertura inmediata y navegación funcional.
9. Redimensionar la ventana y desplazar la página para confirmar que el Canvas no
   parpadea ni pierde estrellas.
10. Revisar la consola del navegador durante todo el recorrido: no debe haber
    errores.

## 14. Tareas pendientes

- Aprobación de la etapa 8 por parte del usuario.
- Etapa 9: publicación en GitHub Pages, incluida la revisión de `base: './'`, la
  comprobación del build desplegado y la actualización de la documentación de
  publicación.
- Verificación opcional en un dispositivo móvil real y en Firefox/Safari.
- Perfilado opcional con Lighthouse o las herramientas del navegador si se desea
  cuantificar la mejora de pintura.
- No se han realizado commits ni despliegues; siguen pendientes por indicación
  expresa.
