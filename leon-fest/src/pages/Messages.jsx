import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getMessages, createMessage } from "../services/messageService";

import "./Messages.css";

export default function Messages() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const [error, setError] = useState("");
  const [listError, setListError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadMessages();
  }, []);

  // Cargar las dedicatorias
  async function loadMessages() {
    setLoading(true);
    setListError("");

    try {
      const data = await getMessages();
      setMessages(data);
    } catch (error) {
      console.error(error);
      setListError("No pudimos cargar las dedicatorias.");
    } finally {
      setLoading(false);
    }
  }

  // Enviar una dedicatoria
  async function handleSubmit(event) {
    event.preventDefault();

    if (sending || !name.trim() || !message.trim()) {
      return;
    }

    setSending(true);
    setError("");
    setSuccess("");

    try {
      const newMessage = await createMessage(name, message);

      setMessages((previous) => [newMessage, ...previous]);

      setMessage("");

      setSuccess("¡Tu dedicatoria se guardó correctamente!");
    } catch (error) {
      console.error(error);

      setError("No pudimos enviar tu mensaje. Intentá nuevamente.");
    } finally {
      setSending(false);
    }
  }

  // Formatear fecha y hora de Argentina
  function formatDate(date) {
    return new Intl.DateTimeFormat("es-AR", {
      day: "numeric",
      month: "long",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "America/Argentina/Mendoza",
    }).format(new Date(date));
  }

  return (
    <main className="app messages-page">
      <Link to="/galeria" className="back-link">
        ← Volver a la galería
      </Link>

      <header className="lf-message-header">
        <div className="lf-message-symbol">✉</div>

        <span className="lf-message-eyebrow">✦ PALABRAS PARA SIEMPRE ✦</span>

        <h1 className="lf-message-title">Mensajes para León</h1>

        <p className="lf-message-description">
          Hay momentos que se guardan en fotos y otros que se guardan en
          palabras.
        </p>
      </header>

      {/* Formulario */}

      <form className="lf-message-form" onSubmit={handleSubmit}>
        <label htmlFor="message-name">Tu nombre</label>

        <input
          id="message-name"
          type="text"
          placeholder="¿Quién le escribe?"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setSuccess("");
          }}
          maxLength={100}
          autoComplete="given-name"
          disabled={sending}
          required
        />

        <label htmlFor="message-content">Tu dedicatoria</label>

        <textarea
          id="message-content"
          placeholder="Escribí algo que León pueda recordar para siempre..."
          rows={6}
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            setSuccess("");
          }}
          maxLength={1000}
          disabled={sending}
          required
        />

        <span className="lf-message-counter">
          {message.length} / 1000 caracteres
        </span>

        {error && (
          <div className="lf-message-error" role="alert">
            {error}
          </div>
        )}

        {success && (
          <div className="lf-message-success" role="status">
            ✓ {success}
          </div>
        )}

        <button
          className="lf-message-submit"
          type="submit"
          disabled={sending || !name.trim() || !message.trim()}
        >
          {sending ? "Enviando dedicatoria..." : "Enviar dedicatoria →"}
        </button>
      </form>

      {/* Dedicatorias recibidas */}

      {/* Dedicatorias recibidas */}

      <section className="lf-guestbook">
        <header className="lf-guestbook-header">
          <span className="lf-guestbook-eyebrow">✦ THE NIGHT GALLERY ✦</span>

          <h2 className="lf-guestbook-title">Libro de recuerdos</h2>

          <p className="lf-guestbook-subtitle">
            Palabras que quedan para siempre.
          </p>

          <span className="lf-guestbook-date">16 · 01 · 2027</span>
        </header>

        {/* Estado de carga */}

        {loading && (
          <p className="lf-message-empty">Cargando dedicatorias...</p>
        )}

        {/* Error de conexión */}

        {!loading && listError && (
          <div className="lf-message-error">
            <p>{listError}</p>

            <button type="button" onClick={loadMessages}>
              Reintentar
            </button>
          </div>
        )}

        {/* Libro vacío */}

        {!loading && !listError && messages.length === 0 && (
          <div className="lf-guestbook-empty">
            <span aria-hidden="true">♡</span>

            <h3>Una historia por escribir.</h3>

            <p>Sé la primera persona en dejar un recuerdo para León.</p>
          </div>
        )}

        {/* Libro de firmas */}

        {!loading && !listError && messages.length > 0 && (
          <div className="lf-guestbook-pages">
            {messages.map((item, index) => (
              <article className="lf-guestbook-entry" key={item.id}>
                {index > 0 && (
                  <div className="lf-guestbook-divider" aria-hidden="true">
                    <span />
                    <i>✧</i>
                    <span />
                  </div>
                )}

                <p className="lf-guestbook-message">{item.message}</p>

                <div className="lf-guestbook-signature-row">
                  <span className="lf-guestbook-signature">
                    — {item.author_name}
                  </span>

                  <time
                    className="lf-guestbook-time"
                    dateTime={item.created_at}
                  >
                    {formatDate(item.created_at)}
                  </time>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pie del libro */}

        {!loading && !listError && (
          <footer className="lf-guestbook-footer">
            <span aria-hidden="true">✦</span>

            <p>
              {messages.length}{" "}
              {messages.length === 1 ? "dedicatoria" : "dedicatorias"} · Una
              noche inolvidable
            </p>
          </footer>
        )}
      </section>
    </main>
  );
}
