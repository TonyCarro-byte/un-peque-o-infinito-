import { useId } from 'react'
import { getPlanetVisual } from '../../../data/planets.js'
import './Planet.css'

/**
 * Textura superficial de cada planeta.
 *
 * Todas las formas se dibujan dentro del círculo recortado por `clipPath`, de
 * modo que ninguna textura sobresale de la esfera. Los trazos son suaves y
 * estáticos: el movimiento ambiental se resuelve con CSS en el contenedor.
 */
function SurfaceTexture({ variant, colors, nebulaAId, nebulaBId, nebulaCId }) {
  if (variant === 'ringed') {
    return (
      <>
        <g fill="none" stroke={colors.detail} strokeLinecap="round">
          <path
            d="M4 40 C 22 35, 40 45, 60 40 S 84 34, 98 39"
            strokeWidth="1.8"
            opacity="0.28"
          />
          <path
            d="M2 58 C 24 53, 42 63, 64 57 S 88 52, 100 57"
            strokeWidth="2.4"
            opacity="0.2"
          />
        </g>
        <circle cx="35" cy="44" r="1.2" fill={colors.detail} opacity="0.85" />
        <circle cx="62" cy="34" r="0.9" fill={colors.detail} opacity="0.7" />
        <circle cx="68" cy="62" r="1.1" fill={colors.detail} opacity="0.6" />
      </>
    )
  }

  if (variant === 'fluid') {
    return (
      <>
        <g fill="none" strokeLinecap="round">
          <path
            d="M-4 42 C 14 33, 30 51, 50 42 S 82 32, 104 42"
            stroke={colors.detail}
            strokeWidth="5"
            opacity="0.12"
          />
          <path
            d="M-2 55 C 18 46, 34 64, 54 55 S 86 45, 102 55"
            stroke={colors.detail}
            strokeWidth="2"
            opacity="0.3"
          />
          <path
            d="M4 68 C 24 60, 40 76, 60 68 S 88 60, 98 68"
            stroke={colors.light}
            strokeWidth="3"
            opacity="0.16"
          />
        </g>
        <ellipse
          cx="38"
          cy="38"
          rx="13"
          ry="6"
          fill={colors.detail}
          opacity="0.12"
          transform="rotate(-18 38 38)"
        />
      </>
    )
  }

  if (variant === 'warm') {
    return (
      <>
        <ellipse
          cx="38"
          cy="38"
          rx="15"
          ry="9"
          fill={colors.detail}
          opacity="0.22"
        />
        <g fill="none" strokeLinecap="round">
          <path
            d="M2 46 C 20 41, 38 51, 58 45 S 84 39, 100 45"
            stroke={colors.detail}
            strokeWidth="2.6"
            opacity="0.26"
          />
          <path
            d="M0 62 C 22 56, 40 68, 62 61 S 88 55, 102 61"
            stroke={colors.light}
            strokeWidth="3.6"
            opacity="0.14"
          />
        </g>
        <circle cx="42" cy="34" r="6" fill={colors.detail} opacity="0.25" />
      </>
    )
  }

  if (variant === 'nebula') {
    return (
      <>
        <ellipse
          cx="36"
          cy="40"
          rx="30"
          ry="22"
          fill={`url(#${nebulaAId})`}
        />
        <ellipse
          cx="66"
          cy="56"
          rx="26"
          ry="20"
          fill={`url(#${nebulaBId})`}
        />
        <ellipse
          cx="52"
          cy="68"
          rx="20"
          ry="14"
          fill={`url(#${nebulaCId})`}
          opacity="0.8"
        />
        <path
          d="M-2 52 C 20 42, 38 62, 58 52 S 86 42, 102 50"
          fill="none"
          stroke={colors.detail}
          strokeWidth="1.2"
          opacity="0.4"
        />
        <path
          d="M4 66 C 24 58, 42 74, 62 66 S 88 58, 98 64"
          fill="none"
          stroke={colors.detail}
          strokeWidth="0.9"
          opacity="0.25"
        />
      </>
    )
  }

  return (
    <>
      <g fill="none" stroke={colors.detail} strokeLinecap="round">
        <path
          d="M2 37 C 20 31, 38 43, 58 37 S 86 29, 100 35"
          strokeWidth="2.6"
          opacity="0.3"
        />
        <path
          d="M0 52 C 22 46, 40 58, 62 51 S 88 45, 102 51"
          strokeWidth="1.6"
          opacity="0.24"
        />
        <path
          d="M6 68 C 26 62, 44 72, 64 66 S 88 61, 98 65"
          strokeWidth="3.4"
          opacity="0.18"
        />
      </g>
      <ellipse
        cx="33"
        cy="46"
        rx="10"
        ry="4.5"
        fill={colors.detail}
        opacity="0.16"
        transform="rotate(-12 33 46)"
      />
      <ellipse
        cx="66"
        cy="62"
        rx="7"
        ry="3"
        fill={colors.light}
        opacity="0.14"
        transform="rotate(8 66 62)"
      />
    </>
  )
}

/**
 * Planeta decorativo construido con SVG y CSS.
 *
 * El componente genera identificadores únicos para sus degradados y recortes,
 * por lo que puede repetirse en el sistema, en el selector y en la vista
 * ampliada sin colisiones. La información accesible la aporta el botón que lo
 * contiene; el gráfico queda oculto para lectores de pantalla.
 */
