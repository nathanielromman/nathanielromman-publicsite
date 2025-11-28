// public-site/src/pages/PortfolioAlbum.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

export default function PortfolioAlbum() {
  const { slug } = useParams();

  const [album, setAlbum] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);

      // 1) Buscar el álbum por slug
      const { data: albumData, error: albumError } = await supabase
        .from("albums")
        .select("*")
        .eq("slug", slug)
        .single();

      if (albumError) {
        console.error(albumError);
        setLoading(false);
        return;
      }

      setAlbum(albumData);

      // 2) Fotos del álbum
      const { data: photosData, error: photosError } = await supabase
        .from("album_photos")
        .select("*")
        .eq("album_id", albumData.id)
        .order("created_at", { ascending: true });

      if (photosError) {
        console.error(photosError);
      }

      setPhotos(photosData || []);
      setLoading(false);
    }

    load();
  }, [slug]);

  if (loading) {
    return (
      <section className="album-gallery">
        <div className="container-narrow">
          <p>Cargando álbum...</p>
        </div>
      </section>
    );
  }

  if (!album) {
    return (
      <section className="album-gallery">
        <div className="container-narrow">
          <p>Álbum no encontrado.</p>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* HERO DEL ÁLBUM */}
      <section
        className="album-hero"
        style={{
          backgroundImage: `url(${album.cover_image})`,
        }}
      >
        <div className="album-hero-overlay">
          <h1 className="album-hero-title">{album.title}</h1>
        </div>
      </section>

      {/* DESCRIPCIÓN */}
      <section className="album-description">
        <div className="container-narrow text-center">
          {album.description && (
            <p className="album-description-text">
              {album.description}
            </p>
          )}
        </div>
      </section>

      {/* GALERÍA 4 COLUMNAS */}
      <section className="album-gallery">
        {photos.length === 0 ? (
          <div className="container-narrow text-center">
            <p>Pronto subiré fotos a este álbum.</p>
          </div>
        ) : (
          <div className="album-grid">
            {photos.map((photo) => (
              <div key={photo.id} className="album-grid-item">
                <img
                  src={photo.image_url}
                  alt={album.title}
                  className="album-grid-img"
                />
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
