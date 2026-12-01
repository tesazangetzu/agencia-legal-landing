# Estructura del proyecto — Lex&B

> **Referencias:** ADR-001 (stack), ADR-002 (landing estática), ADR-003 (estilos), ADR-006 (identidad Lex&B), ADR-007 (logo definitivo y favicons)
> **Última actualización:** 2026-12-01

Este documento define el árbol de carpetas **objetivo** del proyecto y la responsabilidad de cada directorio. El código en `src/` ya corresponde a la identidad **Lex&B** y sigue la estructura y componentes descritos aquí sin romper el stack ni la configuración.

## Árbol objetivo

```
agencia-legal-landing/
├── .docs/                          # Documentación vinculante (propiedad del Architect)
│   ├── PROJECT.md
│   ├── architecture/
│   │   ├── structure.md
│   │   ├── styling.md
│   │   ├── seo-and-performance.md
│   │   └── deployment.md
│   ├── decisions/
│   │   ├── ADR-001-stack-astro-y-tailwind.md
│   │   ├── ADR-002-landing-estatico-y-formulario-maqueta.md
│   │   ├── ADR-003-estrategia-de-estilos-y-tokens.md
│   │   ├── ADR-004-despliegue-en-vercel.md
│   │   ├── ADR-005-identidad-visual.md          # SUPERSEDIDO por ADR-006 (no borrar)
│   │   └── ADR-006-identidad-visual-lexb.md
│   ├── requirements/
│   │   └── mvp-scope.md
│   └── changelog/
│       └── 2026.md
├── .opencode/                      # Agentes, plugin de graphify y config de opencode
│   ├── agents/
│   │   ├── Architect-agent.md
│   │   ├── Auditor-agent.md
│   │   ├── Executor-agent.md
│   │   ├── Orchestrator-agent.md
│   │   └── Planner-agent.md
│   ├── plugins/
│   │   └── graphify.js
│   ├── opencode.json
│   └── .gitignore
├── public/
│   ├── favicon.ico                 # Multi-resolución 16x16 + 32x32
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── apple-touch-icon.png        # 180×180
│   ├── android-chrome-192x192.png
│   ├── android-chrome-512x512.png
│   ├── site.webmanifest            # Manifest PWA (nombre, colores y start_url completos)
│   ├── og-image.png                # 1200×630, identidad Lex&B
│   ├── robots.txt                  # Allow / + referencia al sitemap (dominio placeholder)
│   ├── fonts/                      # Fuentes self-hosted (woff2)
│   │   ├── cormorant-garamond-latin-600.woff2
│   │   ├── cormorant-garamond-latin-700.woff2
│   │   └── inter-latin-variable.woff2
│   └── images/
│       ├── logo-without-bg.png     # Logo real definitivo, 624×245, PNG con transparencia
│       ├── logo.png                # Mismo logo con fondo (usos alternativos)
│       ├── hero-arquitectura.webp  # Hero: arquitectura/corporativo, iluminación cinematográfica
│       ├── presentacion.webp       # Presentación: apoyo editorial
│       └── deudas.webp             # Sección destacada: concepto/imagen sobria
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.astro        # Navbar Lex&B (sticky, menú móvil)
│   │   │   ├── Footer.astro        # Footer oscuro
│   │   │   ├── SkipLink.astro
│   │   │   └── WhatsAppFloat.astro # Botón flotante de WhatsApp
│   │   ├── sections/
│   │   │   ├── Hero.astro          # B
│   │   │   ├── About.astro         # C — Presentación
│   │   │   ├── FeaturedService.astro # D — Negociación de deudas
│   │   │   ├── PracticeAreas.astro # E — Civil / Familia / Penal
│   │   │   ├── Differentiators.astro # F — Por qué Lex&B
│   │   │   ├── Methodology.astro   # G — Metodología
│   │   │   ├── FinalCta.astro      # H — CTA final
│   │   │   └── Contact.astro       # I — Contacto (incluye formulario)
│   │   └── ui/
│   │       ├── Button.astro
│   │       ├── SectionHeading.astro
│   │       ├── Container.astro
│   │       ├── Card.astro
│   │       ├── Badge.astro          # Etiquetas (ESTUDIO JURÍDICO, ÁREA DESTACADA)
│   │       ├── Icon.astro           # Iconos Lucide inline
│   │       └── ContactForm.astro    # Formulario maqueta reutilizable
│   ├── data/
│   │   ├── site.ts                 # Marca, contacto, navegación, SEO base
│   │   ├── areas.ts                # Civil, Familia, Penal + servicios
│   │   ├── debt.ts                 # Servicio destacado de negociación de deudas
│   │   ├── differentiators.ts      # Diversidad, Estrategia, Confianza
│   │   ├── methodology.ts          # 4 pasos
│   │   └── types.ts                # Tipos compartidos (Area, Step, etc.)
│   ├── layouts/
│   │   └── BaseLayout.astro        # html/head/body, metadatos, header/footer
│   ├── lib/
│   │   ├── seo.ts                  # Metadatos, JSON-LD, WhatsApp links
│   │   └── cn.ts                   # Utilidad de clases (opcional, sin dependencias)
│   ├── pages/
│   │   ├── index.astro
│   │   ├── aviso-legal.astro       # Provisional, marcado como pendiente de validación
│   │   ├── privacidad.astro        # Provisional, marcado como pendiente de validación
│   │   └── 404.astro
│   ├── styles/
│   │   └── global.css              # @import "tailwindcss" + @theme + base
│   └── env.d.ts
├── astro.config.mjs
├── tsconfig.json
├── package.json
├── package-lock.json
├── .env.example                    # Solo variables públicas de build (URL del sitio)
├── AGENTS.md
└── .gitignore
```