function Planet({ id, className = '', halo = false }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const visual = getPlanetVisual(id)
  const { colors, ring, variant } = visual

  const prefix = `planet-${uid}`
  const sphereId = `${prefix}-sphere`
  const shadeId = `${prefix}-shade`
  const lightId = `${prefix}-light`
  const clipId = `${prefix}-clip`
  const ringClipId = `${prefix}-ring-clip`
  const nebulaAId = `${prefix}-nebula-a`
  const nebulaBId = `${prefix}-nebula-b`
  const nebulaCId = `${prefix}-nebula-c`

  const classes = [
    'planet',
    halo ? 'planet--halo' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span
      className={classes}
      style={{
        '--planet-glow': colors.atmosphere,
        '--planet-deep': colors.deep,
      }}
      data-planet-id={id}
      data-planet-variant={variant}
      aria-hidden="true"
    >
      {halo && <span className="planet__halo" />}

      <svg
        className="planet__svg"
        viewBox="0 0 100 100"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <radialGradient id={sphereId} cx="34%" cy="28%" r="78%">
            <stop offset="0%" stopColor={colors.light} />
            <stop offset="42%" stopColor={colors.mid} />
            <stop offset="78%" stopColor={colors.deep} />
            <stop offset="100%" stopColor={colors.shadow} />
          </radialGradient>

          <radialGradient id={shadeId} cx="70%" cy="74%" r="72%">
            <stop offset="0%" stopColor={colors.shadow} stopOpacity="0" />
            <stop offset="55%" stopColor={colors.shadow} stopOpacity="0" />
            <stop offset="100%" stopColor={colors.shadow} stopOpacity="0.55" />
          </radialGradient>

          <radialGradient id={lightId} cx="32%" cy="26%" r="46%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.3" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>

          <clipPath id={clipId}>
            <circle cx="50" cy="50" r="42" />
          </clipPath>

          <clipPath id={ringClipId} clipPathUnits="userSpaceOnUse">
            <rect x="0" y="50" width="100" height="50" />
          </clipPath>

          {variant === 'nebula' && (
            <>
              <radialGradient id={nebulaAId} cx="40%" cy="38%" r="58%">
                <stop
                  offset="0%"
                  stopColor={colors.nebulaA}
                  stopOpacity="0.72"
                />
                <stop
                  offset="100%"
                  stopColor={colors.nebulaA}
                  stopOpacity="0"
                />
              </radialGradient>
              <radialGradient id={nebulaBId} cx="58%" cy="52%" r="58%">
                <stop
                  offset="0%"
                  stopColor={colors.nebulaB}
                  stopOpacity="0.62"
                />
                <stop
                  offset="100%"
                  stopColor={colors.nebulaB}
                  stopOpacity="0"
                />
              </radialGradient>
              <radialGradient id={nebulaCId} cx="48%" cy="64%" r="55%">
                <stop
                  offset="0%"
                  stopColor={colors.nebulaC}
                  stopOpacity="0.58"
                />
                <stop
                  offset="100%"
                  stopColor={colors.nebulaC}
                  stopOpacity="0"
                />
              </radialGradient>
            </>
          )}
        </defs>

        {/* Anillo posterior: la mitad lejana queda detrás de la esfera. */}
        {ring && (
          <g
            transform={`rotate(${ring.tilt} 50 50)`}
            opacity="0.78"
          >
            <ellipse
              cx="50"
              cy="50"
              rx="48"
              ry="13"
              fill="none"
              stroke={ring.back}
              strokeWidth="4.4"
            />
            <ellipse
              cx="50"
              cy="50"
              rx="41"
              ry="10.5"
              fill="none"
              stroke={colors.detail}
              strokeWidth="1"
              opacity="0.35"
            />
          </g>
        )}

        <circle cx="50" cy="50" r="42" fill={`url(#${sphereId})`} />

        <g clipPath={`url(#${clipId})`}>
          <SurfaceTexture
            variant={variant}
            colors={colors}
            nebulaAId={nebulaAId}
            nebulaBId={nebulaBId}
            nebulaCId={nebulaCId}
          />

          {ring && (
            <ellipse
              cx="50"
              cy="50"
              rx="45"
              ry="12"
              fill="none"
              stroke={colors.shadow}
              strokeWidth="4"
              opacity="0.22"
              transform={`rotate(${ring.tilt} 50 50)`}
            />
          )}

          <circle cx="50" cy="50" r="42" fill={`url(#${shadeId})`} />
          <circle cx="50" cy="50" r="42" fill={`url(#${lightId})`} />
        </g>

        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke={colors.light}
          strokeOpacity="0.22"
          strokeWidth="0.8"
        />

        {/* Anillo frontal: la mitad cercana cruza por delante de la esfera. */}
        {ring && (
          <g
            transform={`rotate(${ring.tilt} 50 50)`}
            clipPath={`url(#${ringClipId})`}
          >
            <ellipse
              cx="50"
              cy="50"
              rx="48"
              ry="13"
              fill="none"
              stroke={ring.front}
              strokeWidth="4.6"
            />
            <ellipse
              cx="50"
              cy="50"
              rx="41"
              ry="10.5"
              fill="none"
              stroke={ring.highlight}
              strokeWidth="1.1"
              opacity="0.65"
            />
          </g>
        )}
      </svg>
    </span>
  )
}

export default Planet
