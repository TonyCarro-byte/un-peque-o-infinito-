import NebulaBackground from './NebulaBackground.jsx'
import StarField from './StarField.jsx'
import './UniverseBackground.css'

/**
 * Fondo global decorativo: nebulosas, estrellas, partículas y estrellas
 * fugaces. Permanece fijo detrás del contenido y no captura interacciones.
 */
function UniverseBackground() {
  return (
    <div className="universe" aria-hidden="true">
      <NebulaBackground />
      <StarField />
      <div className="universe__vignette" />
    </div>
  )
}

export default UniverseBackground
