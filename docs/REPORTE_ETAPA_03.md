# Informe de la etapa 3 — Pantalla de bienvenida

**Proyecto:** Un pequeño infinito
**Fecha:** 3 de diciembre de 2026
**Estado:** Completada, pendiente de aprobación del usuario

## 1. Resumen ejecutivo

La etapa 3 sustituye la pantalla provisional por la bienvenida definitiva y
añade una pantalla intermedia de comprobación. La nueva composición incluye una
luna creciente decorativa, el encabezado, el título, un separador, el mensaje
original, el botón «Iniciar viaje» y el texto «Hay algo que quiero mostrarte...».

La entrada se resuelve con una única línea temporal de GSAP de 2,85 segundos. Al
pulsar el botón, la bienvenida se desvanece, la luna se escala, un velo luminoso
cubre la pantalla y aparece «Nuestro viaje apenas comienza...» con el botón
«Volver al comienzo». El fondo espacial permanece montado durante todo el
recorrido.

Las validaciones con ESLint, build de producción y Edge headless no registraron
errores. Los cinco viewports solicitados y el móvil horizontal no presentan
desbordamiento horizontal ni recortes. El modo de movimiento reducido muestra el
contenido de inmediato y detiene por completo las animaciones.

## 2. Objetivo y alcance

### Objetivo

Implementar la pantalla de bienvenida definitiva y una transición provisional
hacia la futura narrativa, conservando el universo dinámico aprobado en la
etapa 2.

### Incluido

- Composición vertical centrada con luna, encabezado, título, separador,
  mensaje, botón y texto secundario.
- Componente `Moon` reutilizable con SVG y CSS.
- Componente `JourneyButton` reutilizable con variante principal y discreta.
- Entrada con GSAP, limpieza y compatibilidad con React StrictMode.
- Pantalla provisional `JourneyPreviewSection`.
- Transición de ida y vuelta sin React Router.
- Gestión de foco y movimiento reducido.
- Validación responsive, capturas y documentación.

### Fuera de alcance

- Narrativa romántica de la etapa 4.
- Constelación interactiva, planetas y dedicatoria final.
- Audio, música o efectos de sonido.
- Persistencia, backend o rutas.
- Commits y despliegue.

## 3. Metodología de trabajo

1. Inspección de la documentación y del código existente.
2. Creación de los mensajes centralizados y de los componentes reutilizables.
3. Implementación de la composición y de la línea temporal de entrada.
4. Implementación del estado de pantalla y de la transición en `App.jsx`.
5. Ejecución de ESLint, del build de producción y del servidor de desarrollo.
6. Validación automatizada con Edge headless y DevTools Protocol.
7. Revisión visual de las capturas reales.
8. Corrección del tamaño de la luna y del anillo de foco del título.
9. Repetición completa de la validación.
10. Actualización de la documentación.

No se instalaron dependencias nuevas. GSAP ya formaba parte del proyecto desde
la etapa 1.

## 4. Archivos creados

| Archivo | Responsabilidad |
| --- | --- |
| `src/components/ui/Moon.jsx` | Luna creciente decorativa con SVG, halo, órbitas y estrellas |
| `src/components/ui/Moon.css` | Estilos, tamaños y animaciones de la luna |
| `src/components/ui/JourneyButton.jsx` | Botón semántico reutilizable |
| `src/components/ui/JourneyButton.css` | Estilos de las variantes principal y discreta |
| `src/sections/JourneyPreviewSection.jsx` | Pantalla provisional posterior al inicio |
| `src/sections/JourneyPreviewSection.css` | Estilos de la pantalla provisional |
| `docs/REPORTE_ETAPA_03.md` | Este informe |
| `docs/capturas/etapa-03/*.png` | Ocho capturas reales de la validación |

## 5. Archivos modificados

| Archivo | Cambio |
| --- | --- |
| `src/App.jsx` | Estados `welcome`/`preview`, transición, velo, bloqueo de repeticiones y foco |
| `src/sections/WelcomeSection.jsx` | Nueva composición y línea temporal de entrada |
| `src/sections/WelcomeSection.css` | Estilos de la nueva bienvenida y tamaños responsive |
| `src/data/messages.js` | Nuevas claves `eyebrow`, `cta` y objeto `journeyPreview` |
| `src/styles/animations.css` | Velo luminoso y retirada de animaciones CSS duplicadas |
| `docs/PROGRESO.md` | Etapa 3 marcada como completada |
| `docs/DECISIONES.md` | Decisiones de luna, botón, GSAP, transición, foco y responsive |
| `docs/ERRORES.md` | Incidencias reales de la etapa 3 |
| `README.md` | Estado, estructura, sección de bienvenida y documentación |

