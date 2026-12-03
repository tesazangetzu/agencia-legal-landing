# Plan técnico — Logo definitivo Lex&B, favicons y metadatos Open Graph/Twitter

- **Fecha:** 2026-12-01
- **Agente:** Planner
- **Estado de .docs:** objetivo cubierto por ADR-007 (ACEPTADO). Sin conflicto arquitectónico.
- **Rama de trabajo:** `develop` (verificada).

---

## Objetivo

Sustituir el wordmark textual por el logotipo real `public/images/logo-without-bg.png` (PNG 624×245 con transparencia) en header, footer y placeholders decorativos; alinear `<head>`, `site.webmanifest` y metadatos con el set real de favicons; y completar los metadatos Open Graph/Twitter con copy dedicado, sin alterar la identidad, el layout, el SEO on-page ni los bytes del OG image.

---

## Referencias en .docs

- **PROJECT.md**
  - Marca Lex&B / Estudio Jurídico y punto único de configuración `src/data/site.ts` (línea 9).
  - Secciones A (Navbar) y J (Footer) con logo real (líneas 73, 82).
  - Identidad visual y calidad: marca reemplazable, identidad coherente con ADR-006 (líneas 139–157, 219–220).
- **decisions/ADR-007-logo-definitivo-y-favicons.md**
  - Decisión vinculante: PNG real, `width`/`height` o `aspect-ratio`, `alt="Lex&B — Estudio Jurídico"`, sin CLS, sin redibujar SVG; `favicon.svg` no existe y no debe referenciarse; `site.webmanifest` con nombre pendiente; `og-image.png` se mantiene (líneas 12–25).
- **decisions/ADR-006-identidad-visual-lexb.md**
  - Enmienda 2026-12-01 que remite a ADR-007; la paleta, tipografía y estructura no cambian (línea 28).
- **architecture/structure.md**
  - `site.ts` como único punto de reemplazo de marca (líneas 217–244).
  - Assets y regla de logo real, proporción ≈2.55:1, fallback textual y uso de `logo.png` solo como alternativa (líneas 270–277).
  - Renderizado de imágenes de `public/` con dimensiones explícitas y `loading="lazy"` salvo hero (línea 284).
- **architecture/seo-and-performance.md**
  - Set exacto de `<link rel="icon">`, manifest y prohibición de `favicon.svg` (líneas 76–90).
  - `<head>` obligatorio: OG/Twitter, `og:image` absoluto, dimensiones 1200×630 y `twitter:card` (líneas 44–74).
  - `theme-color` `#171717` (línea 73) y reglas de imágenes/logo (líneas 159–168).
  - Presupuesto CLS `< 0.05` y LCP `< 1.8 s` (líneas 146–155).
- **architecture/styling.md**
  - Foco visible y áreas táctiles ≥ 44 px (líneas 186–189, 241–247).
  - Componentes visuales y uso del dorado; el logo se renderiza sobre fondos oscuros (header/footer/paneles).
- **requirements/mvp-scope.md**
  - Navbar con logo real y descriptor incluido en la imagen, sin duplicarlo como texto (líneas 43–44).
  - AC-NAV-05 y AC-NAV-06 (líneas 56–57).
  - TR-09 marca centralizada, TR-10 `astro check`, TR-11 build reproducible (líneas 29–31).

---

## Contexto verificado en el código actual

