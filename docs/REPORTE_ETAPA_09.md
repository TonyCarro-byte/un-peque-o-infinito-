# Informe de la etapa 9 — Publicación en GitHub Pages

**Proyecto:** Un pequeño infinito
**Fecha:** 11 de diciembre de 2026
**Estado:** Preparada y conectada al repositorio. Publicación no ejecutada:
pendiente el primer commit, el push y la activación de Pages.

## 1. Resumen ejecutivo

La etapa 9 queda preparada técnicamente y con el repositorio conectado, pero no
publicada. La auditoría de Git encontró que el proyecto vivía dentro de
`C:\Users\charr`, cuyo repositorio no tenía ningún commit y apuntaba a
`https://github.com/TonyCarro-byte/EVA_web_silenthill.git`, un remoto que devuelve
«Repository not found» y que no corresponde a esta aplicación.

En la etapa 9.1 se creó un repositorio propio dentro de
`C:\Users\charr\Desktop\un-pequeño-infinito`, con rama `main` y `origin`
configurado a `https://github.com/TonyCarro-byte/un-peque-o-infinito-`. El
repositorio remoto existe, está vacío y `git ls-remote origin` responde
correctamente. El repositorio padre y su `origin` no se utilizaron ni modificaron.

Además:

- `vite.config.js` acepta la ruta base real desde `VITE_BASE`, que el workflow
  obtiene de `actions/configure-pages`. Sin variable conserva `./` para el build
  local.
- Se creó `.github/workflows/deploy.yml` con las cinco acciones oficiales de
  GitHub Pages, fijadas por SHA y con permisos y concurrencia correctos.
- Se ejecutaron `npm ci`, `npm run lint` y `npm run build`.
- Se validó el artefacto real con `vite preview` bajo una subcarpeta simulada y
  Edge headless: 18/18 comprobaciones, sin 404, sin errores de consola, con
  tipografías, Canvas, navegación, carta y reinicio funcionando.
- Se revisó la seguridad: no hay `.env`, claves ni credenciales; `node_modules`,
  `dist` y `.env` están ignorados.

No se puede declarar la etapa 9 completada ni ofrecer una URL pública hasta que se
autorice el primer commit y el push, GitHub Pages esté configurado con origen
«GitHub Actions» y el workflow se ejecute correctamente.

## 2. Objetivo de la publicación

Publicar la aplicación estática en GitHub Pages mediante GitHub Actions, con una
ruta base correcta, un workflow reproducible y una validación posterior del sitio
público. La publicación debía conservar exactamente los textos, las animaciones,
la estética y las funcionalidades aprobadas en las etapas 1–8.

La etapa incluía preparar la configuración, revisar la seguridad, validar el
build, obtener la URL real y comprobar la página publicada. Las tres últimas
tareas requieren un repositorio y una autorización externa que todavía no existen.

## 3. Configuración de Vite

`vite.config.js` mantiene React y añade una base configurable:

```js
const configuredBase = process.env.VITE_BASE
const base = configuredBase
  ? configuredBase.endsWith('/')
    ? configuredBase
    : `${configuredBase}/`
  : './'
```

- En GitHub Actions, `VITE_BASE` recibe `base_path` de
  `actions/configure-pages`. Para un repositorio de proyecto será
  `/nombre-repositorio`; para la raíz o un dominio personalizado será `/`.
- La configuración normaliza la barra final.
- Sin la variable, el build local usa `./`, igual que en las etapas anteriores.
- No se escribe a mano el nombre del repositorio ni se inventa una URL.

Se comprobó el resultado con una base simulada `/un-pequeno-infinito/`:

| Recurso | Ruta generada |
| --- | --- |
| Script | `/un-pequeno-infinito/assets/index-SV-e7mhz.js` |
| CSS | `/un-pequeno-infinito/assets/index-B5cipnzr.css` |
| Favicon | `/un-pequeno-infinito/favicon.svg` |

El `index.html` original conserva `/favicon.svg` y `/src/main.jsx`; Vite los
reescribe con la base. No hay rutas absolutas propias fuera de las que Vite
transforma. Las tipografías de Google Fonts usan URLs externas absolutas y no
dependen de la base.

## 4. Configuración de GitHub Pages

La configuración del repositorio no puede cambiarse desde Git. Cuando exista el
repositorio, el usuario debe entrar en:

**Settings → Pages → Build and deployment → Source: GitHub Actions**

No se debe elegir «Deploy from a branch» ni publicar `dist` en la rama principal.
El workflow se encarga de subir el artefacto y desplegarlo.

Si la opción «GitHub Actions» no aparece, el repositorio debe ser público o tener
GitHub Pages disponible según el plan de la cuenta. No se modificó la visibilidad
del repositorio ni ningún permiso.

## 5. Workflow creado

Archivo: `.github/workflows/deploy.yml`.

