# Informe de la etapa 6 — Planetas y sentimientos

**Proyecto:** Un pequeño infinito
**Fecha:** 7 de diciembre de 2026
**Estado:** Completada, pendiente de aprobación del usuario

## 1. Resumen ejecutivo

La etapa 6 añade el capítulo V, «Mi pequeño universo», después de la
constelación. La sección presenta un sistema orbital decorativo con cinco
planetas seleccionables —Cariño, Admiración, Tranquilidad, Ilusión y Lo
inexplicable—, una representación ampliada del planeta activo y un panel con su
dedicatoria.

Cariño es el planeta inicial. La selección funciona con clic, toque, `Tab`,
`Shift+Tab`, `Enter` y espacio; «Anterior» y «Siguiente» recorren los cinco
planetas de forma circular. Repetir el planeta activo no remonta el mensaje ni
reinicia sus animaciones. El estado se conserva al navegar entre capítulos y se
reinicia al volver a la bienvenida e iniciar otro viaje, sin usar
`localStorage` ni `sessionStorage`.

Cada planeta tiene una pareja cromática propia, una textura SVG recortada, halo
e iluminación coherente. Admiración incorpora anillos que pasan por delante y por
detrás de la esfera. La sección tiñe suavemente su propio fondo con el color del
planeta activo sin alterar la paleta global, los capítulos anteriores ni el
Canvas persistente.

Al final del contenido se añadió la transición discreta «Más allá de las
estrellas...» / «Hay algo que todavía quiero decirte.» y se trasladó allí
«Volver al comienzo». La etapa 7 no se ha implementado.

Las validaciones con ESLint, build de producción, servidor de desarrollo y Edge
headless no registraron excepciones ni errores de consola. Las treinta y seis
comprobaciones previstas y los seis viewports solicitados pasan sin scroll
horizontal ni solapamientos. El modo de movimiento reducido deja cero
animaciones en ejecución y conserva toda la funcionalidad. Se generaron diez
capturas reales.

## 2. Objetivo y alcance

### Objetivo

Implementar la sección interactiva de planetas y sentimientos de la etapa 6,
integrándola después de la constelación y conservando la bienvenida, los tres
capítulos, la constelación, el fondo, la navegación y las transiciones aprobadas
en las etapas anteriores.

### Incluido

- Capítulo V «Mi pequeño universo» con la introducción exacta solicitada.
- Cinco planetas con nombres, colores y dedicatorias exactos.
- Sistema orbital decorativo con órbitas elípticas, puntos ambientales y
  movimiento lento.
- Selectores estables de 48 × 48 px en escritorio y 44 × 44 px en móvil.
- Representación ampliada de 240 px en escritorio, 176 px en tableta y móvil, y
  128 px en horizontal de poca altura.
- Arte SVG/CSS con esfera, degradado radial, iluminación, texturas, halo y
  anillos delante y detrás en Admiración.
- Panel con nombre, dedicatoria, posición «N / 5», «Anterior» y «Siguiente».
- Navegación circular y selección por clic, toque y teclado.
- Conservación del estado al salir y regresar; reinicio al volver a la bienvenida.
- Ambientación local por planeta sin alterar la paleta global.
- Transición final y traslado de «Volver al comienzo» al final del contenido.
- Accesibilidad, movimiento reducido, responsive, capturas y documentación.

### Fuera de alcance

- Etapa 7: dedicatoria final, carta, sobre, música o fotos.
- Backend, base de datos, React Router o dependencias nuevas.
- Persistencia entre sesiones o almacenamiento del navegador.
- Canvas adicional, WebGL o imágenes externas.
- Commits y despliegue.

## 3. Archivos creados

