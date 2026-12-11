# Progreso del proyecto

**Proyecto:** Un pequeño infinito
**Última actualización:** 9 de diciembre de 2026

## Estado general

| Etapa | Nombre | Estado |
| --- | --- | --- |
| 1 | Fundación del proyecto | ✅ Completada |
| 2 | Universo dinámico | ✅ Completada |
| 3 | Pantalla de bienvenida | ✅ Completada |
| 4 | Narrativa romántica | ✅ Completada |
| 5 | Constelación interactiva | ✅ Completada |
| 6 | Planetas y sentimientos | ✅ Completada |
| 7 | Dedicatoria final | ✅ Completada |
| 8 | Pulido visual y optimización | ✅ Completada |
| 9 | Publicación en GitHub Pages | ⏳ Repositorio conectado, pendiente de commit |

## Etapa 1 — Fundación del proyecto ✅

### Tareas realizadas

- [x] Inspección de la carpeta del proyecto y verificación de Node.js y npm.
- [x] Inicialización de React con Vite en la carpeta actual.
- [x] Configuración de JavaScript y JSX, sin TypeScript.
- [x] Instalación de React, React DOM, Vite, GSAP y ESLint.
- [x] Configuración de ESLint con reglas para React Hooks y React Refresh.
- [x] Configuración de `base: './'` en Vite para facilitar el futuro despliegue en GitHub Pages.
- [x] Creación de la estructura de carpetas prevista para las siguientes etapas.
- [x] Creación de las variables CSS de color, tipografía, espaciado y movimiento.
- [x] Creación de estilos globales, reinicio básico, foco accesible y compatibilidad con `prefers-reduced-motion`.
- [x] Creación de `src/data/messages.js` con las categorías de contenido centralizadas.
- [x] Implementación de la pantalla provisional de bienvenida.
- [x] Eliminación de los recursos y estilos de ejemplo de Vite/React.
- [x] Creación de la documentación inicial.
- [x] Verificación de dependencias, build, lint y arranque del servidor de desarrollo.

### Alcance de esta etapa

La etapa 1 dejó una base visual y técnica funcional con una pantalla provisional.
No incluía Canvas, estrellas, nebulosas, constelaciones, planetas, navegación,
carta interactiva ni animaciones avanzadas con GSAP.

## Etapa 2 — Universo dinámico ✅

### Tareas realizadas

- [x] Creación de `UniverseBackground` como fondo global fijo y reutilizable.
- [x] Creación de `NebulaBackground` con tres capas de degradados radiales CSS asimétricos.
- [x] Creación de `StarField` con un único Canvas para estrellas, partículas y estrellas fugaces.
- [x] Organización de las estrellas en tres capas de profundidad con tamaño, brillo, color, deriva, titilación y parallax distintos.
- [x] Implementación de titilación progresiva y asíncrona.
- [x] Implementación de partículas ambientales lentas y de baja opacidad.
- [x] Implementación de estrellas fugaces con intervalos de 6 a 14 segundos, estela degradada y máximo una simultánea.
- [x] Implementación de parallax suave con interpolación, límite de desplazamiento y retorno progresivo.
- [x] Detección de dispositivos táctiles para desactivar el parallax por cursor.
- [x] Creación del hook `useReducedMotion` con `useSyncExternalStore`.
- [x] Implementación del modo de movimiento reducido: fondo estático, sin bucle, sin fugaces, sin parallax y sin deriva.
- [x] Pausa del bucle al ocultar la pestaña y reanudación al volver.
- [x] Ajuste del Canvas a `devicePixelRatio` con límite máximo de 2.
- [x] Manejo de `resize` y `ResizeObserver` para mantener el Canvas sincronizado con su contenedor.
- [x] Limpieza de listeners, observadores y `requestAnimationFrame` al desmontar.
- [x] Compatibilidad con React StrictMode sin bucles duplicados.
- [x] Integración del fondo en `App.jsx` sin alterar los textos de bienvenida.
- [x] Ajustes mínimos de legibilidad en `WelcomeSection.css`.
- [x] Documentación, capturas y validaciones de la etapa.

### Alcance de esta etapa

La etapa 2 incorpora exclusivamente el universo de fondo. La pantalla de
bienvenida sigue siendo provisional y no se han añadido luna, botón de inicio,
navegación, narrativa, constelaciones interactivas, planetas, carta ni música.

## Etapa 3 — Pantalla de bienvenida ✅

