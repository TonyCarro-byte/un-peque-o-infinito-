import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import JourneyButton from '../components/ui/JourneyButton.jsx'
import Moon from '../components/ui/Moon.jsx'
import { welcome } from '../data/messages.js'
import useReducedMotion from '../hooks/useReducedMotion.js'
import './WelcomeSection.css'

/**
 * Pantalla de bienvenida definitiva.
 *
 * La entrada se resuelve con una única línea temporal de GSAP. Con movimiento
 * reducido no se crea ninguna animación: el contenido queda visible de
 * inmediato y la luna permanece estática gracias a las reglas CSS.
 */
function WelcomeSection({ onStart, isTransitioning, titleRef }) {
  const sectionRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion) return undefined

    const context = gsap.context(() => {
      gsap.set('.welcome__moon', { opacity: 0, scale: 0.92, y: 18 })
      gsap.set('.welcome__eyebrow', { opacity: 0, y: 12 })
      gsap.set('.welcome__title', {
        opacity: 0,
        y: 22,
        filter: 'blur(7px)',
      })
      gsap.set('.welcome__divider', { opacity: 0, scaleX: 0.5 })
      gsap.set('.welcome__message', { opacity: 0, y: 16 })
      gsap.set('.journey-button', { opacity: 0, y: 14 })
      gsap.set('.welcome__secondary', { opacity: 0, y: 10 })

      const timeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
      })

      timeline
        .to(
          '.welcome__moon',
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1.1,
            ease: 'power2.out',
          },
          0,
        )
        .to('.welcome__eyebrow', { opacity: 1, y: 0, duration: 0.7 }, 0.45)
        .to(
          '.welcome__title',
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 1,
            clearProps: 'filter',
          },
          0.65,
        )
        .to(
          '.welcome__divider',
          {
            opacity: 1,
            scaleX: 1,
            duration: 0.7,
            ease: 'power2.inOut',
          },
          1.2,
        )
        .to('.welcome__message', { opacity: 1, y: 0, duration: 0.9 }, 1.35)
        .to('.journey-button', { opacity: 1, y: 0, duration: 0.8 }, 1.75)
        .to('.welcome__secondary', { opacity: 1, y: 0, duration: 0.8 }, 2.05)
    }, section)

    return () => context.revert()
  }, [prefersReducedMotion])

  return (
    <main className="welcome" aria-labelledby="welcome-title" ref={sectionRef}>
      <div className="welcome__content">
        <div className="welcome__moon">
          <Moon />
        </div>

        <p className="welcome__eyebrow">{welcome.eyebrow}</p>

        <h1
          id="welcome-title"
          className="welcome__title"
          tabIndex={-1}
          ref={titleRef}
        >
          {welcome.title}
        </h1>

        <span className="welcome__divider" aria-hidden="true">
          <span className="welcome__divider-mark" />
        </span>

        <p className="welcome__message">{welcome.message}</p>

        <JourneyButton onClick={onStart} disabled={isTransitioning}>
          {welcome.cta}
        </JourneyButton>

        <p className="welcome__secondary">{welcome.secondary}</p>
      </div>
    </main>
  )
}

export default WelcomeSection