| Archivo | Responsabilidad |
| --- | --- |
| `src/data/planets.js` | Colores, texturas, anillos y posiciones de los cinco planetas |
| `src/hooks/usePlanetarySystem.js` | Selección, posición y navegación circular |
| `src/components/ui/planetary/Planet.jsx` | Esfera SVG, degradados, texturas, halo y anillos |
| `src/components/ui/planetary/Planet.css` | Composición y respiración del halo |
| `src/components/ui/planetary/PlanetSelector.jsx` | Cinco botones nativos con posición estable |
| `src/components/ui/planetary/PlanetSelector.css` | Estados, foco, tamaños táctiles y responsive |
| `src/components/ui/planetary/PlanetarySystem.jsx` | Sistema orbital decorativo y selectores |
| `src/components/ui/planetary/PlanetarySystem.css` | Órbitas, puntos, aura, núcleo y pausa |
| `src/components/ui/planetary/PlanetMessage.jsx` | Nombre, dedicatoria, posición y controles |
| `src/components/ui/planetary/PlanetMessage.css` | Panel, transición breve y responsive |
| `src/sections/PlanetarySection.jsx` | Capítulo V, estado, composición y transición final |
| `src/sections/PlanetarySection.css` | Fondo local, composición, animaciones y responsive |
| `docs/REPORTE_ETAPA_06.md` | Este informe |
| `docs/capturas/etapa-06/*.png` | Diez capturas reales de la validación |

## 4. Archivos modificados

| Archivo | Cambio |
| --- | --- |
| `src/data/messages.js` | Objeto `planets` con capítulo, textos, sentimientos, navegación, etiquetas y transición |
| `src/sections/NarrativeSection.jsx` | `PlanetarySection` se renderiza después de la constelación |
| `src/sections/ConstellationSection.jsx` | Se retira el pie con «Volver al comienzo» y sus props |
| `src/sections/ConstellationSection.css` | Se elimina el estilo del pie retirado |
| `src/components/layout/JourneyLayout.jsx` | El quinto destino del indicador es `planets` |
| `docs/PROGRESO.md` | Etapa 6 marcada como completada y próxima etapa actualizada |
| `docs/DECISIONES.md` | Arquitectura, contenido, arte, estado, accesibilidad, responsive y rendimiento de la etapa 6 |
| `docs/ERRORES.md` | Incidencias reales de la etapa 6 |
| `README.md` | Estado, sistema planetario, estructura, capturas y documentación |

No se modificaron los mensajes aprobados de las etapas 1–5 ni la configuración
del motor espacial.

## 5. Archivos eliminados, si corresponde

No se eliminó ningún archivo de la aplicación. El pie de la constelación dejó de
renderizarse y su botón se trasladó al cierre del capítulo V. La constelación
conserva su estado, su progreso y su finalización; solo pierde el control de
regreso, que ahora aparece una única vez al final del contenido actual.

`narrative.transition` sigue existiendo como fuente del preludio de la
constelación. La etapa 7 no se ha creado ni se ha dejado un botón sin función.

## 6. Estructura actualizada

```text
src/
├── components/
│   ├── layout/
│   │   └── JourneyLayout.jsx
│   ├── effects/
│   │   └── ... (sin cambios)
│   └── ui/
│       ├── ... (componentes de etapas anteriores)
│       ├── constellation/
│       │   └── ... (sin cambios funcionales)
│       └── planetary/
│           ├── Planet.jsx
│           ├── Planet.css
│           ├── PlanetSelector.jsx
│           ├── PlanetSelector.css
│           ├── PlanetarySystem.jsx
│           ├── PlanetarySystem.css
│           ├── PlanetMessage.jsx
│           └── PlanetMessage.css
├── sections/
│   ├── NarrativeSection.jsx
│   ├── ConstellationSection.jsx
│   ├── PlanetarySection.jsx
│   └── PlanetarySection.css
├── hooks/
│   ├── useReducedMotion.js
│   ├── useActiveChapter.js
│   ├── useConstellation.js
│   └── usePlanetarySystem.js
├── data/
│   ├── messages.js
│   └── planets.js
└── App.jsx
```

`PlanetarySection` compone el encabezado, `PlanetarySystem`, la vista ampliada,
`PlanetMessage` y la transición final. `usePlanetarySystem` encapsula el
identificador seleccionado y deriva el planeta, el índice y la posición.
`Planet` se reutiliza en el selector y en la vista ampliada gracias a los
identificadores SVG únicos de `useId`.

## 7. Construcción de los planetas

- Cada planeta se construye con SVG y CSS, sin imágenes externas, Canvas ni
  WebGL.
- La esfera usa un degradado radial con foco arriba a la izquierda, un degradado
  de sombra en el lado opuesto y una luz especular suave.
- Las texturas se recortan con `clipPath` para que nunca sobresalgan del círculo.
- Cada variante tiene una textura propia:
  - **Cariño:** bandas suaves y manchas claras.
  - **Admiración:** líneas y partículas sobre la esfera.
  - **Tranquilidad:** flujo ondulado y una mancha difusa.
  - **Ilusión:** nubes cálidas y bandas.
  - **Lo inexplicable:** tres nebulosas internas con degradados radiales.
