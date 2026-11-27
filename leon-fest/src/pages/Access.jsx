import { useState } from "react";
import { validateAccessCode } from "../services/authService";
import "./Access.css";

export default function Access({ onAccessGranted }) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showCode, setShowCode] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading || !code.trim()) return;

    setError("");
    setLoading(true);

    try {
      const result = await validateAccessCode(code.trim());

      if (result.access_granted) {
        onAccessGranted();
      } else {
        setError("No se pudo autorizar el acceso.");
      }
    } catch (error) {
      setError(error.message || "No se pudo ingresar. Intentá nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="vip-access-page">
      <div className="vip-access-wrapper">
        <div className="vip-background-glow" />

        {/* Nombre de la aplicación */}
        <div className="vip-brand">THE NIGHT GALLERY</div>

        {/* Entrada VIP */}
        <article className="vip-ticket">
          {/* Parte superior de la entrada */}
          <section className="vip-ticket-header">
            <div className="vip-exclusive">✦ EXCLUSIVE ACCESS ✦</div>

            <h1 className="vip-event-title">LEÓN FEST</h1>

            <div className="vip-age-container">
              <span className="vip-decoration" aria-hidden="true">
                ✧
              </span>

              <span className="vip-event-age">18</span>

              <span className="vip-decoration" aria-hidden="true">
                ✧
              </span>
            </div>

            <div className="vip-event-details">
              <div className="vip-detail">
                <span>FECHA</span>
                <strong>16.01.2027</strong>
              </div>

              <div className="vip-detail-divider" />

              <div className="vip-detail">
                <span>HORA</span>
                <strong>21:00 HS</strong>
              </div>
            </div>

            <div className="vip-guest-pass">GUEST PASS · VIP</div>
          </section>

          {/* Separación de la entrada */}
          <div className="vip-ticket-perforation" aria-hidden="true">
            <div className="vip-perforation-line" />
          </div>

          {/* Parte inferior de la entrada */}
          <section className="vip-ticket-body">
            <h2 className="vip-welcome-title">Tu entrada a la noche</h2>

            <p className="vip-description">
              Ingresá el código de acceso para compartir esta experiencia.
            </p>

            <form className="vip-access-form" onSubmit={handleSubmit}>
              <label className="vip-input-label" htmlFor="event-access-code">
                Código de acceso
              </label>

              <div className="vip-input-container">
                <svg
                  className="vip-lock-icon"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="4" y="10" width="16" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  <path d="M12 14v3" />
                </svg>

                <input
                  id="event-access-code"
                  type={showCode ? "text" : "password"}
                  placeholder="Ingresá tu código"
                  value={code}
                  onChange={(event) => {
                    setCode(event.target.value);
                    setError("");
                  }}
                  maxLength={128}
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  disabled={loading}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "vip-access-error" : undefined}
                />

                <button
                  type="button"
                  className="vip-toggle-code"
                  onClick={() => setShowCode(!showCode)}
                  aria-label={showCode ? "Ocultar código" : "Mostrar código"}
                >
                  {showCode ? "Ocultar" : "Ver"}
                </button>
              </div>

              {error && (
                <p
                  id="vip-access-error"
                  className="vip-access-error"
                  role="alert"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="vip-submit-button"
                disabled={loading || !code.trim()}
              >
                {loading ? (
                  <>
                    <span className="vip-spinner" />
                    Verificando acceso...
                  </>
                ) : (
                  <>
                    Ingresar a León Fest
                    <span aria-hidden="true">→</span>
                  </>
                )}
              </button>
            </form>

            {/* Código de barras decorativo */}
            <div className="vip-barcode" aria-hidden="true" />

            <div className="vip-ticket-number">
              LEÓN FEST · INVITADOS · 2027
            </div>
          </section>
        </article>

        <footer className="vip-access-footer">
          <p>Una noche. Miles de recuerdos.</p>

          <span>Un espacio exclusivo para nuestros invitados.</span>
        </footer>
      </div>
    </main>
  );
}