- `src/data/site.ts` no tiene todavía una entrada de logo.
- `Header.astro` y `Footer.astro` renderizan `site.name` + `site.descriptor` como texto.
- `About.astro` y `FeaturedService.astro` contienen `<span>Lex&amp;B</span>` decorativos.
- `BaseLayout.astro` referencia `/favicon.svg` (inexistente) y enlaza `favicon.ico` con `sizes="32x32"`; faltan `favicon-16x16`, `favicon-32x32` y `site.webmanifest`.
- `public/site.webmanifest` tiene `name` y `short_name` vacíos y colores `#ffffff`; iconos 192/512 ya presentes.
- `public/images/logo-without-bg.png` es 624×245 RGBA; los píxeles opacos dominantes son dorados/claros, por lo que funciona sobre carbón y sobre el hero oscuro. El contenido visible está dentro de un canvas con padding transparente (bbox ≈ 81–532 × 61–214), lo que reduce la altura visual del logo.
- El header usa `h-20` (80 px) y su enlace ya tiene `min-h-11` (44 px de área táctil).
- El header sólido es `--color-carbon` y el estado superior sobre el hero es transparente; ambos fondos son oscuros.
- `BaseLayout.astro` ya emite `og:type`, `og:locale`, `og:site_name`, `og:url`, `og:image` (absoluta vía `absoluteUrl`), `og:image:width/height`, `og:image:alt`, `twitter:card`, `twitter:image`, `twitter:title` y `twitter:description`. Hoy `og:title`/`og:description` y `twitter:title`/`twitter:description` derivan de `title`/`description` on-page.
- `src/data/site.ts` ya tiene `ogImage: "/og-image.png"` y `url: "https://lexb.example"` (placeholder documentado); `src/lib/seo.ts` expone `absoluteUrl()`.
- `public/og-image.png` es un PNG real de **1672×941** y pesa **~1.8 MB** (1.801.014 bytes). El `<head>` declara 1200×630 por requisito del programador; la discrepancia se registra como deuda y no se corrige en este plan.

---

## Decisiones de implementación

### 1. Constante de logo en `src/data/site.ts` (SÍ)

Añadir dentro del objeto `site` (sin cambiar el `as const` existente):

```ts
logo: {
  src: "/images/logo-without-bg.png",
  width: 624,
  height: 245,
},
```

- Centraliza ruta y dimensiones (TR-09) y evita hardcodear en 4 componentes.
- **No** guardar el `alt` como literal en `site.ts`: el `alt` se compone en cada componente con `${site.name} — ${site.descriptor}` para que un cambio de marca siga propagándose.
- No se añade tipo nuevo ni dependencia.

### 2. Header — `<img>` sin romper `h-20`

Sustituir los dos `<span>` (nombre + descriptor) dentro del enlace por:

```astro
<a
  href={navHref("#inicio")}
  class="inline-flex min-h-11 items-center rounded-sm focus-visible:outline-gold-light"
>
  <img
    src={site.logo.src}
    alt={`${site.name} — ${site.descriptor}`}
    width={site.logo.width}
    height={site.logo.height}
    class="h-10 w-auto max-w-[11rem] object-contain sm:h-11"
    fetchpriority="high"
    decoding="async"
  />
</a>
```

- `h-10` (40 px) en móvil y `h-11` (44 px) desde `sm`; `w-auto` preserva la proporción 2.547:1 (≈102–112 px de ancho). Cabe de sobra en `h-20`.
- El área táctil la garantiza el enlace (`min-h-11`); no depende de la altura del logo.
- `width`/`height` reales reservan el espacio y evitan CLS; `object-contain` evita recorte.
- `fetchpriority="high"`: el logo es el único elemento de marca above-the-fold. **Mitigación LCP:** si al medir el logo compite con el preload del hero y el LCP supera 1.8 s, cambiar a `fetchpriority="auto"` (sin tocar clases ni layout).
- El `alt` derivado de `site.ts` cumple AC-NAV-06 y sirve de fallback textual nativo si el PNG falla.
- No se añade el descriptor como texto: ya está dentro de la imagen (requisito del navbar).
- Ajuste óptico opcional y no obligatorio: el canvas tiene padding transparente; si el logo queda visualmente desplazado a la derecha, aplicar `-ml-2` al `<img>` (no usar márgenes negativos grandes ni alterar `h-20`).

### 3. Footer — logo con dimensiones contenidas

Sustituir el `<p>` del nombre y el `<p>` del descriptor por:

```astro
<img
  src={site.logo.src}
  alt={`${site.name} — ${site.descriptor}`}
  width={site.logo.width}
  height={site.logo.height}
  class="h-10 w-auto max-w-[10rem] object-contain sm:h-11"
  loading="lazy"
  decoding="async"
/>
```

