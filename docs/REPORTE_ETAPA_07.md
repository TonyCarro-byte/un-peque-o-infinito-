# Informe de la etapa 7 — Dedicatoria final

**Proyecto:** Un pequeño infinito
**Fecha:** 9 de diciembre de 2026
**Estado:** Completada, pendiente de aprobación del usuario

## 1. Resumen ejecutivo

La etapa 7 añade el capítulo VI, «Más allá de las estrellas», después del sistema
planetario. El cierre presenta un sobre celestial cerrado que solo se abre con
una acción explícita. Al abrirlo, una secuencia de unos 2,5 segundos abre la
solapa, desvanece el sello, hace emerger la carta y da paso a la escena final.

La carta contiene el saludo «Para ti...», los cinco párrafos solicitados,
«Gracias por ser tú.» y «Con cariño, para ti.». Permanece en el flujo natural,
sin modal ni scroll interno, con texto seleccionable y altura automática. La
escena final añade luna, dos estrellas, trayectoria, órbitas, halo y partículas,
junto al mensaje «Entre infinitas posibilidades...» y el botón «Volver a vivir
este viaje».

La carta abierta se conserva al navegar entre capítulos y no reproduce la
apertura al volver. El reinicio reutiliza la transición existente, vuelve a la
bienvenida, restablece el scroll, deja la constelación a cero y Cariño activo,
cierra la carta y conserva el Canvas, sin `window.location.reload()` ni
almacenamiento del navegador.

Las validaciones finales con ESLint, build de producción y Edge headless
superaron las 38 comprobaciones previstas, los seis viewports y el modo de
movimiento reducido, sin errores de consola. Se generaron diez capturas reales,
incluido un fotograma intermedio auténtico de la apertura.

## 2. Objetivo y alcance

### Objetivo

Implementar la dedicatoria final interactiva de la etapa 7, integrándola como
capítulo VI después de los planetas y conservando la bienvenida, los capítulos
I–III, la constelación, el sistema planetario, el fondo, la navegación, el
reinicio y las transiciones aprobadas en las etapas anteriores.

### Incluido

- Capítulo VI con encabezado, título e introducción exactos.
- Estrella decorativa, mensaje reservado y botón «Abrir carta».
- Sobre SVG/CSS con cuerpo, solapas, sello, carta asomada, aura y destello.
- Estados `closed`, `opening` y `opened` con guarda contra repeticiones.
- Apertura GSAP de 2–3,5 s, sin efecto de máquina de escribir.
- Carta completa con cinco párrafos, despedida y firma.
- Escena final con luna, dos estrellas, trayectoria, órbitas y partículas.
- Botón «Volver a vivir este viaje» y opción discreta «Volver al comienzo».
- Conservación de la carta al navegar y reinicio solo con un viaje nuevo.
- Accesibilidad, movimiento reducido, responsive, capturas y documentación.

### Fuera de alcance

- Etapa 8: pulido visual general y optimización.
- Personalización definitiva, música, fotos, backend o autenticación.
- React Router, persistencia entre sesiones o dependencias nuevas.
- Canvas adicional, WebGL o imágenes externas.
- Commits y despliegue.

## 3. Archivos creados

| Archivo | Responsabilidad |
| --- | --- |
| `src/hooks/useDedication.js` | Estados `closed`/`opening`/`opened` y guardas de apertura |
| `src/components/ui/dedication/CelestialEnvelope.jsx` | Sobre como botón nativo y capas decorativas |
| `src/components/ui/dedication/CelestialEnvelope.css` | Composición, sello, solapas, hover, foco y pausa |
| `src/components/ui/dedication/CelestialSeal.jsx` | Sello SVG violeta y dorado |
| `src/components/ui/dedication/LoveLetter.jsx` | Carta semántica con saludo, párrafos y firma |
| `src/components/ui/dedication/LoveLetter.css` | Papel, tipografía, selección y responsive |
| `src/components/ui/dedication/FinalCelestialScene.jsx` | Luna, estrellas, trayectoria, órbitas y partículas |
| `src/components/ui/dedication/FinalCelestialScene.css` | Ilustración, animaciones y pausa |
| `src/sections/DedicationSection.jsx` | Capítulo VI, entrada, apertura, foco y reinicio |
| `src/sections/DedicationSection.css` | Fondo local, composición y responsive |
| `docs/REPORTE_ETAPA_07.md` | Este informe |
| `docs/capturas/etapa-07/*.png` | Diez capturas reales de la validación |

