import './PlanetMessage.css'

/**
 * Dedicatoria del planeta seleccionado y controles de exploración.
 *
 * El contenido cambia con una animación breve; los controles permanecen
 * estables y nunca se bloquean durante la transición. La posición «1 / 5» solo
 * indica el planeta activo, no un progreso de descubrimiento.
 */
function PlanetMessage({
  planet,
  index,
  total,
  labels,
  onPrevious,
  onNext,
}) {
  return (
    <div className="planet-message">
      <div className="planet-message__inner" key={planet.id}>
        <p className="planet-message__kicker">
          {labels.sentimentLabel} {index + 1} de {total}
        </p>
        <h3 className="planet-message__title">{planet.name}</h3>
        <p className="planet-message__text">{planet.message}</p>
      </div>

      <div className="planet-message__controls">
        <button
          type="button"
          className="planet-message__nav"
          onClick={onPrevious}
          aria-label={labels.previousLabel}
        >
          <svg
            className="planet-message__arrow"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M20 12H5M11 6l-6 6 6 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{labels.previous}</span>
        </button>

        <p className="planet-message__position">
          <span aria-hidden="true">
            {index + 1} / {total}
          </span>
          <span className="sr-only">
            {labels.positionLabel(index + 1, total)}
          </span>
        </p>

        <button
          type="button"
          className="planet-message__nav"
          onClick={onNext}
          aria-label={labels.nextLabel}
        >
          <span>{labels.next}</span>
          <svg
            className="planet-message__arrow"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M4 12h15M13 6l6 6-6 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default PlanetMessage
