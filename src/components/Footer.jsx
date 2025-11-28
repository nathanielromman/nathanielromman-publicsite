import useGlobal from "../hooks/useGlobal";

export default function Footer() {
  const global = useGlobal();

  if (!global) return null;

  return (
    <footer className="site-footer">
      <div className="container-narrow text-center">

        {global.instagram && (
          <p>
            <a
              href={global.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </p>
        )}

        {global.email && <p>{global.email}</p>}
        {global.phone && <p>{global.phone}</p>}
        {global.address && <p>{global.address}</p>}

        <p className="footer-copy">
          {global.footer_text || "© Todos los derechos reservados"}
        </p>
      </div>
    </footer>
  );
}
