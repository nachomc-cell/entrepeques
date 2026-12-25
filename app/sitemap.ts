import type { MetadataRoute } from "next";
import { SITIO } from "@/lib/sitio";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/aviso-legal", "/privacidad", "/cookies"].map((ruta) => ({ url: SITIO + ruta }));
}