Los textos originales `title`, `message` y `secondary` se conservaron
literalmente.

## 6. Composición y contenido

La pantalla se organiza en una columna centrada:

1. Luna creciente.
2. Encabezado «Una dedicatoria para ti».
3. Título principal «Un pequeño infinito».
4. Separador con rombo central.
5. Mensaje «En un universo tan inmenso, qué bonito fue coincidir contigo.».
6. Botón «Iniciar viaje».
7. Texto secundario «Hay algo que quiero mostrarte...».

El contenido se limita a `46rem`, usa `clamp()` para tipografía y espaciado, y
se centra con una cuadrícula de altura mínima `100svh`. El velo local detrás del
texto mejora la legibilidad sin ocultar las estrellas ni las nebulosas.

La pantalla provisional contiene un único título «Nuestro viaje apenas
comienza...», una estrella decorativa y el botón «Volver al comienzo».

## 7. Luna decorativa

`Moon` se construyó con SVG y CSS, sin imágenes externas:

- Cuerpo con `viewBox="0 0 240 240"` y máscara de fase creciente.
- Degradado radial de blanco cálido a violeta y sombra lineal.
- Halo exterior con dos degradados radiales.
- Dos órbitas elípticas con rotación lenta de 140 segundos.
- Tres puntos luminosos con brillo asíncrono.
- Dos estrellas de cuatro puntas con titilación.
- Flotación de 11 segundos y respiración de 10 segundos.
- `aria-hidden="true"`, `pointer-events: none` y ningún elemento enfocable.
- Sin filtros de área amplia; solo un `drop-shadow` pequeño en las estrellas.

Tamaños medidos:

| Contexto | Expresión CSS | Tamaño real |
| --- | --- | --- |
| 1440 × 900 | `clamp(7.5rem, 10.5vw, 10rem)` | 151,2 px |
| 1366 × 768 | `clamp(7.5rem, 10.5vw, 10rem)` | 143,4 px |
| 768 × 1024 | `clamp(7.5rem, 10.5vw, 10rem)` | 120 px |
| 390 × 844 | `clamp(5.3rem, 26vw, 7.5rem)` | 101,4 px |
| 320 × 640 | `clamp(5.3rem, 26vw, 7.5rem)` | 84,8 px |
| 844 × 390 | `clamp(5.5rem, 22vh, 8rem)` | 88 px |

Con movimiento reducido, `animationName` es `none` tanto en la luna como en las
órbitas.

## 8. Botón de viaje

`JourneyButton` es un `<button type="button">` semántico con:

- Forma de píldora, degradado violeta translúcido y borde rosa/violeta.
- Texto cálido en mayúsculas y flecha SVG decorativa.
- Hover solo en dispositivos con puntero.
- Estado activo con una ligera compresión.
- Foco visible con anillo rosa y separación de 4 px.
- Estado deshabilitado durante la transición.
- Altura mínima de 48 px; 44 px en pantallas de poca altura.
- Variante `ghost` para «Volver al comienzo».

El botón principal mide 220,5 × 48 px en escritorio y 205,5 × 48 px en móvil. En
móvil horizontal mide 44 px de alto por la regla de poca altura.

## 9. Animación de entrada

La entrada usa una única línea temporal de GSAP dentro de `WelcomeSection`,
creada en `useLayoutEffect` y limitada con `gsap.context()`:

| Elemento | Inicio | Duración |
| --- | --- | --- |
| Luna | 0 s | 1,1 s |
| Encabezado | 0,45 s | 0,7 s |
| Título | 0,65 s | 1 s |
| Separador | 1,2 s | 0,7 s |
| Mensaje | 1,35 s | 0,9 s |
| Botón | 1,75 s | 0,8 s |
| Texto secundario | 2,05 s | 0,8 s |