## 4. Archivos modificados

| Archivo | Cambio |
| --- | --- |
| `src/data/messages.js` | Objeto `dedication` con capítulo, carta, escena final, reinicio y etiquetas |
| `src/sections/NarrativeSection.jsx` | `DedicationSection` se renderiza después de `PlanetarySection` |
| `src/components/layout/JourneyLayout.jsx` | Sexto destino `dedication` en el indicador |
| `src/sections/PlanetarySection.jsx` | Se retira la transición provisional de la etapa 6 |
| `src/sections/PlanetarySection.css` | Se eliminan los estilos del cierre retirado |
| `docs/PROGRESO.md` | Etapa 7 completada y próxima etapa actualizada |
| `docs/DECISIONES.md` | Composición, sobre, apertura, carta, escena, estado y validación |
| `docs/ERRORES.md` | Cinco incidencias reales de la etapa 7 |
| `README.md` | Estado, dedicatoria final, estructura, capturas y documentación |

No se modificaron los mensajes aprobados de las etapas 1–6 ni la configuración
del motor espacial.

## 5. Archivos eliminados, si corresponde

No se eliminó ningún archivo de la aplicación. La transición provisional que la
etapa 6 mostraba al final de `PlanetarySection` dejó de renderizarse y se
retiraron sus estilos. Su contenido ya no se duplica: el capítulo VI ocupa ese
lugar con el sobre y la carta.

La etapa 7 no dejó botones sin función, secciones redundantes ni controles
ocultos. `narrative.transition` sigue existiendo como fuente del preludio de la
constelación, sin relación con el cierre actual.

## 6. Estructura actualizada

```text
src/
├── components/
│   ├── layout/
│   │   └── JourneyLayout.jsx          → sexto destino
│   └── ui/
│       └── dedication/
│           ├── CelestialEnvelope.jsx
│           ├── CelestialEnvelope.css
│           ├── CelestialSeal.jsx
│           ├── LoveLetter.jsx
│           ├── LoveLetter.css
│           ├── FinalCelestialScene.jsx
│           └── FinalCelestialScene.css
├── hooks/
│   └── useDedication.js
├── sections/
│   ├── NarrativeSection.jsx           → integra el capítulo VI
│   ├── DedicationSection.jsx
│   └── DedicationSection.css
└── data/
    └── messages.js                    → objeto dedication
```

El orden de secciones queda: `capitulo-1` → `capitulo-2` → `capitulo-3` →
`constelacion` → `planetas` → `dedicatoria`.

## 7. Composición del capítulo VI

`DedicationSection` es una sección con `aria-labelledby="dedicatoria-title"` y
fondo local propio: dos capas ambientales violeta y rosa con máscaras radiales
sobre el fondo global, sin Canvas adicional.

La composición incluye:

- Epígrafe «Capítulo VI» en mayúsculas y espaciado amplio.
- Estrella decorativa SVG de cuatro puntas sobre el título.
- Título «Más allá de las estrellas» con `clamp()`.
- Introducción exacta en tipografía display cursiva.
- Escenario del sobre o de la carta, según el estado.
- Mensaje reservado «Un pequeño mensaje reservado para ti.».
- Sobre con botón «Abrir carta».
- Enlace discreto «Volver al comienzo» antes de abrir.
- Escena final y botón «Volver a vivir este viaje» después de abrir.

