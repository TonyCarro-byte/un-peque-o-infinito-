import { useId } from 'react'
import './FinalCelestialScene.css'

const STAR_PATH =
  'M0 -18C1.4 -5.6 5.6 -1.4 18 0C5.6 1.4 1.4 5.6 0 18C-1.4 5.6 -5.6 1.4 -18 0C-5.6 -1.4 -1.4 -5.6 0 -18Z'

/**
 * Cierre celestial de la dedicatoria.
 *
 * La ilustración es puramente decorativa y se oculta a lectores de pantalla.
 * El mensaje principal vive en HTML semántico para que sea legible, copiable y
 * seleccionable.
 */
function FinalCelestialScene({ content }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')

  return (
    <div className="final-scene">
      <div className="final-scene__art" aria-hidden="true">
        <svg
          className="final-scene__svg"
          viewBox="0 0 480 260"
          focusable="false"
        >
          <defs>
            <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F4EEE8" stopOpacity="0.38" />
              <stop offset="34%" stopColor="#DDA9CF" stopOpacity="0.2" />
              <stop offset="66%" stopColor="#8064BC" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#8064BC" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${uid}-moon`} cx="36%" cy="30%" r="78%">
              <stop offset="0%" stopColor="#FFFCF7" />
              <stop offset="48%" stopColor="#EFE4F6" />
              <stop offset="100%" stopColor="#C9B0E4" />
            </radialGradient>
            <linearGradient id={`${uid}-path`} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#DDA9CF" stopOpacity="0.75" />
              <stop offset="55%" stopColor="#F4EEE8" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#8064BC" stopOpacity="0.72" />
            </linearGradient>
            <linearGradient id={`${uid}-orbit`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#DDA9CF" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#8064BC" stopOpacity="0.08" />
            </linearGradient>
            <mask id={`${uid}-crescent`}>
              <rect width="480" height="260" fill="black" />
              <circle cx="96" cy="158" r="27" fill="white" />
              <circle cx="108" cy="149" r="24" fill="black" />
            </mask>
          </defs>

          <ellipse
            cx="240"
            cy="132"
            rx="218"
            ry="104"
            fill={`url(#${uid}-halo)`}
            opacity="0.9"
          />

          <g className="final-scene__orbit">
            <ellipse
              cx="240"
              cy="132"
              rx="184"
              ry="74"
              fill="none"
              stroke={`url(#${uid}-orbit)`}
              strokeWidth="1"
              transform="rotate(-8 240 132)"
            />
            <ellipse
              cx="240"
              cy="132"
              rx="142"
              ry="96"
              fill="none"
              stroke="#DDA9CF"
              strokeOpacity="0.12"
              strokeWidth="0.8"
              transform="rotate(32 240 132)"
            />
          </g>

          <path
            d="M150 92C196 46 292 64 350 154"
            fill="none"
            stroke={`url(#${uid}-path)`}
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="2 7"
          />

          <g className="final-scene__moon" mask={`url(#${uid}-crescent)`}>
            <circle cx="96" cy="158" r="27" fill={`url(#${uid}-moon)`} />
            <circle
              cx="88"
              cy="150"
              r="4"
              fill="#B49CDF"
              opacity="0.22"
            />
            <circle
              cx="102"
              cy="168"
              r="2.4"
              fill="#B49CDF"
              opacity="0.2"
            />
          </g>

          <g transform="translate(150 92)">
            <circle
              r="30"
              fill={`url(#${uid}-halo)`}
              opacity="0.75"
            />
            <g className="final-scene__star">
              <path d={STAR_PATH} fill="#F4EEE8" />
              <circle r="3.4" fill="#FFFCF7" />
            </g>
          </g>

          <g transform="translate(350 154) scale(0.74)">
            <circle
              r="30"
              fill={`url(#${uid}-halo)`}
              opacity="0.7"
            />
            <g className="final-scene__star final-scene__star--delayed">
              <path d={STAR_PATH} fill="#DDA9CF" />
              <circle r="3.4" fill="#FFFCF7" />
            </g>
          </g>

          <g className="final-scene__particles">
            <circle cx="196" cy="186" r="1.5" fill="#F4EEE8" opacity="0.5" />
            <circle cx="274" cy="86" r="1.2" fill="#DDA9CF" opacity="0.55" />
            <circle cx="316" cy="204" r="1.3" fill="#F4EEE8" opacity="0.42" />
            <circle cx="70" cy="92" r="1.1" fill="#DDA9CF" opacity="0.48" />
            <circle cx="404" cy="104" r="1.4" fill="#F4EEE8" opacity="0.38" />
          </g>
        </svg>
      </div>

      <div className="final-scene__copy">
        <h3 className="final-scene__title">{content.title}</h3>
        <p className="final-scene__message">{content.message}</p>
        <p className="final-scene__secondary">{content.secondary}</p>
        <p className="final-scene__signature">{content.signature}</p>
      </div>
    </div>
  )
}

export default FinalCelestialScene
