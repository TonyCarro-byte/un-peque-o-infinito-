import { useCallback, useMemo, useState } from 'react'

/**
 * Estado de la constelación interactiva.
 *
 * Las estrellas descubiertas se guardan en un `Set` para que una misma estrella
 * solo cuente una vez. El número de descubiertas y la finalización se derivan
 * del tamaño del conjunto, sin estados redundantes.
 */
export default function useConstellation(stars) {
  const [selectedId, setSelectedId] = useState(null)
  const [discoveredIds, setDiscoveredIds] = useState(() => new Set())

  const selectStar = useCallback((id) => {
    setSelectedId(id)
    setDiscoveredIds((previous) => {
      if (previous.has(id)) return previous

      const next = new Set(previous)
      next.add(id)
      return next
    })
  }, [])

  const selectedStar = useMemo(
    () => stars.find((star) => star.id === selectedId) ?? null,
    [selectedId, stars],
  )

  const selectedIndex = useMemo(
    () => stars.findIndex((star) => star.id === selectedId),
    [selectedId, stars],
  )

  const discoveredCount = discoveredIds.size
  const isComplete = discoveredCount === stars.length

  return {
    selectedId,
    selectedStar,
    selectedIndex,
    discoveredIds,
    discoveredCount,
    isComplete,
    selectStar,
  }
}
