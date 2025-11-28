import { Link } from "react-router-dom";
import useGlobal from "../hooks/useGlobal";

export default function Header() {
  const global = useGlobal();

  if (!global) return null;

  return (
    <header className="site-header">
      <div className="container-wide header-container">
        
        {/* Logo */}
        <Link to="/" className="site-logo">
          {global.logo ? (
            <img
              src={global.logo}
              alt="Logo"
              style={{ height: "50px", objectFit: "contain" }}
            />
          ) : (
            <h2>Mi Estudio</h2>
          )}
        </Link>

        {/* NAV */}
        <nav className="nav-menu">
          <Link to="/">Inicio</Link>
          <Link to="/about">Sobre mí</Link>
          <Link to="/portfolio">Portafolio</Link>
          <Link to="/contact">Contacto</Link>
        </nav>
      </div>
    </header>
  );
}
