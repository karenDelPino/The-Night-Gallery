import { useEffect, useState } from "react";

import { Grid3X3, Image, Film, Camera, RefreshCw } from "lucide-react";

import { supabase } from "../lib/supabase";

import "./Gallery.css";

const filters = [
  { label: "Todos", icon: Grid3X3, value: "all" },
  { label: "Fotos", icon: Image, value: "image" },
  { label: "Videos", icon: Film, value: "video" },
];

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadGallery();
  }, []);

  async function loadGallery() {
    setLoading(true);
    setError("");

    try {
      const { data, error } = await supabase
        .from("media")
        .select("id, media_type, created_at")
        .order("created_at", {
          ascending: false,
        });

      if (error) throw error;

      setMedia(data || []);
    } catch (error) {
      console.error(error);

      setError("No pudimos cargar los recuerdos.");
    } finally {
      setLoading(false);
    }
  }

  const photoCount = media.filter((item) => item.media_type === "image").length;

  const videoCount = media.filter((item) => item.media_type === "video").length;

  const filteredMedia = media.filter(
    (item) => filter === "all" || item.media_type === filter,
  );

  return (
    <main className="lf-gallery-page">
      {/* Encabezado */}

      <header className="lf-gallery-header">
        <div>
          <h1>LEÓN FEST</h1>

          <p>The Night Gallery</p>
        </div>

        <button
          className="lf-gallery-refresh"
          onClick={loadGallery}
          disabled={loading}
          aria-label="Actualizar galería"
        >
          <RefreshCw size={21} />
        </button>
      </header>

      {/* Perfil del evento */}

      <section className="lf-gallery-profile">
        <div className="lf-gallery-profile-row">
          <div className="lf-gallery-avatar">
            <span>18</span>
          </div>

          <div className="lf-gallery-stats">
            <div>
              <strong>{media.length}</strong>
              <span>Recuerdos</span>
            </div>

            <div>
              <strong>{photoCount}</strong>
              <span>Fotos</span>
            </div>

            <div>
              <strong>{videoCount}</strong>
              <span>Videos</span>
            </div>
          </div>
        </div>

        <div className="lf-gallery-bio">
          <strong>Una noche, mil recuerdos.</strong>

          <span>16 de enero de 2027</span>

          <p>Cada momento, contado por nosotros.</p>
        </div>
      </section>

      {/* Filtros */}

      <div className="lf-gallery-filters">
        {filters.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.value}
              type="button"
              aria-pressed={filter === item.value}
              className={filter === item.value ? "lf-filter-active" : ""}
              onClick={() => setFilter(item.value)}
            >
              <Icon size={21} strokeWidth={1.6} />

              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Estado de carga */}

      {loading && (
        <div className="lf-gallery-empty">
          <p>Cargando recuerdos...</p>
        </div>
      )}

      {/* Estado de error */}

      {!loading && error && (
        <div className="lf-gallery-empty">
          <p>{error}</p>

          <button type="button" onClick={loadGallery}>
            Reintentar
          </button>
        </div>
      )}

      {/* Galería vacía */}

      {!loading && !error && filteredMedia.length === 0 && (
        <section className="lf-gallery-empty">
          <div className="lf-gallery-empty-icon">
            <Camera size={38} strokeWidth={1.2} />
          </div>

          <h2>
            {filter === "all"
              ? "Todavía no hay recuerdos"
              : filter === "image"
                ? "Todavía no hay fotos"
                : "Todavía no hay videos"}
          </h2>

          <p>Compartí un momento de esta noche desde el botón Subir.</p>

          <span className="lf-gallery-empty-star">✧</span>
        </section>
      )}

      {/* Cuadrícula de recuerdos */}

      {!loading && !error && filteredMedia.length > 0 && (
        <div className="lf-gallery-grid">
          {filteredMedia.map((item) => (
            <article className="lf-gallery-tile" key={item.id}>
              {item.media_type === "video" ? (
                <Film size={30} />
              ) : (
                <Image size={30} />
              )}

              <small>Vista previa pendiente</small>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
