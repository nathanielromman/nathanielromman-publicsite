import { Routes, Route, Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Portfolio from "./pages/Portfolio";
import PortfolioAlbum from "./pages/PortfolioAlbum";

import useGlobal from "./hooks/useGlobal";

export default function App() {
  const location = useLocation();
  const global = useGlobal();

  const [scrolled, setScrolled] = useState(false);

  // Estado del menú hamburguesa
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 60);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = location.pathname === "/";

  if (!global) return null;

  return (
    <>
      {/* --------------------------------------------- */}
      {/* NAVBAR PREMIUM + HAMBURGER */}
      {/* --------------------------------------------- */}
      <nav
        className={`premium-navbar ${
          scrolled || !isHome ? "nav-solid" : "nav-transparent"
        }`}
      >
        <div className="nav-container">

          {/* LOGO dinámico */}
          <Link to="/" className="nav-logo" onClick={() => setMenuOpen(false)}>
            <img src={global.logo_url} alt="Logo" />
          </Link>

          {/* HAMBURGER BUTTON (solo en móvil) */}
          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* NAV LINKS */}
          <div className={`nav-links ${menuOpen ? "show" : ""}`}>
            <Link to="/" className="nav-item" onClick={() => setMenuOpen(false)}>
              Inicio
            </Link>
            <Link to="/about" className="nav-item" onClick={() => setMenuOpen(false)}>
              Sobre mí
            </Link>
            <Link to="/portfolio" className="nav-item" onClick={() => setMenuOpen(false)}>
              Portafolio
            </Link>
            <Link to="/contact" className="nav-item" onClick={() => setMenuOpen(false)}>
              Contacto
            </Link>
          </div>

        </div>
      </nav>

      {/* --------------------------------------------- */}
      {/* CONTENIDO */}
      {/* --------------------------------------------- */}
      <div style={{ paddingTop: "120px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/portfolio/:slug" element={<PortfolioAlbum />} />
        </Routes>
      </div>

      {/* --------------------------------------------- */}
      {/* FOOTER */}
      {/* --------------------------------------------- */}
      <footer className="premium-footer">
        <div className="footer-container">

          {/* TEXTO DEL ADMIN */}
          <div className="footer-left">
            <p>{global.footer_text}</p>

            <div className="footer-links">
              {global.email && <p>Email: {global.email}</p>}
              {global.phone && <p>Teléfono: {global.phone}</p>}

              {global.instagram && (
                <a href={global.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              )}
            </div>
          </div>

          {/* ICONOS A LA DERECHA */}
          <div className="footer-social">
            <a href="https://instagram.com" target="_blank" className="footer-icon">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://facebook.com" target="_blank" className="footer-icon">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://pinterest.com" target="_blank" className="footer-icon">
              <i className="fab fa-pinterest"></i>
            </a>
            <a href="https://wa.me/528119000000" target="_blank" className="footer-icon">
              <i className="fab fa-whatsapp"></i>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
