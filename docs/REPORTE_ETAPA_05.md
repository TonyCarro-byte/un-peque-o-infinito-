# Informe de la etapa 5 — Constelación interactiva

**Proyecto:** Un pequeño infinito
**Fecha:** 7 de diciembre de 2026
**Estado:** Completada, pendiente de aprobación del usuario

## 1. Resumen ejecutivo

La etapa 5 convierte la transición provisional de la etapa 4 en el capítulo IV,
«Tu constelación». La sección conserva el preludio «Hay algo escrito en las
estrellas...» y presenta un mapa de siete estrellas seleccionables, un panel de
dedicatorias, un progreso de descubrimiento y una finalización única.

Cada estrella se puede activar con clic, toque, `Tab`, `Enter` o espacio. Las
ocho conexiones SVG se iluminan de forma progresiva y quedan completas al
descubrir las siete. El progreso muestra «0 de 7 estrellas descubiertas» y no
incrementa al repetir una estrella. Al completar el recorrido aparecen «Ahora
todas brillan.» y «Y aun así, ninguna ilumina mi universo de la misma manera que
tú.».

El estado se conserva al navegar entre capítulos y se reinicia al volver a la
bienvenida e iniciar otro viaje. No se usa `localStorage` ni `sessionStorage`. El
fondo espacial y su único Canvas permanecen montados durante todo el recorrido.

Las validaciones con ESLint, build de producción, servidor de desarrollo y Edge
headless no registraron excepciones ni errores de consola. Los seis viewports
solicitados no presentan scroll horizontal ni solapamientos. El modo de
movimiento reducido desactiva titilación, desplazamientos y escalados sin perder
ninguna funcionalidad.

## 2. Objetivo y alcance

### Objetivo

Implementar la constelación interactiva de la etapa 5 conservando la bienvenida,
los tres capítulos, el fondo, la transición de inicio y la navegación aprobados
en las etapas anteriores.

### Incluido

- Capítulo IV «Tu constelación» con preludio, título e introducción.
- Siete estrellas con dedicatorias centralizadas.
- Mapa interactivo con posiciones porcentuales y botones de 44 × 44 px.
- Ocho conexiones SVG con estados inactivo, parcial y completo.
- Panel de dedicatorias con estado inicial.
- Progreso de estrellas descubiertas.
- Finalización única con `role="status"`.
- Selección con clic, toque, `Tab`, `Enter` y espacio.
- Estado conservado entre capítulos y reiniciado al volver.
- Animaciones GSAP/CSS moderadas y movimiento reducido.
- Accesibilidad, validación responsive, capturas y documentación.

### Fuera de alcance

- Planetas y sentimientos de la etapa 6.
- Dedicatoria final de la etapa 7.
- Persistencia entre sesiones o almacenamiento del navegador.
- Audio, backend, React Router o dependencias nuevas.
- Commits y despliegue.

## 3. Metodología de trabajo

1. Inspección de la documentación de las etapas 1–4 y del código existente.
2. Diseño del modelo de contenido y del estado de la constelación.
3. Ampliación de `src/data/messages.js` con las siete estrellas y sus textos.
4. Creación del hook `useConstellation` y de los componentes del mapa, panel y
   progreso.
5. Creación de `ConstellationSection` y sustitución de la transición provisional.
6. Integración del cuarto destino en `JourneyLayout` y `ChapterIndicator`.
7. Ajuste de estilos, conexiones, estados, responsive y movimiento reducido.
8. Ejecución de ESLint y build de producción.
9. Levantamiento de un único servidor de desarrollo y validación con Edge
   headless mediante DevTools Protocol.
10. Revisión visual de las capturas reales y corrección de detalles.
11. Actualización de la documentación y redacción de este informe.

No se instalaron dependencias nuevas. GSAP y `ScrollTrigger` se usan desde la
dependencia ya existente.

## 4. Archivos creados