- Mismas dimensiones base que el header, con `max-w` para no desbordar la columna en móvil.
- `loading="lazy"` porque está bajo el fold (docs de imágenes).
- Se conserva el tagline y el separador dorado; solo se reemplaza el bloque nombre+descriptor.

### 4. Placeholders decorativos — `About.astro` y `FeaturedService.astro`

Ambos contenedores ya son `aria-hidden="true"`, por lo que la imagen es decorativa (`alt=""`).

**About** — reemplazar el `<span>` de texto por un contenedor flex con la imagen:

```astro
<span class="absolute inset-0 flex items-center justify-center">
  <img
    src={site.logo.src}
    alt=""
    width={site.logo.width}
    height={site.logo.height}
    class="h-auto w-[70%] max-w-[13rem] object-contain"
    loading="lazy"
    decoding="async"
  />
</span>
```

**FeaturedService** — reemplazar el `<span>` centrado por:

```astro
<img
  src={site.logo.src}
  alt=""
  width={site.logo.width}
  height={site.logo.height}
  class="absolute left-1/2 top-1/2 w-[60%] max-w-[12rem] h-auto -translate-x-1/2 -translate-y-1/2 object-contain"
  loading="lazy"
  decoding="async"
/>
```

- `w-*` + `h-auto` mantiene la proporción; `max-w` evita que el logo domine la composición.
- `object-contain` y centrado con transform garantizan que no se deforme en el panel cuadrado/circular.
- Ambos componentes deben importar `{ site } from "@/data/site"` (About y FeaturedService aún no lo importan).

### 5. `<head>` — reemplazo exacto de favicons en `BaseLayout.astro`

Eliminar la línea de `/favicon.svg` y reemplazar el bloque actual por:

```html
<link rel="icon" href="/favicon.ico" sizes="any" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />
```

- `favicon.ico` con `sizes="any"` (corrige el `32x32` actual).
- Los iconos Android **no** llevan `<link rel="icon">` adicional: se declaran únicamente en el manifest, según `seo-and-performance.md`.
- No se toca `og:image` ni `theme-color` (ya correctos: `themeColor` desde `site.ts`).

### 6. `public/site.webmanifest` — contenido exacto

```json
{
  "name": "Lex&B — Estudio Jurídico",
  "short_name": "Lex&B",
  "icons": [
    { "src": "/android-chrome-192x192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/android-chrome-512x512.png", "sizes": "512x512", "type": "image/png" }
  ],
  "theme_color": "#171717",
  "background_color": "#171717",
  "display": "standalone"
}
```

- `name` y `short_name` completados con la marca.
- `theme_color` y `background_color` en negro carbón (`#171717`), coherentes con `site.themeColor` y el `meta theme-color`.
- Se conservan los iconos 192/512 y `display: standalone`; no se añaden campos nuevos ni `purpose` (los iconos no están marcados como maskable).

### 7. Open Graph / Twitter — copy dedicado, sin tocar el SEO on-page

**Datos en `src/data/site.ts`** (añadir junto a `ogImage`):

```ts
ogTitle: "Lex&B | Estudio Jurídico",
ogDescription: "Soluciones legales. Estrategias que generan confianza.",
```

**Props en `BaseLayout.astro`:**

```ts
interface Props {
  // ...props existentes
  ogTitle?: string;
  ogDescription?: string;
}

const {
  // ...defaults existentes
  ogTitle = site.ogTitle,
  ogDescription = site.ogDescription,
} = Astro.props;
```

**Uso en `<head>`** (reemplazar las cuatro etiquetas que hoy usan `title`/`description`):

```html
<meta property="og:title" content={ogTitle} />
<meta property="og:description" content={ogDescription} />
<meta name="twitter:title" content={ogTitle} />
<meta name="twitter:description" content={ogDescription} />
```

**Se mantienen sin cambios:**

