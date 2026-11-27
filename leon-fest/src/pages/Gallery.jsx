
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Gallery() {
  const [filter, setFilter] = useState('Todos')

  return (
    <main className="app gallery-page">

      <Link to="/" className="back-link">
        ← Volver al inicio
      </Link>

      <h1 className="page-title">LEÓN FEST 18</h1>

      <p className="script gallery-script">
        The Night Gallery
      </p>

      <div className="divider"></div>

      <h2>Nuestros recuerdos</h2>

      <p className="muted">
        Cada foto cuenta una parte de nuestra historia.
      </p>

      <div className="gallery-actions">
        <Link to="/subir" className="main-button">
          📸 Subir fotos
        </Link>

        <Link to="/mensajes" className="secondary-button">
          ♡ Dejar mensaje
        </Link>
      </div>

      <div className="filters">
        {['Todos', 'Fotos', 'Videos'].map(item => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={filter === item ? 'selected' : ''}
          >
            {item}
          </button>
        ))}
      </div>

      <section className="empty-gallery">
        <span className="empty-icon">✧</span>

        <h3>
          {filter === 'Todos'
            ? 'Todavía no hay recuerdos'
            : `Todavía no hay ${filter.toLowerCase()}`}
        </h3>

        <p>
          ¡Sé el primero en compartir un momento
          de León Fest!
        </p>
      </section>

    </main>
  )
}