### Tareas realizadas

- [x] Ampliación de `src/data/messages.js` con el encabezado, el texto del botón, el mensaje provisional y el texto de regreso, conservando literalmente los mensajes originales.
- [x] Creación de `Moon` como componente reutilizable con SVG y CSS: fase creciente, degradado blanco cálido a violeta, halo, detalles discretos, flotación y luminosidad.
- [x] Añadido de dos órbitas elípticas, tres puntos luminosos y dos estrellas decorativas con movimiento orbital lento opcional.
- [x] Creación de `JourneyButton` como botón HTML semántico reutilizable, con variante principal y variante discreta.
- [x] Implementación de la composición vertical de bienvenida: luna, encabezado, título, separador, mensaje, botón y texto secundario.
- [x] Implementación de una única línea temporal de entrada con GSAP de 2,85 segundos, con solapes de opacidad, desplazamiento, escala y desenfoque ligero.
- [x] Uso de `gsap.context()` con limpieza en el desmontaje y compatibilidad con React StrictMode.
- [x] Creación de la pantalla provisional `JourneyPreviewSection` con el mensaje «Nuestro viaje apenas comienza...» y el botón «Volver al comienzo».
- [x] Implementación de la transición de ida y vuelta en `App.jsx`: bloqueo de repeticiones, desvanecimiento del contenido, escalado de la luna, velo luminoso y finalización mediante la propia línea temporal de GSAP.
- [x] Gestión del foco: el título de la pantalla recién mostrada recibe el foco para que los lectores de pantalla anuncien el cambio.
- [x] Conservación de `UniverseBackground` montado durante toda la sesión, sin reiniciar Canvas, estrellas ni nebulosas.
- [x] Modo de movimiento reducido: contenido inmediato, sin flotación, órbitas, escalados, desenfoques ni desplazamientos; inicio y regreso funcionales sin animación.
- [x] Ajuste responsive con `clamp()`, sin scroll horizontal y con desplazamiento vertical natural cuando la altura es muy reducida.
- [x] Eliminación de las animaciones CSS de bienvenida que podían duplicar la entrada de GSAP.
- [x] Validación con ESLint, build de producción, servidor de desarrollo y pruebas automatizadas con Edge headless y DevTools Protocol.
- [x] Capturas reales en `docs/capturas/etapa-03/` para los cinco viewports solicitados, la pantalla de viaje iniciado, el movimiento reducido y el móvil horizontal.
- [x] Actualización de `README.md`, `docs/DECISIONES.md`, `docs/ERRORES.md` y este documento.

### Alcance de esta etapa

La etapa 3 sustituye la pantalla provisional por la bienvenida definitiva y añade
una pantalla intermedia de comprobación. No se ha implementado todavía la
narrativa romántica, la constelación interactiva, los planetas, la dedicatoria
final, el audio ni la navegación con React Router. El despliegue y los commits
siguen pendientes.

## Etapa 4 — Narrativa romántica ✅

### Tareas realizadas

- [x] Ampliación de `src/data/messages.js` con los tres capítulos, la transición final, la navegación y las etiquetas accesibles.
- [x] Creación de `CelestialIllustration` con cuatro variantes SVG diferenciadas, degradados propios, halos y partículas.
- [x] Uso de identificadores únicos en los degradados SVG y ocultación decorativa con `aria-hidden`.
- [x] Animación ambiental lenta de respiración, pulsación y órbitas, desactivada con movimiento reducido.
- [x] Creación de `JourneyLayout`, `NarrativeSection` y `NarrativeChapter` para estructurar la narrativa.
- [x] Creación de `ChapterIndicator` con cuatro estados, indicador activo accesible y navegación por clic y teclado.
- [x] Creación de `ScrollHint` con «Desliza para continuar», flecha animada y desplazamiento real al pulsarla.
- [x] Creación de `useActiveChapter` con `IntersectionObserver` y una banda central del viewport.
- [x] Implementación de la entrada de cada capítulo con GSAP y `ScrollTrigger`, con `once`, `gsap.context()` y limpieza por componente.
- [x] Refresco de `ScrollTrigger` tras el primer fotograma y la carga de fuentes, compatible con StrictMode.
- [x] Variaciones locales de iluminación CSS para cada capítulo, sin Canvas adicional ni reinicio de estrellas.
- [x] Integración de la narrativa en `App.jsx` conservando la transición, el velo y el fondo persistente.
- [x] Reset del scroll al iniciar y al volver, con bloqueo de repeticiones durante la transición.
- [x] Gestión del foco al iniciar, navegar entre capítulos y regresar al comienzo.
- [x] Eliminación de `JourneyPreviewSection` y de su clave de contenido al quedar sustituida.
- [x] Composición responsive: centrada en el capítulo I, asimétrica en II y III en escritorio y vertical en móvil.
- [x] Reserva de espacio para el indicador con el fin de no tapar el contenido en ningún viewport.
- [x] Modo de movimiento reducido: textos inmediatos, ilustraciones estáticas, sin `ScrollTrigger` y navegación inmediata.
- [x] Validación con ESLint, build de producción, servidor de desarrollo y Edge headless mediante DevTools Protocol.
- [x] Pruebas de rueda, teclado, tacto, indicador, pista, foco, repetición del viaje y movimiento reducido.
- [x] Capturas reales en `docs/capturas/etapa-04/` para capítulos, transición, móvil, movimiento reducido y captura completa.
- [x] Actualización de `README.md`, `docs/DECISIONES.md`, `docs/ERRORES.md`, `docs/REPORTE_ETAPA_04.md` y este documento.

