import './ScrollHint.css'

/**
 * Pista discreta para continuar el recorrido.
 *
 * Se oculta cuando el capítulo deja de estar activo, pero conserva su espacio
 * para evitar saltos de maquetación. El botón se deshabilita al ocultarse para
 * que no pueda recibir foco ni activarse por error.
 */
function ScrollHint({ label, visible = true, onContinue }) {
  return (
    <button
      type="button"
      className={`scroll-hint${visible ? '' : ' scroll-hint--hidden'}`}
      onClick={onContinue}
      disabled={!visible}
      aria-hidden={visible ? undefined : 'true'}
      tabIndex={visible ? 0 : -1}
    >
      <span className="scroll-hint__label">{label}</span>
      <svg
        className="scroll-hint__arrow"
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M12 4v15m0 0 6-6m-6 6-6-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}

export default ScrollHint
