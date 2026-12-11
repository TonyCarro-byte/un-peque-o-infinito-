import CelestialSeal from './CelestialSeal.jsx'
import './CelestialEnvelope.css'

/**
 * Sobre celestial interactivo.
 *
 * Todo el objeto es un único botón nativo: el visitante puede activarlo con
 * clic, toque, Enter o espacio, y el foco visible rodea la composición completa.
 * Las capas decorativas quedan ocultas a lectores de pantalla.
 */
function CelestialEnvelope({
  label,
  openingLabel,
  onOpen,
  isOpening,
  disabled = false,
}) {
  return (
    <button
      type="button"
      className={`celestial-envelope${
        isOpening ? ' celestial-envelope--opening' : ''
      }`}
      onClick={onOpen}
      disabled={disabled || isOpening}
      aria-label={isOpening ? openingLabel : label}
      data-envelope
    >
      <span className="celestial-envelope__aura" aria-hidden="true" />
      <span className="celestial-envelope__flash" aria-hidden="true" />

      <span className="celestial-envelope__float" aria-hidden="true">
        <span className="celestial-envelope__object">
          <span className="celestial-envelope__shadow" />
          <span className="celestial-envelope__back" />

          <span className="celestial-envelope__peek">
            <span className="celestial-envelope__peek-line" />
            <span className="celestial-envelope__peek-line celestial-envelope__peek-line--short" />
            <span className="celestial-envelope__peek-line" />
          </span>

          <span className="celestial-envelope__body" />
          <span className="celestial-envelope__fold celestial-envelope__fold--left" />
          <span className="celestial-envelope__fold celestial-envelope__fold--right" />
          <span className="celestial-envelope__fold celestial-envelope__fold--bottom" />

          <span className="celestial-envelope__flap">
            <span className="celestial-envelope__flap-face" />
          </span>

          <span className="celestial-envelope__seal">
            <CelestialSeal />
          </span>
        </span>
      </span>

      <span className="celestial-envelope__cta" aria-hidden="true">
        <span className="celestial-envelope__cta-label">
          {isOpening ? openingLabel : label}
        </span>
        <svg
          className="celestial-envelope__cta-arrow"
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
      </span>
    </button>
  )
}

export default CelestialEnvelope
