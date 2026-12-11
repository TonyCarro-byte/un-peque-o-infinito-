# Reporte — Etapa 1: Fundación del proyecto

**Proyecto:** Un pequeño infinito
**Etapa:** 1 — Fundación del proyecto
**Fecha:** 3 de diciembre de 2026
**Estado:** Completada, pendiente de aprobación del usuario

---

## 1. Resumen del trabajo realizado

Se ha creado desde cero la base de una landing page romántica con React y Vite
en la carpeta actual del proyecto. La etapa incluye:

- Configuración de React 19, Vite 8, JavaScript/JSX y ESLint.
- Instalación de GSAP como dependencia reservada para etapas posteriores.
- Estructura de carpetas preparada para las nueve etapas.
- Sistema de estilos con variables CSS, reinicio global, accesibilidad y
  adaptación a móviles.
- Centralización de todos los textos románticos en `src/data/messages.js`.
- Pantalla provisional de bienvenida con fondo espacial, título, mensaje y texto
  secundario.
- Documentación inicial y este reporte.
- Validaciones reales de dependencias, lint, build, servidor de desarrollo y
  visualización en viewports de escritorio y móvil.

No se ha implementado ninguna funcionalidad de las etapas 2 a 9, no se han
realizado commits y no se ha desplegado el proyecto.

---

## 2. Estructura final de carpetas y archivos

```text
un-pequeño-infinito/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── images/
│   │   │   └── .gitkeep
│   │   ├── fonts/
│   │   │   └── .gitkeep
│   │   └── icons/
│   │       └── .gitkeep
│   ├── components/
│   │   ├── layout/
│   │   │   └── .gitkeep
│   │   ├── effects/
│   │   │   └── .gitkeep
│   │   └── ui/
│   │       └── .gitkeep
│   ├── sections/
│   │   ├── WelcomeSection.jsx
│   │   └── WelcomeSection.css
│   ├── hooks/
│   │   └── .gitkeep
│   ├── data/
│   │   └── messages.js
│   ├── utils/
│   │   └── .gitkeep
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
│   └── REPORTE_ETAPA_01.md
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── vite.config.js
└── README.md
```

`node_modules/` y `dist/` existen en disco tras la instalación y el build, pero
están excluidos por `.gitignore`.

---

## 3. Dependencias instaladas y versiones

### Dependencias de ejecución

| Paquete | Versión instalada |
| --- | --- |
| react | 19.3.1 |
| react-dom | 19.3.1 |
| gsap | 3.15.1 |

### Dependencias de desarrollo

| Paquete | Versión instalada |
| --- | --- |
| vite | 8.4.1 |
| @vitejs/plugin-react | 6.3.1 |
| eslint | 10.16.0 |
| @eslint/js | 10.0.1 |
| globals | 17.15.0 |
| eslint-plugin-react-hooks | 7.1.1 |
| eslint-plugin-react-refresh | 0.5.8 |

`npm install` informó de **0 vulnerabilidades** en ambas instalaciones.

No se instalaron TypeScript, Tailwind CSS, Bootstrap, Three.js, librerías de
iconos, librerías de animación adicionales ni dependencias de backend.

---

## 4. Archivos creados o modificados

La carpeta estaba vacía al comenzar, por lo que todos los archivos son nuevos.

### Configuración

- `.gitignore`: exclusión de dependencias, builds, logs, variables de entorno y
  archivos de editor.
- `eslint.config.js`: configuración plana de ESLint con reglas recomendadas de
  JavaScript, React Hooks y React Refresh.
- `index.html`: idioma español, metadatos, favicon, fuentes externas y punto de
  montaje de React.
- `package.json`: nombre, scripts y dependencias del proyecto.
- `package-lock.json`: lockfile generado por npm.
- `vite.config.js`: plugin de React y `base: './'` para GitHub Pages.

### Aplicación

- `src/main.jsx`: montaje de React en modo estricto e importación ordenada de
  estilos.
- `src/App.jsx`: composición principal; actualmente renderiza la pantalla
  provisional.
- `src/sections/WelcomeSection.jsx`: pantalla de bienvenida provisional.
- `src/sections/WelcomeSection.css`: estilos responsive de la pantalla.
- `src/data/messages.js`: contenido romántico centralizado por categorías.
- `src/styles/variables.css`: paleta, tipografías, espaciado, movimiento y
  degradados.
- `src/styles/global.css`: reinicio, estilos base, foco, selección, enlaces,
  botones y movimiento reducido.
- `src/styles/animations.css`: keyframes compartidos y entrada suave de la
  pantalla provisional.
- `public/favicon.svg`: icono propio con órbita y punto de luz, sin corazones.
- Archivos `.gitkeep` en las carpetas reservadas para etapas futuras.