| Archivo | Responsabilidad |
| --- | --- |
| `src/hooks/useConstellation.js` | Selección, estrellas descubiertas y progreso derivado |
| `src/components/ui/constellation/ConstellationStar.jsx` | Botón-estrella con halo, anillo y glifo |
| `src/components/ui/constellation/ConstellationMap.jsx` | Mapa, aura y disposición de las estrellas |
| `src/components/ui/constellation/ConstellationMap.css` | Posiciones, estados, titilación y responsive del mapa |
| `src/components/ui/constellation/ConstellationConnections.jsx` | Conexiones SVG y sus estados |
| `src/components/ui/constellation/StarMessage.jsx` | Panel de dedicatorias y mensaje inicial |
| `src/components/ui/constellation/StarMessage.css` | Composición y transición del panel |
| `src/components/ui/constellation/ConstellationProgress.jsx` | Siete marcas, texto y `progressbar` |
| `src/components/ui/constellation/ConstellationProgress.css` | Estados de las marcas y del texto |
| `src/sections/ConstellationSection.jsx` | Capítulo IV, estado, panel, progreso y finalización |
| `src/sections/ConstellationSection.css` | Composición, entrada, responsive y finalización |
| `docs/REPORTE_ETAPA_05.md` | Este informe |
| `docs/capturas/etapa-05/*.png` | Ocho capturas reales de la validación |

## 5. Archivos modificados

| Archivo | Cambio |
| --- | --- |
| `src/data/messages.js` | Objeto `constellation` con capítulo, textos, estrellas, conexiones y etiquetas |
| `src/sections/NarrativeSection.jsx` | La transición se sustituye por `ConstellationSection`; el capítulo III apunta al capítulo IV |
| `src/sections/NarrativeChapter.jsx` | Se retiran las ramas y la importación exclusivas de la transición provisional |
| `src/components/layout/JourneyLayout.jsx` | El cuarto destino del indicador es la constelación |
| `docs/PROGRESO.md` | Etapa 5 marcada como completada |
| `docs/DECISIONES.md` | Arquitectura, contenido, interacción, accesibilidad, responsive y rendimiento de la constelación |
| `docs/ERRORES.md` | Incidencias reales de la etapa 5 |
| `README.md` | Estado, constelación, estructura, capturas y documentación |

## 6. Archivos eliminados o sustituidos

No se eliminó ningún archivo. La pantalla de transición dejó de renderizarse como
sección independiente: su texto principal se reutiliza como preludio de la
constelación y su antigua ilustración decorativa permanece disponible en
`CelestialIllustration`, aunque el capítulo IV ya no la usa.

El objeto `narrative.transition` se conserva como fuente del preludio para no
duplicar el texto en `constellation`. El resto de sus campos ya no tienen
consumidores en la interfaz.

## 7. Modelo de contenido

Todo el contenido visible de la constelación vive en `constellation` dentro de
`src/data/messages.js`. Las siete estrellas son:

| N.º | Título | Dedicatoria | x | y |
| --- | --- | --- | --- | --- |
| 1 | Tu sonrisa | Hay sonrisas capaces de iluminar hasta la noche más oscura. | 14 | 51 |
| 2 | Tu forma de ser | Hay algo en tu manera de ser que hace especial lo cotidiano. | 27 | 20 |
| 3 | Tu compañía | Hay momentos que son bonitos simplemente porque estás tú. | 51 | 34 |
| 4 | Tu esencia | No necesitas parecerte a nadie para brillar. | 77 | 15 |
| 5 | Una coincidencia | Entre tantas posibilidades, qué bonito fue coincidir contigo. | 85 | 58 |
| 6 | Un deseo | Que la vida nos regale muchos momentos más. | 61 | 82 |
| 7 | Para ti | Entre todas las estrellas, hay una que siempre me recuerda a ti. | 30 | 80 |

También están centralizados el capítulo, el título, el preludio, la
introducción, el mensaje inicial, el progreso, la finalización y las etiquetas
accesibles. Los componentes no duplican textos en JSX.

