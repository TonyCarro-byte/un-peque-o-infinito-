import { narrative } from '../../data/messages.js'
import './ChapterIndicator.css'

/**
 * Indicador vertical de capítulos.
 *
 * Los botones son elementos nativos y mantienen navegación por teclado. El
 * capítulo activo se distingue por tamaño, borde, brillo y `aria-current`, no
 * solo por color.
 */
function ChapterIndicator({ items, activeId, onNavigate }) {
  return (
    <nav className="chapter-indicator" aria-label={narrative.navigationLabel}>
      <ol className="chapter-indicator__list">
        {items.map((item) => {
          const isActive = item.id === activeId

          return (
            <li key={item.id} className="chapter-indicator__item">
              <button
                type="button"
                className={`chapter-indicator__button${
                  isActive ? ' chapter-indicator__button--active' : ''
                }`}
                onClick={() => onNavigate(item.id)}
                aria-label={item.indicatorLabel}
                aria-current={isActive ? 'step' : undefined}
              >
                <span className="chapter-indicator__glyph" aria-hidden="true">
                  {item.indicator}
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default ChapterIndicator
