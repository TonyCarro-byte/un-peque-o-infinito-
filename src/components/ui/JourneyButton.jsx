import './JourneyButton.css'

/**
 * Botón semántico reutilizable. Admite una variante principal y otra discreta
 * para acciones secundarias como volver al comienzo.
 */
function JourneyButton({
  children,
  onClick,
  disabled = false,
  variant = 'primary',
  className = '',
}) {
  const classes = [
    'journey-button',
    variant === 'ghost' ? 'journey-button--ghost' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type="button"
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="journey-button__label">{children}</span>
      <svg
        className="journey-button__arrow"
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
  )
}

export default JourneyButton
