import LegalLayout from "@/components/LegalLayout";

export const metadata = {
  title: "Aviso legal · Entre Peques",
  description: "Aviso legal y condiciones de uso de la web de Entre Peques.",
  alternates: { canonical: "/aviso-legal" },
};

export default function AvisoLegal() {
  return (
    <LegalLayout titulo="Aviso legal">
      <h2>1. Datos identificativos</h2>
      <p>
        En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de que el titular de este sitio web es:
      </p>
      <ul>
        <li>Titular: Upbeat Modus SL.</li>
        <li>NIF/CIF: B98640741</li>
        <li>Domicilio: Carrer Fundador, 8, 5, 46110 Valencia</li>
        <li>Correo electrónico: entrepeques.vlc@gmail.com</li>
        <li>Teléfono / WhatsApp: +34 611 57 72 30</li>
        <li>Sitio web: www.entre-peques.com</li>
      </ul>

      <h2>2. Objeto</h2>
      <p>
        Este sitio web tiene por objeto dar a conocer los servicios de Entre Peques (servicio de babysitting y organización de cumpleaños y eventos infantiles) y facilitar el contacto con los interesados.
      </p>

      <h2>3. Condiciones de uso</h2>
      <p>
        El acceso y uso de este sitio web atribuye la condición de usuario e implica la aceptación de este aviso legal. El usuario se compromete a hacer un uso adecuado de los contenidos y a no emplearlos para actividades ilícitas o contrarias a la buena fe.
      </p>

      <h2>4. Propiedad intelectual e industrial</h2>
      <p>
        Los textos, imágenes, logotipos, diseños y demás contenidos de este sitio web son titularidad de Entre Peques o se utilizan con la debida autorización. Queda prohibida su reproducción, distribución o transformación sin autorización expresa del titular.
      </p>

      <h2>5. Responsabilidad</h2>
      <p>
        El titular procura que la información sea correcta y actual, pero no garantiza la ausencia de errores ni la disponibilidad continua del sitio. Los packs de cumpleaños mostrados son orientativos; el presupuesto se personaliza en cada caso. El sitio puede contener enlaces a webs de terceros (por ejemplo, Instagram, YouTube, WhatsApp o Google Forms) sobre cuyo contenido el titular no tiene control.
      </p>

      <h2>6. Protección de datos y cookies</h2>
      <p>
        El tratamiento de datos personales se describe en la <a href="/privacidad" style={{ color: "#6a8cb8" }}>Política de privacidad</a> y el uso de cookies en la <a href="/cookies" style={{ color: "#6a8cb8" }}>Política de cookies</a>.
      </p>

      <h2>7. Legislación aplicable</h2>
      <p>
        Este aviso legal se rige por la legislación española. Para cualquier controversia, las partes se someterán a los juzgados y tribunales que correspondan conforme a la normativa aplicable.
      </p>
    </LegalLayout>
  );
}
