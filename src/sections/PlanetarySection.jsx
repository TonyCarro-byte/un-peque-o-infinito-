import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Planet from '../components/ui/planetary/Planet.jsx'
import PlanetMessage from '../components/ui/planetary/PlanetMessage.jsx'
import PlanetarySystem from '../components/ui/planetary/PlanetarySystem.jsx'
import { planets } from '../data/messages.js'
import { getPlanetVisual } from '../data/planets.js'
import useInViewport from '../hooks/useInViewport.js'
import usePlanetarySystem from '../hooks/usePlanetarySystem.js'
import useReducedMotion from '../hooks/useReducedMotion.js'
import './PlanetarySection.css'

gsap.registerPlugin(ScrollTrigger)

/**
 * Capítulo V: sistema planetario de los sentimientos.
 *
 * La sección mantiene una única fuente de verdad —el identificador del planeta
 * seleccionado— de la que se derivan el nombre, la dedicatoria, la vista
 * ampliada y la ambientación. No hay contador de descubrimientos ni celebración
 * final: la experiencia es de exploración tranquila.
 */
function PlanetarySection() {
  const sectionRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const isVisible = useInViewport(sectionRef)

  const {
    selectedId,
    selectedPlanet,
    selectedIndex,
    selectPlanet,
    selectPrevious,
    selectNext,
  } = usePlanetarySystem(planets.items)

  const selectedVisual = getPlanetVisual(selectedPlanet?.id)
  const total = planets.items.length
  const liveText = selectedPlanet
    ? `${selectedPlanet.name}. ${selectedPlanet.message}`
    : ''

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion) return undefined

    const context = gsap.context(() => {
      const revealItems = gsap.utils.toArray(
        '[data-planetary-reveal]',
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
          duration: 0.85,
          stagger: 0.08,
        })
      }
    }, section)

    return () => context.revert()
  }, [prefersReducedMotion])

  if (!selectedPlanet) return null

  return (
    <section
      id={planets.id}
      ref={sectionRef}
      className={`planetary${isVisible ? ' planetary--visible' : ''}`}
      style={{
        '--planet-accent': selectedVisual.colors.atmosphere,
        '--planet-accent-light': selectedVisual.colors.light,
        '--planet-accent-deep': selectedVisual.colors.deep,
      }}
      aria-labelledby="planetas-title"
    >
      <span className="planetary__ambient" aria-hidden="true" />
      <span
        className="planetary__ambient planetary__ambient--deep"
        aria-hidden="true"
      />

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {liveText}
      </p>

      <div className="planetary__inner">
        <header className="planetary__header" data-planetary-reveal>
          <p className="planetary__eyebrow">{planets.chapter}</p>
          <h2
            id="planetas-title"
            className="planetary__title"
            tabIndex={-1}
          >
            {planets.title}
          </h2>
          <p className="planetary__intro">{planets.intro}</p>
        </header>

        <div className="planetary__stage">
          <div
            className="planetary__system-column"
            data-planetary-reveal
          >
            <PlanetarySystem
              planets={planets.items}
              selectedId={selectedId}
              onSelect={selectPlanet}
              label={planets.systemLabel}
              selectorLabel={planets.selectorLabel}
            />
          </div>

          <div
            className="planetary__panel-column"
            data-planetary-reveal
          >
            <div className="planetary__feature">
              <span
                className="planetary__feature-orbit"
                aria-hidden="true"
              />
              <div
                className="planetary__feature-planet"
                key={selectedPlanet.id}
              >
                <Planet id={selectedPlanet.id} halo />
              </div>
            </div>

            <PlanetMessage
              planet={selectedPlanet}
              index={selectedIndex}
              total={total}
              labels={planets}
              onPrevious={selectPrevious}
              onNext={selectNext}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default PlanetarySection