| Paso | Acción | Versión | SHA |
| --- | --- | --- | --- |
| Checkout | `actions/checkout` | v7.0.1 | `3d3c42e5aac5ba805825da76410c181273ba90b1` |
| Node.js | `actions/setup-node` | v7.2.0 | `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce` |
| Pages | `actions/configure-pages` | v6.0.0 | `45bfe0192ca1faeb007ade9deae92b16b8254a0d` |
| Artefacto | `actions/upload-pages-artifact` | v5.0.0 | `fc324d3547104276b827a68afc52ff2a11cc49c9` |
| Despliegue | `actions/deploy-pages` | v5.0.1 | `368f82528645a54fb793d4d04e342629a3f51346` |

Características del workflow:

- Se activa con `push` a `main` o `master` y con `workflow_dispatch`.
- Las dos ramas se mantienen de forma provisional hasta confirmar la rama real
  del repositorio; después se reducirá a una sola.
- Permisos: `contents: read`, `pages: write`, `id-token: write`.
- Concurrencia `pages` con `cancel-in-progress: false`.
- Node.js 24 LTS (Krypton), la misma línea que la validación local; `npm ci` usa
  la caché de npm.
- Ejecuta `npm run lint` y `npm run build`.
- Pasa `VITE_BASE` desde `steps.pages.outputs.base_path`.
- Publica `dist` como artefacto de Pages y lo despliega en un job separado con el
  entorno `github-pages` y la URL de salida real.

No se usa la rama `gh-pages`, no se commitea `dist` y no se duplica el método de
despliegue.

## 6. Archivos modificados y creados

| Archivo | Cambio |
| --- | --- |
| `vite.config.js` | Base configurable mediante `VITE_BASE`, con fallback local `./` |
| `.gitignore` | Se ignora la nota local `run_dev.txt` |
| `.github/workflows/deploy.yml` | Workflow de build y despliegue en GitHub Pages |
| `docs/REPORTE_ETAPA_09.md` | Este informe |
| `docs/PROGRESO.md` | Etapa 9 en preparación y bloqueo documentado |
| `docs/DECISIONES.md` | Decisiones de base, workflow y publicación |
| `README.md` | Estado y pasos de publicación |

No se modificaron textos románticos, capítulos, constelación, planetas,
dedicatoria, animaciones ni funcionalidades. No se instalaron dependencias ni se
actualizaron React, Vite o GSAP.

## 7. Validaciones locales

### Comandos ejecutados

| Comando | Resultado |
| --- | --- |
| `npm.cmd ci` | 143 paquetes, 0 vulnerabilidades |
| `npm.cmd run lint` | Sin errores |
| `npm.cmd run build` con base simulada | 83 módulos, correcto |
| `npm.cmd run preview` | Sirvió `/un-pequeno-infinito/` correctamente |

### Tamaños del build

| Recurso | Etapa 8 | Etapa 9 (base de subcarpeta) |
| --- | --- | --- |
| CSS | 61,63 kB · 11,62 kB gzip | 61,63 kB · 11,62 kB gzip |
| JavaScript | 402,40 kB · 129,70 kB gzip | 402,40 kB · 129,70 kB gzip |
| HTML | 1,12 kB · 0,58 kB gzip | 1,18 kB · 0,59 kB gzip |

El único crecimiento del HTML corresponde a las rutas más largas de los recursos.

### Validación del artefacto real

Se sirvió el `dist` con `vite preview` en
`http://127.0.0.1:4173/un-pequeno-infinito/` y se probó con Edge headless y
DevTools Protocol. Resultado: **18/18 comprobaciones superadas**.

| # | Comprobación | Resultado |
| --- | --- | --- |
| 1 | Bienvenida bajo la subcarpeta, título y Canvas único | Correcto |
| 2 | Recursos propios dentro de la base | 3/3, ninguno fuera |
| 3 | Favicon desde la subcarpeta | HTTP 200 |
| 4 | Tipografías cargadas | `loaded` |
| 5 | Viaje y Canvas único | 6 destinos, 1 Canvas |
| 6 | Orden de los seis capítulos | Correcto |
| 7 | Siete estrellas | Correcto |
| 8 | Cinco planetas | Correcto |
| 9 | Sobre cerrado | Correcto |
| 10 | Carta abierta, escena final y foco | Correcto |
| 11 | Reinicio sin recargar ni duplicar Canvas | Correcto |
| 12 | Consola sin errores | 0 |
| 13 | Sin 404 ni fallos de red | 0 |
| 14 | Recursos locales correctos | 5/5 |
| 15 | Móvil 390 × 844 sin scroll horizontal y 44 px | Correcto |
| 16 | Carta abierta en móvil | Correcto |
| 17 | Movimiento reducido sin animaciones | 0 |
| 18 | Consola final sin errores | 0 |

## 8. Resultado del despliegue

