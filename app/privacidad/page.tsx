import LegalLayout from "@/components/LegalLayout";

export const metadata = {
  title: "Política de privacidad · Entre Peques",
  description: "Cómo trata Entre Peques los datos personales de las familias que nos contactan.",
  alternates: { canonical: "/privacidad" },
};

export default function Privacidad() {
  return (
    <LegalLayout titulo="Política de privacidad">
      <h2>1. Responsable del tratamiento</h2>
      <ul>
        <li>Responsable: Upbeat Modus SL.</li>
        <li>NIF/CIF: B98640741</li>
        <li>Domicilio: Carrer Fundador, 8, 5, 46110 Valencia</li>
        <li>Correo electrónico de contacto: correo@entre-peques.com</li>
      </ul>

      <h2>2. Datos que recogemos</h2>
      <p>
        Esta web no tiene formularios propios ni almacena datos de los visitantes. Si quieres solicitar un presupuesto, el botón «Solicitar presupuesto» te lleva a un formulario de Google Forms, donde nos facilitas voluntariamente tu nombre y teléfono, el nombre, el curso y la edad de tus hijos/as, los detalles de la fiesta y, si nos lo indicas, sus alergias o intolerancias. También puedes escribirnos por correo electrónico, WhatsApp o Instagram, en cuyo caso tratamos los datos que nos envíes por esos canales (por ejemplo, tu nombre, tu número de teléfono y el contenido del mensaje). Si más adelante contratas un servicio, podremos tratar datos adicionales necesarios para prestarlo (por ejemplo, dirección y datos del evento).
      </p>

      <h2>3. Finalidad y base jurídica</h2>
      <ul>
        <li>Atender tu solicitud de información o presupuesto. Base jurídica: tu consentimiento y la aplicación de medidas precontractuales a petición tuya (art. 6.1.a y 6.1.b RGPD).</li>
        <li>Gestionar y prestar el servicio contratado y su facturación. Base jurídica: ejecución del contrato y obligaciones legales (art. 6.1.b y 6.1.c RGPD).</li>
        <li>Tener en cuenta las alergias o intolerancias de los niños/as al preparar la merienda y las actividades. Son datos de salud: solo los tratamos con tu consentimiento expreso, que das al marcar la casilla del formulario y puedes retirar cuando quieras (art. 9.2.a RGPD).</li>
      </ul>
      <p>No tomamos decisiones automatizadas ni elaboramos perfiles con tus datos.</p>

      <h2>3.1. Analítica web</h2>
      <p>
        Si aceptas el banner de cookies, utilizamos Vercel Analytics para obtener estadísticas de uso de la web. Base jurídica: tu consentimiento (art. 6.1.a RGPD), que puedes retirar en cualquier momento desde «Configurar cookies» en el pie de página.
      </p>

      <h2>4. Conservación</h2>
      <p>
        Conservaremos tus datos mientras sea necesario para atender tu solicitud y, después, durante los plazos legales aplicables. Los datos de solicitudes que no lleguen a ser un servicio se eliminan automáticamente en un plazo máximo de 6 meses.
      </p>

      <h2>5. Destinatarios y encargados del tratamiento</h2>
      <p>No cedemos tus datos a terceros salvo obligación legal. Para prestar el servicio utilizamos proveedores que actúan como encargados del tratamiento:</p>
      <ul>
        <li>Google (Google Forms, donde se recogen y almacenan las respuestas del formulario, y Gmail, donde recibimos los avisos internos de solicitudes y correos nuevos; esos avisos no incluyen los datos de los niños/as).</li>
        <li>Resend (envío y recepción de nuestros correos electrónicos).</li>
        <li>Supabase (base de datos donde guardamos las solicitudes, los correos y los datos de los servicios).</li>
        <li>Vercel (alojamiento de la web y, solo si aceptas, analítica de visitas).</li>
        <li>Meta (WhatsApp e Instagram), si decides contactar por esos canales.</li>
      </ul>
      <p>
        Alguno de estos proveedores puede tratar datos fuera del Espacio Económico Europeo con las garantías previstas en el RGPD (como cláusulas contractuales tipo).
      </p>

      <h2>6. Tus derechos</h2>
      <p>
        Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a correo@entre-peques.com, indicando el derecho que quieres ejercer. También puedes presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).
      </p>

      <h2>7. Menores</h2>
      <p>
        Este sitio se dirige a madres, padres y tutores. Para preparar un servicio te pedimos algunos datos de tus hijos/as (nombre, curso y edad y, si las hay, alergias o intolerancias). Solo puede facilitarlos su madre, padre o tutor legal. Los usa únicamente el equipo de Entre Peques para preparar y prestar el servicio, no se publican y se eliminan en los plazos del apartado 4. Solo publicamos fotos o vídeos en los que aparezcan niños/as si su madre, padre o tutor lo ha autorizado por escrito.
      </p>

      <h2>8. Cookies</h2>
      <p>
        Consulta la <a href="/cookies" style={{ color: "#6a8cb8" }}>Política de cookies</a>.
      </p>
    </LegalLayout>
  );
}
