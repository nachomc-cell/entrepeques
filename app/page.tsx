import type { Metadata } from "next";
import { preload } from "react-dom";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Servicios from "@/components/Servicios";
import SobreNosotros from "@/components/SobreNosotros";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";
import { DESCRIPCION, SITIO } from "@/lib/sitio";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Ficha del negocio para buscadores (schema.org). No se ve en la página.
const valencia = { "@type": "City", name: "Valencia" };
const servicio = (name: string) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name, areaServed: valencia },
});
const ficha = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${SITIO}/#web`, name: "Entre Peques", url: `${SITIO}/`, inLanguage: "es", publisher: { "@id": `${SITIO}/#negocio` } },
    {
      "@type": "Organization",
      "@id": `${SITIO}/#negocio`,
      name: "Entre Peques",
      url: `${SITIO}/`,
      logo: `${SITIO}/logo.png`,
      description: DESCRIPCION,
      email: "entrepeques.vlc@gmail.com",
      areaServed: valencia,
      sameAs: ["https://www.instagram.com/entrepeques.vlc"],
      makesOffer: [servicio("Babysitting"), servicio("Organización de cumpleaños infantiles")],
    },
  ],
};

export default function Home() {
  preload("/foto_inicio.webp", { as: "image", fetchPriority: "high" });
  preload("/fonts/MoreSugar-Regular.ttf", { as: "font", type: "font/ttf", crossOrigin: "anonymous" });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ficha).replace(/</g, "\\u003c") }} />
      <Navbar />
      <main>
        <Hero />
        <Servicios />
        <SobreNosotros />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}
