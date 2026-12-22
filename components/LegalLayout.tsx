export default function LegalLayout({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <main style={{ backgroundColor: "#fdfbf9", minHeight: "100vh", padding: "60px 24px" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", fontFamily: "'Quicksand', sans-serif", fontWeight: 500, lineHeight: 1.8, color: "#222" }}>
        <a href="/" style={{ color: "#6a8cb8", textDecoration: "none", fontWeight: 700 }}>← Volver a Entre Peques</a>
        <h1 style={{ fontFamily: "'MoreSugar', cursive", fontWeight: 400, fontSize: "clamp(2rem, 4vw, 2.8rem)", color: "#6a8cb8", margin: "24px 0 32px" }}>{titulo}</h1>
        {children}
        <p style={{ marginTop: "40px", fontSize: "0.85rem", color: "#888" }}>Última actualización: diciembre de 2026</p>
      </div>
    </main>
  );
}
