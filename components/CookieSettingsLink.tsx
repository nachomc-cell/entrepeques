"use client";
export default function CookieSettingsLink() {
  return (
    <button
      onClick={() => window.dispatchEvent(new Event("abrir-cookies"))}
      style={{ background: "none", border: "none", padding: 0, cursor: "pointer", color: "#6a8cb8", font: "inherit" }}
    >
      Configurar cookies
    </button>
  );
}
