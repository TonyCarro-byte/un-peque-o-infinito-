# Registro de errores

Este documento recoge únicamente errores encontrados durante el desarrollo real
del proyecto.

## Error 1 — PowerShell bloquea `npm.ps1`

- **Descripción:** al ejecutar `npm --version`, PowerShell mostró el error
  `No se puede cargar el archivo C:\Program Files\nodejs\npm.ps1 porque la ejecución de scripts está deshabilitada en este sistema`.
- **Causa:** la política de ejecución de PowerShell del equipo impide ejecutar
  el script `npm.ps1`.
- **Solución aplicada:** se utilizó `npm.cmd`, que invoca el ejecutable de npm
  sin depender de la política de scripts de PowerShell.
- **Estado final:** resuelto. Todos los comandos de instalación y validación se
  ejecutan con `npm.cmd`.

## Error 2 — La plantilla actual de Vite no incluye ESLint

- **Descripción:** al generar el proyecto con `create-vite@9.4.0` y la plantilla
  `react`, el resultado incluyó `oxlint` en lugar de ESLint y no generó
  `eslint.config.js`.
- **Causa:** la plantilla oficial cambió su herramienta de linting
  predeterminada, pero el requisito de esta etapa exige ESLint.
- **Solución aplicada:** se instalaron `eslint`, `@eslint/js`, `globals`,
  `eslint-plugin-react-hooks` y `eslint-plugin-react-refresh`, se creó
  `eslint.config.js` con configuración plana y se definió el script
  `npm run lint` como `eslint .`.
- **Estado final:** resuelto. ESLint se ejecuta correctamente y el proyecto no
  conserva dependencias de `oxlint`.

## Error 3 — `setState` síncrono dentro de un efecto en `useReducedMotion`

- **Descripción:** al ejecutar `npm.cmd run lint` durante la etapa 2, ESLint
  reportó `react-hooks/set-state-in-effect` en
  `src/hooks/useReducedMotion.js`, señalando que llamar a
  `setPrefersReducedMotion` dentro del cuerpo del efecto provoca renders en
  cascada.
- **Causa:** la regla de React Hooks de la versión instalada desaconseja
  sincronizar estado de React manualmente dentro de un efecto cuando existe una
  fuente externa observable.
- **Solución aplicada:** se reescribió el hook con `useSyncExternalStore`,
  suscribiéndose directamente a `window.matchMedia` y leyendo el valor con un
  snapshot booleano. Esto elimina el `setState` dentro del efecto y mantiene la
  actualización en caliente.
- **Estado final:** resuelto. `npm.cmd run lint` termina sin errores.

## Error 4 — El Canvas no coincidía con su contenedor tras cambios de layout

- **Descripción:** durante la validación con movimiento reducido, el Canvas
  tenía 1425 px de ancho mientras su contenedor medía 1440 px. El fondo se veía
  correctamente, pero el backing store quedaba desincronizado y podía perder
  nitidez.
- **Causa:** el tamaño cambió al asentarse el layout —por ejemplo, al aparecer o
  desaparecer la barra de desplazamiento o al cargar las fuentes—, pero no se
  produjo un evento `resize` de ventana que actualizara el Canvas.
- **Solución aplicada:** se añadió un `ResizeObserver` sobre el propio Canvas,
  además del listener de `resize`, ambos con coalescencia mediante
  `requestAnimationFrame`. El observador se desconecta en la limpieza del
  efecto.
- **Estado final:** resuelto. Las comprobaciones posteriores confirman
  `backingStoreMatchesCss: true` a 1440 × 900, 390 × 844 y 320 × 640, y tras un
  redimensionado a 800 × 600.

## Error 5 — La prueba de teclado con CDP no activaba el botón

- **Descripción:** en la primera validación automatizada de la etapa 3, la tecla
  `Tab` enfocaba correctamente el botón «Iniciar viaje», pero el `Enter`
  simulado no producía el clic y la pantalla provisional no aparecía.
- **Causa:** el script enviaba `Input.dispatchKeyEvent` con `keyDown` y `keyUp`
  sin el campo `text`, por lo que Chromium no sintetizaba la activación nativa
  del botón. El fallo estaba en el arnés de prueba, no en la aplicación.