La sección usa `min-height: 100svh`, permite crecer con el contenido y reserva
espacio a la derecha para el indicador fijo. La decoración se oculta a lectores
de pantalla y no captura punteros.

## 8. El sobre celestial

El sobre es un único `<button type="button">` con las capas visuales dentro. Esto
permite que clic, toque, `Enter` y espacio activen la misma acción, que el foco
visible rodee la composición completa y que el nombre accesible sea único.

Capas del sobre:

1. Aura radial con respiración lenta.
2. Destello para la apertura.
3. Sombra elíptica inferior.
4. Cuerpo posterior.
5. Carta asomada con tres líneas.
6. Cuerpo frontal.
7. Solapas laterales izquierda y derecha.
8. Solapa inferior.
9. Solapa superior con perspectiva 3D.
10. Sello celestial.

El sello usa un aro dorado, cuerpo violeta, aro punteado, estrella de cuatro
puntas y tres puntos luminosos. Se desvanece y reduce al abrir.

Tamaños medidos:

| Viewport | Ancho del sobre | Altura aproximada |
| --- | --- | --- |
| 1440 × 900 | 336 px | 307 px |
| 1366 × 768 | 336 px | 307 px |
| 768 × 1024 | 336 px | 307 px |
| 390 × 844 | 256 px | 234 px |
| 320 × 640 | 232 px | 212 px |
| 844 × 390 | 224 px | 205 px |

El botón «Abrir carta» mide al menos 44 px de alto. No se usan imágenes
externas, Canvas ni WebGL.

## 9. La secuencia de apertura

La apertura solo se inicia con una acción explícita. `useDedication` guarda el
estado en un `useState` y en una referencia. La referencia impide que dos
activaciones consecutivas —antes de que React vuelva a renderizar— abran la
carta dos veces. Mientras dura la secuencia, el botón queda deshabilitado y el
escenario expone `aria-busy="true"`.

La línea temporal de GSAP encadena:

- Destello de entrada y salida.
- Aumento del aura.
- Desvanecimiento y reducción del sello.
- Desvanecimiento del botón y del mensaje reservado.
- Descenso del sobre.
- Apertura de la solapa con `rotateX(-168deg)`.
- Emergencia de la carta asomada.
- Salida final del sobre.

La duración total medida en la auditoría fue de **2.527 ms**, dentro del rango de
2 a 3,5 segundos. Al completarse, `reveal()` fija `opened`, el sobre se desmonta,
la carta ocupa su lugar y el foco pasa al encabezado `carta-title` con
`preventScroll: true`.

La animación se crea dentro de `gsap.context()` y se revierte en la limpieza, por
lo que React StrictMode no duplica la secuencia. Si la preferencia de movimiento
reducido cambia a mitad de la apertura, el efecto se revierte y la carta pasa
directamente al estado final.

## 10. La carta

`LoveLetter` es un `<article>` etiquetado por `carta-title`. Contiene:

- Saludo «Para ti...».
- Cinco párrafos exactos.
- Despedida «Gracias por ser tú.».
- Firma «Con cariño, para ti.».
- Ornamento decorativo oculto a lectores de pantalla.

La carta no es un modal: no usa `dialog`, no atrapa el foco, no bloquea el scroll
y no tiene scroll interno. Su altura es automática y su texto es seleccionable y
copiable.

Medidas y comportamiento:

| Comprobación | Resultado |
| --- | --- |
| Ancho en escritorio | 704 px |
| Ancho en tableta | 644 px |
| Ancho en 390 × 844 | 295 px |
| Ancho en 320 × 640 | 232 px |
| Desbordamiento | `visible` |
| Altura con contenido normal | 794 px |
| Altura con un párrafo adicional | 1.036 px, sin recortes |
| Selección de texto | `user-select: text` |

Al cambiar la altura de la carta se refresca `ScrollTrigger` en el siguiente
fotograma para que los límites de la sección y del indicador sigan siendo
correctos.

## 11. La escena final