**No ejecutado.** No se dispone de autorización para crear el primer commit o el
push, y Pages todavía no está activado.

Estado del repositorio tras la etapa 9.1:

- Repositorio propio: `C:\Users\charr\Desktop\un-pequeño-infinito\.git`.
- Rama: `main`, sin ningún commit todavía.
- Remoto `origin`:
  `https://github.com/TonyCarro-byte/un-peque-o-infinito-.git`.
- `git ls-remote origin`: respuesta correcta (exit 0), sin refs: repositorio vacío.
- El repositorio padre `C:\Users\charr` y su `origin`
  (`EVA_web_silenthill.git`) no se utilizaron ni modificaron.
- Nada está en staging: no se ejecutó `git add`.

No se ejecutó `git add`, `git commit` ni `git push`. Tampoco se cambió la
visibilidad del repositorio ni se modificaron permisos de GitHub.

## 9. URL pública real

**No existe una URL pública verificada.** No se ha inventado ninguna dirección.

Cuando el workflow termine correctamente, la URL dependerá del propietario y del
nombre reales:

- Repositorio de proyecto:
  `https://<usuario>.github.io/<nombre-repositorio>/`
- Repositorio de usuario:
  `https://<usuario>.github.io/`
- Dominio personalizado: la URL configurada en Pages.

Solo se añadirá aquí después de comprobarla con una carga real.

## 10. Validación del sitio publicado

**No realizada**, porque no hay sitio publicado. La comprobación pendiente debe
cubrir:

1. Bienvenida y fondo espacial.
2. Navegación y capítulos I–III.
3. Constelación.
4. Sistema planetario.
5. Sobre celestial y apertura de la carta.
6. Escena final y reinicio.
7. Escritorio y móvil.
8. Recursos 404, errores de JavaScript, CSS, fuentes, rutas y Canvas.

La validación local del mismo artefacto ya cubre estos flujos, pero no sustituye
la comprobación de la URL pública.

## 11. Problemas encontrados y soluciones

| Problema | Causa | Estado |
| --- | --- | --- |
| No había repositorio propio | El proyecto estaba dentro de `C:\Users\charr`, sin `.git` propio | Resuelto en 9.1: `.git` propio en la carpeta del proyecto, rama `main` |
| El remoto existente no existe | `EVA_web_silenthill.git` devuelve «Repository not found» | Descartado: no se usa ni se modifica |
| La rama `master` del repo padre no tiene commits | El repositorio de la carpeta personal está vacío | No se usa: el proyecto tiene repositorio propio |
| El remoto anterior corresponde a otro proyecto | Nombre y contenido ajenos a «Un pequeño infinito» | Sustituido solo en el repo nuevo por `un-peque-o-infinito-` |
| `process` no estaba definido para ESLint | El config de Vite se ejecuta en Node, pero ESLint usa globals de navegador | Resuelto con `import process from 'node:process'` |
| Rama del workflow sin confirmar | No había repositorio real | Resuelto: `push` solo a `main` |
| `run_dev.txt` podía publicarse | Nota local de PowerShell sin ignorar | Resuelto: añadido a `.gitignore` |

No se encontraron credenciales, tokens, `.env`, claves privadas ni archivos
temporales dentro de `src`, `public` o la raíz del proyecto.

## 12. Limitaciones

- GitHub Pages no puede configurarse desde el repositorio: requiere cambiar
  «Settings → Pages → Source» en la interfaz de GitHub.
- No se dispone de `gh` CLI ni de credenciales para crear el repositorio de forma
  automática.
- El workflow se ha validado por inspección y por la compilación local, pero no se
  ha ejecutado en GitHub Actions.
- La rama definitiva y la URL pública no se conocen; no se deben inventar.
- La comprobación del sitio publicado, los encabezados de caché y el comportamiento
  real de Pages quedan pendientes.
- El correo configurado en Git (`charrocompu@gmail.com`) aparecerá en los commits
  si se publica con esa configuración. El usuario puede revisarlo antes de hacer
  el primer commit.
- El contenido romántico de la carta será público si el repositorio y Pages son
  públicos. Conviene revisarlo antes de publicar.

## 13. Estado final del proyecto

- Etapas 1–8: completadas y aprobadas.
- Etapa 9: **en preparación, no completada**. La configuración de Vite, el
  workflow, la seguridad, la validación local y la conexión del repositorio están
  listos.
- Repositorio propio en `main`, `origin` →
  `https://github.com/TonyCarro-byte/un-peque-o-infinito-`.
- La aplicación sigue funcionando en local y su build de producción es correcto.
- No hay URL pública verificada.
- No se ha realizado ningún commit ni push; nada está en staging.

Para completar la etapa 9 falta:

1. Autorizar el primer commit y el push a `origin/main`.
2. Configurar Pages con origen «GitHub Actions».
3. Verificar el workflow y la URL publicada.
4. Actualizar este informe con el resultado y la URL real.