La línea temporal termina a los 2,85 segundos. Se animan opacidad,
desplazamiento, escala y un desenfoque ligero del título que se retira con
`clearProps: 'filter'`. La limpieza ejecuta `context.revert()`.

Primeras apariciones medidas a 1440 × 900, contadas desde el montaje:

| Elemento | Primera opacidad > 0,06 |
| --- | --- |
| Luna | 0 ms |
| Encabezado | 462 ms |
| Título | 696 ms |
| Separador y mensaje | 1398 ms |
| Botón | 1788 ms |
| Texto secundario | 2098 ms |

## 10. Transición y pantalla provisional

`App.jsx` mantiene los estados `welcome` y `preview`. La transición de ida:

1. Desvanece y desplaza `.welcome__content` durante 0,55 s.
2. Escala `.welcome__moon` hasta 1,12 durante 0,85 s.
3. Sube la opacidad del velo luminoso durante 0,7 s.
4. Cambia el estado al completarse la línea temporal.

La vuelta desvanece la pantalla provisional y vuelve a subir el velo. La
finalización la controla `onComplete` de GSAP, sin temporizadores adicionales.

El bloqueo se apoya en `busyRef`: mientras una transición está en curso, las
activaciones adicionales se ignoran. En la prueba de triple clic solo se creó
una pantalla provisional y un único `h1`.

`UniverseBackground` queda fuera del cambio condicional. La marca colocada
sobre el Canvas (`data-stage3-marker="kept"`) se conservó después de iniciar el
viaje, volver al comienzo y repetir el recorrido. El Canvas siguió siendo único y
mantuvo sus dimensiones.

## 11. Estado, foco y accesibilidad

- Cada pantalla contiene un único `h1`.
- El título de la pantalla recién mostrada recibe el foco con
  `focus({ preventScroll: true })`.
- El encabezado no dibuja anillo de foco porque no es interactivo; los botones sí
  conservan `:focus-visible`.
- La luna, las órbitas, los puntos, las estrellas y el velo están ocultos a
  lectores de pantalla.
- No hay controles ocultos ni elementos enfocables fuera de pantalla.
- Los botones son elementos HTML nativos y mantienen un área táctil de al menos
  44 px.
- El contraste del texto se refuerza con el velo local y sombras suaves.

Prueba de teclado realizada con CDP:

1. `Tab` desde el cuerpo enfoca el botón «Iniciar viaje».
2. `Enter` inicia el viaje.
3. El foco pasa a `#journey-preview-title`.
4. «Volver al comienzo» devuelve a la bienvenida.
5. El foco pasa a `#welcome-title`.

## 12. Movimiento reducido

Con `prefers-reduced-motion: reduce`:

- `WelcomeSection` no crea ninguna línea temporal.
- El contenido aparece visible desde el primer pintado.
- La luna y las órbitas tienen `animation-name: none`.
- No hay flotación, respiración, rotación, titilación ni brillo pulsante.
- La transición de ida y vuelta es inmediata, sin escalados ni desenfoques.
- El fondo dibuja un único fotograma estático y no inicia el bucle.

Resultados medidos:

| Comprobación | Resultado |
| --- | --- |
| `matchMedia('(prefers-reduced-motion: reduce)')` | `true` |
| Fotogramas de `requestAnimationFrame` en 1200 ms | 0 |
| Llamadas a `clearRect` por segundo | 0 |
| `animation-name` de la luna | `none` |
| `animation-name` de las órbitas | `none` |
| Inicio del viaje | Correcto |
| Regreso al comienzo | Correcto |
| Foco tras cada cambio | Correcto |

## 13. Responsive y resultados por viewport

| Viewport | `scrollWidth` | `scrollHeight` | Scroll horizontal | Luna | Último contenido |
| --- | --- | --- | --- | --- | --- |
| 1440 × 900 | 1440 | 900 | No | 151,2 px | 775,5 px |
| 1366 × 768 | 1366 | 768 | No | 143,4 px | 695,4 px |
| 768 × 1024 | 768 | 1024 | No | 120 px | 741,8 px |
| 390 × 844 | 390 | 844 | No | 101,4 px | 625,6 px |
| 320 × 640 | 320 | 640 | No | 84,8 px | 532,1 px |
| 844 × 390 | 844 | 390 | No | 88 px | 338 px |

