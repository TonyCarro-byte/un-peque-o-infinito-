import { useSyncExternalStore } from 'react'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

function getMediaQuery() {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return null
  }

  return window.matchMedia(REDUCED_MOTION_QUERY)
}

function subscribe(callback) {
  const mediaQuery = getMediaQuery()
  if (!mediaQuery) return () => {}

  mediaQuery.addEventListener('change', callback)
  return () => mediaQuery.removeEventListener('change', callback)
}

function getSnapshot() {
  return getMediaQuery()?.matches ?? false
}

function getServerSnapshot() {
  return false
}

/**
 * Detecta la preferencia de movimiento reducido y se mantiene sincronizado si
 * el usuario la cambia mientras la página está abierta.
 */
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

export default useReducedMotion
