import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import JourneyButton from '../components/ui/JourneyButton.jsx'
import CelestialEnvelope from '../components/ui/dedication/CelestialEnvelope.jsx'
import FinalCelestialScene from '../components/ui/dedication/FinalCelestialScene.jsx'
import LoveLetter from '../components/ui/dedication/LoveLetter.jsx'
import { dedication } from '../data/messages.js'
import useDedication from '../hooks/useDedication.js'
import useInViewport from '../hooks/useInViewport.js'
import useReducedMotion from '../hooks/useReducedMotion.js'
import './DedicationSection.css'

gsap.registerPlugin(ScrollTrigger)

/**
 * Capítulo VI: la dedicatoria final.
 *
 * El sobre empieza cerrado y solo se abre con una acción explícita. La carta
 * permanece montada mientras el visitante recorre otros capítulos, de modo que
 * no se repite la apertura ni se pierde el contenido. Al reiniciar el viaje,
 * `JourneyLayout` se desmonta y el estado vuelve a `closed`.
 */
function DedicationSection({ onRestart, isTransitioning }) {
  const sectionRef = useRef(null)
  const letterTitleRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const isVisible = useInViewport(sectionRef)

  const { status, isClosed, isOpening, isOpened, open, reveal } =
    useDedication()

  /*
   * Entrada de la sección. Se ejecuta una sola vez por recorrido y no tiene
   * relación con la apertura del sobre.
   */
  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion) return undefined

    const context = gsap.context(() => {
      const revealItems = gsap.utils.toArray(
        '[data-dedication-reveal]',
        section,
      )

      if (revealItems.length > 0) {
        gsap.set(revealItems, { opacity: 0, y: 24 })
      }

      const timeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      })

      if (revealItems.length > 0) {
        timeline.to(revealItems, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
        })
      }
    }, section)

    return () => context.revert()
  }, [prefersReducedMotion])

  /*
   * Secuencia cinematográfica de apertura. Si el usuario activa la preferencia
   * de movimiento reducido a mitad de la animación, el efecto se revierte y la
   * carta pasa inmediatamente al estado final.
   */
  useEffect(() => {
    if (!isOpening) return undefined

    if (prefersReducedMotion) {
      reveal()
      return undefined
    }

    const section = sectionRef.current
    if (!section) return undefined

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        onComplete: reveal,
      })

      timeline
        .to(
          '.celestial-envelope__flash',
          { opacity: 1, duration: 0.2 },
          0,
        )
        .to(
          '.celestial-envelope__flash',
          { opacity: 0, duration: 0.6 },
          0.2,
        )
        .to(
          '.celestial-envelope__aura',
          { opacity: 0.95, scale: 1.1, duration: 0.7 },
          0,
        )
        .to(
          '.celestial-envelope__seal',
          { opacity: 0, scale: 0.72, rotate: 14, duration: 0.45 },
          0.08,
        )
        .to(
          '.celestial-envelope__cta',
          { opacity: 0, y: 8, duration: 0.35 },
          0,
        )
        .to(
          '.dedication__reserved',
          { opacity: 0, duration: 0.3 },
          0,
        )
        .to(
          '.celestial-envelope',
          { y: 50, duration: 0.6, ease: 'power2.out' },
          0.2,
        )
        .to(
          '.celestial-envelope__flap',
          { rotateX: -168, duration: 0.9 },
          0.3,
        )
        .to(
          '.celestial-envelope__peek',
          { y: -34, opacity: 1, duration: 0.85 },
          0.55,
        )
        .to(
          '.celestial-envelope__object',
          { y: -10, scale: 1.03, duration: 0.8 },
          0.35,
        )
        .to(
          '.celestial-envelope__object',
          { y: 44, opacity: 0, duration: 0.85 },
          1.65,
        )
    }, section)

    return () => context.revert()
  }, [isOpening, prefersReducedMotion, reveal])

  /*
   * Al terminar la apertura, el foco pasa al encabezado de la carta sin
   * desplazar la página. Así los lectores de pantalla anuncian el contenido
   * nuevo sin perder la posición de lectura.
   */
  useLayoutEffect(() => {
    if (!isOpened) return
    letterTitleRef.current?.focus({ preventScroll: true })
  }, [isOpened])

  /*
   * La carta puede ser más alta que el sobre. Se refresca ScrollTrigger para
   * que los límites de la sección sigan siendo correctos tras el cambio.
   */
  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(frame)
  }, [status])

  const handleOpen = () => {
    if (!isClosed || isTransitioning) return

    if (prefersReducedMotion) {
      open()
      reveal()
      return
    }

    open()
  }

  return (
    <section
      id={dedication.id}
      ref={sectionRef}
      className={`dedication${
        isVisible ? ' dedication--visible' : ''
      }`}
      aria-labelledby="dedicatoria-title"
    >
      <span className="dedication__ambient" aria-hidden="true" />
      <span
        className="dedication__ambient dedication__ambient--rose"
        aria-hidden="true"
      />

      <div className="dedication__inner">
        <header className="dedication__header" data-dedication-reveal>
          <p className="dedication__eyebrow">{dedication.chapter}</p>

          <div className="dedication__title-row">
            <span className="dedication__star" aria-hidden="true">
              <svg viewBox="0 0 24 24" focusable="false">
                <path d="M12 0c.9 7.2 4.8 11.1 12 12-7.2.9-11.1 4.8-12 12-.9-7.2-4.8-11.1-12-12C7.2 11.1 11.1 7.2 12 0Z" />
              </svg>
            </span>
            <h2
              id="dedicatoria-title"
              className="dedication__title"
              tabIndex={-1}
            >
              {dedication.title}
            </h2>
          </div>

          <p className="dedication__intro">{dedication.intro}</p>
        </header>

        <div
          className={`dedication__stage dedication__stage--${status}`}
          data-dedication-reveal
          aria-busy={isOpening ? 'true' : undefined}
        >
          {isOpened ? (
            <div className="dedication__letter-wrap">
              <LoveLetter content={dedication} headingRef={letterTitleRef} />
            </div>
          ) : (
            <div className="dedication__envelope-block">
              <p className="dedication__reserved">{dedication.reserved}</p>
              <CelestialEnvelope
                label={dedication.open}
                openingLabel={dedication.opening}
                onOpen={handleOpen}
                isOpening={isOpening}
                disabled={isTransitioning}
              />
            </div>
          )}

          {!isOpened && (
            <div className="dedication__back-row">
              <button
                type="button"
                className="dedication__back"
                onClick={onRestart}
                disabled={isTransitioning || isOpening}
              >
                {dedication.back}
              </button>
            </div>
          )}
        </div>

        {isOpened && (
          <div className="dedication__closing">
            <FinalCelestialScene content={dedication.closing} />

            <JourneyButton
              onClick={onRestart}
              disabled={isTransitioning}
              className="dedication__restart"
            >
              {dedication.restart}
            </JourneyButton>
          </div>
        )}
      </div>
    </section>
  )
}

export default DedicationSection
