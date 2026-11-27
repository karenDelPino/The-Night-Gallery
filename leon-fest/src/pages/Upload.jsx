
import { Link } from 'react-router-dom'

export default function Upload() {
  return (
    <main className="app">
      <Link to="/galeria" className="back-link">
        ← Volver a la galería
      </Link>

      <h1 className="page-title">Compartí tu noche</h1>

      <p className="muted">
        Subí tus fotos y videos de León Fest.
      </p>

      <div className="upload-area">
        <span className="empty-icon">📸</span>

        <input
          type="file"
          accept="image/*,video/*"
          multiple
        />
      </div>

      <p className="muted">
        Próximamente podrás compartir tus archivos.
      </p>
    </main>
  )
}
