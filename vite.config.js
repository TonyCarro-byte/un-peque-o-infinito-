import process from 'node:process'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/*
 * `VITE_BASE` lo proporciona el workflow a partir de la salida `base_path` de
 * `actions/configure-pages`. Así la compilación usa la ruta real de GitHub Pages
 * —incluida una subcarpeta de proyecto o un dominio personalizado— sin escribir
 * a mano el nombre del repositorio.
 *
 * Sin la variable, el build local conserva rutas relativas (`./`), que también
 * funcionan al abrir `dist/index.html` o al publicar en una subcarpeta.
 */
const configuredBase = process.env.VITE_BASE
const base = configuredBase
  ? configuredBase.endsWith('/')
    ? configuredBase
    : `${configuredBase}/`
  : './'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base,
})