- **Solución aplicada:** se añadió `text: '\r'` y `unmodifiedText: '\r'` al
  evento `keyDown`. La validación posterior confirmó que `Enter` inicia el viaje
  y que el foco pasa al título de la pantalla provisional.
- **Estado final:** resuelto. La navegación por teclado funciona con eventos
  reales del navegador.

## Error 6 — Anillo de foco alrededor del título de la pantalla

- **Descripción:** al iniciar el viaje con teclado, la captura de «viaje
  iniciado» mostraba un recuadro rosa de gran tamaño alrededor de «Nuestro viaje
  apenas comienza...».
- **Causa:** el foco programático sobre el `h1` se producía después de una
  interacción de teclado, por lo que el navegador aplicaba `:focus-visible`. El
  encabezado no es un control interactivo y el anillo resultaba visualmente
  confuso.
- **Solución aplicada:** se mantuvo el traslado de foco para lectores de
  pantalla, pero se eliminó el contorno en `:focus` y `:focus-visible` de los
  títulos. Los botones conservan su anillo de foco visible.
- **Estado final:** resuelto. Las capturas se regeneraron sin el recuadro y la
  navegación por teclado sigue funcionando.

## Error 7 — Importaciones relativas incorrectas en `JourneyLayout`

- **Descripción:** el primer build de la etapa 4 falló con cinco errores
  `UNRESOLVED_IMPORT` al no encontrar `ChapterIndicator`, `messages`, los hooks y
  `NarrativeSection`.
- **Causa:** las rutas se habían escrito como si el archivo estuviera en `src/`,
  pero `JourneyLayout.jsx` vive en `src/components/layout/`.
- **Solución aplicada:** se corrigieron las rutas a `../ui/`, `../../data/`,
  `../../hooks/` y `../../sections/`. El build pasó a transformar 49 módulos.
- **Estado final:** resuelto. `npm.cmd run lint` y `npm.cmd run build` terminan
  sin errores.

## Error 8 — El gesto táctil sintético de CDP no desplazaba la página

- **Descripción:** al validar el scroll táctil con
  `Input.synthesizeScrollGesture`, `window.scrollY` permanecía en 0 tanto con
  distancia positiva como negativa.
- **Causa:** el gesto sintético no producía desplazamiento en esta configuración
  de Edge headless, aunque el resto de la emulación móvil funcionaba.
- **Solución aplicada:** se sustituyó por una secuencia real de
  `Input.dispatchTouchEvent` (`touchStart`, varios `touchMove` y `touchEnd`). La
  página se desplazó de 0 a 525 px.
- **Estado final:** resuelto. El fallo estaba en el arnés de prueba; el scroll
  táctil de la aplicación funciona.

## Error 9 — Falso positivo del detector de solapamientos

- **Descripción:** la primera medición reportó entre 4 y 8 solapamientos entre el
  indicador y el contenido en los viewports pequeños.
- **Causa:** el selector de elementos comparados incluía todos los botones de
  `.journey`, de modo que cada botón del indicador se comparaba consigo mismo y
  con el botón activo escalado.
- **Solución aplicada:** la comparación se limitó a `.chapter__content` y
  `.chapter__visual`. La medición posterior dio 0 solapamientos reales en los
  seis viewports.
- **Estado final:** resuelto. El fallo estaba en el arnés de prueba, no en la
  aplicación.

## Error 10 — Contextos de GSAP acumulados al repetir el viaje

- **Descripción:** al iniciar el viaje, volver a la bienvenida y repetir el
  recorrido, las transiciones anteriores podían conservar sus contextos de GSAP
  y sus tweens asociados.
- **Causa:** cada transición creaba un contexto nuevo sin revertir el anterior.
  Repetir el viaje varias veces acumulaba trabajo innecesario y podía mezclar
  animaciones sobre el velo y las pantallas.
- **Solución aplicada:** se guardó el contexto activo en `transitionRef` y se
  ejecuta `revert()` antes de crear una transición nueva y al desmontar `App`.
  También se cancelan los tweens del velo y de `.journey` antes de la vuelta.
- **Estado final:** resuelto. Dos viajes completos mantienen el número esperado
  de `ScrollTrigger` y el Canvas único; no se acumulan contextos ni animaciones.

## Error 11 — El indicador quedaba detrás de la narrativa en el orden de tabulación

