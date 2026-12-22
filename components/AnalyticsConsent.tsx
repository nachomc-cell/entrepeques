"use client";
import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/next";
import { leerConsentimiento } from "./CookieBanner";

export default function AnalyticsConsent() {
  const [activo, setActivo] = useState(false);

  useEffect(() => {
    const sync = () => setActivo(leerConsentimiento() === "aceptar");
    sync();
    window.addEventListener("cookie-consent-change", sync);
    return () => window.removeEventListener("cookie-consent-change", sync);
  }, []);

  return activo ? <Analytics /> : null;
}