### Documentación

- `README.md`
- `docs/PROGRESO.md`
- `docs/DECISIONES.md`
- `docs/ERRORES.md`
- `docs/REPORTE_ETAPA_01.md` (este archivo)

### Recursos eliminados de la plantilla

Se descartaron los recursos de ejemplo de Vite/React (`App.css`, `index.css`,
`react.svg`, `vite.svg`, `hero.png`, `icons.svg`) y no queda ninguna referencia a
ellos en el código.

---

## 5. Decisiones técnicas importantes

1. **React + Vite en la carpeta actual.** La plantilla oficial se generó en una
   carpeta temporal porque `create-vite` deriva del nombre del directorio
   (`un-pequeño-infinito`) un nombre de paquete npm inválido por la `ñ`. Los
   archivos necesarios se trasladaron y adaptaron a la carpeta actual, que quedó
   inicializada directamente como proyecto React + Vite.
2. **ESLint en lugar de oxlint.** La versión actual de `create-vite` genera
   oxlint por defecto. Como el requisito exige ESLint, se instaló y configuró
   ESLint 10 de forma explícita y se eliminó cualquier dependencia de oxlint.
3. **JavaScript y JSX, sin TypeScript.** Se mantiene la simplicidad solicitada.
4. **CSS tradicional y variables semánticas.** No hay CSS-in-JS, Tailwind ni
   estilos inline.
5. **GSAP instalado pero no importado.** Queda disponible para las animaciones
   de etapas posteriores sin aumentar el bundle actual.
6. **`base: './'` en Vite.** Facilita el futuro despliegue en la raíz de un
   dominio o en una subcarpeta de GitHub Pages.
7. **Contenido centralizado.** `messages.js` exporta `welcome`, `narrative`,
   `constellation`, `planets` y `dedication`. Solo `welcome` se consume en esta
   etapa; los arreglos futuros están vacíos para no inventar contenido personal.
8. **Tipografías con fallback.** Cormorant Garamond e Inter se cargan desde
   Google Fonts con `display=swap`; si no están disponibles, se usan Georgia y
   la tipografía del sistema.
9. **Accesibilidad y movimiento.** Se incluyen foco visible, estructura
   semántica, elementos decorativos ocultos a lectores de pantalla y
   desactivación de animaciones con `prefers-reduced-motion`.
10. **Sin backend.** Todo el contenido es estático y editable en el repositorio.

---

## 6. Comandos ejecutados

> En este equipo PowerShell bloquea `npm.ps1` por su política de ejecución, por
> lo que todos los comandos de npm se ejecutaron con `npm.cmd`.

```powershell
# Inspección inicial
Get-ChildItem -Force
node --version
npm.cmd --version
git --version

# Generación de la plantilla oficial en una carpeta temporal
npm.cmd create vite@latest un-pequeno-infinito-scaffold -- --template react

# Instalación de dependencias
npm.cmd install react react-dom gsap
npm.cmd install --save-dev vite @vitejs/plugin-react eslint @eslint/js globals eslint-plugin-react-hooks eslint-plugin-react-refresh

# Verificación de dependencias
npm.cmd ls --depth=0

# Validaciones
npm.cmd run lint
npm.cmd run build

# Servidor de desarrollo
node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5173 --strictPort

# Comprobación HTTP y capturas visuales con Microsoft Edge headless
Invoke-WebRequest -Uri http://127.0.0.1:5173/
msedge.exe --headless=new --screenshot=...
node check-viewports.mjs   # emulación CDP a 1440x900, 390x844 y 320x640
```

---

## 7. Resultados reales de las validaciones

| Validación | Resultado |
| --- | --- |
| Node.js disponible | ✅ v24.17.0 |
| npm disponible | ✅ 11.13.0 (mediante `npm.cmd`) |
| Dependencias instaladas | ✅ 4 paquetes añadidos en la instalación de ejecución (3 directos) y 139 en la de desarrollo; 0 vulnerabilidades |
| `npm run lint` | ✅ Exit code 0, sin errores ni advertencias |
| `npm run build` | ✅ Exit code 0, 21 módulos transformados, build en 147 ms |
| Servidor de desarrollo | ✅ Vite 8.4.1 listo en 251 ms; HTTP 200 en `http://127.0.0.1:5173/` |
| Importaciones | ✅ Build y renderizado correctos |
| Referencias a recursos eliminados | ✅ Ninguna |
| Mensajes centralizados | ✅ Textos de bienvenida verificados en `src/data/messages.js` |
| Estilos adaptables | ✅ Sin desbordamiento horizontal a 1440, 390 y 320 px |
| Documentación | ✅ Actualizada, incluido este reporte |

