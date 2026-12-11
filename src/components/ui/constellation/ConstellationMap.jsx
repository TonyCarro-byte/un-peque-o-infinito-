import ConstellationConnections from './ConstellationConnections.jsx'
import ConstellationStar from './ConstellationStar.jsx'
import './ConstellationMap.css'

/**
 * Mapa interactivo de la constelación.
 *
 * El SVG contiene solo las conexiones decorativas; las estrellas son botones
 * HTML posicionados con porcentajes, de modo que conservan un área táctil real y
 * navegación por teclado.
 */
function ConstellationMap({
  stars,
  connections,
  selectedId,
  discoveredIds,
  isComplete,
  labels,
  onSelect,
}) {
  return (
    <div
      className={`constellation-map${isComplete ? ' constellation-map--complete' : ''}`}
      role="group"
      aria-label={labels.mapLabel}
    >
      <span className="constellation-map__aura" aria-hidden="true" />
      <ConstellationConnections
        stars={stars}
        connections={connections}
        discoveredIds={discoveredIds}
      />

      <div className="constellation-map__stars">
        {stars.map((star, index) => (
          <ConstellationStar
            key={star.id}
            star={star}
            index={index}
            isSelected={selectedId === star.id}
            isDiscovered={discoveredIds.has(star.id)}
            labels={labels}
            onSelect={onSelect}
          />
        ))}
      </div>

      <span
        className="constellation-map__spark constellation-map__spark--one"
        aria-hidden="true"
      />
      <span
        className="constellation-map__spark constellation-map__spark--two"
        aria-hidden="true"
      />
      <span
        className="constellation-map__spark constellation-map__spark--three"
        aria-hidden="true"
      />
    </div>
  )
}

export default ConstellationMap
