import { useId } from 'react'
import './CelestialIllustration.css'

const STAR_PATH =
  'M0 -18C1.4 -5.6 5.6 -1.4 18 0C5.6 1.4 1.4 5.6 0 18C-1.4 5.6 -5.6 1.4 -18 0C-5.6 -1.4 -1.4 -5.6 0 -18Z'

/**
 * Ilustraciones celestiales de la narrativa.
 *
 * Cada variante es un SVG decorativo con identificadores propios para evitar
 * colisiones entre degradados. Todo el bloque queda oculto a lectores de
 * pantalla y no contiene elementos interactivos.
 */
function CelestialIllustration({ variant }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')

  return (
    <div className={`celestial celestial--${variant}`} aria-hidden="true">
      {variant === 'coincidence' && (
        <svg
          className="celestial__svg"
          viewBox="0 0 440 280"
          focusable="false"
        >
          <defs>
            <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F4EEE8" stopOpacity="0.72" />
              <stop offset="26%" stopColor="#DDA9CF" stopOpacity="0.4" />
              <stop offset="62%" stopColor="#8064BC" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#8064BC" stopOpacity="0" />
            </radialGradient>
            <linearGradient
              id={`${uid}-trajectory`}
              x1="0"
              y1="1"
              x2="1"
              y2="0"
            >
              <stop offset="0%" stopColor="#DDA9CF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#8064BC" stopOpacity="0.75" />
            </linearGradient>
          </defs>

          <ellipse
            className="celestial__breathe"
            cx="220"
            cy="144"
            rx="202"
            ry="112"
            fill={`url(#${uid}-halo)`}
            opacity="0.58"
          />

          <path
            className="celestial__trajectory"
            data-draw
            pathLength="1"
            d="M88 196C144 88 270 58 352 132"
            fill="none"
            stroke={`url(#${uid}-trajectory)`}
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          <g className="celestial__particles">
            <circle cx="166" cy="120" r="1.6" fill="#F4EEE8" opacity="0.55" />
            <circle cx="238" cy="78" r="1.2" fill="#DDA9CF" opacity="0.6" />
            <circle cx="302" cy="96" r="1.4" fill="#F4EEE8" opacity="0.45" />
            <circle cx="196" cy="206" r="1.1" fill="#DDA9CF" opacity="0.5" />
            <circle cx="276" cy="186" r="1.5" fill="#F4EEE8" opacity="0.4" />
          </g>

          <g transform="translate(88 196)">
            <g className="celestial__pulse">
              <circle r="32" fill={`url(#${uid}-halo)`} opacity="0.9" />
              <path d={STAR_PATH} fill="#F4EEE8" />
              <circle r="3.6" fill="#FFFCF7" />
            </g>
          </g>

          <g transform="translate(352 132) scale(0.72)">
            <g className="celestial__pulse celestial__pulse--delayed">
              <circle r="32" fill={`url(#${uid}-halo)`} opacity="0.85" />
              <path d={STAR_PATH} fill="#F4EEE8" />
              <circle r="3.6" fill="#FFFCF7" />
            </g>
          </g>
        </svg>
      )}

      {variant === 'light' && (
        <svg
          className="celestial__svg"
          viewBox="0 0 400 400"
          focusable="false"
        >
          <defs>
            <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F4EEE8" stopOpacity="0.78" />
              <stop offset="22%" stopColor="#DDA9CF" stopOpacity="0.55" />
              <stop offset="52%" stopColor="#8064BC" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#8064BC" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${uid}-core`} cx="42%" cy="38%" r="65%">
              <stop offset="0%" stopColor="#FFFCF7" />
              <stop offset="55%" stopColor="#F4EEE8" />
              <stop offset="100%" stopColor="#DDA9CF" stopOpacity="0.7" />
            </radialGradient>
            <linearGradient id={`${uid}-ring`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#DDA9CF" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#8064BC" stopOpacity="0.12" />
            </linearGradient>
          </defs>

          <circle
            className="celestial__breathe"
            cx="200"
            cy="200"
            r="192"
            fill={`url(#${uid}-halo)`}
          />

          <g className="celestial__orbit-turn">
            <circle
              cx="200"
              cy="200"
              r="142"
              fill="none"
              stroke={`url(#${uid}-ring)`}
              strokeWidth="1"
              strokeDasharray="1 8"
            />
          </g>
          <circle
            cx="200"
            cy="200"
            r="104"
            fill="none"
            stroke="#DDA9CF"
            strokeOpacity="0.14"
            strokeWidth="1"
          />

          <g transform="translate(200 200)">
            <g className="celestial__star-pulse">
              <path
                d={STAR_PATH}
                transform="scale(3.7)"
                fill={`url(#${uid}-core)`}
              />
              <path
                d={STAR_PATH}
                transform="scale(1.25)"
                fill="#FFFCF7"
                opacity="0.92"
              />
              <circle r="5" fill="#FFFCF7" />
            </g>
          </g>

          <g transform="translate(84 116) scale(0.62)">
            <g className="celestial__pulse">
              <circle r="22" fill={`url(#${uid}-halo)`} />
              <path d={STAR_PATH} fill="#F4EEE8" />
            </g>
          </g>
          <g transform="translate(322 148) scale(0.48)">
            <g className="celestial__pulse celestial__pulse--delayed">
              <circle r="22" fill={`url(#${uid}-halo)`} />
              <path d={STAR_PATH} fill="#DDA9CF" />
            </g>
          </g>
          <g transform="translate(116 306) scale(0.42)">
            <g className="celestial__pulse celestial__pulse--late">
              <circle r="22" fill={`url(#${uid}-halo)`} />
              <path d={STAR_PATH} fill="#F4EEE8" />
            </g>
          </g>
          <g transform="translate(306 308) scale(0.56)">
            <g className="celestial__pulse celestial__pulse--delayed">
              <circle r="22" fill={`url(#${uid}-halo)`} />
              <path d={STAR_PATH} fill="#DDA9CF" />
            </g>
          </g>

          <circle cx="140" cy="82" r="1.6" fill="#F4EEE8" opacity="0.55" />
          <circle cx="284" cy="102" r="1.3" fill="#DDA9CF" opacity="0.62" />
          <circle cx="76" cy="244" r="1.4" fill="#F4EEE8" opacity="0.45" />
          <circle cx="334" cy="246" r="1.7" fill="#DDA9CF" opacity="0.5" />
          <circle cx="232" cy="338" r="1.2" fill="#F4EEE8" opacity="0.4" />
        </svg>
      )}

      {variant === 'infinity' && (
        <svg
          className="celestial__svg"
          viewBox="0 0 440 340"
          focusable="false"
        >
          <defs>
            <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#DDA9CF" stopOpacity="0.55" />
              <stop offset="38%" stopColor="#8064BC" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#201638" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-orbit`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#DDA9CF" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#8064BC" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#F4EEE8" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          <ellipse
            className="celestial__breathe"
            cx="220"
            cy="170"
            rx="208"
            ry="152"
            fill={`url(#${uid}-halo)`}
            opacity="0.7"
          />

          <g className="celestial__orbit-system">
            <ellipse
              cx="220"
              cy="170"
              rx="192"
              ry="78"
              fill="none"
              stroke={`url(#${uid}-orbit)`}
              strokeWidth="1.2"
              transform="rotate(-24 220 170)"
            />
            <ellipse
              cx="220"
              cy="170"
              rx="168"
              ry="104"
              fill="none"
              stroke={`url(#${uid}-orbit)`}
              strokeWidth="1"
              strokeOpacity="0.8"
              transform="rotate(38 220 170)"
            />
            <circle
              className="celestial__pulse"
              cx="34"
              cy="278"
              r="2.6"
              fill="#F4EEE8"
            />
            <circle
              className="celestial__pulse celestial__pulse--late"
              cx="408"
              cy="118"
              r="2.2"
              fill="#DDA9CF"
            />
          </g>

          <g className="celestial__orbit-system celestial__orbit-system--reverse">
            <ellipse
              cx="220"
              cy="170"
              rx="156"
              ry="62"
              fill="none"
              stroke="#DDA9CF"
              strokeOpacity="0.26"
              strokeWidth="1"
              transform="rotate(72 220 170)"
            />
            <circle
              className="celestial__pulse celestial__pulse--delayed"
              cx="220"
              cy="108"
              r="3.1"
              fill="#F4EEE8"
            />
            <circle
              className="celestial__pulse"
              cx="220"
              cy="232"
              r="2.1"
              fill="#DDA9CF"
            />
          </g>

          <g transform="translate(220 170)">
            <g className="celestial__star-pulse">
              <circle r="46" fill={`url(#${uid}-halo)`} opacity="0.9" />
              <path d={STAR_PATH} transform="scale(1.35)" fill="#F4EEE8" />
              <circle r="4.5" fill="#FFFCF7" />
            </g>
          </g>

          <g className="celestial__particles">
            <circle cx="118" cy="92" r="1.4" fill="#F4EEE8" opacity="0.5" />
            <circle cx="332" cy="246" r="1.6" fill="#DDA9CF" opacity="0.45" />
            <circle cx="144" cy="248" r="1.2" fill="#DDA9CF" opacity="0.4" />
            <circle cx="306" cy="74" r="1.3" fill="#F4EEE8" opacity="0.55" />
          </g>
        </svg>
      )}

      {variant === 'constellation' && (
        <svg
          className="celestial__svg"
          viewBox="0 0 640 300"
          focusable="false"
        >
          <defs>
            <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F4EEE8" stopOpacity="0.42" />
              <stop offset="35%" stopColor="#DDA9CF" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#8064BC" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${uid}-star`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFCF7" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#DDA9CF" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#8064BC" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse
            className="celestial__breathe"
            cx="320"
            cy="150"
            rx="306"
            ry="124"
            fill={`url(#${uid}-halo)`}
            opacity="0.5"
          />

          <g transform="translate(96 168) scale(0.9)">
            <g className="celestial__pulse">
              <circle r="26" fill={`url(#${uid}-star)`} />
              <path d={STAR_PATH} fill="#F4EEE8" />
            </g>
          </g>
          <g transform="translate(214 84) scale(0.52)">
            <g className="celestial__pulse celestial__pulse--delayed">
              <circle r="24" fill={`url(#${uid}-star)`} />
              <path d={STAR_PATH} fill="#DDA9CF" />
            </g>
          </g>
          <g transform="translate(322 196) scale(0.68)">
            <g className="celestial__pulse celestial__pulse--late">
              <circle r="26" fill={`url(#${uid}-star)`} />
              <path d={STAR_PATH} fill="#F4EEE8" />
            </g>
          </g>
          <g transform="translate(430 108) scale(0.44)">
            <g className="celestial__pulse celestial__pulse--delayed">
              <circle r="24" fill={`url(#${uid}-star)`} />
              <path d={STAR_PATH} fill="#DDA9CF" />
            </g>
          </g>
          <g transform="translate(538 176) scale(0.76)">
            <g className="celestial__pulse">
              <circle r="26" fill={`url(#${uid}-star)`} />
              <path d={STAR_PATH} fill="#F4EEE8" />
            </g>
          </g>

          <g className="celestial__particles">
            <circle cx="152" cy="232" r="1.7" fill="#F4EEE8" opacity="0.55" />
            <circle cx="266" cy="132" r="1.4" fill="#DDA9CF" opacity="0.6" />
            <circle cx="386" cy="236" r="1.6" fill="#F4EEE8" opacity="0.45" />
            <circle cx="474" cy="58" r="1.3" fill="#DDA9CF" opacity="0.5" />
            <circle cx="576" cy="244" r="1.5" fill="#F4EEE8" opacity="0.4" />
            <circle cx="62" cy="72" r="1.2" fill="#DDA9CF" opacity="0.45" />
          </g>
        </svg>
      )}
    </div>
  )
}

export default CelestialIllustration
