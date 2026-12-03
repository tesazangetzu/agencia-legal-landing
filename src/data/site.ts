export const site = {
  name: "Lex&B",
  descriptor: "Estudio Jurídico",
  tagline: "Claridad y estrategia para resolver tus desafíos legales",
  description:
    "Estudio jurídico en Perú. Asesoría en negociación de deudas, derecho civil, familia y penal, con atención personalizada y remota.",
  url: "https://lexb.example", // PLACEHOLDER — reemplazar antes de producción
  locale: "es_PE",
  email: "lexb331@gmail.com",
  whatsapp: "+51 968 366 603",
  whatsappHref: "https://wa.me/51968366603",
  modality: "Atención remota",
  social: {
    facebook: { name: "Lex&B", url: null }, // URL pendiente — no renderizar enlace roto
  },
  logo: {
    src: "/images/logo-without-bg.png",
    width: 500,
    height: 190,
    alt: "Lex&B — Estudio Jurídico",
  },
  insignia:{
    src: "/images/logo-insignia-without-bg.png",
    width: 262,
    height: 244,
    alt: "Lex&B — Estudio Jurídico",
  },
  ogImage: "/og-image.png",
  ogTitle: "Lex&B | Estudio Jurídico",
  ogDescription: "Soluciones legales. Estrategias que generan confianza.",
  areaServed: "PE",
  themeColor: "#171717",
} as const;

export const navigation = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Contacto", href: "#contacto" },
] as const;