### Salida del build

```text
dist/index.html                   1.08 kB │ gzip:  0.57 kB
dist/assets/index-BIpOh_Nc.css    4.45 kB │ gzip:  1.77 kB
dist/assets/index-BhDzUQcC.js   219.68 kB │ gzip: 68.73 kB
✓ built in 147ms
```

Los nombres con hash pueden cambiar en builds posteriores. El HTML compilado usa
rutas relativas (`./assets/...` y `./favicon.svg`), adecuadas para GitHub Pages.

### Comprobación visual

Se realizaron capturas con Microsoft Edge headless y emulación de viewport
mediante el DevTools Protocol:

- **1440 × 900:** composición centrada, título a dos líneas, sin recortes.
- **390 × 844:** título a dos líneas, mensaje y texto secundario legibles, sin
  desbordamiento horizontal.
- **320 × 640:** contenido centrado, texto secundario en dos líneas, sin
  desbordamiento horizontal.

En los tres casos `scrollWidth === clientWidth`, por lo que no existe scroll
horizontal.

### Limitaciones de las pruebas

- No se probó en dispositivos físicos ni en navegadores distintos de Microsoft
  Edge (Chromium).
- No se realizaron pruebas con lectores de pantalla reales.
- No se ejecutó una auditoría automática de accesibilidad (Lighthouse/axe).
- La comprobación visual se hizo con capturas headless, no con interacción
  manual.

---

## 8. Errores encontrados y soluciones

### Error 1 — PowerShell bloquea `npm.ps1`

- **Causa:** política de ejecución de scripts de PowerShell.
- **Solución:** usar `npm.cmd` en todos los comandos.
- **Estado:** resuelto.

### Error 2 — La plantilla actual de Vite usa oxlint, no ESLint

- **Causa:** cambio en `create-vite@9.4.0`.
- **Solución:** instalar ESLint y sus plugins, crear `eslint.config.js` y definir
  `npm run lint` como `eslint .`.
- **Estado:** resuelto.

No se encontraron otros errores. El detalle está en `docs/ERRORES.md`.

---

## 9. Instrucciones para ejecutar el proyecto

Requisitos: Node.js `^20.19.0` o `>=22.12.0` y npm 10+.

```bash
npm install
npm run dev
```

Abrir la URL que muestre Vite (normalmente `http://localhost:5173/`).

Otros comandos:

```bash
npm run lint      # revisión con ESLint
npm run build     # compilación de producción en dist/
npm run preview   # previsualización del build
```

En este equipo, si PowerShell bloquea `npm.ps1`, usar `npm.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
```

---

## 10. Pruebas manuales recomendadas al usuario

1. Ejecutar `npm install` y `npm run dev`.
2. Comprobar en escritorio que el fondo, el título serif, el mensaje en cursiva
   y el texto secundario se ven centrados y sin recortes.
3. Abrir las herramientas de desarrollo y activar el modo responsive en 390 px y
   320 px de ancho; verificar que no aparece scroll horizontal.
4. Reducir la altura de la ventana y comprobar que la composición sigue siendo
   legible.
5. Activar la preferencia del sistema "reducir movimiento" y recargar: la
   entrada suave debe desactivarse.
6. Navegar con Tab: aunque todavía no hay enlaces ni botones, el foco debe ser
   visible si se añaden controles.
7. Simular la ausencia de red o bloquear Google Fonts y comprobar que se usan las
   tipografías locales de respaldo.
8. Editar un texto en `src/data/messages.js` y verificar que la pantalla se
   actualiza sin tocar componentes.
9. Ejecutar `npm run lint` y `npm run build`.
10. Ejecutar `npm run preview` y revisar el resultado compilado.

---

## 11. Tareas pendientes

- **Etapa 2:** universo dinámico (Canvas, estrellas, estrellas fugaces).
- **Etapa 3:** pantalla de bienvenida definitiva y transición de entrada.
- **Etapa 4:** narrativa romántica y navegación entre secciones.
- **Etapa 5:** constelación interactiva.
- **Etapa 6:** planetas y sentimientos.
- **Etapa 7:** dedicatoria final y carta interactiva.
- **Etapa 8:** pulido visual, rendimiento y accesibilidad.
- **Etapa 9:** publicación en GitHub Pages.
- Sustituir los textos provisionales de `messages.js` por el contenido final
  cuando el usuario lo proporcione.
- Valorar el autoalojamiento de las fuentes si se quiere evitar la dependencia
  de Google Fonts.
- Añadir pruebas automatizadas si el alcance de etapas posteriores lo requiere.

**No se ha continuado con la etapa 2. Se espera la aprobación del usuario.**