`FinalCelestialScene` se renderiza solo cuando la carta está abierta. La
ilustración es un SVG de 480 × 260 con:

- Luna creciente con máscara y degradado blanco-violeta.
- Dos estrellas de cuatro puntas con halos.
- Trayectoria punteada entre ambas.
- Dos órbitas elípticas.
- Halo central.
- Cinco partículas discretas.

Los identificadores de degradados y máscaras se generan con `useId()` y se
limpian de caracteres no válidos. Toda la ilustración queda dentro de un
contenedor `aria-hidden="true"` y no captura interacciones.

Debajo se muestran:

- «Entre infinitas posibilidades...».
- «Qué bonito fue coincidir contigo.».
- «Este pequeño universo siempre tendrá un lugar para ti.».
- «Hecho especialmente para ti.».
- El botón «Volver a vivir este viaje».

Las animaciones son lentas y decorativas; con movimiento reducido quedan
completamente estáticas.

## 12. Estado, conservación y reinicio

El estado vive en `DedicationSection` y permanece montado durante todo el
recorrido. Al navegar a otro capítulo y volver:

- la carta sigue abierta;
- el sobre no reaparece;
- la apertura no se reproduce;
- el foco no se roba al volver.

No se usa `localStorage`, `sessionStorage`, cookies ni ninguna otra persistencia.

El reinicio reutiliza `App.handleRestart`:

1. Desvanece la pantalla de viaje y sube el velo.
2. Desmonta `JourneyLayout` y, con él, la dedicatoria.
3. Restablece el scroll al principio.
4. Vuelve a la bienvenida.
5. Conserva `UniverseBackground` y el mismo Canvas.

No se llama a `window.location.reload()`. La constelación vuelve a 0 de 7, Cariño
vuelve a ser el planeta activo y la carta vuelve a `closed`.

## 13. Integración con las etapas anteriores

- `NarrativeSection` renderiza `DedicationSection` después de
  `PlanetarySection`.
- `JourneyLayout` incluye `dedication` en la lista de destinos.
- `ChapterIndicator` muestra el sexto botón «VI» con etiqueta completa.
- `useActiveChapter` observa `#dedicatoria` y actualiza el indicador.
- La transición provisional de la etapa 6 se retiró; no hay cierre duplicado.
- La constelación conserva sus siete estrellas, su progreso y su finalización.
- El sistema planetario conserva sus cinco planetas, su selección y su
  ambientación.
- No se exige descubrir estrellas ni seleccionar planetas para abrir la carta.
- El fondo global sigue montado y no se reinicia al abrir, cerrar o repetir el
  viaje.

## 14. Decisiones técnicas y artísticas

- **Un único botón para el sobre:** simplifica la semántica, el foco y las áreas
  táctiles; las capas internas son decorativas.
- **Estado con referencia:** evita aperturas duplicadas por eventos rápidos sin
  añadir estados redundantes.
- **Carta en el flujo natural:** mantiene la lectura, la selección de texto y el
  zoom del navegador; no hay modal ni trampa de foco.
- **GSAP solo para la apertura y la entrada:** las animaciones ambientales son
  CSS y se pausan fuera del viewport.
- **Sello propio:** la estrella y los aros se dibujan con SVG, sin imágenes.
- **Escena final estática en reduced motion:** se conserva la composición y se
  elimina todo movimiento.
- **Reinicio existente:** se reutiliza `App.handleRestart` para no duplicar la
  transición ni recargar la página.
- **Sin persistencia:** la carta se reinicia al desmontar el viaje, tal como se
  solicitó.

## 15. Parámetros personalizables