- Admiración incorpora dos grupos de anillos: el posterior se dibuja antes de la
  esfera y el frontal se recorta con un `clipPath` para pasar por delante. La
  validación confirmó dos anillos, uno sin recorte y otro recortado.
- `useId` genera prefijos únicos para degradados y recortes; se comprobó que no
  hay IDs duplicados en la página.
- El halo es una capa CSS con `color-mix`, oculta a lectores de pantalla y sin
  captura de punteros.
- Los planetas conservan su apariencia en los tamaños de selector y en la vista
  ampliada.

## 8. Descripción de los cinco planetas

| Identificador | Nombre | Color medio | Color profundo | Textura y carácter | Dedicatoria |
| --- | --- | --- | --- | --- | --- |
| `affection` | Cariño | `#e5a2bb` | `#71334f` | Bandas rosadas, iluminación cálida y atmósfera suave | Hay pequeños detalles que, sin darte cuenta, hacen más bonito mi mundo. |
| `admiration` | Admiración | `#b99ae9` | `#503577` | Violeta con anillos y partículas luminosas | Hay algo maravilloso en tu manera de ser, incluso cuando tú no consigues verlo. |
| `peace` | Tranquilidad | `#91c9e7` | `#29446f` | Azules fluidos, iluminación tenue y atmósfera delicada | Hay compañías que se sienten como un pequeño refugio en medio del ruido. |
| `hope` | Ilusión | `#f3ce94` | `#925943` | Dorados y melocotón, nubes cálidas y halo moderado | Qué bonito pensar en todos esos momentos que todavía están por llegar. |
| `mystery` | Lo inexplicable | `#d7a3ef` | `#44315e` | Nebulosas violeta, rosa y azul con variaciones suaves | Hay cosas que ni siquiera todas las palabras del universo podrían explicar. |

Los colores medios y profundos coinciden exactamente con los solicitados. Los
degradados añaden un tono claro y una sombra para dar volumen sin alterar esa
pareja cromática. Los nombres, las dedicatorias y las etiquetas accesibles viven
en `src/data/messages.js`; la configuración visual vive en `src/data/planets.js`.

## 9. Funcionamiento de las órbitas

- El sistema tiene tres órbitas elípticas decorativas con duraciones de 64 s,
  48 s y 38 s.
- Cada órbita lleva un punto luminoso y un desfase propio para que el movimiento
  no sea sincronizado.
- Los cinco selectores no orbitan: usan posiciones porcentuales fijas (`x`, `y`)
  para que el clic y el toque sean predecibles.
- Las órbitas y los puntos son decorativos, tienen `aria-hidden="true"` y no
  capturan punteros.
- Las animaciones continuas se pausan cuando la sección sale del viewport
  mediante `IntersectionObserver`.
- Con movimiento reducido, las órbitas y el núcleo quedan sin animación.

## 10. Gestión de la selección

`usePlanetarySystem` guarda únicamente el identificador seleccionado. El planeta,
la posición y el mensaje se derivan de la lista. Cariño es el primer elemento y,
por tanto, el estado inicial.

- Clic, toque o teclado seleccionan un planeta.
- Repetir el planeta activo no cambia el identificador, no remonta el mensaje y
  no reinicia sus animaciones.
- «Siguiente» desde el último planeta vuelve al primero.
- «Anterior» desde el primero va al último.
- El indicador muestra «N / 5» y una versión accesible «Planeta N de 5».
- La selección se conserva al navegar a la constelación y regresar. La validación
  se hizo con Ilusión: seguía en «4 / 5» después del recorrido.
- Al volver a la bienvenida, `JourneyLayout` se desmonta y el estado desaparece.
- Al iniciar un segundo viaje, Cariño vuelve a ser el planeta activo y la
  constelación vuelve a «0 de 7 estrellas descubiertas».
- No se usa `localStorage`, `sessionStorage` ni ninguna otra persistencia.
- El destino del capítulo V está siempre disponible: no es necesario completar
  la constelación para acceder al sistema planetario.

## 11. Transiciones ambientales

