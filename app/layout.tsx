import type { Metadata } from "next";
import "./globals.css";
import CookieBanner from "@/components/CookieBanner";
import AnalyticsConsent from "@/components/AnalyticsConsent";
import { DESCRIPCION, SITIO, TITULO } from "@/lib/sitio";

export const metadata: Metadata = {
  metadataBase: new URL(SITIO),
  title: TITULO,
  description: DESCRIPCION,
  openGraph: { type: "website", locale: "es_ES", siteName: "Entre Peques" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        {children}
        <CookieBanner />
        <AnalyticsConsent />
      </body>
    </html>
  );
}
