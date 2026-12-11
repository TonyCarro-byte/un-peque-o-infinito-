import { useId } from 'react'

/**
 * Sello celestial decorativo del sobre.
 *
 * La estrella de cuatro puntas y los aros concéntricos se dibujan con SVG. El
 * componente queda oculto a lectores de pantalla porque no aporta información:
 * el nombre accesible lo proporciona el botón del sobre.
 */
function CelestialSeal() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')

  return (
    <span className="celestial-seal" aria-hidden="true">
      <svg
        className="celestial-seal__svg"
        viewBox="0 0 100 100"
        focusable="false"
      >
        <defs>
          <radialGradient id={`${uid}-body`} cx="38%" cy="32%" r="78%">
            <stop offset="0%" stopColor="#A98BD9" />
            <stop offset="48%" stopColor="#8064BC" />
            <stop offset="100%" stopColor="#44315E" />
          </radialGradient>
          <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F6E7C8" />
            <stop offset="46%" stopColor="#D8B98B" />
            <stop offset="100%" stopColor="#B79062" />
          </linearGradient>
          <linearGradient id={`${uid}-star`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF8E8" />
            <stop offset="55%" stopColor="#F0D9AE" />
            <stop offset="100%" stopColor="#D8B98B" />
          </linearGradient>
        </defs>

        <circle cx="50" cy="50" r="46" fill={`url(#${uid}-rim)`} />
        <circle cx="50" cy="50" r="41" fill={`url(#${uid}-body)`} />
        <circle
          cx="50"
          cy="50"
          r="35"
          fill="none"
          stroke="#F4EEE8"
          strokeOpacity="0.34"
          strokeWidth="1"
          strokeDasharray="1.5 4.5"
        />

        <path
          d="M50 18c1.8 15.6 7.6 21.4 23 23-15.4 1.6-21.2 7.4-23 23-1.8-15.6-7.6-21.4-23-23 15.4-1.6 21.2-7.4 23-23Z"
          fill={`url(#${uid}-star)`}
        />

        <circle cx="31" cy="64" r="2.1" fill="#F6E7C8" opacity="0.9" />
        <circle cx="69" cy="64" r="1.6" fill="#F6E7C8" opacity="0.7" />
        <circle cx="50" cy="78" r="1.4" fill="#F6E7C8" opacity="0.65" />

        <circle
          cx="50"
          cy="50"
          r="41"
          fill="none"
          stroke="#FFF8E8"
          strokeOpacity="0.4"
          strokeWidth="0.8"
        />
      </svg>
    </span>
  )
}

export default CelestialSeal