La sección define `--planet-accent`, `--planet-accent-light` y
`--planet-accent-deep` a partir del planeta activo. Dos capas con máscaras
radiales tiñen suavemente el fondo de la sección y transicionan su color en
620 ms.

La selección ejecuta una transición breve dentro del rango solicitado:

- El planeta ampliado entra con 560 ms.
- El mensaje entra con 420 ms.
- La ambientación cambia en 620 ms.
- El halo respira en 8 s y la flotación es lenta.

La validación comprobó que:

- El acento de la sección cambia con el planeta.
- El fondo del `body` sigue siendo `rgb(8, 11, 25)`.
- El capítulo I no recibe `--planet-accent`.
- El Canvas conserva la misma instancia durante toda la sesión.
- No se crea un segundo Canvas ni se reinicia el fondo.

Con `prefers-reduced-motion: reduce` no hay órbitas animadas, flotación,
rotación, escalados ni desplazamientos; el cambio de planeta es inmediato y
conserva toda la funcionalidad.

## 12. Integración con las etapas anteriores

`NarrativeSection` renderiza los tres capítulos, la constelación y, a
continuación, `PlanetarySection`. `JourneyLayout` incorpora el quinto destino con
el glifo `V` y la etiqueta «Capítulo V: Mi pequeño universo». El indicador
conserva sus estados y su navegación por clic y teclado.

`UniverseBackground` sigue fuera del cambio condicional de pantalla. La sección
planetaria no crea Canvas, no reinicia las estrellas y no añade bucles. El único
Canvas sigue siendo el del fondo y conserva la misma instancia durante las
selecciones y los cambios de capítulo.

La constelación conserva sus siete estrellas, su progreso, su finalización y sus
dedicatorias. La regresión confirmó:

- Los tres capítulos mantienen sus títulos.
- La constelación llega a «7 de 7 estrellas descubiertas» y muestra «Ahora todas
  brillan.».
- La finalización se conserva al pasar al capítulo V y regresar al IV.
- La constelación ya no contiene ningún botón «Volver al comienzo».
- El Canvas sigue siendo único y el número de triggers se mantiene en 1 al
  regresar a la constelación.

Después del panel se muestra el cierre «Más allá de las estrellas...» / «Hay algo
que todavía quiero decirte.» y «Volver al comienzo». El bloque queda preparado
como punto de integración de la etapa 7, pero no incluye botones sin función ni
implementa la dedicatoria final. El botón de regreso se retiró de la constelación
y ahora es el último control del contenido.

## 13. Decisiones técnicas y artísticas

- **Contenido separado del arte:** los textos viven en `messages.js` y la
  configuración visual en `planets.js`. Editar una dedicatoria no obliga a tocar
  el SVG.
- **Selectores estables:** las órbitas se animan, pero los planetas
  seleccionables no. Se prioriza la interacción sobre el realismo orbital.
- **SVG con `useId`:** permite reutilizar el mismo componente en el selector y en
  la vista ampliada sin colisiones de degradados ni recortes.
- **Anillos con profundidad real:** dos grupos y un recorte frontal en lugar de un
  óvalo superpuesto.
- **Ambientación limitada a la sección:** variables CSS y máscaras locales; la
  paleta global y el Canvas no cambian.
- **Una única fuente de verdad:** solo el identificador seleccionado; el resto se
  deriva.
- **Sin estado redundante ni persistencia:** el estado se conserva porque la
  sección permanece montada y se reinicia al desmontar el viaje.
- **Sin dependencias nuevas:** se reutilizan GSAP, ScrollTrigger y
  `useReducedMotion`.
- **Sin contador ni celebración:** la experiencia es de exploración tranquila,
  deliberadamente distinta de la constelación.
- **Un único `ScrollTrigger`:** entrada de la sección con `once: true` y limpieza
  con `gsap.context()`.

## 14. Parámetros personalizables

| Qué | Dónde |
| --- | --- |
| Capítulo, título, introducción y transición final | `planets` en `src/data/messages.js` |
| Nombres y dedicatorias | `planets.items` en `src/data/messages.js` |
| Etiquetas de navegación y accesibilidad | `planets.previous`, `next`, `previousLabel`, `nextLabel`, `positionLabel` |
| Colores, textura, anillos y posición orbital | `src/data/planets.js` |
| Acento local | Variables `--planet-accent`, `--planet-accent-light` y `--planet-accent-deep` |
| Duración de órbitas | Reglas de `PlanetarySystem.css` (64 s, 48 s y 38 s) |
| Tamaño de la vista ampliada | Reglas responsive de `PlanetarySection.css` (240/176/128 px) |
| Duraciones de selección | `PlanetarySection.jsx` y `PlanetMessage.css` (560/420/620 ms) |
| Áreas táctiles | `PlanetSelector.css` (48 px escritorio, 44 px móvil) |

