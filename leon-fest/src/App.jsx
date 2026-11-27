import { useEffect, useState } from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import { checkGuestAccess } from "./services/authService";

import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import Upload from "./pages/Upload";
import Messages from "./pages/Messages";
import Access from "./pages/Access";

import BottomNav from "./components/BottomNav";

import "./App.css";

export default function App() {
  const [checking, setChecking] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    verifyAccess();
  }, []);

  async function verifyAccess() {
    setChecking(true);
    setError("");

    try {
      const hasAccess = await checkGuestAccess();

      setAuthorized(hasAccess);
    } catch (error) {
      console.error("Error al verificar acceso:", error.message);

      setAuthorized(false);

      setError("No pudimos conectar. Intentá nuevamente.");
    } finally {
      setChecking(false);
    }
  }

  // Verificar sesión

  if (checking) {
    return (
      <div className="app-loading">
        <h2>LEÓN FEST</h2>

        <p>Cargando...</p>
      </div>
    );
  }

  // Error de conexión

  if (error) {
    return (
      <div className="app-loading">
        <h2>LEÓN FEST</h2>

        <p>{error}</p>

        <button onClick={verifyAccess}>Reintentar</button>
      </div>
    );
  }

  // Entrada VIP

  if (!authorized) {
    return <Access onAccessGranted={() => setAuthorized(true)} />;
  }

  // Aplicación principal

  return (
    <BrowserRouter>
      <div className="lf-app-layout">
        <div className="lf-app-content">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/galeria" element={<Gallery />} />

            <Route path="/subir" element={<Upload />} />

            <Route path="/mensajes" element={<Messages />} />
          </Routes>
        </div>

        <BottomNav />
      </div>
    </BrowserRouter>
  );
}