## 8. Arquitectura de componentes

```text
ConstellationSection
├── ConstellationProgress
├── ConstellationMap
│   ├── ConstellationConnections
│   └── ConstellationStar × 7
├── StarMessage
├── finalización condicional
└── JourneyButton («Volver al comienzo»)
```

`useConstellation` encapsula la selección y el conjunto de descubiertas. El
progreso y la finalización se derivan del tamaño del `Set`, sin estados
redundantes. `ConstellationSection` mantiene el estado mientras permanece
montada.

## 9. Mapa de estrellas

- Las coordenadas se expresan en porcentajes y se aplican con variables CSS.
- Cada estrella es un `<button type="button">` nativo de 44 × 44 px.
- El halo, el anillo y el glifo SVG son decorativos y no capturan interacciones.
- Los estados visuales son pendiente, hover, foco, seleccionada y descubierta.
- La estrella seleccionada se distingue por halo, anillo y escala; la descubierta
  por luminosidad y ausencia de titilación.
- El mapa se limita a `38rem` en escritorio y cambia de proporción en tableta,
  móvil y horizontal de poca altura.

## 10. Conexiones

Las ocho conexiones son:

```text
1–2, 2–3, 3–4, 4–5, 5–6, 6–7, 7–1 y 3–6
```

Cada conexión dibuja una línea base tenue y otra luminosa. La línea luminosa
tiene tres estados:

- **Inactiva:** ninguna de sus estrellas está descubierta.
- **Parcial:** una de las dos está descubierta.
- **Completa:** ambas están descubiertas.

Al completar las siete estrellas, el mapa recibe `constellation-map--complete`,
todas las conexiones quedan encendidas y el aura ejecuta una celebración CSS de
una sola vez.

## 11. Panel de dedicatorias

El panel muestra inicialmente «Selecciona una estrella para descubrir su
mensaje.». Al seleccionar una estrella muestra «Estrella N», el título y la
dedicatoria. Mantiene una altura mínima para que el mapa no se desplace al
cambiar de mensaje y permite crecer si el texto lo necesita.

La región `aria-live="polite"` anuncia la dedicatoria seleccionada y el progreso
actualizado. El panel visible no duplica esa función.

## 12. Progreso y finalización

El progreso muestra siete marcas y el texto «0 de 7 estrellas descubiertas». Usa
`role="progressbar"` con `aria-valuemin="0"`, `aria-valuemax="7"`,
`aria-valuenow` y `aria-valuetext`.

Seleccionar una estrella ya descubierta no incrementa el contador. Al llegar a
siete aparecen, una sola vez:

- «Ahora todas brillan.»
- «Y aun así, ninguna ilumina mi universo de la misma manera que tú.»

La finalización usa `role="status"`. La celebración CSS no se reinicia al volver
a seleccionar una estrella: en la validación, el contador de `animationstart` se
mantuvo en 1 y el nodo de finalización no se remontó.

## 13. Estado, navegación y reinicio

- El estado se conserva al desplazarse entre capítulos y al usar el indicador.
- Al volver a la bienvenida, `JourneyLayout` se desmonta y el estado desaparece.
- Al iniciar un segundo viaje, el progreso vuelve a 0 y el panel muestra el
  mensaje inicial.
- No se usa `localStorage`, `sessionStorage` ni ninguna otra persistencia.
- El indicador incorpora el destino «Capítulo IV: Tu constelación» con el glifo
  `IV` y `aria-current="step"`.
- Al navegar se enfoca el `h2` de destino y se desplaza la sección.

## 14. Animaciones y movimiento reducido

La entrada de la sección usa una única línea temporal de GSAP con
`ScrollTrigger`, `once: true` y `gsap.context()`. Las estrellas pendientes
titilan con CSS, las descubiertas transicionan su halo y las conexiones
transicionan su opacidad. La finalización y el aura usan animaciones CSS de una
sola ejecución.

Con `prefers-reduced-motion: reduce`:

