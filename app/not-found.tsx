export const metadata = { title: "Página no encontrada · Entre Peques" };

export default function NotFound() {
  return (
    <main style={{ backgroundColor: "#fdfbf9", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "16px", padding: "24px", textAlign: "center" }}>
      <img src="/logo.png" alt="Entre Peques" style={{ width: "100px", height: "auto" }} />
      <h1 style={{ fontFamily: "'MoreSugar', cursive", fontWeight: 400, fontSize: "clamp(4rem, 12vw, 7rem)", color: "#efd57a", textShadow: "3px 3px 0px #c9a800", margin: 0, lineHeight: 1 }}>404</h1>
      <h2 style={{ fontFamily: "'MoreSugar', cursive", fontWeight: 400, fontSize: "clamp(1.5rem, 4vw, 2.2rem)", color: "#6a8cb8", margin: 0 }}>Vaya, esta página no existe</h2>
      <p style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 500, fontSize: "1rem", color: "#222", maxWidth: "420px", margin: 0 }}>
        Puede que el enlace esté mal o que la página se haya movido.
      </p>
      <a href="/" style={{ backgroundColor: "#96cd66", color: "#000", fontFamily: "'MoreSugar', cursive", fontSize: "1.2rem", padding: "14px 32px", borderRadius: "50px", textDecoration: "none", boxShadow: "0 4px 0px #6fa145", marginTop: "8px" }}>
        Volver al inicio
      </a>
    </main>
  );
}