- **Descripción:** al navegar con el teclado, el foco recorría primero los
  controles de los capítulos antes de alcanzar el indicador fijo, un orden poco
  natural para una navegación global.
- **Causa:** el indicador se renderizaba después de `NarrativeSection` en el DOM,
  aunque visualmente estuviera a la derecha.
- **Solución aplicada:** se movió `ChapterIndicator` antes de la narrativa. El
  orden resultante es `h1` → indicador I a ✦ → pista del capítulo I → botón de
  regreso.
- **Estado final:** resuelto. La primera pulsación de `Tab` enfoca el indicador
  del capítulo I y la navegación por teclado funciona en el orden previsto.

## Error 12 — `useRef` sin definir en `NarrativeSection` durante una limpieza

- **Descripción:** mientras se simplificaba `NarrativeSection`, el servidor de
  desarrollo mostró `ReferenceError: useRef is not defined` y la narrativa no
  llegaba a renderizarse.
- **Causa:** se eliminó la importación de `useRef` y la referencia al contenedor
  que ya no se utilizaba, pero una versión intermedia del módulo siguió sirviendo
  una referencia residual. El error se mantuvo hasta reiniciar el servidor.
- **Solución aplicada:** se comprobó que el componente final no usa `useRef` ni
  conserva el contenedor innecesario, se reinició el servidor de desarrollo y se
  repitió toda la validación.
- **Estado final:** resuelto. La validación final no registra excepciones ni
  errores de consola.

## Error 13 — El servidor de Vite servía módulos antiguos tras editar archivos

- **Descripción:** durante la primera validación de la etapa 5, la aplicación
  seguía mostrando la transición antigua y el indicador «✦» aunque el código ya
  contenía la constelación. La comprobación directa del módulo confirmó que el
  servidor devolvía una versión anterior de `messages.js` y de algunos CSS.
- **Causa:** el servidor de desarrollo llevaba abierto desde antes de las
  ediciones y el observador de archivos de este entorno no registró todos los
  cambios. No era un error del código: el archivo en disco y el build sí
  contenían la constelación.
- **Solución aplicada:** se detuvo el servidor existente, se comprobó que el
  puerto 5173 quedaba libre y se levantó un único servidor nuevo. Se verificó que
  los módulos servidos contenían las claves y estilos nuevos antes de repetir la
  validación. En una segunda ocasión, un servidor lanzado en segundo plano fue
  terminado por el límite de tiempo del arnés; se relanzó de forma independiente
  y se comprobó que no quedaran procesos duplicados.
- **Estado final:** resuelto. La validación final se hizo con un único servidor y
  sin errores de consola. La incidencia es de entorno, no de la aplicación.

## Error 14 — Falso positivo de solapamientos con la sección completa

- **Descripción:** la primera medición de la etapa 5 reportó cuatro solapamientos
  entre el indicador y la constelación en 1440 × 900, aunque visualmente el
  indicador estaba en el margen derecho.
- **Causa:** el arnés comparaba cada botón del indicador con el rectángulo
  completo de `#constelacion`, que ocupa todo el ancho de la página. Cualquier
  elemento fijo a la derecha «solapa» con ese rectángulo por definición.
- **Solución aplicada:** la comparación se limitó a los bloques reales de
  contenido: encabezado, progreso, mapa, panel, finalización y pie. También se
  añadió una comprobación de solapamientos entre esos bloques.
- **Estado final:** resuelto. La medición final da 0 solapamientos internos y 0
  solapamientos con el indicador en los seis viewports. El fallo estaba en el
  arnés, no en la aplicación.

## Error 15 — CDP no puede devolver un nodo DOM por valor

- **Descripción:** el script de validación falló con
  `Object reference chain is too long` al ejecutar
  `window.__completionNode = document.querySelector('.constellation__completion')`
  con `returnByValue: true`.
- **Causa:** la expresión devolvía un nodo DOM y el protocolo intentaba
  serializarlo como un objeto JavaScript completo.
- **Solución aplicada:** la expresión se envolvió para guardar la referencia y
  devolver `true`. La comprobación posterior de que el nodo de finalización no se
  remonta ya pudo ejecutarse.
- **Estado final:** resuelto. El fallo estaba en el arnés de prueba.

