import LegalLayout from "@/components/LegalLayout";

export const metadata = { title: "Política de privacidad · Entre Peques" };

export default function Privacidad() {
  return (
    <LegalLayout titulo="Política de privacidad">
      <h2>1. Responsable del tratamiento</h2>
      <ul>
        <li>Responsable: Upbeat Modus SL.</li>
        <li>NIF/CIF: B98640741</li>
        <li>Domicilio: Carrer Fundador, 8, 5, 46110 Valencia</li>
        <li>Correo electrónico de contacto: entrepeques.vlc@gmail.com</li>
      </ul>

      <h2>2. Datos que recogemos</h2>
      <p>A través del formulario de contacto recogemos los datos que nos facilitas voluntariamente:</p>
      <ul>
        <li>Nombre</li>
        <li>Servicio de interés y pack de referencia</li>
        <li>Fecha del evento (opcional)</li>
        <li>Mensaje (opcional)</li>
      </ul>
      <p>
        Si te pones en contacto por WhatsApp, el mensaje se genera con esos mismos datos y se envía a través de WhatsApp, que tiene su propia política de privacidad. Si más adelante contratas un servicio, podremos tratar datos adicionales necesarios para prestarlo (por ejemplo, teléfono, email, dirección y datos del evento).
      </p>

      <h2>3. Finalidad y base jurídica</h2>
      <ul>
        <li>Atender tu solicitud de información o presupuesto. Base jurídica: tu consentimiento y la aplicación de medidas precontractuales a petición tuya (art. 6.1.a y 6.1.b RGPD).</li>
        <li>Gestionar y prestar el servicio contratado y su facturación. Base jurídica: ejecución del contrato y obligaciones legales (art. 6.1.b y 6.1.c RGPD).</li>
      </ul>
      <p>No tomamos decisiones automatizadas ni elaboramos perfiles con tus datos.</p>

      <h2>3.1. Analítica web</h2>
      <p>
        Si aceptas el banner de cookies, utilizamos Vercel Analytics para obtener estadísticas de uso de la web. Base jurídica: tu consentimiento (art. 6.1.a RGPD), que puedes retirar en cualquier momento desde «Configurar cookies» en el pie de página.
      </p>

      <h2>4. Conservación</h2>
      <p>
        Conservaremos tus datos mientras sea necesario para atender tu solicitud y, después, durante los plazos legales aplicables. Los datos de solicitudes que no lleguen a ser un servicio se eliminarán en un plazo máximo de 6 meses.
      </p>

      <h2>5. Destinatarios y encargados del tratamiento</h2>
      <p>No cedemos tus datos a terceros salvo obligación legal. Para prestar el servicio utilizamos proveedores que actúan como encargados del tratamiento:</p>
      <ul>
        <li>Supabase (base de datos y alojamiento de los datos).</li>
        <li>Vercel (alojamiento de la web y, solo si aceptas, analítica de visitas).</li>
        <li>Meta/WhatsApp, si decides contactar por WhatsApp.</li>
      </ul>
      <p>
        Alguno de estos proveedores puede tratar datos fuera del Espacio Económico Europeo con las garantías previstas en el RGPD (como cláusulas contractuales tipo). [COMPLETAR/VERIFICAR: región en la que está alojado tu proyecto de Supabase].
      </p>

      <h2>6. Tus derechos</h2>
      <p>
        Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a [COMPLETAR: email], indicando el derecho que quieres ejercer. También puedes presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).
      </p>

      <h2>7. Menores</h2>
      <p>
        Este sitio se dirige a madres, padres y tutores. No recogemos intencionadamente datos de menores a través de la web; los datos relativos a niños que se faciliten para prestar un servicio los aporta su representante legal.
      </p>

      <h2>8. Cookies</h2>
      <p>
        Consulta la <a href="/cookies" style={{ color: "#6a8cb8" }}>Política de cookies</a>.
      </p>
    </LegalLayout>
  );
}
