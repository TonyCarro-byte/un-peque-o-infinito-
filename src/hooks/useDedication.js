import { useCallback, useRef, useState } from 'react'

/**
 * Estado del sobre y de la carta.
 *
 * `closed` es el estado inicial; `open` inicia la apertura una sola vez y
 * `reveal` confirma el estado final. El ref evita que dos activaciones seguidas
 * abran dos veces la carta antes de que React vuelva a renderizar.
 */
export default function useDedication() {
  const [status, setStatus] = useState('closed')
  const statusRef = useRef('closed')

  const open = useCallback(() => {
    if (statusRef.current !== 'closed') return false

    statusRef.current = 'opening'
    setStatus('opening')
    return true
  }, [])

  const reveal = useCallback(() => {
    if (statusRef.current !== 'opening') return false

    statusRef.current = 'opened'
    setStatus('opened')
    return true
  }, [])

  return {
    status,
    isClosed: status === 'closed',
    isOpening: status === 'opening',
    isOpened: status === 'opened',
    open,
    reveal,
  }
}