## Error 16 — Primera medición vacía por espera insuficiente tras recargar

- **Descripción:** la primera pasada del script responsive devolvió la sección y
  las estrellas vacías en 1440 × 900, mientras que el resto de viewports
  funcionaba.
- **Causa:** el script esperaba un tiempo fijo después de `Page.reload` y pulsaba
  el botón antes de que React hubiera montado la bienvenida en esa primera carga.
- **Solución aplicada:** se sustituyó la espera fija por una comprobación
  reiterada de la presencia del botón «Iniciar viaje», con un margen adicional
  tras la transición.
- **Estado final:** resuelto. Las seis mediciones posteriores contienen datos
  completos. El fallo estaba en el arnés, no en la aplicación.

## Error 17 — El servidor de Vite volvió a servir un módulo antiguo

- **Descripción:** tras retirar el pie con «Volver al comienzo» de
  `ConstellationSection`, la aplicación dejó de renderizar el viaje y la consola
  mostró una excepción en `ConstellationSection.jsx`. El archivo en disco ya no
  contenía `JourneyButton` ni `onRestart`, pero el módulo servido por Vite seguía
  incluyendo el pie retirado.
- **Causa:** el servidor de desarrollo llevaba abierto desde antes de las
  ediciones y su observador no registró el cambio. Es la misma incidencia de
  entorno documentada en la etapa 5.
- **Solución aplicada:** se comprobó el contenido servido, se actualizó la marca
  de tiempo de `vite.config.js` para forzar la recarga del servidor sin detener el
  proceso del usuario y se verificó que el módulo servido ya no contenía
  `JourneyButton`. Después se repitió la validación completa.
- **Estado final:** resuelto. La validación final se hizo con los módulos
  actualizados y sin excepciones ni errores de consola.

## Error 18 — CDP no puede devolver un nodo DOM por valor

- **Descripción:** el script de interacciones falló con
  `Object reference chain is too long` al ejecutar
  `window.__sameInner = document.querySelector('.planet-message__inner')` con
  `returnByValue: true`.
- **Causa:** la expresión devolvía un nodo DOM y el protocolo intentaba
  serializarlo como un objeto JavaScript completo.
- **Solución aplicada:** la expresión se envolvió para guardar la referencia y
  devolver `true`. La comprobación posterior de que el mensaje no se remonta al
  repetir el planeta activo ya pudo ejecutarse.
- **Estado final:** resuelto. El fallo estaba en el arnés de prueba.

## Error 19 — El indicador se superponía al sistema planetario en 320 × 640

- **Descripción:** la primera matriz responsive detectó cinco solapamientos entre
  los botones del indicador y la columna del sistema planetario en 320 × 640. El
  contenido terminaba en `x = 276` y el indicador empezaba en `x = 267,4`.
- **Causa:** en pantallas de 320 px, el margen derecho de la sección
  (`--page-gutter + 1.5rem`) era menor que el ancho del indicador fijo más su
  separación del borde.
- **Solución aplicada:** se añadió una regla para `max-width: 30rem` que recupera
  el margen derecho amplio de la base (`--page-gutter + 3rem`). El contenido pasa
  a terminar en `x = 260` y el indicador conserva su posición, con separación
  suficiente. No se redujo el área táctil de ningún control.
- **Estado final:** resuelto. La medición final da 0 solapamientos internos, 0
  solapamientos con el indicador y 0 solapamientos de etiquetas en los seis
  viewports.

## Error 20 — `Join-String` no está disponible en este PowerShell

- **Descripción:** algunos resúmenes del arnés de validación fallaron con
  «El término 'Join-String' no se reconoce como nombre de un cmdlet».
- **Causa:** la versión de PowerShell del entorno no incluye ese cmdlet.
- **Solución aplicada:** se sustituyó por `-join` y se repitieron las consultas.
  No afectó a la aplicación ni a los datos medidos.
- **Estado final:** resuelto. Incidencia del entorno de validación.

## Error 21 — El sobre celestial no ocupaba altura

- **Descripción:** durante la primera revisión visual, el sobre no se dibujaba:
  el aura y el destello aparecían, pero el objeto no ocupaba espacio ni mostraba
  las capas del cuerpo, la solapa o el sello.
