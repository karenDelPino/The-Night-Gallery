
import { Link } from 'react-router-dom'
import { useEventStatus } from '../hooks/useEventStatus'
import { EVENT } from '../config/event'

export default function Home() {
  const status = useEventStatus()
  const finished = status === 'finished'

  return (
    <main className="app">
      <div className="stars">✦</div>

      <header className="header">
        {EVENT.date}
      </header>

      <section className="hero">
        <p className="script">It's my birthday</p>

        <h1>{EVENT.name}</h1>

        <div className="divider"></div>

        <h2>{EVENT.age}</h2>

        <p className="date">{EVENT.date}</p>

        <p className="phrase">
          Una noche, mil recuerdos.
        </p>
      </section>

      <section className="access">

        {finished ? (
          <>
            <div className="thank-you">
              <span className="thank-you-star">✧</span>

              <h3>
                Gracias por ser parte de León Fest
              </h3>

              <p>
                La fiesta terminó, pero nuestros
                recuerdos quedan para siempre.
              </p>

              <p>
                Gracias por acompañarme en una
                de las noches más especiales
                de mi vida.
              </p>

              <span className="signature">
                Con cariño, León
              </span>
            </div>
          </>
        ) : (
          <>
            <h3>¡Bienvenidos a mi noche!</h3>

            <p>
              Compartí tus fotos, videos y recuerdos
              de esta noche especial.
            </p>
          </>
        )}

        <Link to="/galeria" className="main-button">
          {finished
            ? 'REVIVÍ LA NOCHE'
            : 'INGRESAR A LA GALERÍA'}
        </Link>

        <p className="footer">
          LEÓN FEST · THE NIGHT GALLERY
        </p>
      </section>
    </main>
  )
}