| Parámetro | Ubicación | Efecto |
| --- | --- | --- |
| Textos del capítulo, la carta y el cierre | `src/data/messages.js` → `dedication` | Contenido visible |
| Etiqueta del indicador | `dedication.indicatorLabel` | Nombre accesible del sexto destino |
| Tamaño del sobre | `.celestial-envelope` | `min(100%, 21rem)` en escritorio y 16 rem en móvil |
| Tamaño del sello | `.celestial-envelope__seal` | 19 % del sobre, máximo 3.6 rem |
| Duración de la apertura | Línea temporal de `DedicationSection` | Posiciones y duraciones de GSAP |
| Ancho de la carta | `.dedication__letter-wrap` | `min(100%, 44rem)` |
| Colores ambientales | `.dedication__ambient` | Violeta y rosa locales |
| Animaciones continuas | `.dedication__star`, `.celestial-envelope__float`, `.final-scene__*` | Flotación, respiración y órbitas |

Los mensajes de las etapas 1–6 no se editaron.

## 16. Comandos ejecutados

```powershell
npm.cmd run lint
npm.cmd run build
node "$env:TEMP\opencode\stage7-audit.mjs"
node "$env:TEMP\opencode\stage7-captures.mjs"
node "$env:TEMP\opencode\stage7-extra.mjs"
```

- `npm.cmd run lint`: ESLint terminó sin errores ni advertencias.
- `npm.cmd run build`: Vite compiló 82 módulos. CSS 59,41 kB (gzip 11,39 kB) y
  JavaScript 402,35 kB (gzip 129,62 kB).
- La auditoría CDP se ejecutó contra el servidor de desarrollo en
  `http://localhost:5173/` con Edge headless en `127.0.0.1:9222`.
- El script de capturas generó los diez PNG desde el código final.
- El script extra comprobó espacio, Tab y toque.

No se detuvo ningún proceso del usuario. El servidor de Vite y el Edge headless
iniciados para esta etapa se cerraron al terminar.

## 17. Resultados reales de las validaciones

### Treinta y ocho comprobaciones

| # | Comprobación | Resultado | Evidencia |
| --- | --- | --- | --- |
| 1 | La aplicación inicia correctamente | ✅ | Sección y un Canvas |
| 2 | La bienvenida conserva su funcionamiento | ✅ | Orden I → II → III → constelación → planetas → dedicatoria |
| 3 | Los capítulos I–III conservan sus títulos | ✅ | Tres títulos exactos |
| 4 | La constelación conserva sus siete estrellas | ✅ | 0 de 7 al inicio |
| 5 | El sistema planetario conserva sus cinco planetas | ✅ | 5 planetas |
| 6 | El capítulo VI aparece después del sistema planetario | ✅ | Orden correcto |
| 7 | El indicador incluye el sexto destino «VI» | ✅ | 6 destinos |
| 8 | Encabezado y título exactos | ✅ | Capítulo VI / Más allá de las estrellas |
| 9 | La introducción es exacta | ✅ | Texto literal |
| 10 | Estrella decorativa y mensaje reservado | ✅ | Estrella oculta a lectores de pantalla |
| 11 | El sobre está cerrado inicialmente | ✅ | Sobre sí, carta no, estado `closed` |
| 12 | «Abrir carta» tiene nombre accesible | ✅ | `aria-label` correcto |
| 13 | No se exige completar la constelación | ✅ | 0 de 7 y destino accesible |
| 14 | La apertura solo ocurre con acción explícita | ✅ | Sin pulsar no aparece la carta |
| 15 | La activación repetida no duplica la apertura | ✅ | Una carta y cinco párrafos |
| 16 | La apertura dura entre 2 y 3,5 s | ✅ | 2.527 ms |
| 17 | Sello, solapa y carta se animan | ✅ | Solapa rotada y sello transparente |
| 18 | Existe un fotograma intermedio real | ✅ | `aria-busy=true` y captura |
| 19 | La carta aparece con «Para ti...» | ✅ | Saludo exacto |
| 20 | Los cinco párrafos son exactos | ✅ | 5 verificados |
| 21 | Despedida y firma exactas | ✅ | Textos literales |
| 22 | El foco pasa al encabezado de la carta | ✅ | `carta-title` |
| 23 | Carta en flujo natural, sin modal ni scroll interno | ✅ | `overflow=visible`, 794/794 px |
| 24 | Textos seleccionables | ✅ | `user-select=text` |
| 25 | Admite contenido más largo sin recortes | ✅ | 796 → 1.036 px |
| 26 | Decoración duplicada oculta | ✅ | 3/3 nodos ocultos |
| 27 | Escena final con luna, dos estrellas y trayectoria | ✅ | 2 estrellas, 2 órbitas, 5 partículas |
| 28 | Textos de la escena final exactos | ✅ | Título y mensaje literales |
| 29 | Botón final «Volver a vivir este viaje» visible | ✅ | Texto correcto |
| 30 | El reinicio vuelve a la bienvenida sin recargar | ✅ | Bienvenida y sin recarga |
| 31 | Constelación a 0 y Cariño activo | ✅ | 0 de 7, planeta Cariño |
| 32 | El reinicio cierra la carta y conserva un Canvas | ✅ | Mismo nodo, scroll 0 |
| 33 | La carta se conserva al cambiar de capítulo | ✅ | Estado `opened`, sobre ausente |
| 34 | «Volver al comienzo» funciona sin abrir | ✅ | Vuelve a la bienvenida |
| 35 | Tab, Shift+Tab, Enter y espacio | ✅ | Foco en sobre y apertura correcta |
| 36 | Movimiento reducido sin animaciones | ✅ | 0 animaciones, apertura inmediata |
| 37 | Seis resoluciones sin scroll horizontal ni solapamientos | ✅ | 1440×900, 1366×768, 768×1024, 390×844, 320×640, 844×390 |
| 38 | Sin errores de consola y sin dependencias nuevas | ✅ | 0 errores |