- **Causa:** `.celestial-envelope__float` y `.celestial-envelope__object` eran
  elementos `span`, que por defecto son de línea. Aunque tenían `width: 100%` y
  `aspect-ratio`, un elemento en línea no aplica altura al contenedor.
- **Solución aplicada:** se añadió `display: block` a ambos contenedores. Las
  capas internas siguen siendo `span` posicionados de forma absoluta.
- **Estado final:** resuelto. El sobre mide 336 px en escritorio y mantiene la
  proporción 1.42 en todos los viewports.

## Error 22 — El saludo de la carta se recortaba

- **Descripción:** en la captura de la carta abierta, la parte superior de
  «Para ti...» quedaba cortada por el borde de la línea.
- **Causa:** la tipografía display en cursiva tiene ascendentes altos y el
  `line-height` heredado no dejaba espacio suficiente dentro del encabezado.
- **Solución aplicada:** se fijó `line-height: 1.15` en
  `.love-letter__greeting`, manteniendo el tamaño y la alineación.
- **Estado final:** resuelto. El saludo completo se ve en escritorio, tableta,
  móvil y 320 × 640.

## Error 23 — La solapa superior se confundía con el cuerpo

- **Descripción:** al revisar el sobre cerrado, la solapa superior apenas se
  distinguía del cuerpo porque ambos usaban degradados muy claros y no había una
  sombra que separase los planos.
- **Causa:** el contraste interno del sobre era demasiado bajo para el tamaño
  final y para el fondo oscuro.
- **Solución aplicada:** se oscureció el extremo del degradado de la solapa
  (`#ecd5dc` → `#d4aec2`), se añadió una sombra propia con `drop-shadow` y se
  mantuvo la luz superior.
- **Estado final:** resuelto. La solapa se lee como un plano independiente en
  escritorio y móvil.

## Error 24 — El recorte de captura usaba coordenadas del viewport

- **Descripción:** al intentar una captura cercana del sobre, el PNG resultante
  mostraba una zona vacía del fondo en lugar del sobre. El mismo fallo se repitió
  al usar `captureBeyondViewport`.
- **Causa:** el `clip` de `Page.captureScreenshot` se interpreta en coordenadas
  del documento, pero el cálculo se hizo con `getBoundingClientRect()`, que
  devuelve coordenadas relativas al viewport.
- **Solución aplicada:** se sumó `window.scrollY` a la coordenada vertical del
  recorte y se mantuvo `captureBeyondViewport: true`.
- **Estado final:** resuelto. La captura cercana muestra el sobre completo. El
  fallo estaba en el arnés, no en la aplicación.

## Error 25 — El mensaje reservado seguía visible durante la apertura

- **Descripción:** en el fotograma intermedio de la apertura, el texto «Un
  pequeño mensaje reservado para ti.» permanecía sobre el sobre abierto y competía
  visualmente con la carta que emergía.
- **Causa:** la línea temporal animaba el botón y el sobre, pero no el mensaje
  reservado, que es hermano del botón dentro del bloque del sobre.
- **Solución aplicada:** se añadió un desvanecimiento de 0,3 s al inicio de la
  secuencia. Con movimiento reducido el bloque desaparece junto con el sobre al
  pasar directamente al estado `opened`.
- **Estado final:** resuelto. El fotograma intermedio muestra el sobre y la carta
  sin texto superpuesto.

## Error 26 — El `Enter` del arnés de la etapa 8 no activaba el sobre

- **Descripción:** en la primera auditoría de la etapa 8, la tecla `Enter` no
  abría el sobre, mientras que la barra espaciadora sí funcionaba. El foco estaba
  correctamente situado en el botón.
- **Causa:** el evento `Input.dispatchKeyEvent` se enviaba sin `text`, igual que
  en la incidencia de la etapa 3. Chromium no sintetizaba la activación nativa del
  botón sin ese campo. La aplicación no tenía ningún fallo.
- **Solución aplicada:** se añadieron `text: '\r'` y `unmodifiedText: '\r'` al
  evento `Enter`. Una prueba aislada confirmó que sin texto no se abría y con
  texto sí.
- **Estado final:** resuelto. `Enter` y espacio abren la carta en la validación
  final. El fallo estaba en el arnés.

## Error 27 — Una sección que solo tocaba el borde seguía animándose

