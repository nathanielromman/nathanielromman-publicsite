// public-site/src/pages/About.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

export default function About() {
  const rowId = import.meta.env.VITE_ABOUT_ROW_ID;
  const [content, setContent] = useState(null);

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from("about_content")
        .select("*")
        .eq("id", rowId)
        .single();

      if (error) return console.error(error);
      setContent(data);
    }
    load();
  }, [rowId]);

  if (!content) return <p>Cargando…</p>;

  return (
    <>
      {/* HERO */}
      <section
        className="about-hero"
        style={{
          backgroundImage: `url(${content.hero_image})`,
        }}
      >
        <div className="about-hero-overlay" />
        <div className="about-hero-content">
          <h1 className="about-hero-title">{content.hero_title}</h1>
          <p className="about-hero-subtitle">{content.hero_subtitle}</p>
        </div>
      </section>

      {/* MAIN SECTION */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-grid">
            {/* Texto */}
            <div>
              <h2 className="about-heading">{content.about_main_title}</h2>
              <p className="about-paragraph">{content.about_main_text}</p>
            </div>

            {/* Imagen */}
            <div>
              {content.about_main_image && (
                <img
                  src={content.about_main_image}
                  alt="Sobre mí"
                  className="about-img"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUES */}
      <section className="about-blocks">
        <div className="about-container-wide">
          <div className="about-3grid">
            {[1, 2, 3].map((n) => (
              <div key={n}>
                {content[`block${n}_image`] && (
                  <img
                    src={content[`block${n}_image`]}
                    className="about-block-img"
                  />
                )}
                <h3 className="about-block-title">
                  {content[`block${n}_title`]}
                </h3>
                <p className="about-block-text">
                  {content[`block${n}_text`]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container-narrow text-center">
          <h2 className="home-cta-title">{content.cta_title}</h2>
          <p className="home-cta-text">{content.cta_text}</p>

          {content.cta_button_text && (
            <Link
              to={content.cta_button_link}
              className="btn-hero-dark mt-3"
            >
              {content.cta_button_text}
            </Link>
          )}
        </div>
      </section>
    </>
  );
}
