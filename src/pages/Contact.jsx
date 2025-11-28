// public-site/src/pages/Contact.jsx
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import emailjs from "emailjs-com";

export default function Contact() {
  const rowId = import.meta.env.VITE_CONTACT_ROW_ID;

  const [content, setContent] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    location: "",
    session_type: "",
    message: "",
  });

  // ===========================================
  // Cargar contenido desde Supabase
  // ===========================================
  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from("contact_content")
        .select("*")
        .eq("id", rowId)
        .single();

      if (error) {
        console.error(error);
        return;
      }

      setContent(data);
    }
    load();
  }, [rowId]);

  if (!content) return <p>Cargando...</p>;

  // ===========================================
  // Manejo de formulario
  // ===========================================
  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    emailjs
      .send(
        "service_5qydqzt",
        "template_j9edg3u",
        formData,
        "5HnJoSwU8VXskGaNK"
      )
      .then(
        () => {
          alert("Tu mensaje se envió correctamente.");
        },
        (error) => {
          alert("Hubo un error al enviar el mensaje.");
          console.error(error);
        }
      );
  }

  return (
    <>
      {/* ================= HERO ================= */}
      <section
        className="contact-hero"
        style={{
          backgroundImage: `url(${content.hero_image})`,
        }}
      >
        <div className="contact-hero-overlay">
          <h1 className="contact-hero-title">{content.hero_title}</h1>
        </div>
      </section>

      {/* ================= FORMULARIO ================= */}
      <section className="contact-section">
        <div className="contact-container">

          <h2 className="contact-heading">{content.heading}</h2>
          <p className="contact-subheading">{content.subheading}</p>

          <form className="contact-form" onSubmit={handleSubmit}>
            
            <div className="form-group">
              <label>Nombre *</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Teléfono</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Fecha del evento</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Lugar</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Ciudad, recinto o locación"
              />
            </div>

            <div className="form-group">
              <label>Tipo de sesión</label>
              <select
                name="session_type"
                value={formData.session_type}
                onChange={handleChange}
              >
                <option value="">Selecciona una opción</option>
                <option>Boda</option>
                <option>Pareja</option>
                <option>Retrato</option>
                <option>Familia</option>
              </select>
            </div>

            <div className="form-group form-full">
              <label>Mensaje *</label>
              <textarea
                name="message"
                rows="6"
                required
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>

            <button type="submit" className="contact-btn">
              {content.button_text || "Enviar mensaje"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
