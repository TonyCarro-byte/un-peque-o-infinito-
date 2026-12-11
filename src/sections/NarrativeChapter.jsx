import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import CelestialIllustration from '../components/effects/CelestialIllustration.jsx'
import ScrollHint from '../components/ui/ScrollHint.jsx'
import { narrative } from '../data/messages.js'
import useInViewport from '../hooks/useInViewport.js'
import useReducedMotion from '../hooks/useReducedMotion.js'
import './NarrativeChapter.css'

/**
 * Capítulo narrativo con su ilustración y su animación de entrada.
 *
 * Cada instancia crea su propio contexto de GSAP y su propio ScrollTrigger, de
 * modo que al desmontarse solo limpia sus animaciones.
 */
function NarrativeChapter({
  item,
  isFirst = false,
  showHint = false,
  nextId,
  onNavigate,
}) {
  const sectionRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const isVisible = useInViewport(sectionRef)
  const titleId = `${item.id}-title`

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion) return undefined

    const context = gsap.context(() => {
      const revealItems = gsap.utils.toArray('[data-reveal]', section)
      const visual = section.querySelector('.chapter__visual')
      const draw = section.querySelector('[data-draw]')

      if (revealItems.length > 0) {
        gsap.set(revealItems, { opacity: 0, y: 24 })
      }

      if (visual) {
        gsap.set(visual, { opacity: 0, y: 18, scale: 0.97 })
      }

      if (draw) {
        gsap.set(draw, { strokeDashoffset: 1 })
      }

      const timeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: section,
          start: 'top 82%',
          once: true,
        },
      })

      if (visual) {
        timeline.to(
          visual,
          { opacity: 1, y: 0, scale: 1, duration: 1.15 },
          0,
        )
      }

      revealItems.forEach((element, index) => {
        timeline.to(
          element,
          { opacity: 1, y: 0, duration: 0.8 },
          0.2 + index * 0.12,
        )
      })

      if (draw) {
        timeline.to(
          draw,
          {
            strokeDashoffset: 0,
            duration: 1.5,
            ease: 'power2.inOut',
          },
          0.15,
        )
      }
    }, section)

    return () => context.revert()
  }, [prefersReducedMotion])

  return (
    <section
      id={item.id}
      ref={sectionRef}
      className={`chapter chapter--${item.visual}${
        isVisible ? ' chapter--visible' : ''
      }`}
      data-chapter={item.id}
      aria-labelledby={titleId}
    >
      <div className="chapter__inner">
        <div className="chapter__visual">
          <CelestialIllustration variant={item.visual} />
        </div>

        <div className="chapter__content">
          {item.chapter && (
            <p className="chapter__eyebrow" data-reveal>
              {item.chapter}
            </p>
          )}

          <h2
            id={titleId}
            className="chapter__title"
            tabIndex={-1}
            data-reveal
          >
            {item.title}
          </h2>

          <p className="chapter__message" data-reveal>
            {item.message}
          </p>

          {item.secondary && (
            <p className="chapter__secondary" data-reveal>
              {item.secondary}
            </p>
          )}

          {isFirst && (
            <div className="chapter__hint" data-reveal>
              <ScrollHint
                label={narrative.hint}
                visible={showHint}
                onContinue={() => onNavigate(nextId)}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default NarrativeChapter
