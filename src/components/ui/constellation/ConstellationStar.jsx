const STAR_PATH =
  'M0 -18C1.4 -5.6 5.6 -1.4 18 0C5.6 1.4 1.4 5.6 0 18C-1.4 5.6 -5.6 1.4 -18 0C-5.6 -1.4 -1.4 -5.6 0 -18Z'

/**
 * Estrella interactiva del mapa.
 *
 * El botón nativo es el control accesible; el halo y la forma SVG son
 * decorativos. La posición se pasa mediante variables CSS para mantener las
 * coordenadas centralizadas en los datos.
 */
function ConstellationStar({
  star,
  index,
  isSelected,
  isDiscovered,
  labels,
  onSelect,
}) {
  const stateLabel = isDiscovered
    ? labels.discoveredLabel
    : labels.pendingLabel
  const accessibleLabel = `${labels.starLabel} ${index + 1}: ${star.title}. ${stateLabel}.`

  const classes = [
    'constellation-star',
    isDiscovered ? 'constellation-star--discovered' : 'constellation-star--pending',
    isSelected ? 'constellation-star--selected' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type="button"
      className={classes}
      style={{
        '--star-x': `${star.x}%`,
        '--star-y': `${star.y}%`,
        '--star-delay': `${index * -0.7}s`,
      }}
      onClick={() => onSelect(star.id)}
      aria-label={accessibleLabel}
      aria-current={isSelected ? 'true' : undefined}
      data-star-id={star.id}
    >
      <span className="constellation-star__halo" aria-hidden="true" />
      <span className="constellation-star__ring" aria-hidden="true" />
      <svg
        className="constellation-star__glyph"
        viewBox="-20 -20 40 40"
        aria-hidden="true"
        focusable="false"
      >
        <path d={STAR_PATH} />
        <circle r="3.2" />
      </svg>
    </button>
  )
}

export default ConstellationStar