### Alcance de esta etapa

La etapa 4 sustituye la pantalla provisional por la narrativa romántica de tres
capítulos y la transición hacia la constelación. No se han implementado todavía
las estrellas interactivas, los planetas, la dedicatoria final, el audio ni el
despliegue. Los commits siguen pendientes.

## Etapa 5 — Constelación interactiva ✅

### Tareas realizadas

- [x] Ampliación de `src/data/messages.js` con el capítulo IV, las siete estrellas, sus dedicatorias, el progreso, la finalización y las etiquetas accesibles.
- [x] Creación de `useConstellation` con un `Set` de estrellas descubiertas y progreso derivado, sin estados redundantes.
- [x] Creación de `ConstellationStar` con botón nativo, halo, anillo y glifo SVG.
- [x] Creación de `ConstellationMap` con posiciones porcentuales y botones HTML de 44 × 44 px.
- [x] Creación de `ConstellationConnections` con ocho conexiones SVG en estados inactivo, parcial y completo.
- [x] Creación de `StarMessage` para las dedicatorias y el mensaje inicial.
- [x] Creación de `ConstellationProgress` con siete marcas, texto y `role="progressbar"`.
- [x] Creación de `ConstellationSection` como capítulo IV y su entrada con GSAP y `ScrollTrigger`.
- [x] Sustitución de la transición provisional por la constelación dentro de `NarrativeSection`.
- [x] Integración del cuarto destino en `JourneyLayout` y `ChapterIndicator` con el indicador «IV».
- [x] Conservación del estado al navegar entre capítulos y reinicio al volver a la bienvenida e iniciar otro viaje.
- [x] Progreso de «0 de 7 estrellas descubiertas», sin incremento al repetir una estrella.
- [x] Celebración única por recorrido y finalización con «Ahora todas brillan.» y su mensaje.
- [x] Conexiones que se iluminan según las estrellas descubiertas y quedan completas al terminar.
- [x] Selección con clic, toque, Tab, Enter y espacio; área táctil mínima de 44 × 44 px.
- [x] Foco visible, nombres accesibles, estados semánticos, `aria-live` moderado y `role="status"` en la finalización.
- [x] Animaciones GSAP/CSS moderadas con limpieza y compatibilidad con StrictMode.
- [x] Modo de movimiento reducido sin titilación, desplazamientos ni escalados; mensajes y conexiones inmediatos.
- [x] Composición responsive validada en 1440 × 900, 1366 × 768, 768 × 1024, 390 × 844, 320 × 640 y 844 × 390.
- [x] Validación con ESLint, build de producción, servidor de desarrollo y Edge headless mediante DevTools Protocol.
- [x] Capturas reales en `docs/capturas/etapa-05/` para los estados inicial, parcial, completado, móvil, 320 × 640 y movimiento reducido.
- [x] Actualización de `README.md`, `docs/DECISIONES.md`, `docs/ERRORES.md`, `docs/REPORTE_ETAPA_05.md` y este documento.

### Alcance de esta etapa

La etapa 5 convierte la transición final en una constelación interactiva de siete
estrellas con dedicatorias, progreso y finalización. No se han implementado los
planetas, la dedicatoria final, el audio, la persistencia entre sesiones ni el
despliegue. Los commits siguen pendientes.

