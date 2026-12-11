import { useMemo } from 'react'
import ChapterIndicator from '../ui/ChapterIndicator.jsx'
import {
  constellation,
  dedication,
  narrative,
  planets,
} from '../../data/messages.js'
import useActiveChapter from '../../hooks/useActiveChapter.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'
import NarrativeSection from '../../sections/NarrativeSection.jsx'
import './JourneyLayout.css'

/**
 * Estructura general de la narrativa.
 *
 * Mantiene el título principal de la pantalla, los capítulos y el indicador
 * fijo. La navegación es nativa: desplazamiento del documento y botones HTML.
 */
function JourneyLayout({ onRestart, isTransitioning, titleRef }) {
  const items = useMemo(
    () => [...narrative.chapters, constellation, planets, dedication],
    [],
  )
  const ids = useMemo(() => items.map((item) => item.id), [items])
  const [activeId, setActiveId] = useActiveChapter(ids)
  const prefersReducedMotion = useReducedMotion()

  const handleNavigate = (id) => {
    const section = document.getElementById(id)
    if (!section) return

    setActiveId(id)

    const heading = section.querySelector('h2')
    heading?.focus({ preventScroll: true })

    section.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <main className="journey" aria-labelledby="journey-title">
      <h1
        id="journey-title"
        className="sr-only"
        tabIndex={-1}
        ref={titleRef}
      >
        {narrative.title}
      </h1>

      <ChapterIndicator
        items={items}
        activeId={activeId}
        onNavigate={handleNavigate}
      />

      <NarrativeSection
        activeId={activeId}
        onNavigate={handleNavigate}
        onRestart={onRestart}
        isTransitioning={isTransitioning}
      />
    </main>
  )
}

export default JourneyLayout
