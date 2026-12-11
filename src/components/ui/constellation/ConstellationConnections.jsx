/**
 * Conexiones SVG de la constelación.
 *
 * Las coordenadas se expresan en porcentajes para que coincidan exactamente con
 * los botones posicionados sobre el mapa. Cada conexión tiene una línea tenue y
 * otra luminosa que se activa cuando se descubren sus dos estrellas.
 */
function ConstellationConnections({ stars, connections, discoveredIds }) {
  const starsById = new Map(stars.map((star) => [star.id, star]))

  return (
    <svg
      className="constellation-connections"
      aria-hidden="true"
      focusable="false"
    >
      {connections.map(([fromId, toId]) => {
        const from = starsById.get(fromId)
        const to = starsById.get(toId)

        if (!from || !to) return null

        const fromDiscovered = discoveredIds.has(fromId)
        const toDiscovered = discoveredIds.has(toId)
        const state =
          fromDiscovered && toDiscovered
            ? 'complete'
            : fromDiscovered || toDiscovered
              ? 'partial'
              : 'idle'

        return (
          <g
            key={`${fromId}-${toId}`}
            className={`constellation-connection constellation-connection--${state}`}
            data-connection={`${fromId}-${toId}`}
          >
            <line
              className="constellation-connection__base"
              x1={`${from.x}%`}
              y1={`${from.y}%`}
              x2={`${to.x}%`}
              y2={`${to.y}%`}
            />
            <line
              className="constellation-connection__lit"
              x1={`${from.x}%`}
              y1={`${from.y}%`}
              x2={`${to.x}%`}
              y2={`${to.y}%`}
            />
          </g>
        )
      })}
    </svg>
  )
}

export default ConstellationConnections