```html
<title>{title}</title>
<meta name="description" content={description} />
<meta property="og:type" content="website" />
<meta property="og:locale" content={site.locale} />
<meta property="og:site_name" content={site.name} />
<meta property="og:url" content={canonicalURL} />
<meta property="og:image" content={ogImageURL} />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content={ogImageAlt} />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content={ogImageURL} />
```

- `ogImageURL` ya se construye con `absoluteUrl(ogImage)`; con `ogImage = site.ogImage` (`/og-image.png`) produce una URL absoluta sobre `https://lexb.example` (placeholder documentado). **No hardcodear dominio** ni cambiar `site.url`.
- `og:title`/`og:description` y `twitter:title`/`twitter:description` dejan de derivar de `title`/`description` y pasan a usar `ogTitle`/`ogDescription`.
- El `<title>` y `meta name="description"` del documento **no cambian**: el requisito es solo social metadata. `site.tagline` sigue siendo el copy de UI; `ogDescription` es copy específico para compartir.
- `og:image` sigue siendo `/og-image.png` (no `.jpg`), con `width/height` 1200×630 y `twitter:image` absoluto.
- **Deuda documentada:** el PNG real mide 1672×941 y pesa ~1.8 MB; los metadatos declaran 1200×630 por requisito. No se reescribe el asset ni se ajustan las dimensiones en este plan (ver Fuera de alcance).

---

## Pasos (ordenados y con dependencias)

1. **Añadir constante `logo` en `src/data/site.ts`.** Base para el resto; no rompe consumidores existentes.
2. **Actualizar `Header.astro`** para renderizar el PNG y eliminar los spans de nombre/descriptor. *Depende del paso 1.*
3. **Actualizar `Footer.astro`** para renderizar el PNG en lugar de nombre/descriptor. *Depende del paso 1.*
4. **Actualizar `About.astro` y `FeaturedService.astro`** reemplazando los spans decorativos por imágenes con `alt=""`, `max-w` y `h-auto`. *Depende del paso 1.*
5. **Corregir los favicons en `BaseLayout.astro`** (quitar `favicon.svg`, añadir 16/32/apple/manifest). Independiente de los pasos 1–4.
6. **Completar `public/site.webmanifest`** (nombre, short_name, colores). Independiente de los pasos 1–5.
7. **Añadir `ogTitle`/`ogDescription` en `site.ts` y consumirlos en `BaseLayout.astro`** para `og:*` y `twitter:*`, manteniendo `<title>`/`meta description` on-page y `og:image` absoluto con `absoluteUrl`. *Depende del paso 1 (mismo archivo `site.ts`); independiente de favicons/manifest.*
8. **Validación final** (`npm run check`, `npm run build`, inspección del `<head>` renderizado y revisión visual local). *Depende de todos los anteriores.*

---

## Archivos involucrados

| Archivo | Rol | Alineación con .docs |
|---------|-----|----------------------|
| `src/data/site.ts` | Constante `logo` (src + dimensiones) y copy social `ogTitle`/`ogDescription` | structure.md: `site.ts` como punto único de marca y contenido |
| `src/components/layout/Header.astro` | Logo real + `alt` dinámico; sin descriptor duplicado | mvp-scope A, AC-NAV-05/06; structure.md Assets |
| `src/components/layout/Footer.astro` | Logo real en columna de marca | mvp-scope J; structure.md Assets |
| `src/components/sections/About.astro` | Placeholder decorativo con logo (alt vacío) | structure.md Assets; seo-and-performance reglas de imágenes |
| `src/components/sections/FeaturedService.astro` | Placeholder decorativo con logo (alt vacío) | structure.md Assets; seo-and-performance reglas de imágenes |
| `src/layouts/BaseLayout.astro` | Set exacto de favicons y manifest; elimina `/favicon.svg`; props y uso de `ogTitle`/`ogDescription` para OG/Twitter | seo-and-performance.md líneas 44–90 |
| `public/site.webmanifest` | Nombre, short_name y colores de marca; iconos 192/512 | ADR-007 decisión 2; seo-and-performance.md |
| `src/lib/seo.ts` | **Reutilizado sin cambios**: `absoluteUrl()` construye la URL absoluta de `og:image` | seo-and-performance.md: canonical/OG absolutos |