## Correspondencia con la estructura actual (a migrar)

| Actual (Lex Aurea) | Acción Lex&B | Destino |
|--------------------|--------------|---------|
| `sections/Hero.astro` | Reemplazar contenido y estilo | `sections/Hero.astro` |
| `sections/Services.astro` | Reemplazar | `sections/PracticeAreas.astro` |
| `sections/Team.astro` | **Retirar** (fuera de brief) | — |
| `sections/Process.astro` | Reemplazar por metodología | `sections/Methodology.astro` |
| `sections/Testimonials.astro` | **Retirar** (fuera de brief) | — |
| `sections/Faq.astro` | **Retirar** (fuera de brief) | — |
| `sections/ContactForm.astro` | Mover a UI + adaptar | `ui/ContactForm.astro` |
| `sections/Contact.astro` | Reemplazar | `sections/Contact.astro` |
| — | **Crear** presentación | `sections/About.astro` |
| — | **Crear** servicio destacado | `sections/FeaturedService.astro` |
| — | **Crear** diferencial | `sections/Differentiators.astro` |
| — | **Crear** CTA final | `sections/FinalCta.astro` |
| — | **Crear** botón flotante | `layout/WhatsAppFloat.astro` |
| `data/team.ts`, `data/testimonials.ts`, `data/faq.ts` | **Retirar** | — |
| `data/services.ts` | Reemplazar | `data/areas.ts` + `data/debt.ts` |
| `data/process.ts` | Reemplazar | `data/methodology.ts` |

> La retirada de secciones y datos debe hacerse en el commit de migración del Executor, verificando que `index.astro` no las importe. No se exige conservarlas.

## Responsabilidad de cada directorio

