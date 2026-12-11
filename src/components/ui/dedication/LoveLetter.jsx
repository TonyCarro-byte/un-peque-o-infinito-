import './LoveLetter.css'

/**
 * Carta de la dedicatoria final.
 *
 * El contenido se recibe desde `messages.js`; el componente solo se encarga de
 * la estructura semántica y de la presentación. El título es enfocable para que
 * el foco llegue a la carta cuando termina la apertura.
 */
function LoveLetter({ content, headingRef }) {
  return (
    <article className="love-letter" id="carta" aria-labelledby="carta-title">
      <header className="love-letter__header">
        <span className="love-letter__ornament" aria-hidden="true">
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M12 0c.9 7.2 4.8 11.1 12 12-7.2.9-11.1 4.8-12 12-.9-7.2-4.8-11.1-12-12C7.2 11.1 11.1 7.2 12 0Z" />
          </svg>
        </span>
        <h3
          id="carta-title"
          className="love-letter__greeting"
          tabIndex={-1}
          ref={headingRef}
        >
          {content.greeting}
        </h3>
      </header>

      <div className="love-letter__body">
        {content.paragraphs.map((paragraph, index) => (
          <p key={`${index}-${paragraph.slice(0, 12)}`}>{paragraph}</p>
        ))}
      </div>

      <footer className="love-letter__footer">
        <p className="love-letter__farewell">{content.farewell}</p>
        <p className="love-letter__signature">{content.signature}</p>
      </footer>
    </article>
  )
}

export default LoveLetter