### Interacción y estado

- El sobre se abre con clic, toque, `Enter` y espacio.
- `Shift+Tab` llega al sobre y dibuja un contorno de 2 px.
- La activación repetida no crea una segunda carta ni duplica párrafos.
- La carta abierta se conserva al navegar entre capítulos.
- El reinicio deja el estado en `closed` y no recarga la página.
- «Volver al comienzo» funciona sin abrir la carta.

### Movimiento reducido

- `prefers-reduced-motion: reduce` detectado correctamente.
- 0 animaciones antes y después de abrir.
- La carta aparece de inmediato.
- La escena final no ejecuta animaciones prolongadas.
- La navegación, el foco y el reinicio siguen funcionando.

### Responsive

| Viewport | Scroll horizontal | Sobre | Carta | Recortes | Solapamientos |
| --- | --- | --- | --- | --- | --- |
| 1440 × 900 | No | 336 px | 704 px | 0 | 0 |
| 1366 × 768 | No | 336 px | 704 px | 0 | 0 |
| 768 × 1024 | No | 336 px | 644 px | 0 | 0 |
| 390 × 844 | No | 256 px | 295 px | 0 | 0 |
| 320 × 640 | No | 232 px | 232 px | 0 | 0 |
| 844 × 390 | No | 224 px | 704 px | 0 | 0 |

En todos los casos la carta no se superpone al indicador y el botón de reinicio
conserva al menos 44 px de alto.

### Accesibilidad

- Un `<button>` nativo para el sobre y botones nativos para el regreso.
- `Tab` y `Shift+Tab` recorren los controles en orden.
- `Enter` y espacio activan la apertura.
- Foco visible de 2 px.
- Foco al `h3` de la carta al terminar la apertura.
- `aria-busy` durante la secuencia.
- Jerarquía `h1` → `h2` → `h3`.
- Decoración oculta a lectores de pantalla.
- Sin controles invisibles ni enfocables fuera de pantalla.

### Consola

La auditoría final registró **0 errores de consola** y **0 excepciones**. No se
añadieron dependencias nuevas.

## 18. Errores encontrados y soluciones

