import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import UniverseBackground from './components/effects/UniverseBackground.jsx'
import JourneyLayout from './components/layout/JourneyLayout.jsx'
import useReducedMotion from './hooks/useReducedMotion.js'
import WelcomeSection from './sections/WelcomeSection.jsx'

const resetScroll = () => {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
}

/**
 * Composición principal de la experiencia.
 *
 * El fondo espacial permanece montado durante toda la sesión. Solo cambia la
 * sección de contenido, de modo que iniciar el viaje, recorrer la narrativa o
 * volver al comienzo no reinicia las estrellas, las nebulosas ni el Canvas.
 */
function App() {
  const [screen, setScreen] = useState('welcome')
  const [isTransitioning, setIsTransitioning] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const shellRef = useRef(null)
  const veilRef = useRef(null)
  const welcomeTitleRef = useRef(null)
  const journeyTitleRef = useRef(null)
  const busyRef = useRef(false)
  const hasNavigatedRef = useRef(false)
  const reducedRef = useRef(prefersReducedMotion)
  const transitionRef = useRef(null)

  useEffect(() => {
    reducedRef.current = prefersReducedMotion
  }, [prefersReducedMotion])

  useEffect(
    () => () => {
      transitionRef.current?.revert()
    },
    [],
  )

  const releaseTransition = () => {
    busyRef.current = false
    setIsTransitioning(false)
  }

  const finishStart = () => {
    resetScroll()
    setScreen('journey')
    releaseTransition()
  }

  const finishRestart = () => {
    resetScroll()
    setScreen('welcome')
    releaseTransition()
  }

  const handleStart = () => {
    if (busyRef.current) return

    transitionRef.current?.revert()
    transitionRef.current = null
    busyRef.current = true
    setIsTransitioning(true)
    hasNavigatedRef.current = true

    if (prefersReducedMotion) {
      finishStart()
      return
    }

    transitionRef.current = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        onComplete: finishStart,
      })

      timeline
        .to(
          '.welcome__content',
          { opacity: 0, y: -16, duration: 0.55, ease: 'power2.in' },
          0,
        )
        .to(
          '.welcome__moon',
          { scale: 1.12, duration: 0.85, overwrite: 'auto' },
          0,
        )
        .to(veilRef.current, { opacity: 1, duration: 0.7 }, 0.12)
    }, shellRef)
  }

  const handleRestart = () => {
    if (busyRef.current) return

    transitionRef.current?.revert()
    transitionRef.current = null
    busyRef.current = true
    setIsTransitioning(true)

    if (prefersReducedMotion) {
      finishRestart()
      return
    }

    const journey = shellRef.current?.querySelector('.journey')

    if (journey) gsap.killTweensOf(journey)
    if (veilRef.current) gsap.killTweensOf(veilRef.current)

    transitionRef.current = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        onComplete: finishRestart,
      })

      timeline
        .to(
          '.journey',
          { opacity: 0, duration: 0.5, ease: 'power2.in' },
          0,
        )
        .to(veilRef.current, { opacity: 1, duration: 0.7 }, 0.1)
    }, shellRef)
  }

  /*
   * Entrada de cada pantalla tras el cambio de estado. Se usa un layout effect
   * para fijar el estado inicial antes del primer pintado y evitar destellos.
   */
  useLayoutEffect(() => {
    const shell = shellRef.current
    if (!shell) return undefined

    if (screen === 'journey') {
      journeyTitleRef.current?.focus({ preventScroll: true })

      if (reducedRef.current) {
        gsap.set(veilRef.current, { opacity: 0 })
        return undefined
      }

      const context = gsap.context(() => {
        gsap.fromTo(
          '.journey',
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            clearProps: 'opacity',
          },
        )
        gsap.to(veilRef.current, {
          opacity: 0,
          duration: 1,
          ease: 'power2.out',
        })
      }, shell)

      return () => context.revert()
    }

    if (!hasNavigatedRef.current) return undefined

    welcomeTitleRef.current?.focus({ preventScroll: true })

    if (reducedRef.current) {
      gsap.set(veilRef.current, { opacity: 0 })
      return undefined
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        '.welcome__content',
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform',
        },
      )
      gsap.to(veilRef.current, {
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
      })
    }, shell)

    return () => context.revert()
  }, [screen])

  return (
    <>
      <UniverseBackground />
      <div className="app-shell" ref={shellRef}>
        {screen === 'welcome' ? (
          <WelcomeSection
            onStart={handleStart}
            isTransitioning={isTransitioning}
            titleRef={welcomeTitleRef}
          />
        ) : (
          <JourneyLayout
            onRestart={handleRestart}
            isTransitioning={isTransitioning}
            titleRef={journeyTitleRef}
          />
        )}

        {/* Velo luminoso de transición entre pantallas. */}
        <div className="journey-veil" ref={veilRef} aria-hidden="true" />
      </div>
    </>
  )
}

export default App