En todos los casos el contenido cabe dentro del viewport, no hay recortes y el
documento no genera scroll horizontal. Si la altura fuese aún menor, la página
permitiría desplazamiento vertical natural.

Capturas reales en `docs/capturas/etapa-03/`:

| Archivo | Contenido |
| --- | --- |
| `desktop-1440x900.png` | Bienvenida en escritorio grande |
| `desktop-1366x768.png` | Bienvenida en portátil |
| `tablet-768x1024.png` | Bienvenida en tableta vertical |
| `movil-390x844.png` | Bienvenida en móvil |
| `movil-320x640.png` | Bienvenida en móvil pequeño |
| `movil-horizontal-844x390.png` | Bienvenida en móvil horizontal |
| `viaje-iniciado.png` | Pantalla «Nuestro viaje apenas comienza...» |
| `movimiento-reducido.png` | Bienvenida con movimiento reducido |

## 14. Rendimiento y ciclo de vida

- Sin dependencias nuevas, Canvas adicional ni WebGL.
- Una sola línea temporal de entrada y una por transición.
- Solo se animan `transform`, `opacity` y un `filter` breve en el título.
- Sin `setInterval` ni esperas artificiales.
- `gsap.context()` se revierte en cada limpieza; la transición se revierte al
  desmontar `App`.
- El fondo no se reinicia: mismo Canvas, mismo bucle y mismas nebulosas.
- Pausa del fondo al ocultar la pestaña, heredada de la etapa 2.
- El bucle del fondo mantuvo 61 llamadas a `clearRect` por segundo en Edge
  headless, tanto en bienvenida como en la pantalla provisional.

Build de producción:

| Métrica | Valor |
| --- | --- |
| Módulos transformados | 36 |
| CSS | 11,86 kB (3,52 kB gzip) |
| JavaScript | 306,08 kB (100,85 kB gzip) |
| Tiempo de build | 244 ms |

El aumento de JavaScript respecto a la etapa 2 corresponde a la incorporación de
GSAP al bundle.

## 15. Validaciones, incidencias y conclusión

### Validaciones realizadas

| Comprobación | Resultado |
| --- | --- |
| `npm.cmd run lint` | Sin errores ni advertencias |
| `npm.cmd run build` | Correcto, 36 módulos, 244 ms |
| `npm.cmd run dev` | Correcto, HTTP 200; listo en 502 ms (puerto 5174 para la comprobación) |
| Edge headless + CDP | Correcto en todos los escenarios |
| Excepciones de JavaScript | 0 |
| Errores de consola | 0 |
| Errores del registro del navegador | 0 |
| Entrada GSAP | 2,85 s, orden correcto |
| Inicio con ratón | Correcto |
| Inicio con teclado | Correcto |
| Regreso al comienzo | Correcto |
| Activaciones repetidas | Ignoradas, una sola pantalla |
| Fondo persistente | Confirmado con marca en el Canvas |
| Movimiento reducido | Sin animación, transiciones funcionales |
| Cinco viewports + horizontal | Sin scroll horizontal ni recortes |

### Incidencias

1. **Prueba de teclado con CDP:** el primer `Enter` simulado no activaba el
   botón porque faltaba el campo `text` en el evento. Se corrigió el arnés de
   prueba; la aplicación funcionaba correctamente.
2. **Anillo de foco en el título:** el foco programático tras una interacción de
   teclado dibujaba un recuadro rosa alrededor del `h1`. Se retiró el contorno de
   los títulos no interactivos y se regeneraron las capturas.

Ambas incidencias están documentadas en `docs/ERRORES.md`.

### Pruebas pendientes

- Revisión visual en navegadores distintos de Edge.
- Prueba con lector de pantalla real.
- Prueba en dispositivos táctiles físicos.
- Validación del despliegue en GitHub Pages, fuera del alcance de esta etapa.

### Conclusión

La etapa 3 cumple los objetivos funcionales, visuales, responsive, de
accesibilidad y rendimiento solicitados. La bienvenida definitiva y la
transición provisional funcionan sin errores, el fondo permanece estable y el
modo de movimiento reducido ofrece una experiencia inmediata y estática. La
etapa queda detenida a la espera de aprobación para continuar con la etapa 4.
