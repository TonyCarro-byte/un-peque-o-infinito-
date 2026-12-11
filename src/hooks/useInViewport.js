import { useEffect, useState } from 'react'

/**
 * Indica si el elemento referenciado está dentro del viewport.
 *
 * Se usa para pausar animaciones decorativas continuas cuando una sección sale
 * de pantalla. El observador solo actualiza un booleano al cruzar el umbral y se
 * desconecta al desmontar, de modo que no añade trabajo por fotograma.
 */
export default function useInViewport(ref, threshold = 0) {
  const [isInViewport, setIsInViewport] = useState(true)

  useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver === 'undefined') {
      return undefined
    }

    /*
     * Chrome considera «intersectando» una sección que solo toca el borde del
     * viewport, con proporción 0. Eso mantendría animando la sección contigua.
     * El margen negativo y la proporción exigen un solapamiento real de píxeles.
     */
    const observer = new IntersectionObserver(
      ([entry]) =>
        setIsInViewport(entry.isIntersecting && entry.intersectionRatio > 0),
      { threshold, rootMargin: '-1px 0px -1px 0px' },
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [ref, threshold])

  return isInViewport
}
