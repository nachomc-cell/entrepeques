"use client";
import { useEffect, useState } from "react";

export const CONSENT_KEY = "cookie-consent";

export function leerConsentimiento(): string | null {
  try { return localStorage.getItem(CONSENT_KEY); } catch { return null; }
}

function guardar(valor: "aceptar" | "rechazar") {
  try { localStorage.setItem(CONSENT_KEY, valor); } catch {}
  window.dispatchEvent(new Event("cookie-consent-change"));
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(leerConsentimiento() === null);
    const abrir = () => setVisible(true);
    window.addEventListener("abrir-cookies", abrir);
    return () => window.removeEventListener("abrir-cookies", abrir);
  }, []);

  if (!visible) return null;

  const decidir = (v: "aceptar" | "rechazar") => { guardar(v); setVisible(false); };

  const boton = { fontFamily: "'Quicksand', sans-serif", fontWeight: 600, fontSize: "0.85rem", padding: "9px 20px", borderRadius: "8px", cursor: "pointer", flex: 1 } as const;

  return (
    <div
      role="dialog"
      aria-label="Preferencias de cookies"
      style={{ position: "fixed", left: "20px", bottom: "20px", zIndex: 1000, width: "calc(100% - 40px)", maxWidth: "400px", backgroundColor: "#fff", border: "1px solid #e8e0d8", borderRadius: "12px", padding: "20px", boxShadow: "0 10px 30px rgba(0,0,0,0.12)", fontFamily: "'Quicksand', sans-serif" }}
    >
      <p style={{ margin: "0 0 6px", fontSize: "0.95rem", fontWeight: 700, color: "#222" }}>Uso de cookies</p>
      <p style={{ margin: "0 0 16px", fontSize: "0.82rem", fontWeight: 500, color: "#555", lineHeight: 1.55 }}>
        Este sitio web utiliza cookies y tecnologías similares. Puede aceptarlas o rechazarlas. Para más información, consulte nuestra <a href="/cookies" style={{ color: "#6a8cb8", fontWeight: 600 }}>política de cookies</a>.
      </p>
      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={() => decidir("rechazar")} style={{ ...boton, backgroundColor: "#fff", color: "#333", border: "1px solid #d6cdc3" }}>Rechazar</button>
        <button onClick={() => decidir("aceptar")} style={{ ...boton, backgroundColor: "#6a8cb8", color: "#fff", border: "1px solid #6a8cb8" }}>Aceptar</button>
      </div>
    </div>
  );
}
