import Planet from './Planet.jsx'
import { getPlanetVisual } from '../../../data/planets.js'
import './PlanetSelector.css'

/**
 * Selector de los cinco planetas.
 *
 * Los botones mantienen posiciones estables dentro del sistema; solo las
 * órbitas decorativas se mueven. Cada control tiene un área táctil de 48 × 48 px
 * y un nombre accesible completo.
 */
function PlanetSelector({ planets, selectedId, onSelect, label }) {
  return (
    <div className="planet-selector" role="group" aria-label={label}>
      {planets.map((planet, index) => {
        const visual = getPlanetVisual(planet.id)
        const isSelected = planet.id === selectedId

        return (
          <button
            key={planet.id}
            type="button"
            className={`planet-selector__button${
              isSelected ? ' planet-selector__button--selected' : ''
            }`}
            style={{
              '--planet-x': `${visual.x}%`,
              '--planet-y': `${visual.y}%`,
            }}
            aria-pressed={isSelected}
            aria-label={`${planet.name}. Planeta ${index + 1} de ${planets.length}`}
            onClick={() => onSelect(planet.id)}
          >
            <span className="planet-selector__body">
              <Planet id={planet.id} className="planet-selector__planet" />
            </span>
            <span className="planet-selector__name" aria-hidden="true">
              {planet.name}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export default PlanetSelector