## Etapa 6 — Planetas y sentimientos ✅

### Tareas realizadas

- [x] Ampliación de `src/data/messages.js` con el capítulo V, la introducción, los cinco sentimientos, sus dedicatorias, la navegación, las etiquetas accesibles y la transición final.
- [x] Creación de `src/data/planets.js` con colores, texturas, anillos y posiciones porcentuales de los cinco planetas.
- [x] Creación de `usePlanetarySystem` con selección única, navegación circular y derivación de planeta, índice y posición.
- [x] Creación de `Planet` con esfera SVG, degradado radial, iluminación, textura recortada, halo y anillos delante y detrás.
- [x] Creación de `PlanetSelector` con cinco botones nativos, posiciones estables, 48 × 48 px en escritorio y 44 × 44 px en móvil.
- [x] Creación de `PlanetarySystem` con tres órbitas elípticas, puntos ambientales y movimiento lento.
- [x] Creación de `PlanetMessage` con nombre, dedicatoria, posición «N / 5» y controles «Anterior» y «Siguiente».
- [x] Creación de `PlanetarySection` como capítulo V y su entrada con GSAP y `ScrollTrigger`.
- [x] Integración de la sección después de la constelación dentro de `NarrativeSection`.
- [x] Integración del quinto destino en `JourneyLayout` con el glifo `V` y la etiqueta «Capítulo V: Mi pequeño universo».
- [x] Retirada del botón «Volver al comienzo» de la constelación y traslado al final del contenido planetario.
- [x] Ambientación local por planeta mediante variables CSS y máscaras, sin alterar la paleta global ni los capítulos anteriores.
- [x] Conservación de la selección al navegar entre capítulos y reinicio al volver a la bienvenida e iniciar otro viaje.
- [x] Cariño como planeta inicial y navegación circular entre los cinco sentimientos.
- [x] Repetición del planeta activo sin remontar el mensaje ni reiniciar sus animaciones.
- [x] Vista ampliada de 240 px en escritorio, 176 px en tableta y móvil, y 128 px en horizontal de poca altura.
- [x] Selección con clic, toque, Tab, Shift+Tab, Enter y espacio; foco visible y áreas táctiles mínimas de 44 × 44 px.
- [x] Una única región `aria-live` moderada y decoración oculta a lectores de pantalla.
- [x] Sin contador de descubrimientos, recompensas ni celebración final.
- [x] Transición final «Más allá de las estrellas...» / «Hay algo que todavía quiero decirte.» preparada para la etapa 7.
- [x] Modo de movimiento reducido sin órbitas animadas, flotación, rotación, escalados ni desplazamientos; funcionalidad completa.
- [x] Composición responsive validada en 1440 × 900, 1366 × 768, 768 × 1024, 390 × 844, 320 × 640 y 844 × 390.
- [x] Corrección del solapamiento del indicador con el sistema planetario en 320 × 640 mediante un margen derecho específico.
- [x] Validación con ESLint, build de producción, servidor de desarrollo y Edge headless mediante DevTools Protocol.
- [x] Diez capturas reales en `docs/capturas/etapa-06/`.
- [x] Actualización de `README.md`, `docs/DECISIONES.md`, `docs/ERRORES.md`, `docs/REPORTE_ETAPA_06.md` y este documento.

### Alcance de esta etapa

La etapa 6 añade el capítulo V, el sistema planetario de los sentimientos, la
selección y navegación circular, la ambientación local y la transición hacia la
dedicatoria final. La etapa 7 sustituyó después esa transición por el capítulo
VI real. La música, las fotos, el backend y el despliegue quedan fuera de estas
etapas. Los commits siguen pendientes.

## Etapa 7 — Dedicatoria final ✅

### Tareas realizadas