| Ruta | Responsabilidad | Reglas |
|------|-----------------|--------|
| `.docs/` | Fuente de verdad técnica. | Solo el Architect escribe. Todo cambio se registra en `changelog/`. |
| `.opencode/` | Infraestructura de agentes. | Copia verbatim desde trimflow; no se edita salvo decisión explícita. |
| `public/` | Assets servidos tal cual, sin procesamiento. | Nombres en kebab-case; imágenes en WebP/AVIF (salvo logo y favicons, que usan PNG/ICO); nada de JS. |
| `public/fonts/` | Fuentes woff2 para `@font-face`. | Solo pesos usados; `font-display: swap`; subset latin. |
| `src/components/layout/` | Piezas persistentes: header, footer, skip link, WhatsApp flotante. | Sin lógica de negocio; reciben datos por props. |
| `src/components/sections/` | Una sección A–J por archivo. | Composición de UI + datos importados de `src/data/`. |
| `src/components/ui/` | Primitivas visuales reutilizables. | Sin contenido de negocio; props tipadas y variantes acotadas. |
| `src/data/` | Contenido tipado y configuración editable. | Única fuente de textos de sección y datos de marca. Sin JSX/HTML. |
| `src/layouts/` | Shell HTML y `<head>`. | Importa `global.css` una sola vez; inyecta SEO. |
| `src/lib/` | Utilidades puras (SEO, clases, WhatsApp). | Sin efectos secundarios al importar. |
| `src/pages/` | Rutas del sitio. | Enrutamiento por archivos de Astro. `index.astro` compone secciones. |
| `src/styles/` | Tokens y estilos globales. | CSS-first; prohibido `tailwind.config.js`. |

## Lo que NO debe existir en el MVP

- `src/pages/api/` ni endpoints serverless propios.
- `src/content/` (Content Collections) mientras no haya blog o recursos.
- `src/stores/`, `src/context/` o estado global.
- `src/middleware.ts`.
- `vercel.json` con funciones o rewrites de servidor.
- Adaptadores de Astro (`@astrojs/vercel`, Node, etc.). La salida es estática.
- Frameworks de islas y sus integraciones.
- `postcss.config.*` ni `tailwind.config.*`.
- Componentes de equipo, testimonios o FAQ (fuera del brief Lex&B).

Si una necesidad futura requiere cualquiera de estos elementos, primero se crea un ADR y se actualiza este documento.

## Convenciones de nombrado

| Elemento | Convención | Ejemplo |
|----------|-----------|---------|
| Componentes Astro | PascalCase | `FeaturedService.astro` |
| Archivos de datos y utilidades | camelCase | `site.ts`, `seo.ts`, `areas.ts` |
| Rutas | kebab-case | `/aviso-legal` |
| Tokens CSS | kebab-case con prefijo semántico | `--color-carbon`, `--color-gold-ink` |
| Clases utilitarias personalizadas | Solo si no existe utilidad Tailwind | `.prose-legal` (excepcional) |
| Imágenes | kebab-case descriptivo | `hero-arquitectura.webp` |

## Alias de importación

`tsconfig.json` define `@/*` → `src/*`. Todas las importaciones internas usan el alias:

```ts
import { site } from "@/data/site";
import BaseLayout from "@/layouts/BaseLayout.astro";
```

No se usan rutas relativas con `../../` fuera del propio directorio del componente.

## Modelo de composición

```
index.astro
└── BaseLayout.astro
    ├── Header.astro
    ├── <main>
    │   ├── Hero.astro               # B
    │   ├── About.astro              # C
    │   ├── FeaturedService.astro    # D
    │   ├── PracticeAreas.astro      # E
    │   ├── Differentiators.astro    # F
    │   ├── Methodology.astro        # G
    │   ├── FinalCta.astro           # H
    │   └── Contact.astro            # I
    ├── Footer.astro                 # J
    └── WhatsAppFloat.astro          # global, fijo
```

- `index.astro` solo importa secciones y las ordena. No contiene markup de sección.
- `BaseLayout.astro` recibe `title`, `description`, `ogImage` y `canonical` por props con valores por defecto desde `site.ts`.
- Cada sección importa sus datos directamente de `src/data/`. No se pasa contenido por props entre secciones.
- Los componentes de `ui/` no importan `src/data/` (salvo tipos).
- Los anclajes de navegación usan `id` estables: `#inicio` (Hero), `#nosotros` (About), `#servicios` (FeaturedService, que abre el bloque de servicios y precede a PracticeAreas) y `#contacto` (Contact).

## Datos tipados

