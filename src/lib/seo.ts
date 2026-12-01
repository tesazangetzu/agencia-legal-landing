import { site } from "@/data/site";
import type { WhatsappContext } from "@/data/types";

export function absoluteUrl(path = "/"): string {
  const base = site.url.replace(/\/+$/, "");
  if (!path || path === "/") return `${base}/`;
  const normalized = path.replace(/^\/+/, "").replace(/\/+$/, "");
  return `${base}/${normalized}`;
}

const whatsappMessages: Record<WhatsappContext, string> = {
  general: "Hola, me gustaría recibir asesoría legal con Lex&B.",
  deudas: "Hola, quisiera consultar sobre la negociación de mis deudas.",
  civil: "Hola, quisiera consultar sobre un asunto de derecho civil.",
  familia: "Hola, quisiera consultar sobre un asunto de derecho de familia.",
  penal: "Hola, quisiera consultar sobre un asunto de derecho penal.",
};

export function whatsappUrl(context: WhatsappContext = "general"): string {
  return `${site.whatsappHref}?text=${encodeURIComponent(
    whatsappMessages[context],
  )}`;
}

export function legalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: site.name,
    url: absoluteUrl("/"),
    description: site.description,
    telephone: site.whatsapp,
    email: site.email,
    areaServed: site.areaServed,
    sameAs: [],
  };
}