- [x] Ampliación de `src/data/messages.js` con el capítulo VI, el mensaje reservado, la carta completa, la escena final, el reinicio y las etiquetas accesibles.
- [x] Creación de `useDedication` con los estados `closed`, `opening` y `opened` y una guarda por referencia contra activaciones repetidas.
- [x] Creación de `CelestialEnvelope` como un único botón nativo con sobre SVG/CSS, sello, solapa, solapas, carta asomada, sombra, aura y destello.
- [x] Creación de `CelestialSeal` con estrella de cuatro puntas, aros concéntricos y paleta violeta y dorada.
- [x] Creación de `LoveLetter` con saludo, cinco párrafos, despedida y firma, en el flujo natural y sin scroll interno.
- [x] Creación de `FinalCelestialScene` con luna, dos estrellas, trayectoria, órbitas, halo y partículas discretas.
- [x] Creación de `DedicationSection` como capítulo VI con entrada propia, apertura GSAP, foco gestionado y reinicio.
- [x] Integración del capítulo VI después del sistema planetario dentro de `NarrativeSection`.
- [x] Integración del sexto destino «VI» en `JourneyLayout` y `ChapterIndicator`.
- [x] Retirada de la transición provisional de la etapa 6 y de su pie con «Volver al comienzo», sin duplicar secciones.
- [x] Apertura únicamente con acción explícita, bloqueo de repeticiones y sin exigir completar la constelación ni los planetas.
- [x] Secuencia GSAP de apertura de 2,5 a 2,6 segundos con destello, sello, solapa, emergencia de la carta, halo y transición a la escena final.
- [x] Apertura inmediata con `prefers-reduced-motion`, sin animaciones ni retrasos.
- [x] Carta en el DOM con textos seleccionables, altura automática y capacidad para contenido más largo sin recortes.
- [x] Foco al encabezado `carta-title` al terminar la apertura, sin desplazar la página.
- [x] Conservación de la carta abierta al navegar entre capítulos y reinicio a `closed` solo al comenzar un viaje nuevo.
- [x] Reinicio mediante `App.handleRestart`, sin `window.location.reload()`, con bienvenida, scroll arriba, constelación a cero, Cariño activo y un único Canvas.
- [x] Botón final «Volver a vivir este viaje» y opción discreta «Volver al comienzo» sin abrir la carta.
- [x] Accesibilidad: control semántico, Tab y Shift+Tab, Enter y espacio, foco visible, nombres accesibles, jerarquía de encabezados y decoración oculta.
- [x] Movimiento reducido: sin flotación, desplazamientos, escalados ni rotaciones; apertura inmediata y resolución coherente si la preferencia cambia durante la apertura.
- [x] Composición responsive validada en 1440 × 900, 1366 × 768, 768 × 1024, 390 × 844, 320 × 640 y 844 × 390.
- [x] Validación con ESLint, build de producción, servidor de desarrollo y Edge headless mediante DevTools Protocol.
- [x] Treinta y ocho comprobaciones automatizadas superadas, incluidos los seis viewports y el movimiento reducido, sin errores de consola.
- [x] Diez capturas reales en `docs/capturas/etapa-07/`, incluido un fotograma intermedio auténtico de la apertura.
- [x] Actualización de `README.md`, `docs/DECISIONES.md`, `docs/ERRORES.md`, `docs/REPORTE_ETAPA_07.md` y este documento.

### Alcance de esta etapa

La etapa 7 añade el capítulo VI, el sobre celestial, la carta y la escena final,
y convierte el cierre en un final interactivo. No se ha implementado la etapa 8,
la personalización definitiva, la música, las fotos, el backend, la autenticación
ni el despliegue. Los commits siguen pendientes.

## Etapa 8 — Pulido visual y optimización ✅

### Tareas realizadas

- [x] Auditoría A–F de la bienvenida, los capítulos I–III, la constelación, los planetas, la dedicatoria y la navegación global.
- [x] Línea base real registrada antes de editar: lint sin errores y build de 82 módulos con CSS 59,41 kB / 11,39 kB gzip y JS 402,35 kB / 129,62 kB gzip.
- [x] Creación de `useInViewport` como observador reutilizable, con umbral real de píxeles y limpieza al desmontar.
- [x] Sustitución de los observadores duplicados de planetas y dedicatoria por el hook compartido.
- [x] Pausa de las animaciones decorativas de los capítulos fuera del viewport.
- [x] Pausa de las animaciones de la constelación fuera del viewport.
- [x] Corrección del falso «visible» cuando una sección solo toca el borde del viewport.
- [x] Ampliación del área táctil del indicador de 32 a 44 px en móvil y tableta.
- [x] Aumento del contraste del indicador inactivo y de los textos secundarios.
- [x] Reserva de espacio del indicador ampliada en todas las secciones.
- [x] Unificación de la escala tipográfica de títulos e introducciones con tokens compartidos.
- [x] Estados de pulsación en indicador, estrellas y sobre, con `touch-action: manipulation`.
- [x] Movimiento reducido sin escalados ni desplazamientos residuales en botones, indicador, estrellas y sobre.
- [x] `color-scheme: dark` en CSS y en `index.html`.
- [x] `StarField` evita regenerar estrellas cuando el tamaño y el DPR no cambian.
- [x] Listeners de `resize` y puntero registrados como pasivos.
- [x] Botón «Volver al comienzo» deshabilitado durante la apertura de la carta.
- [x] Validación con 50 comprobaciones automatizadas, seis viewports, toque real, teclado y movimiento reducido.
- [x] Consola sin errores y reinicio sin acumular `ScrollTrigger`.
- [x] Catorce capturas reales en `docs/capturas/etapa-08/`.
- [x] Actualización de `README.md`, `docs/DECISIONES.md`, `docs/ERRORES.md`, `docs/REPORTE_ETAPA_08.md` y este documento.

