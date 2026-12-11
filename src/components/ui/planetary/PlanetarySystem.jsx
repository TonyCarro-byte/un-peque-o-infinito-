import PlanetSelector from './PlanetSelector.jsx'
import './PlanetarySystem.css'

/**
 * Sistema planetario decorativo.
 *
 * Las órbitas son elipses CSS con puntos luminosos que giran lentamente. Los
 * planetas seleccionables se mantienen en posiciones fijas para que el
 * movimiento orbital nunca dificulte el clic o el toque.
 */
function PlanetarySystem({
  planets,
  selectedId,
  onSelect,
  label,
  selectorLabel,
}) {
  return (
    <div className="planetary-system" role="group" aria-label={label}>
      <span className="planetary-system__aura" aria-hidden="true" />

      <div className="planetary-system__orbits" aria-hidden="true">
        <span className="planetary-system__orbit planetary-system__orbit--one">
          <span className="planetary-system__orbit-path">
            <span className="planetary-system__dot" />
          </span>
        </span>
        <span className="planetary-system__orbit planetary-system__orbit--two">
          <span className="planetary-system__orbit-path">
            <span className="planetary-system__dot" />
          </span>
        </span>
        <span className="planetary-system__orbit planetary-system__orbit--three">
          <span className="planetary-system__orbit-path">
            <span className="planetary-system__dot" />
          </span>
        </span>
      </div>

      <span className="planetary-system__core" aria-hidden="true" />

      <PlanetSelector
        planets={planets}
        selectedId={selectedId}
        onSelect={onSelect}
        label={selectorLabel}
      />
    </div>
  )
}

export default PlanetarySystem
