import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { constellation, narrative } from '../data/messages.js'
import ConstellationSection from './ConstellationSection.jsx'
import DedicationSection from './DedicationSection.jsx'
import NarrativeChapter from './NarrativeChapter.jsx'
import PlanetarySection from './PlanetarySection.jsx'
import './NarrativeSection.css'

gsap.registerPlugin(ScrollTrigger)

/*
 * Diagnóstico de desarrollo: permite comprobar desde las pruebas que los
 * ScrollTrigger se eliminan al salir de la narrativa. Vite elimina esta rama en
 * la compilación de producción.
 */
if (import.meta.env.DEV) {
  window.__scrollTriggerCount = () => ScrollTrigger.getAll().length
}

/**
 * Contenedor de los tres capítulos, la constelación, el sistema planetario y la
 * dedicatoria final.
 */
function NarrativeSection({
  activeId,
  onNavigate,
  onRestart,
  isTransitioning,
}) {
  const chapters = narrative.chapters
  const firstChapterId = chapters[0]?.id

  useEffect(() => {
    let disposed = false

    const frame = requestAnimationFrame(() => {
      if (!disposed) ScrollTrigger.refresh()
    })

    document.fonts?.ready.then(() => {
      if (!disposed) ScrollTrigger.refresh()
    })

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="narrative">
      {chapters.map((chapter, index) => (
        <NarrativeChapter
          key={chapter.id}
          item={chapter}
          isFirst={index === 0}
          showHint={activeId === firstChapterId}
          nextId={chapters[index + 1]?.id ?? constellation.id}
          onNavigate={onNavigate}
        />
      ))}

      <ConstellationSection />

      <PlanetarySection />

      <DedicationSection
        onRestart={onRestart}
        isTransitioning={isTransitioning}
      />
    </div>
  )
}

export default NarrativeSection