---

## Riesgos identificados

| Riesgo | Nivel | Mitigación |
|--------|-------|-----------|
| LCP: logo PNG de ~187 KB con `fetchpriority="high"` compitiendo con el preload del hero | Medio | Si Lighthouse móvil supera 1.8 s, bajar el logo a `fetchpriority="auto"`. No requiere cambios de layout. |
| Legibilidad del logo sobre el hero transparente | Bajo | Los píxeles dominantes del PNG son dorados/claros sobre fondo oscuro; validar visualmente en estado `top` y `scrolled`. Si el contraste no basta, reportar al Architect (no retocar el asset ni la paleta en este plan). |
| Padding transparente del PNG provoca desalineación óptica | Bajo | Ajuste opcional `-ml-2` en header; no alterar dimensiones ni `h-20`. |
| Deformación por anchos forzados | Bajo | Usar siempre `w-auto` (header/footer) o `w-*` + `h-auto` (placeholders) y `object-contain`; nunca fijar `width` y `height` CSS simultáneos. |
| Descriptor duplicado como texto | Bajo | Eliminar los spans de descriptor en header/footer; la imagen ya lo incluye. |
| `alt` desincronizado de la marca | Bajo | Componer `alt` con `${site.name} — ${site.descriptor}`, nunca con literales. |
| Placeholders decorativos ruidosos para lectores de pantalla | Bajo | `alt=""` y contenedores `aria-hidden="true"` ya existentes. |
| Manifest inválido o iconos rotos | Bajo | Validar el JSON y que `/android-chrome-192x192.png` y `/android-chrome-512x512.png` existan en `dist/`. |
| Referencia residual a `favicon.svg` | Bajo | Grep de verificación en `src/` y en `dist/index.html`. |
| Metadatos OG declaran 1200×630 pero el PNG real mide 1672×941 (aspecto 1.78 vs 1.90) | Medio | Deuda documentada: se mantienen los valores pedidos; algunas redes pueden recortar/letterbox. No se modifica el asset ni los metadatos en este plan. |
| `og:image` pesa ~1.8 MB y puede ralentizar el scraping social | Bajo | Deuda documentada (optimización futura). No se recomprime el PNG aportado por el programador. |
| URL absoluta de OG usa el dominio placeholder `https://lexb.example` | Bajo | Placeholder documentado; debe reemplazarse `site.url` antes de producción (fuera de este plan). No hardcodear dominio. |
| Regresión de SEO on-page al cambiar el copy social | Bajo | No tocar `<title>` ni `meta name="description"`; solo `og:*` y `twitter:*`. |

---

## Puntos de validación

1. **Estático / tipos**
   - `npm run check` → 0 errores.
   - `npm run build` → termina sin warnings bloqueantes.
2. **Referencias**
   - `rg -n "favicon\.svg" src public` → sin resultados.
   - `rg -n "logo-without-bg" src` → aparece en `src/data/site.ts` (consumido por los 4 componentes).
   - `rg -n ">Lex&amp;B</span>|>Lex&B</span>" src/components` → sin placeholders textuales restantes en About/FeaturedService.
3. **HTML generado / `<head>` renderizado**
   - `dist/index.html` contiene exactamente los 5 `<link>` de favicon/manifest y no contiene `/favicon.svg`.
   - `dist/site.webmanifest` con `name: "Lex&B — Estudio Jurídico"`, `short_name: "Lex&B"`, `theme_color`/`background_color` `#171717` e iconos 192/512.
   - Inspeccionar el `<head>` de `dist/index.html` (o con `npm run dev`) y confirmar:
     - `og:type="website"`, `og:title="Lex&B | Estudio Jurídico"`, `og:description="Soluciones legales. Estrategias que generan confianza."`.
     - `og:image` es URL absoluta `https://lexb.example/og-image.png` (vía `absoluteUrl`), con `og:image:width="1200"` y `og:image:height="630"`.
     - `twitter:card="summary_large_image"`, `twitter:title`/`twitter:description` con el mismo copy social y `twitter:image` absoluto.
     - `<title>` y `meta name="description"` conservan sus valores on-page (no se cambiaron).
     - No aparece ningún dominio hardcodeado distinto de `https://lexb.example` ni `og-image.jpg`.
   - `og:image` sigue apuntando a `/og-image.png` (no `.jpg`).
