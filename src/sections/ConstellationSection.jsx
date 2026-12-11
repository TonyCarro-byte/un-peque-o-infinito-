import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ConstellationMap from '../components/ui/constellation/ConstellationMap.jsx'
import ConstellationProgress from '../components/ui/constellation/ConstellationProgress.jsx'
import StarMessage from '../components/ui/constellation/StarMessage.jsx'
import { constellation } from '../data/messages.js'
import useConstellation from '../hooks/useConstellation.js'
import useInViewport from '../hooks/useInViewport.js'
import useReducedMotion from '../hooks/useReducedMotion.js'
import './ConstellationSection.css'

gsap.registerPlugin(ScrollTrigger)

/**
 * Capítulo IV: constelación interactiva.
 *
 * La sección mantiene el estado de las estrellas mientras el visitante recorre
 * los capítulos anteriores. La entrada se anima una sola vez con ScrollTrigger y
 * la celebración final se resuelve con CSS para no acumular líneas temporales.
 */
function ConstellationSection() {
  const sectionRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const isVisible = useInViewport(sectionRef)
  const stars = constellation.stars
  const {
    selectedId,
    selectedStar,
    selectedIndex,
    discoveredIds,
    discoveredCount,
    isComplete,
    selectStar,
  } = useConstellation(stars)

  const progressText = constellation.progressText(
    discoveredCount,
    stars.length,
  )

  const liveText = selectedStar
    ? `${constellation.starLabel} ${selectedIndex + 1}: ${selectedStar.title}. ${selectedStar.message} ${progressText}.`
    : `${constellation.prompt} ${progressText}.`

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion) return undefined

    const context = gsap.context(() => {
      const revealItems = gsap.utils.toArray(
        '[data-constellation-reveal]',
        section,
      )

      if (revealItems.length > 0) {
        gsap.set(revealItems, { opacity: 0, y: 22 })
      }

      const timeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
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

  return (
    <section
      id={constellation.id}
      ref={sectionRef}
      className={`constellation${
        isVisible ? ' constellation--visible' : ''
      }`}
      aria-labelledby="constelacion-title"
    >
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {liveText}
      </p>

      <div className="constellation__inner">
        <header className="constellation__header" data-constellation-reveal>
          <p className="constellation__prelude">{constellation.prelude}</p>
          <p className="constellation__eyebrow">{constellation.chapter}</p>
          <h2
            id="constelacion-title"
            className="constellation__title"
            tabIndex={-1}
          >
            {constellation.title}
          </h2>
          <p className="constellation__intro">{constellation.intro}</p>
        </header>

        <div className="constellation__progress" data-constellation-reveal>
          <ConstellationProgress
            stars={stars}
            discoveredIds={discoveredIds}
            discoveredCount={discoveredCount}
            label={constellation.progressLabel}
            text={progressText}
          />
        </div>

        <div className="constellation__stage">
          <div
            className="constellation__map-column"
            data-constellation-reveal
          >
            <ConstellationMap
              stars={stars}
              connections={constellation.connections}
              selectedId={selectedId}
              discoveredIds={discoveredIds}
              isComplete={isComplete}
              labels={constellation}
              onSelect={selectStar}
            />
          </div>

          <div
            className="constellation__panel-column"
            data-constellation-reveal
          >
            <StarMessage
              star={selectedStar}
              index={selectedIndex}
              prompt={constellation.prompt}
              starLabel={constellation.starLabel}
            />
          </div>
        </div>

        {isComplete && (
          <div className="constellation__completion" role="status">
            <span
              className="constellation__completion-mark"
              aria-hidden="true"
            />
            <h3 className="constellation__completion-title">
              {constellation.completion.title}
            </h3>
            <p className="constellation__completion-message">
              {constellation.completion.message}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default ConstellationSection
