import './StarMessage.css'

/**
 * Panel de dedicatorias de la constelación.
 *
 * Mantiene una altura mínima para que el cambio entre mensajes no mueva el
 * mapa, pero permite crecer si en el futuro se añaden textos más largos.
 */
function StarMessage({ star, index, prompt, starLabel }) {
  return (
    <div className="star-message">
      <div className="star-message__inner" key={star?.id ?? 'prompt'}>
        {star ? (
          <>
            <p className="star-message__kicker">
              {starLabel} {index + 1}
            </p>
            <h3 className="star-message__title">{star.title}</h3>
            <p className="star-message__text">{star.message}</p>
          </>
        ) : (
          <p className="star-message__prompt">{prompt}</p>
        )}
      </div>
    </div>
  )
}

export default StarMessage