4. **Visual local (`npm run dev`)**
   - Header sobre hero (estado transparente) y tras scroll (header sólido): logo legible, sin distorsión, sin salto de layout al cargar.
   - 360, 390, 768, 1024 y 1440 px: sin scroll horizontal; logo no desborda ni choca con menú/CTA.
   - Foco visible en el enlace del logo del header y área táctil ≥ 44 px.
   - Footer: logo legible y alineado; placeholders de About/FeaturedService centrados y sin deformar.
5. **Rendimiento (opcional, recomendado)**
   - Lighthouse móvil: CLS < 0.05; comprobar LCP y, si procede, aplicar la mitigación de `fetchpriority`.

---

## Fuera de alcance

- Regenerar, recomponer, recomprimir o sustituir `og-image.png` (se mantienen sus bytes y peso).
- Corregir la discrepancia de dimensiones del OG image (declarado 1200×630 vs real 1672×941) o cambiar esos metadatos.
- Optimizar/comprimir el PNG del logo o vectorizarlo a SVG.
- Cambiar `<title>` o `meta name="description"` on-page, `site.tagline`, paleta, tipografía, secciones, copy visible, ratios de layout o el componente `Button`.
- Cambiar `site.url` (placeholder `https://lexb.example`) o hardcodear un dominio real.
- Usar `logo.png` (versión con fondo) en el sitio; se mantiene solo como asset alternativo.
- Backend, dependencias nuevas, JS adicional o cambios en `.docs/`.
- Añadir `purpose: maskable` o nuevos iconos al manifest.

---

## Checklist de commits atómicos

```markdown
- [ ] `feat(site): añadir ruta y dimensiones del logo definitivo en site.ts`
- [ ] `feat(layout): renderizar logo real en el header` depende de anterior
- [ ] `feat(layout): renderizar logo real en el footer` depende de anterior
- [ ] `feat(sections): usar logo real en placeholders decorativos` depende de anterior
- [ ] `fix(seo): alinear set de favicons y eliminar favicon.svg del head`
- [ ] `fix(seo): completar nombre y colores de site.webmanifest`
- [ ] `feat(data): añadir copy social ogTitle/ogDescription en site.ts` depende de anterior
- [ ] `feat(seo): usar copy dedicado en og:title/description y twitter:title/description` depende de anterior
```

---

## Manifiesto del plan

```
─────────────────────────────────────────
MANIFIESTO DEL PLAN
─────────────────────────────────────────
Proyecto  : agencia-legal-landing (Lex&B — Estudio Jurídico)
Stack     : Astro 7.4.x estático + Tailwind 4.3.x + TypeScript strict
Objetivo  : Adoptar el logo real PNG, alinear favicons/manifest y completar OG/Twitter
Alcance   : 8 pasos · 8 commits estimados
Archivos  : src/data/site.ts, Header.astro, Footer.astro, About.astro,
            FeaturedService.astro, BaseLayout.astro, public/site.webmanifest
            (src/lib/seo.ts reutilizado sin cambios)
Riesgo    : MEDIO
Bloqueos  : ninguno (asset real presente). Deuda: og-image 1672×941 / ~1.8 MB
            declarado como 1200×630; site.url sigue en placeholder lexb.example
Docs ref  : PROJECT.md, ADR-006, ADR-007, structure.md,
            seo-and-performance.md, styling.md, mvp-scope.md
─────────────────────────────────────────
```