La dedicatoria final de la etapa 7 sigue en `dedication` dentro de
`messages.js`, sin usarse todavía.

## 15. Comandos ejecutados

| Comando | Resultado |
| --- | --- |
| `npm.cmd run lint` | Sin errores ni advertencias |
| `npm.cmd run build` | 72 módulos; JS 388,74 kB (gzip 127,04 kB); CSS 46,29 kB (gzip 8,99 kB) |
| Servidor de desarrollo | Se reutilizó el servidor activo en `http://localhost:5173/`; no se inició un duplicado |
| Edge headless / CDP | Navegador en `127.0.0.1:9222`, cerrado al finalizar |
| Scripts de validación | Interacciones, responsive, movimiento reducido, comprobaciones finales, regresión y capturas |

No se ejecutó ninguna instalación de dependencias. No se detuvo el servidor de
Vite del usuario. No se realizaron commits.

## 16. Resultados reales de las validaciones

### Treinta y seis comprobaciones

| N.º | Comprobación | Resultado |
| --- | --- | --- |
| 1 | La aplicación inicia correctamente | Correcto: carga sin excepciones |
| 2 | La bienvenida conserva su funcionamiento | Correcto: el botón inicia el viaje |
| 3 | La narrativa anterior funciona | Correcto: tres capítulos con sus títulos |
| 4 | La constelación conserva sus siete estrellas y funciones | Correcto: 7/7 y finalización |
| 5 | El progreso de la constelación se conserva al visitar los planetas | Correcto: 7/7 al regresar |
| 6 | La sección planetaria aparece después de la constelación | Correcto en el orden del documento |
| 7 | Existen exactamente cinco planetas seleccionables | Correcto: 5 botones |
| 8 | Cada planeta posee una identidad visual diferenciada | Correcto en revisión visual de las capturas |
| 9 | Los anillos de Admiración se representan correctamente | Correcto: dos grupos, frontal recortado |
| 10 | Cariño es la selección inicial | Correcto: «1 / 5» |
| 11 | Cada planeta muestra la dedicatoria correspondiente | Correcto: cinco textos exactos |
| 12 | La selección directa funciona | Correcto con clic y toque |
| 13 | El botón anterior funciona | Correcto |
| 14 | El botón siguiente funciona | Correcto |
| 15 | La navegación circular funciona | Correcto: 5 → 1 y 1 → 5 |
| 16 | El indicador de posición se actualiza | Correcto: «1 / 5» a «5 / 5» |
| 17 | Las selecciones rápidas no generan inconsistencias | Correcto: prevalece la última pulsada |
| 18 | La ambientación cambia según el planeta | Correcto: cambia `--planet-accent` |
| 19 | La ambientación no altera los capítulos anteriores | Correcto: `body` y capítulo I sin cambios |
| 20 | La selección se conserva al salir y regresar | Correcto con Ilusión «4 / 5» |
| 21 | El indicador de capítulos incluye el sistema planetario | Correcto: quinto destino «V» |
| 22 | No es necesario completar la constelación para acceder | Correcto: el destino no depende del progreso |
| 23 | El fondo espacial permanece montado | Correcto: mismo nodo de Canvas |
| 24 | No se crean Canvas adicionales | Correcto: 1 Canvas en total |
| 25 | La transición hacia la futura dedicatoria final aparece | Correcto: título y mensaje |
| 26 | El botón «Volver al comienzo» funciona | Correcto: vuelve a la bienvenida |
| 27 | El viaje puede repetirse correctamente | Correcto: Cariño «1 / 5» y constelación «0 / 7» |
| 28 | Los controles funcionan mediante teclado | Correcto: Tab, Shift+Tab, Enter y espacio |
| 29 | Los controles funcionan mediante emulación táctil | Correcto: Tranquilidad «3 / 5» |
| 30 | El movimiento reducido conserva toda la funcionalidad | Correcto: 0 animaciones y navegación completa |
| 31 | Las seis resoluciones solicitadas funcionan | Correcto: 1440×900, 1366×768, 768×1024, 390×844, 320×640 y 844×390 |
| 32 | No existe desplazamiento horizontal | Correcto en los seis viewports |
| 33 | No se acumulan animaciones al repetir el viaje | Correcto: 0 triggers en bienvenida y 1 al volver |
| 34 | No existen errores en consola | Correcto: 0 excepciones y 0 errores |
| 35 | No se instalaron dependencias adicionales | Correcto: `package.json` sin cambios |
| 36 | El proyecto compila correctamente para producción | Correcto: 72 módulos |