### Alcance de esta etapa

La etapa 8 pule la aplicación existente sin reconstruirla ni añadir contenido. La
identidad violeta, rosada y dorada, los textos aprobados, el orden narrativo y las
funcionalidades de las etapas 1–7 se conservan. No se añadieron secciones,
dependencias, Canvas, WebGL, imágenes externas, backend, autenticación ni
persistencia. No se hicieron commits ni despliegues.

## Etapa 9 — Publicación en GitHub Pages ⏳

### Tareas realizadas

- [x] Auditoría de `package.json`, `package-lock.json`, `vite.config.js`, `index.html`, `.gitignore`, README y documentación.
- [x] Auditoría de Git: raíz, rama, remotos e historial.
- [x] Detección de que el único remoto apunta a `EVA_web_silenthill.git`, que no existe y no corresponde a esta aplicación.
- [x] Detección de que la rama `master` del repositorio de la carpeta personal no tiene ningún commit.
- [x] Confirmación de que no existía `.git` propio ni repositorio público de «Un pequeño infinito» al auditar.
- [x] Configuración de la base de Vite mediante `VITE_BASE`, con normalización y fallback local `./`.
- [x] Integración de la salida `base_path` de `actions/configure-pages` en el build.
- [x] Creación de `.github/workflows/deploy.yml` con las cinco acciones oficiales fijadas por SHA.
- [x] Permisos `contents: read`, `pages: write` e `id-token: write`.
- [x] Concurrencia `pages` para evitar despliegues simultáneos.
- [x] Activación por `push` a `main` y por `workflow_dispatch`.
- [x] Revisión de seguridad: sin `.env`, credenciales, tokens ni claves privadas.
- [x] Confirmación de que `node_modules`, `dist` y `.env` están ignorados.
- [x] Adición de `run_dev.txt` a `.gitignore`.
- [x] `npm ci` con 143 paquetes y 0 vulnerabilidades.
- [x] `npm run lint` sin errores.
- [x] Build de producción con base de subcarpeta y rutas correctas.
- [x] Validación del artefacto con `vite preview` y Edge headless: 18/18 comprobaciones.
- [x] Comprobación de que no hay 404, errores de consola ni rutas fuera de la base.
- [x] Validación en móvil y con movimiento reducido.
- [x] Creación de `docs/REPORTE_ETAPA_09.md`.
- [x] Actualización de `README.md`, `docs/DECISIONES.md` y este documento.

### Estado de la conexión (etapa 9.1)

El repositorio propio ya existe dentro de
`C:\Users\charr\Desktop\un-pequeño-infinito` (`.git` local, rama `main`). El
remoto `origin` apunta a `https://github.com/TonyCarro-byte/un-peque-o-infinito-`
y `git ls-remote origin` responde correctamente con el repositorio vacío. El
repositorio padre `C:\Users\charr` y su `origin`
(`EVA_web_silenthill.git`) no se han utilizado ni modificado.

No se ejecutó `git add`, `git commit` ni `git push`. No se inventó ninguna URL y
no se cambió la visibilidad del repositorio ni sus permisos.

### Tareas pendientes para cerrar la etapa

- [ ] Autorizar el primer commit y el push a `origin/main`.
- [ ] Configurar Pages con origen «GitHub Actions».
- [ ] Verificar el workflow y obtener la URL real.
- [ ] Validar el sitio publicado en escritorio y móvil.
- [ ] Actualizar el informe y marcar la etapa como completada.

## Próxima acción

**Etapa 9 — Publicación en GitHub Pages.** Repositorio conectado en `main` a la
espera de autorización para el primer commit y el push.
