import CookieSettingsLink from "./CookieSettingsLink";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#fff3e0",
        padding: "32px 24px",
        textAlign: "center",
        borderTop: "1px solid #f0e4c8",
      }}
    >
      <p
        style={{
          fontFamily: "'Quicksand', sans-serif",
          fontWeight: 500,
          fontSize: "0.9rem",
          color: "#666",
        }}
      >
        © {new Date().getFullYear()} Entre Peques · Todos los derechos reservados · <a href="/aviso-legal" style={{ color: "#6a8cb8", textDecoration: "none" }}>Aviso legal</a> · <a href="/privacidad" style={{ color: "#6a8cb8", textDecoration: "none" }}>Privacidad</a> · <a href="/cookies" style={{ color: "#6a8cb8", textDecoration: "none" }}>Cookies</a> · <CookieSettingsLink /> · <a href="https://interno.entre-peques.com" rel="nofollow" style={{ color: "#6a8cb8", textDecoration: "none" }}>Acceso interno</a>
      </p>
    </footer>
  );
}
