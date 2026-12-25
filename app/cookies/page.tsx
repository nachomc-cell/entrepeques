import LegalLayout from "@/components/LegalLayout";

export const metadata = {
  title: "Política de cookies · Entre Peques",
  description: "Qué cookies y tecnologías similares usa la web de Entre Peques y cómo configurarlas.",
  alternates: { canonical: "/cookies" },
};

export default function Cookies() {
  return (
    <LegalLayout titulo="Política de cookies">
      <h2>1. ¿Qué son las cookies?</h2>
      <p>
        Las cookies son pequeños archivos que un sitio web puede guardar en tu dispositivo para recordar información o medir el uso del sitio.
      </p>

      <h2>2. Qué usamos en esta web</h2>
      <p>
        Esta web <strong>no utiliza cookies propias</strong> ni herramientas de publicidad. Tampoco te pedimos que inicies sesión. Solo si aceptas, activamos la analítica descrita a continuación.
      </p>

      <h2>2.1. Analítica web (Vercel Analytics)</h2>
      <p>
        Si aceptas, medimos las visitas con Vercel Analytics para saber qué páginas se consultan y mejorar la web. Según la información de Vercel, esta herramienta no utiliza cookies ni te sigue entre sitios web; recoge datos agregados de uso como la página visitada, el tipo de dispositivo o navegador y el país. Consulta su política en <a href="https://vercel.com/legal/privacy-policy" style={{ color: "#6a8cb8" }}>vercel.com/legal/privacy-policy</a>. Si rechazas, no se carga.
      </p>

      <h2>3. Contenido de terceros: vídeo de YouTube</h2>
      <p>
        En la sección «Sobre nosotros» hay un vídeo de YouTube. Para respetar tu privacidad, el vídeo <strong>solo se carga si aceptas las cookies en el aviso inicial o pulsas el botón «Cargar vídeo»</strong>. En ese caso, se carga el reproductor en su modo de privacidad mejorada (youtube-nocookie.com), pero YouTube/Google puede aun así tratar datos como tu dirección IP o guardar cookies o identificadores en tu dispositivo, según su propia política: <a href="https://policies.google.com/privacy" style={{ color: "#6a8cb8" }}>policies.google.com/privacy</a>.
      </p>

      <h2>4. Fuentes tipográficas</h2>
      <p>
        Las fuentes tipográficas se sirven desde nuestra propia web. No instalan cookies ni conectan tu navegador con servidores de terceros.
      </p>

      <h2>5. Tu elección</h2>
      <p>
        Tu elección (aceptar o rechazar) se guarda en el almacenamiento local de tu navegador, sin cookies. Puedes cambiarla cuando quieras desde «Configurar cookies» en el pie de página.
      </p>

      <h2>6. Cómo gestionar o borrar cookies</h2>
      <p>
        Puedes bloquear o eliminar cookies desde la configuración de tu navegador (Chrome, Safari, Firefox, Edge). Consulta la ayuda de tu navegador para ver los pasos.
      </p>

      <h2>7. Cambios</h2>
      <p>
        Si en el futuro añadimos otras cookies o herramientas, actualizaremos esta política y te pediremos tu consentimiento cuando sea necesario.
      </p>
    </LegalLayout>
  );
}