`src/data/site.ts` es el **único punto de reemplazo de marca y contacto**:

```ts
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
  ogImage: "/og-image.png",
} as const;

export const navigation = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Contacto", href: "#contacto" },
] as const;
```

- **No** existen en `site.ts` dirección, RUC, razón social ni horarios: no están confirmados y no deben inventarse.
- Los enlaces de WhatsApp se construyen en `src/lib/seo.ts` o en un helper con mensajes iniciales contextuales:

| Contexto | Mensaje inicial (ejemplo de parámetro `text`) |
|----------|-----------------------------------------------|
| Consulta general | "Hola, me gustaría recibir asesoría legal con Lex&B." |
| Negociación de deudas | "Hola, quisiera consultar sobre la negociación de mis deudas." |
| Derecho civil | "Hola, quisiera consultar sobre un asunto de derecho civil." |
| Derecho de familia | "Hola, quisiera consultar sobre un asunto de derecho de familia." |
| Derecho penal | "Hola, quisiera consultar sobre un asunto de derecho penal." |

- `src/data/areas.ts` exporta `Area[]` (Civil, Familia, Penal) con `title`, `description`, `services[]`, `icon`, `href`.
- `src/data/debt.ts` exporta el servicio destacado con `title`, `description`, `services[]`, `note`, `cta`.
- `src/data/differentiators.ts` exporta los tres pilares (`title`, `description`, `icon`/`number`).
- `src/data/methodology.ts` exporta `Step[]` (`number`, `title`, `description`).
- Los tipos compartidos viven en `src/data/types.ts`.

## Rutas legales provisionales

- `/aviso-legal` y `/privacidad` se conservan adaptadas a Lex&B.
- Ambas deben mostrar un aviso visible de que el texto es **provisional y requiere validación legal**, y no deben afirmar que el formulario envía o almacena datos.
- `/404` se mantiene, adaptada a la marca.
- No se inventan titular, domicilio, RUC ni jurisdicción: se usan placeholders explícitos o se omite la información.

## Assets

- Imágenes de apoyo (sin fotos reales): arquitectura corporativa moderna, interiores elegantes, detalles de oficina, texturas sobrias, tonalidades oscuras/cálidas/neutras.
- Prohibido stock evidente con balanza, martillo o columnas griegas.
- Si no hay imágenes adecuadas, se crean composiciones abstractas con CSS y formas geométricas; no se bloquea la entrega por falta de fotografía.
- Formatos: AVIF preferido, WebP de fallback. Todas con `width`/`height` o `aspect-ratio`, `alt` descriptivo (o `alt=""` si son decorativas).
- Iconografía: Lucide (o equivalente) inline como SVG; sin fuente de iconos ni librería pesada.
- Logo: **logo real definitivo del cliente** en `/images/logo-without-bg.png` (PNG 624×245 con transparencia; monograma + wordmark «Lex&B» + descriptor «ESTUDIO JURÍDICO»). Se usa en header y footer con `width`/`height` o `aspect-ratio` explícitos para preservar la proporción (≈2.55:1) y evitar CLS; `alt="Lex&B — Estudio Jurídico"`. `/images/logo.png` es la misma pieza con fondo, para usos donde la transparencia no funcione. Fallback si la imagen no carga: mostrar el wordmark textual «Lex&B» desde `site.name` (sin inventar un SVG nuevo). Reemplazable desde `public/images/` sin tocar el layout (ver ADR-007).

## Reglas de renderizado

- Todo el sitio se genera en build time. No hay fetching en cliente.
- Las secciones son server-rendered por Astro; no requieren directivas `client:*`.
- La interactividad permitida es mínima: enlaces ancla, toggle del menú móvil, cambio de estado del header al hacer scroll y aparición progresiva. Cualquier JS adicional debe caber en el presupuesto de `seo-and-performance.md`.
- Las imágenes usan `<Image>` de Astro cuando se importen desde `src/assets/`; si viven en `public/`, se sirven con `width`/`height` explícitos y `loading="lazy"` salvo el hero.
