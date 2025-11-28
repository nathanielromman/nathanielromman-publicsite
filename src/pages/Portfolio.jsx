import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { Link } from "react-router-dom";

export default function Portfolio() {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAlbums() {
      const { data } = await supabase
        .from("albums")
        .select("*")
        .order("created_at", { ascending: false });

      setAlbums(data || []);
      setLoading(false);
    }

    loadAlbums();
  }, []);

  if (loading) return <section className="portfolio-page"><div className="container-wide"><p>Cargando...</p></div></section>;

  return (
    <section className="portfolio-page">
      <div className="container-wide">
        {/* TITULAR */}
        <header className="portfolio-header">
          <h1 className="portfolio-title">Portafolio</h1>
          <p className="portfolio-subtitle">
            Bodas íntimas, sesiones de pareja y momentos que se sienten como ustedes.
          </p>
        </header>

        {/* GRID DE ÁLBUMES */}
        <div className="portfolio-grid">
          {albums.map((album) => (
            <Link
              key={album.id}
              to={`/portfolio/${album.slug}`}
              className="portfolio-card portfolio-card-page"
            >
              <img
                src={album.cover_image}
                alt={album.title}
                className="portfolio-img"
              />

              <div className="portfolio-overlay">
                <h3 className="portfolio-title-overlay">{album.title}</h3>
                {album.category && (
                  <p className="portfolio-category">{album.category}</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
