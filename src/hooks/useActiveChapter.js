import { useEffect, useState } from 'react'

/**
 * Detecta el capítulo activo con IntersectionObserver.
 *
 * Se observa una banda estrecha en el centro del viewport para que solo un
 * capítulo esté activo a la vez. El estado solo cambia al cruzar un capítulo,
 * nunca en cada fotograma de scroll.
 */
export default function useActiveChapter(ids, rootMargin = '-45% 0px -45% 0px') {
  const [activeId, setActiveId] = useState(ids[0] ?? null)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)

        if (visible.length === 0) return

        const next = visible.sort(
          (a, b) => b.intersectionRatio - a.intersectionRatio,
        )[0]

        setActiveId(next.target.id)
      },
      {
        root: null,
        rootMargin,
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [ids, rootMargin])

  return [activeId, setActiveId]
}