### Interacción y estado

- Cariño inicial con «1 / 5».
- Clic en Admiración, Tranquilidad, Ilusión y Lo inexplicable actualizó nombre,
  dedicatoria, posición, acento y `aria-live`.
- «Siguiente» desde Lo inexplicable volvió a Cariño.
- «Anterior» desde Cariño volvió a Lo inexplicable.
- Repetir Cariño mantuvo el mismo nodo de mensaje.
- Cinco selecciones rápidas terminaron en la última pulsada, Cariño.
- La selección de Ilusión se conservó al ir a la constelación y regresar.
- El reinicio mostró la bienvenida, desmontó las secciones y dejó 1 Canvas y 0
  triggers.
- El segundo viaje volvió a Cariño «1 / 5» y a la constelación «0 / 7».
- El Canvas fue el mismo nodo antes y después de las selecciones y del cambio de
  capítulo.

### Movimiento reducido

- `matchMedia('(prefers-reduced-motion: reduce)')` devolvió `true`.
- `animation-name` fue `none` en órbitas, núcleo, planeta ampliado, halo, marca y
  mensaje.
- Las transiciones quedaron en `1e-05s`.
- El cuerpo seleccionado, el planeta, el mensaje, la marca y la órbita no tenían
  transformaciones animadas.
- `document.getAnimations()` devolvió 0 animaciones.
- El clic en Ilusión mostró «4 / 5» y «Siguiente» pasó a Lo inexplicable «5 / 5».

### Responsive

| Viewport | Alto de la sección | scrollWidth / innerWidth | Scroll horizontal | Solapamientos internos | Con el indicador | Etiquetas bajo el indicador | Área táctil mínima | Vista ampliada |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1440 × 900 | 1011 px | 1425 / 1440 | No | 0 | 0 | 0 | 48 px | 240 px |
| 1366 × 768 | 977 px | 1351 / 1366 | No | 0 | 0 | 0 | 48 px | 240 px |
| 768 × 1024 | 1368 px | 753 / 768 | No | 0 | 0 | 0 | 48 px | 176 px |
| 390 × 844 | 1206 px | 375 / 390 | No | 0 | 0 | 0 | 44 px | 176 px |
| 320 × 640 | 1141 px | 320 / 320 | No | 0 | 0 | 0 | 44 px | 176 px |
| 844 × 390 | 735 px | 829 / 844 | No | 0 | 0 | 0 | 48 px | 128 px |

En escritorio, `scrollWidth` es 15 px menor que `innerWidth` por la barra de
desplazamiento vertical. La sección puede superar la altura del viewport y
desplazarse verticalmente de forma natural.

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
- Halos, órbitas, puntos, texturas y SVG están ocultos a lectores de pantalla.
- Sin contador de descubrimientos, recompensas ni celebración final.

### Consola

No se registraron excepciones, errores de consola ni errores de compilación en la
validación final. Las incidencias de entorno y de arnés están documentadas en
`docs/ERRORES.md` y en el apartado 17.

## 17. Errores encontrados y soluciones

1. **Vite sirvió un módulo antiguo de `ConstellationSection.jsx`.** Tras retirar
   el pie con «Volver al comienzo», el módulo servido seguía incluyendo
   `JourneyButton` y provocaba una excepción. Se comprobó el contenido servido, se
   actualizó la marca de tiempo de `vite.config.js` para forzar la recarga sin
   detener el servidor del usuario y se repitió la validación. Resuelto.
2. **CDP no puede devolver un nodo DOM por valor.** La expresión que guardaba
   `.planet-message__inner` con `returnByValue: true` falló con «Object reference
   chain is too long». Se envolvió para guardar la referencia y devolver un
   booleano. Era un fallo del arnés de prueba. Resuelto.
