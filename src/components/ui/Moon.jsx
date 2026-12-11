import './Moon.css'

/**
 * Luna creciente decorativa construida con SVG y CSS.
 *
 * El halo, las órbitas y los destellos son puramente ornamentales, por lo que
 * todo el componente queda oculto para lectores de pantalla y no captura
 * interacciones. El tamaño lo determina el contenedor que lo envuelve.
 */
function Moon() {
  return (
    <div className="moon" aria-hidden="true">
      <div className="moon__halo" />

      <div className="moon__orbits">
        <div className="moon__orbit moon__orbit--outer">
          <span className="moon__dot moon__dot--a" />
          <span className="moon__dot moon__dot--b" />
        </div>
        <div className="moon__orbit moon__orbit--inner">
          <span className="moon__dot moon__dot--c" />
        </div>
      </div>

      <svg
        className="moon__star moon__star--large"
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M12 0c.9 7.2 4.8 11.1 12 12-7.2.9-11.1 4.8-12 12-.9-7.2-4.8-11.1-12-12C7.2 11.1 11.1 7.2 12 0Z" />
      </svg>
      <svg
        className="moon__star moon__star--small"
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M12 0c.9 7.2 4.8 11.1 12 12-7.2.9-11.1 4.8-12 12-.9-7.2-4.8-11.1-12-12C7.2 11.1 11.1 7.2 12 0Z" />
      </svg>

      <svg
        className="moon__body"
        viewBox="0 0 240 240"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <radialGradient id="moonSurface" cx="34%" cy="68%" r="82%">
            <stop offset="0%" stopColor="#FFFCF7" />
            <stop offset="42%" stopColor="#F3EAF8" />
            <stop offset="76%" stopColor="#DAC8EF" />
            <stop offset="100%" stopColor="#B49CDF" />
          </radialGradient>
          <linearGradient id="moonShade" x1="0.15" y1="0.85" x2="0.85" y2="0.15">
            <stop offset="0%" stopColor="#201638" stopOpacity="0" />
            <stop offset="100%" stopColor="#201638" stopOpacity="0.42" />
          </linearGradient>
          <linearGradient id="moonRim" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#F4EEE8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#8064BC" stopOpacity="0.1" />
          </linearGradient>
          <mask id="moonCrescent">
            <rect width="240" height="240" fill="black" />
            <circle cx="120" cy="120" r="92" fill="white" />
            <circle cx="152" cy="94" r="84" fill="black" />
          </mask>
        </defs>

        {/* Cuerpo oscuro apenas insinuado detrás de la fase iluminada. */}
        <circle cx="120" cy="120" r="92" fill="rgba(32, 22, 56, 0.55)" />

        <g mask="url(#moonCrescent)">
          <circle cx="120" cy="120" r="92" fill="url(#moonSurface)" />
          <circle cx="80" cy="140" r="15" fill="rgba(128, 100, 188, 0.12)" />
          <circle cx="98" cy="166" r="7" fill="rgba(128, 100, 188, 0.14)" />
          <circle cx="64" cy="118" r="5" fill="rgba(128, 100, 188, 0.1)" />
          <circle cx="120" cy="120" r="92" fill="url(#moonShade)" />
        </g>

        <circle
          cx="120"
          cy="120"
          r="91"
          fill="none"
          stroke="url(#moonRim)"
          strokeWidth="1.4"
          mask="url(#moonCrescent)"
        />
      </svg>
    </div>
  )
}

export default Moon