- **Descripción:** la comprobación de pausa fuera del viewport detectó que el
  capítulo II seguía con la animación de respiración en estado `running` al
  desplazarse al capítulo I. Su borde superior coincidía exactamente con el borde
  inferior del viewport.
- **Causa:** Chrome marca `isIntersecting` como verdadero cuando el elemento solo
  toca el borde del viewport, aunque la proporción de intersección sea 0. El hook
  inicial solo comprobaba `isIntersecting`, de modo que la sección contigua se
  consideraba visible.
- **Solución aplicada:** `useInViewport` exige ahora
  `entry.isIntersecting && entry.intersectionRatio > 0` y aplica un `rootMargin`
  vertical de −1 px. Así se requiere un solapamiento real de píxeles.
- **Estado final:** resuelto. La validación posterior confirma que el capítulo II
  y la constelación se pausan fuera del viewport y se reanudan al volver.

## Error 28 — La comprobación semántica se ejecutaba sin la carta abierta

- **Descripción:** la comprobación número 36 del arnés informó de
  `article=null`, `labelledby=null` y `h3=null`, aunque la carta ya se había
  verificado correctamente al abrirla.
- **Causa:** la comprobación estaba situada después del reinicio del viaje, cuando
  la carta ya no estaba montada. El fallo era de orden en el arnés, no de la
  aplicación.
- **Solución aplicada:** la estructura semántica se captura justo después de abrir
  la carta y se registra más tarde con esos datos.
- **Estado final:** resuelto. La validación final confirma `ARTICLE`,
  `aria-labelledby="carta-title"`, `h3` para el saludo y `h2` para la sección.

## Otros errores

No se encontraron otros errores de implementación durante la etapa 2. Las
pruebas automatizadas no registraron excepciones ni errores de consola. Los
resultados completos están en `docs/REPORTE_ETAPA_02.md`.

Durante la etapa 3 tampoco se registraron excepciones, errores de consola ni
errores de compilación. Los resultados completos están en
`docs/REPORTE_ETAPA_03.md`.

Durante la etapa 4 no se registraron excepciones ni errores de consola en la
validación final con Edge headless. Las incidencias fueron el error de
importaciones del primer build, los contextos de GSAP acumulados, el orden de
tabulación del indicador, un `useRef` residual durante una limpieza y dos falsos
positivos del arnés de prueba. Los resultados completos están en
`docs/REPORTE_ETAPA_04.md`.

Durante la etapa 5 no se registraron excepciones, errores de consola ni errores
de compilación en la validación final. Las incidencias fueron un servidor de
Vite que servía módulos antiguos —problema de entorno resuelto al reiniciarlo—,
dos falsos positivos del arnés de prueba y una espera insuficiente tras
recargar. Los resultados completos están en `docs/REPORTE_ETAPA_05.md`.

Durante la etapa 6 no se registraron excepciones, errores de consola ni errores
de compilación en la validación final. Las incidencias fueron un módulo antiguo
servido por Vite —resuelto sin detener el servidor del usuario—, un nodo DOM
devuelto por CDP, un solapamiento real del indicador en 320 × 640 —corregido con
un margen específico— y una limitación de formato de PowerShell. Los resultados
completos están en `docs/REPORTE_ETAPA_06.md`.

Durante la etapa 7 no se registraron excepciones, errores de consola ni errores
de compilación en la validación final. Las incidencias fueron un sobre sin altura
por contenedores `span` en línea, un saludo recortado por la altura de línea, una
solapa con contraste insuficiente, un cálculo incorrecto del recorte en el arnés
de capturas y el mensaje reservado visible durante la apertura. Todas se
corrigieron antes de la auditoría definitiva. Los resultados completos están en
`docs/REPORTE_ETAPA_07.md`.

Durante la etapa 8 no se registraron excepciones, errores de consola ni errores
de compilación en la validación final. Las incidencias fueron un `Enter` sin
texto en el arnés, un falso «visible» del `IntersectionObserver` cuando una
sección solo toca el borde y una comprobación semántica situada después del
reinicio. La segunda era un problema real de la pausa de animaciones y se corrigió
en el hook; las otras dos estaban en el arnés. Los resultados completos están en
`docs/REPORTE_ETAPA_08.md`.