3. **El indicador se superponía al sistema planetario en 320 × 640.** La primera
   matriz responsive detectó cinco solapamientos entre los botones del indicador y
   la columna del sistema. Se añadió una regla para `max-width: 30rem` que
   recupera el margen derecho amplio de la base. El contenido pasa a terminar en
   `x = 260` y el indicador conserva su posición. No se redujo ninguna área
   táctil. Resuelto.
4. **`Join-String` no está disponible en este PowerShell.** Algunos resúmenes del
   arnés fallaron con «El término 'Join-String' no se reconoce». Se sustituyó por
   `-join`. Incidencia del entorno de validación. Resuelto.

No se registraron errores de implementación en la validación final.

## 18. Limitaciones detectadas

- Lectores de pantalla reales (NVDA, VoiceOver) no probados; la accesibilidad se
  verificó de forma estructural y con teclado.
- Navegadores distintos de Edge no probados; la validación se hizo con Edge
  headless y emulación de viewport.
- Dispositivos móviles físicos no probados; el toque se validó con eventos
  táctiles de DevTools Protocol.
- Auditorías automáticas con axe o Lighthouse no ejecutadas.
- No hay persistencia entre sesiones: es una decisión de la etapa, no un defecto.
- La transición final es un punto de integración; la dedicatoria de la etapa 7 no
  existe todavía.
- Las métricas de rendimiento se limitan al build y al recuento de animaciones y
  triggers; no se hizo un perfilado con DevTools Performance.

## 19. Capturas generadas

Las diez capturas reales están en `docs/capturas/etapa-06/`:

| Archivo | Estado mostrado |
| --- | --- |
| `sistema-planetario-desktop.png` | 1440 × 900, Cariño inicial y sistema completo |
| `planeta-carino.png` | Cariño seleccionado |
| `planeta-admiracion.png` | Admiración con anillos delante y detrás |
| `planeta-tranquilidad.png` | Tranquilidad seleccionada |
| `planeta-ilusion.png` | Ilusión seleccionada |
| `planeta-misterio.png` | Lo inexplicable seleccionado |
| `sistema-planetario-movil.png` | 390 × 844, Cariño inicial |
| `sistema-planetario-320x640.png` | 320 × 640, composición estrecha |
| `movimiento-reducido.png` | 1440 × 900, sin animaciones |
| `transicion-final.png` | 1440 × 900, cierre y «Volver al comienzo» |

Se generaron desde el código final, con las animaciones relevantes terminadas.

## 20. Pruebas manuales recomendadas

1. Abrir la aplicación, iniciar el viaje y comprobar que el capítulo V aparece
   después de la constelación.
2. Verificar que Cariño es el planeta inicial y que el indicador muestra «1 / 5».
3. Seleccionar los cinco planetas con clic y comprobar nombre, dedicatoria, color
   ambiental y posición.
4. Comprobar los anillos de Admiración por delante y por detrás de la esfera.
5. Recorrer los cinco planetas con «Anterior» y «Siguiente», incluidos los saltos
   circulares 5 → 1 y 1 → 5.
6. Repetir el planeta activo y comprobar que el mensaje no parpadea ni reinicia su
   animación.
7. Navegar solo con teclado: `Tab`, `Shift+Tab`, `Enter` y espacio, con foco
   visible en todo momento.
8. Ir a la constelación, descubrir algunas estrellas, volver al capítulo V y
   comprobar que la selección y el progreso se conservan.
9. Pulsar «Volver al comienzo», iniciar otro viaje y comprobar que Cariño vuelve a
   ser el planeta inicial y la constelación vuelve a 0 de 7.
10. Probar en un móvil real el toque, el desplazamiento vertical y la ausencia de
    scroll horizontal.
11. Activar «reducir movimiento» en el sistema operativo y comprobar que el cambio
    de planeta es inmediato y que la sección sigue siendo utilizable.
12. Revisar la consola del navegador durante el recorrido completo.

## 21. Tareas pendientes

- Aprobación del usuario para la etapa 6.
- Etapa 7: dedicatoria final, carta, sobre, música y fotografías, según el
  enunciado que se entregue.
- Commit y despliegue: no realizados en esta etapa.
- Pruebas manuales del apartado 20 en dispositivos y lectores de pantalla reales.
