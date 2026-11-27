import { useEffect, useRef, useState } from "react";

import { Camera, Images, ImagePlus, X, Film, ArrowRight } from "lucide-react";

import "./Upload.css";

const MAX_VIDEO_SIZE = 30 * 1024 * 1024;
const MAX_IMAGE_SIZE = 25 * 1024 * 1024;
const MAX_FILES = 20;

export default function Upload() {
  const galleryInput = useRef(null);
  const cameraInput = useRef(null);
  const objectUrls = useRef(new Set());

  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const urls = objectUrls.current;

    return () => {
      urls.forEach((url) => {
        URL.revokeObjectURL(url);
      });

      urls.clear();
    };
  }, []);

  function handleSelection(event) {
    const selected = Array.from(event.target.files || []);

    const validFiles = [];
    const errors = [];

    selected.forEach((file) => {
      const isImage = file.type.startsWith("image/");
      const isVideo = file.type.startsWith("video/");

      if (!isImage && !isVideo) {
        errors.push(`${file.name}: formato no admitido.`);

        return;
      }

      if (isVideo && file.size > MAX_VIDEO_SIZE) {
        errors.push(`${file.name}: supera los 30 MB.`);

        return;
      }

      if (isImage && file.size > MAX_IMAGE_SIZE) {
        errors.push(`${file.name}: supera los 25 MB.`);

        return;
      }

      if (files.length + validFiles.length >= MAX_FILES) {
        errors.push("Podés seleccionar hasta 20 archivos por publicación.");

        return;
      }

      const duplicated = [...files, ...validFiles].some(
        (item) =>
          item.file.name === file.name &&
          item.file.size === file.size &&
          item.file.lastModified === file.lastModified,
      );

      if (duplicated) return;

      const preview = URL.createObjectURL(file);

      objectUrls.current.add(preview);

      validFiles.push({
        id: crypto.randomUUID(),
        file,
        preview,
        type: isVideo ? "video" : "image",
      });
    });

    setFiles((previous) => [...previous, ...validFiles]);

    setError([...new Set(errors)].join("\n"));

    event.target.value = "";
  }

  function removeFile(id) {
    const selected = files.find((item) => item.id === id);

    if (selected) {
      URL.revokeObjectURL(selected.preview);

      objectUrls.current.delete(selected.preview);
    }

    setFiles((previous) => previous.filter((item) => item.id !== id));

    setError("");
  }

  function clearFiles() {
    files.forEach((item) => {
      URL.revokeObjectURL(item.preview);

      objectUrls.current.delete(item.preview);
    });

    setFiles([]);
    setError("");
  }

  function formatSize(bytes) {
    if (bytes < 1024 * 1024) {
      return `${Math.round(bytes / 1024)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  const totalSize = files.reduce((total, item) => total + item.file.size, 0);

  return (
    <main className="lf-upload-page">
      {/* Encabezado */}

      <header className="lf-upload-header">
        <h1>Nueva publicación</h1>

        <ImagePlus size={25} strokeWidth={1.5} />
      </header>

      <div className="lf-upload-content">
        {/* Presentación */}

        <section className="lf-upload-intro">
          <Images size={44} strokeWidth={1.2} />

          <h2>Compartí tu noche</h2>

          <p>Los pequeños momentos también merecen ser recordados.</p>
        </section>

        {/* Selectores de archivos */}

        <input
          ref={galleryInput}
          type="file"
          accept="image/*,video/*"
          multiple
          hidden
          onChange={handleSelection}
        />

        <input
          ref={cameraInput}
          type="file"
          accept="image/*"
          capture="environment"
          hidden
          onChange={handleSelection}
        />

        <div className="lf-upload-options">
          <button type="button" onClick={() => cameraInput.current?.click()}>
            <Camera size={27} strokeWidth={1.5} />

            <strong>Cámara</strong>

            <span>Tomar una foto</span>
          </button>

          <button type="button" onClick={() => galleryInput.current?.click()}>
            <Images size={27} strokeWidth={1.5} />

            <strong>Mi galería</strong>

            <span>Fotos y videos</span>
          </button>
        </div>

        {/* Errores */}

        {error && (
          <p className="lf-upload-error" role="alert">
            {error}
          </p>
        )}

        {/* Archivos seleccionados */}

        {files.length > 0 && (
          <section className="lf-upload-selection">
            <div className="lf-upload-selection-header">
              <div>
                <h3>Archivos seleccionados</h3>

                <span>
                  {files.length} {files.length === 1 ? "archivo" : "archivos"}
                  {" · "}
                  {formatSize(totalSize)}
                </span>
              </div>

              <button type="button" onClick={clearFiles}>
                Quitar todos
              </button>
            </div>

            <div className="lf-upload-preview-grid">
              {files.map((item) => (
                <article className="lf-upload-preview" key={item.id}>
                  {item.type === "image" ? (
                    <img src={item.preview} alt={item.file.name} />
                  ) : (
                    <>
                      <video
                        src={item.preview}
                        muted
                        playsInline
                        preload="metadata"
                      />

                      <Film className="lf-upload-video-icon" size={19} />
                    </>
                  )}

                  <button
                    type="button"
                    className="lf-upload-remove"
                    onClick={() => removeFile(item.id)}
                    aria-label={`Quitar ${item.file.name}`}
                  >
                    <X size={17} />
                  </button>

                  <span className="lf-upload-file-size">
                    {formatSize(item.file.size)}
                  </span>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Publicación pendiente de conectar */}

        <button type="button" className="lf-upload-submit" disabled>
          Compartir recuerdos
          <ArrowRight size={19} />
        </button>

        <p className="lf-upload-note">
          {files.length > 0
            ? "Archivos preparados. El almacenamiento todavía no está conectado."
            : "Seleccioná hasta 20 fotos o videos por publicación."}
        </p>

        <footer className="lf-upload-footer">
          Una noche. Miles de recuerdos.
        </footer>
      </div>
    </main>
  );
}
