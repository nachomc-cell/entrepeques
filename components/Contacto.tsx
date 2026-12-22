const tarjeta = {
  backgroundColor: "#fff",
  border: "2px solid #f0e8e0",
  borderRadius: "16px",
  padding: "20px 16px",
  textAlign: "center",
  textDecoration: "none",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "4px",
  boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
} as const;

const etiqueta = {
  fontFamily: "'Quicksand', sans-serif",
  fontWeight: 600,
  fontSize: "0.8rem",
  color: "#888",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
} as const;

const valor = {
  fontFamily: "'Quicksand', sans-serif",
  fontWeight: 700,
  fontSize: "1rem",
  color: "#6a8cb8",
  wordBreak: "break-all",
} as const;

export default function Contacto() {
  return (
    <section
      id="contacto"
      style={{
        backgroundColor: "#fdfbf9",
        padding: "80px 24px 60px",
      }}
    >
      <div style={{ maxWidth: "640px", margin: "0 auto", textAlign: "center" }}>
        <h2
          style={{
            fontFamily: "'MoreSugar', cursive",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 400,
            marginBottom: "16px",
            color: "#6a8cb8",
          }}
        >
          Contacto
        </h2>

        <p style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 500, fontSize: "1rem", lineHeight: 1.7, color: "#444", margin: "0 auto 28px", maxWidth: "480px" }}>
          Cuéntanos qué necesitas y te responderemos con un presupuesto personalizado, sin compromiso.
        </p>

        {/* Botón al formulario de Google */}
        <a
          href="https://forms.gle/kKab38ijZJDmqUXt7"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            backgroundColor: "#efd57a",
            color: "#000",
            fontFamily: "'MoreSugar', cursive",
            fontSize: "1.2rem",
            fontWeight: 400,
            padding: "16px 40px",
            borderRadius: "50px",
            textDecoration: "none",
            display: "inline-block",
            boxShadow: "0 4px 0px #c9a800",
          }}
        >
          Solicitar presupuesto
        </a>
        <p style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 500, fontSize: "0.8rem", color: "#666", margin: "14px 0 44px" }}>
          Al rellenar el formulario aceptas nuestra <a href="/privacidad" style={{ color: "#6a8cb8" }}>política de privacidad</a>.
        </p>

        {/* Otras vías de contacto */}
        <p style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 600, fontSize: "0.95rem", color: "#444", marginBottom: "16px" }}>
          También puedes escribirnos:
        </p>
        <div className="contact-cards" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          <a
            href="mailto:entrepeques.vlc@gmail.com?subject=Solicitud%20de%20presupuesto"
            style={tarjeta}
          >
            <span style={etiqueta}>Correo</span>
            <span style={valor}>entrepeques.vlc@gmail.com</span>
          </a>
          <a
            href="https://www.instagram.com/entrepeques.vlc"
            target="_blank"
            rel="noopener noreferrer"
            style={tarjeta}
          >
            <span style={etiqueta}>Instagram</span>
            <span style={valor}>@entrepeques.vlc</span>
          </a>
        </div>
      </div>
    </section>
  );
}
