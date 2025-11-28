// public-site/src/pages/Home.jsx
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Home() {
  const rowId = import.meta.env.VITE_HOME_ROW_ID;

  const [content, setContent] = useState(null);
  const [latestAlbums, setLatestAlbums] = useState([]);

  // Cargar contenido
  useEffect(() => {
    async function loadContent() {
      const { data } = await supabase
        .from("home_content")
        .select("*")
        .eq("id", rowId)
        .single();

      setContent(data);
    }
    loadContent();
  }, [rowId]);

  // Cargar últimos álbumes (igual que antes)
  useEffect(() => {
    async function loadAlbums() {
      const { data } = await supabase
        .from("albums")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(3);

      setLatestAlbums(data || []);
    }
    loadAlbums();
  }, []);

  if (!content) return <p>Cargando...</p>;

  return (
    <>
      {/* HERO PARALLAX */}
      <section
        className="home-hero home-hero-parallax"
        style={{ backgroundImage: `url(${content.hero_image})` }}
      >
        <div className="hero-content">
          {content.hero_kicker && (
            <p className="home-hero-kicker">{content.hero_kicker}</p>
          )}

          <h1 className="hero-title">{content.hero_title}</h1>
          <p className="hero-subtitle">{content.hero_subtitle}</p>

          <div className="hero-buttons">
            {content.hero_btn1_text && (
              <Link
                to={content.hero_btn1_link || "/portfolio"}
                className="btn-hero-dark"
              >
                {content.hero_btn1_text}
              </Link>
            )}

            {content.hero_btn2_text && (
              <Link
                to={content.hero_btn2_link || "/contact"}
                className="btn-hero-light"
              >
                {content.hero_btn2_text}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* SECCIÓN LEGACY */}
      <section className="home-legacy">
        <div className="home-legacy-inner">
          <div className="home-legacy-left">
            <p className="legacy-kicker">{content.legacy_left_kicker}</p>
            <h2 className="legacy-title">{content.legacy_left_title}</h2>
          </div>

          <div className="home-legacy-center">
            {content.legacy_center_image && (
              <img
                src={content.legacy_center_image}
                alt="Legacy"
                className="legacy-img"
              />
            )}
          </div>

          <div className="home-legacy-right">
            <h3 className="legacy-right-title">
              {content.legacy_right_title}
            </h3>
            <p className="legacy-right-text">{content.legacy_right_text}</p>

            {content.legacy_button_text && (
              <Link
                to={content.legacy_button_link || "/contact"}
                className="legacy-btn"
              >
                {content.legacy_button_text}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* CARRUSEL SIMPLE (scroll horizontal) */}
      <section className="home-carousel">
        <div className="container-narrow">
          {content.carousel_title && (
            <h2 className="home-carousel-title">{content.carousel_title}</h2>
          )}
          {content.carousel_subtitle && (
            <p className="home-carousel-subtitle">
              {content.carousel_subtitle}
            </p>
          )}
        </div>

        <div className="home-carousel-strip">
          {[1, 2, 3, 4, 5].map((n) => {
            const url = content[`carousel_image${n}`];
            if (!url) return null;
            return (
              <div className="home-carousel-item" key={n}>
                <img src={url} alt={`destacado-${n}`} />
              </div>
            );
          })}
        </div>
      </section>

      {/* PREMIOS / PUBLICACIONES */}
      {(content.awards_title || content.awards_logo1) && (
        <section className="home-awards">
          <div className="container-narrow text-center">
            {content.awards_title && (
              <h2 className="home-awards-title">{content.awards_title}</h2>
            )}
            {content.awards_subtitle && (
              <p className="home-awards-subtitle">
                {content.awards_subtitle}
              </p>
            )}

            <div className="home-awards-logos">
              {[1, 2, 3, 4, 5].map((n) => {
                const url = content[`awards_logo${n}`];
                if (!url) return null;
                return (
                  <img
                    key={n}
                    src={url}
                    alt={`award-${n}`}
                    className="home-award-logo"
                  />
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* VIDEO */}
      {content.video_url && (
        <section className="home-video">
          <div className="container-narrow">
            {content.video_title && (
              <h2 className="home-video-title">{content.video_title}</h2>
            )}
            {content.video_subtitle && (
              <p className="home-video-subtitle">
                {content.video_subtitle}
              </p>
            )}

            <div className="home-video-wrapper">
              {/* Asumimos embed de YouTube/Vimeo */}
              <iframe
                src={content.video_url}
                title="Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </section>
      )}

      {/* LOGOS MARCAS */}
      {(content.brands_title || content.brand_logo1) && (
        <section className="home-brands">
          <div className="container-narrow">
            {content.brands_title && (
              <h3 className="home-brands-title">
                {content.brands_title}
              </h3>
            )}

            <div className="home-brands-logos">
              {[1, 2, 3, 4, 5].map((n) => {
                const url = content[`brand_logo${n}`];
                if (!url) return null;
                return (
                  <img
                    key={n}
                    src={url}
                    alt={`brand-${n}`}
                    className="home-brand-logo"
                  />
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* SERVICIOS (4) */}
      <section className="home-services">
        <div className="container-wide">
          <div className="services-grid">
            {[1, 2, 3, 4].map((num) => (
              <div className="service-item" key={num}>
                {content[`service${num}_image`] && (
                  <img
                    src={content[`service${num}_image`]}
                    className="service-img"
                    alt={`service-${num}`}
                  />
                )}
                <h3 className="service-title">
                  {content[`service${num}_title`] || ""}
                </h3>
                <p className="service-text">
                  {content[`service${num}_text`] || ""}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ÚLTIMOS ÁLBUMES (igual) */}
      <section className="home-latest-albums">
        <div className="container-narrow">
          <h2 className="latest-title">Últimos trabajos</h2>

          <div className="latest-grid">
            {latestAlbums.map((album) => (
              <Link
                key={album.id}
                to={`/portfolio/${album.slug}`}
                className="latest-card"
              >
                <div className="portfolio-card">
                  <img
                    src={album.cover_image}
                    alt={album.title}
                    className="portfolio-img"
                  />
                  <div className="portfolio-overlay">
                    <h3 className="portfolio-title">{album.title}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
     <section
  className="home-cta"
  style={{ backgroundColor: "#f5f2ec", padding: "80px 0" }}
>
  <div className="container-narrow text-center">
    <h2 className="home-cta-title">{content.cta_title}</h2>
    <p className="home-cta-text">{content.cta_text}</p>

    {content.cta_button && (
      <Link
        to={content.cta_link || "/contact"}
        className="home-cta-btn"
      >
        {content.cta_button}
      </Link>
    )}
  </div>
</section>

    </>
  );
}