| Error | Causa | Solución | Estado |
| --- | --- | --- | --- |
| El sobre no ocupaba altura | `span` en línea con `aspect-ratio` | `display: block` en `__float` y `__object` | Resuelto |
| El saludo se recortaba | Altura de línea insuficiente en cursiva | `line-height: 1.15` | Resuelto |
| La solapa se confundía con el cuerpo | Contraste interno bajo | Degradado más profundo y `drop-shadow` | Resuelto |
| El recorte de captura mostraba otra zona | `clip` en coordenadas del documento y cálculo con viewport | Sumar `window.scrollY` y usar `captureBeyondViewport` | Resuelto en el arnés |
| El mensaje reservado seguía visible al abrir | No estaba incluido en la línea temporal | Desvanecimiento de 0,3 s | Resuelto |

El detalle completo está en `docs/ERRORES.md` (errores 21 a 25).

## 19. Limitaciones detectadas

- No hay persistencia entre sesiones: al recargar la página se vuelve a la
  bienvenida. Es el comportamiento solicitado.
- El fotograma intermedio se capturó a 1.000 ms de la apertura; es un fotograma
  real, pero no representa todos los instantes de la secuencia.
- La validación se hizo con Edge headless mediante CDP; no sustituye una prueba
  con lector de pantalla real ni con un dispositivo táctil físico.
- Las capturas usan escala 1 y no reproducen densidades de píxel 2× o 3×.
- El modo de movimiento reducido se simuló con `Emulation.setEmulatedMedia`; la
  preferencia real del sistema puede requerir una comprobación manual.
- No se ha implementado la etapa 8, la música, las fotos, la personalización
  definitiva ni el despliegue.

## 20. Capturas generadas

Todas las capturas se generaron desde el código final con Edge headless y CDP en
`docs/capturas/etapa-07/`:

| Archivo | Contenido |
| --- | --- |
| `dedicatoria-inicial-desktop.png` | Capítulo VI cerrado en 1440 × 900 |
| `sobre-cerrado.png` | Detalle real del sobre cerrado |
| `sobre-en-apertura.png` | Fotograma real a 1.000 ms, con `aria-busy` y solapa en movimiento |
| `carta-abierta-desktop.png` | Carta abierta en 1440 × 900 |
| `carta-completa.png` | Carta completa en 1440 × 1400 |
| `escena-final.png` | Luna, estrellas, mensaje y botón final |
| `sobre-cerrado-movil.png` | Sobre cerrado en 390 × 844 |
| `carta-abierta-movil.png` | Carta abierta en 390 × 844 |
| `carta-movil-320x640.png` | Carta en 320 × 640 |
| `movimiento-reducido.png` | Carta abierta con 0 animaciones |

## 21. Pruebas manuales recomendadas

Las 38 comprobaciones anteriores se ejecutaron de forma automatizada. Quedan
pendientes las siguientes revisiones manuales, que requieren aprobación del
usuario:

1. Abrir la carta con ratón, toque real y teclado físico.
2. Recorrer el capítulo VI con `Tab` y `Shift+Tab` y comprobar el orden de foco.
3. Revisar el brillo, el contraste y la legibilidad en una pantalla real.
4. Repetir el viaje y confirmar que la constelación vuelve a 0 y Cariño queda
   activo.
5. Navegar fuera del capítulo VI con la carta abierta y volver para comprobar
   que no se reproduce la apertura.
6. Activar la preferencia real de movimiento reducido en el sistema operativo.
7. Revisar el sobre y la carta en un dispositivo móvil físico.
8. Comprobar que el texto de la carta se puede seleccionar y copiar.

No se atribuye ningún resultado a estas pruebas manuales: están pendientes.

## 22. Tareas pendientes

- Aprobación del usuario para cerrar la etapa 7.
- Etapa 8: pulido visual, optimización y revisión final.
- Etapa 9: publicación en GitHub Pages.
- Decidir si se añade música, fotos o personalización definitiva en una etapa
  posterior, fuera del alcance actual.
- Crear los commits cuando el usuario lo autorice.

No se ha realizado ningún commit ni despliegue.
