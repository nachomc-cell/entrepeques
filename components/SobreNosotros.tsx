"use client";
import { useEffect, useState } from "react";
import { leerConsentimiento } from "./CookieBanner";
export default function SobreNosotros() {
  const [videoCargado, setVideoCargado] = useState(false);
  useEffect(() => {
    const sync = () => { if (leerConsentimiento() === "aceptar") setVideoCargado(true); };
    sync();
    window.addEventListener("cookie-consent-change", sync);
    return () => window.removeEventListener("cookie-consent-change", sync);
  }, []);
  return (
    <section
      id="sobre-nosotros"
      style={{
        backgroundColor: "#fdfbf9",
        padding: "80px 24px",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <h2
          style={{
            fontFamily: "'MoreSugar', cursive",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 800,
            textAlign: "center",
            marginBottom: "50px",
            color: "#6a8cb8",
          }}
        >
          Sobre nosotros
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "48px",
            alignItems: "center",
          }}
          className="sobre-grid"
        >
          <div>
            <p
              style={{
                fontFamily: "'Quicksand', sans-serif",
                fontWeight: 500,
                fontSize: "1rem",
                lineHeight: 1.9,
                color: "#222",
                marginBottom: "20px",
              }}
            >
              Somos Nacho y Carla, dos alumnos de 4º de la ESO, y con ayuda de más alumnos del cole formamos Entre Peques.
            </p>
            <p
              style={{
                fontFamily: "'Quicksand', sans-serif",
                fontWeight: 500,
                fontSize: "1rem",
                lineHeight: 1.9,
                color: "#222",
                marginBottom: "20px",
              }}
            >
              Entre Peques nace de una idea de los entrepreneurs del cole para hacer más fácil y divertida la aventura de ser padres.
            </p>
            <p
              style={{
                fontFamily: "'Quicksand', sans-serif",
                fontWeight: 500,
                fontSize: "1rem",
                lineHeight: 1.9,
                color: "#222",
              }}
            >
              Fundamos Entre Peques con la convicción de que cada
              niño merece una atención personalizada, llena de cariño y profesionalidad.
              Contamos con el apoyo y la confianza de Edelweiss School, que nos han brindado la oportunidad de lanzar nuestro proyecto.
            </p>
          </div>

           <div
            style={{
              borderRadius: "24px",
              overflow: "hidden",
              aspectRatio: "16/9",
            }}
          >
            {videoCargado ? (
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube-nocookie.com/embed/26Qx2EJ2R2o"
                title="Entre Peques"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div style={{ width: "100%", height: "100%", backgroundColor: "#6a8cb8", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "12px", padding: "16px", textAlign: "center" }}>
                <button
                  onClick={() => setVideoCargado(true)}
                  style={{ backgroundColor: "#efd57a", color: "#000", fontFamily: "'MoreSugar', cursive", fontSize: "1.2rem", padding: "12px 28px", borderRadius: "50px", border: "none", cursor: "pointer", boxShadow: "0 4px 0px #c9a800" }}
                >
                  ▶ Cargar vídeo
                </button>
                <p style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 500, fontSize: "0.8rem", color: "#fff", margin: 0 }}>
                  Al cargarlo, YouTube puede tratar datos y usar cookies. <a href="/cookies" style={{ color: "#fff" }}>Más info</a>
                </p>
              </div>
            )}
          </div>
        </div>

 
      </div>
    </section>
  );
}