- no se crea la animación de entrada;
- la titilación queda en `none`;
- no hay escalados ni desplazamientos;
- las transiciones son prácticamente instantáneas;
- los mensajes, las conexiones y la finalización funcionan de inmediato.

## 15. Accesibilidad y foco

- Siete botones nativos con nombre accesible «Estrella N: título. Estado.».
- `aria-current="true"` en la estrella seleccionada.
- El mapa es un `group` con la etiqueta «Mapa de la constelación».
- El progreso usa `role="progressbar"` y texto visible.
- Una única región `aria-live="polite"` en la sección.
- La finalización usa `role="status"`.
- Foco visible con anillo rosa en las estrellas y en el botón de regreso.
- Orden de tabulación: estrella 1 → estrella 7 → «Volver al comienzo».
- El `h2` recibe foco al navegar desde el indicador, sin dibujar un anillo sobre
  un encabezado no interactivo.
- No hay imágenes externas, emojis, corazones, modales ni controles ocultos.

## 16. Diseño responsive

| Viewport | Alto de la sección | Composición |
| --- | --- | --- |
| 1440 × 900 | 900 px | Dos columnas; mapa 608 × 450 |
| 1366 × 768 | 848 px | Dos columnas; mapa 608 × 450 |
| 768 × 1024 | 1117 px | Columna; mapa 608 × 507 y panel debajo |
| 390 × 844 | 844 px | Columna; mapa 319 × 278 y panel debajo |
| 320 × 640 | 764 px | Columna; mapa 256 × 224 y panel debajo |
| 844 × 390 | 606 px | Dos columnas de poca altura; mapa 469 × 293 |

En todos los casos se reserva espacio para el indicador fijo. No hay scroll
horizontal ni solapamientos internos. Cuando el contenido supera la altura del
viewport, el desplazamiento vertical es natural.

## 17. Integración con la narrativa y el fondo

`NarrativeSection` renderiza los tres capítulos y, a continuación,
`ConstellationSection`. El capítulo III apunta al capítulo IV y el indicador
incluye el cuarto destino. La transición provisional ya no existe como sección.

`UniverseBackground` sigue fuera del cambio condicional de pantalla. La
constelación no crea Canvas, no reinicia las estrellas y no añade bucles. El único
Canvas sigue siendo el del fondo.

## 18. Rendimiento y ciclo de vida

- Sin dependencias nuevas y sin Canvas adicional.
- Un único `ScrollTrigger` para la entrada de la constelación.
- Estado actualizado solo al seleccionar una estrella.
- Animaciones sobre `opacity`, `scale`, `transform` y trazos SVG.
- `gsap.context()` revertido en la limpieza.
- StrictMode no duplica triggers ni animaciones.
- Repetir el viaje deja 0 triggers al volver a la bienvenida y 1 al regresar a la
  constelación, sin acumulación.

## 19. Validaciones realizadas

### Comandos

| Comando | Resultado |
| --- | --- |
| `npm.cmd run lint` | Sin errores ni advertencias |
| `npm.cmd run build` | 60 módulos; JS 373,52 kB (gzip 123,57 kB); CSS 31,54 kB (gzip 6,89 kB) |
| `npm.cmd run dev` | Servidor único en `http://localhost:5173/` |

### Viewports

| Viewport | scrollWidth / innerWidth | Scroll horizontal | Solapamientos de contenido | Solapamientos con indicador | Estrella mínima |
| --- | --- | --- | --- | --- | --- |
| 1440 × 900 | 1425 / 1440 | No | 0 | 0 | 44 px |
| 1366 × 768 | 1351 / 1366 | No | 0 | 0 | 44 px |
| 768 × 1024 | 768 / 768 | No | 0 | 0 | 44 px |
| 390 × 844 | 390 / 390 | No | 0 | 0 | 44 px |
| 320 × 640 | 320 / 320 | No | 0 | 0 | 44 px |
| 844 × 390 | 844 / 844 | No | 0 | 0 | 44 px |

