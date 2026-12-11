import { useCallback, useMemo, useState } from 'react'

/**
 * Estado del sistema planetario.
 *
 * Solo se guarda el identificador seleccionado; el planeta, su mensaje y su
 * posición se derivan de la lista. La selección se conserva mientras la sección
 * permanece montada y vuelve al primer planeta al reiniciar el viaje.
 */
export default function usePlanetarySystem(planets) {
  const [selectedId, setSelectedId] = useState(planets[0]?.id ?? null)

  const selectPlanet = useCallback((id) => {
    // Evita renders y animaciones nuevas al pulsar el planeta ya activo.
    setSelectedId((previous) => (previous === id ? previous : id))
  }, [])

  const move = useCallback(
    (direction) => {
      setSelectedId((previous) => {
        if (planets.length === 0) return previous

        const current = planets.findIndex((planet) => planet.id === previous)
        const nextIndex =
          (current + direction + planets.length) % planets.length

        return planets[nextIndex].id
      })
    },
    [planets],
  )

  const selectPrevious = useCallback(() => move(-1), [move])
  const selectNext = useCallback(() => move(1), [move])

  const selectedIndex = useMemo(() => {
    const index = planets.findIndex((planet) => planet.id === selectedId)
    return index === -1 ? 0 : index
  }, [planets, selectedId])

  const selectedPlanet = planets[selectedIndex] ?? planets[0] ?? null

  return {
    selectedId,
    selectedPlanet,
    selectedIndex,
    selectPlanet,
    selectPrevious,
    selectNext,
  }
}
