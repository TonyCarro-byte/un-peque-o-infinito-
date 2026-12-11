import './ConstellationProgress.css'

/**
 * Progreso de estrellas descubiertas.
 *
 * Los símbolos son decorativos; el valor accesible lo aporta el elemento con
 * `role="progressbar"` y el texto visible.
 */
function ConstellationProgress({
  stars,
  discoveredIds,
  discoveredCount,
  label,
  text,
}) {
  return (
    <div
      className={`constellation-progress${
        discoveredCount === stars.length ? ' constellation-progress--complete' : ''
      }`}
    >
      <div
        className="constellation-progress__stars"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={stars.length}
        aria-valuenow={discoveredCount}
        aria-valuetext={text}
      >
        {stars.map((star) => (
          <span
            key={star.id}
            className={`constellation-progress__star${
              discoveredIds.has(star.id)
                ? ' constellation-progress__star--lit'
                : ''
            }`}
            aria-hidden="true"
          />
        ))}
      </div>

      <p className="constellation-progress__text">{text}</p>
    </div>
  )
}

export default ConstellationProgress