En escritorio, `scrollWidth` es 15 px menor que `innerWidth` por la barra de
desplazamiento vertical; no hay desbordamiento horizontal.

### Interacción y estado

- Progreso: 0 → 1 → 5 → 7 estrellas.
- Repetir la estrella 1 mantuvo el progreso en 1.
- `Enter` sobre la estrella 3 y espacio sobre la estrella 5 funcionaron.
- El toque real con `Input.dispatchTouchEvent` en 390 × 844 descubrió la
  estrella 1.
- Al completar: 8/8 conexiones completas, mapa completo, un `role="status"` y una
  única celebración.
- Repetir una estrella con el recorrido completo mantuvo 7/7, un solo bloque de
  finalización y una sola celebración.
- El indicador I → IV conservó 7/7 y la finalización.
- Al volver: bienvenida visible, constelación desmontada, Canvas único y 0
  triggers.
- Segundo viaje: 0/7, panel inicial y sin finalización.
- `Tab` desde el `h2` enfocó la estrella 1; `Enter` la descubrió.
- Sin excepciones ni errores de consola.

### Movimiento reducido

- `matchMedia('(prefers-reduced-motion: reduce)')` devolvió `true`.
- La animación del glifo pendiente quedó en `none`.
- Las transiciones quedaron en `1e-05s`.
- Los bloques de entrada mantuvieron opacidad 1.
- La finalización y el aura no ejecutaron animación.
- La funcionalidad completa siguió disponible.

## 20. Capturas generadas e incidencias

Las ocho capturas reales están en `docs/capturas/etapa-05/`:

| Archivo | Estado mostrado |
| --- | --- |
| `constelacion-inicial-desktop.png` | 1440 × 900, 0/7, panel inicial |
| `primera-estrella-descubierta.png` | 1440 × 900, estrella 1 y conexiones parciales |
| `constelacion-progreso-parcial.png` | 1440 × 900, 5/7 y conexiones encendidas |
| `constelacion-completada.png` | 1440 × 900, 7/7 y finalización |
| `constelacion-inicial-movil.png` | 390 × 844, 0/7 |
| `constelacion-completada-movil.png` | 390 × 844, 7/7 y finalización |
| `constelacion-movil-320x640.png` | 320 × 640, composición estrecha |
| `movimiento-reducido.png` | 1440 × 900, 7/7 sin animaciones |

Incidencias registradas en `docs/ERRORES.md`:

- El servidor de Vite servía módulos antiguos tras las ediciones. Se detuvo y se
  levantó un único servidor nuevo; es un problema de entorno, no del código.
- El detector de solapamientos comparaba el indicador con la sección completa y
  producía un falso positivo. Se corrigió el arnés.
- CDP no puede devolver un nodo DOM por valor; se cambió la expresión para
  devolver un booleano.
- La primera medición tras recargar quedó vacía por una espera insuficiente; se
  sustituyó por una comprobación reiterada del botón de inicio.

No se registraron errores de implementación en la validación final.

## 21. Pruebas pendientes y conclusión

### Pruebas pendientes

- Lectores de pantalla reales (NVDA, VoiceOver) no probados; la accesibilidad se
  verificó de forma estructural y con teclado.
- Navegadores distintos de Edge no probados; la validación se hizo con Edge
  headless y emulación de viewport.
- Dispositivos móviles físicos no probados; el toque se validó con eventos
  táctiles de DevTools Protocol.
- Auditorías automáticas con axe o Lighthouse no ejecutadas.
- Persistencia entre sesiones: no forma parte de esta etapa.
- Commit y despliegue: no realizados.

### Conclusión

La etapa 5 queda implementada y validada en el entorno disponible. La
constelación sustituye la transición provisional, conserva la identidad visual y
el fondo persistente, añade la interacción completa de siete estrellas y cumple
los requisitos de contenido, estado, accesibilidad, responsive y movimiento
reducido. Queda pendiente la aprobación del usuario antes de continuar con la
etapa 6.
