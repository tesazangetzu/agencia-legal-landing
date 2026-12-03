# Ejecución — Logo definitivo Lex&B, favicons y metadatos OG/Twitter (iteración 1)

> **Creado:** 2026-12-01
> **Proyecto:** agencia-legal-landing (Lex&B — Estudio Jurídico)
> **Stack:** Astro 7.4.x estático + Tailwind 4.3.x + TypeScript strict
> **Riesgo:** MEDIO
> **Modo de ejecución:** AUTO
> **Fuente de verdad:** .docs/ (ADR-007, structure.md, seo-and-performance.md, mvp-scope.md AC-NAV-06)
> **Plan:** reports/2026-12-01_lexb-logo-plan.md
> **Estado:** 🟢 COMPLETADO

---

## Objetivo

Sustituir el wordmark textual por el logotipo real `public/images/logo-without-bg.png` en header, footer y placeholders decorativos; alinear `<head>` con el set real de favicons; completar `site.webmanifest`; y añadir copy social dedicado (`ogTitle`/`ogDescription`) para OG/Twitter, sin alterar SEO on-page ni los bytes de `og-image.png`.

## Plan original

Ejecución del plan `reports/2026-12-01_lexb-logo-plan.md` más el requisito nuevo del programador:

- `logo` en `site.ts` incluye `alt` (en el plan el alt se componía en componentes → **desviación registrada**).
- Header/footer sin duplicar descriptor como texto.
- Logo en header **sin** `fetchpriority="high"` (LCP = hero).
- Placeholders decorativos con `alt=""` + `aria-hidden="true"`.

---

## Estado de ejecución

| # | Paso | Estado | Dificultad | Notas |
|---|------|--------|------------|-------|
| 1 | `site.ts`: `logo` + `ogTitle`/`ogDescription` | ✅ Hecho | 🟢 | `logo` incluye `alt` |
| 2 | `Header.astro`: logo real | ✅ Hecho | 🟢 | Sin `fetchpriority`, `h-10 sm:h-11 lg:h-12` |
| 3 | `Footer.astro`: logo real | ✅ Hecho | 🟢 | `h-12 w-auto object-contain` |
| 4 | `About.astro` + `FeaturedService.astro`: logo decorativo | ✅ Hecho | 🟢 | `alt=""` + `aria-hidden="true"` |
| 5 | `BaseLayout.astro`: favicons + OG/Twitter props | ✅ Hecho | 🟢 | Set exacto, sin `favicon.svg` |
| 6 | `public/site.webmanifest`: nombre/colores | ✅ Hecho | 🟢 | JSON válido, `#171717` |
| 7 | Verificación (`check`, `build`, inspección `dist`) | ✅ Hecho | 🟡 | 0 errores, build OK |

---

## Archivos modificados

- `src/data/site.ts` — `logo` (src/width/height/alt), `ogTitle`, `ogDescription`.
- `src/components/layout/Header.astro` — logo real en el enlace, sin descriptor textual.
- `src/components/layout/Footer.astro` — logo real en columna de marca.
- `src/components/sections/About.astro` — logo decorativo (`alt=""`), import de `site`.
- `src/components/sections/FeaturedService.astro` — logo decorativo (`alt=""`), import de `site`.
- `src/layouts/BaseLayout.astro` — set de favicons + manifest; props/uso `ogTitle`/`ogDescription`.
- `public/site.webmanifest` — `name`, `short_name`, `start_url`, colores `#171717`; iconos 192/512 conservados.
- `reports/2026-12-01_lexb-logo-iter1.md` — este reporte.

No se modificaron `.docs/`, `public/og-image.png`, `public/images/logo-without-bg.png` ni dependencias.

## Comandos y resultados

| Comando | Resultado |
|---------|-----------|
| `node -e "JSON.parse(...site.webmanifest)"` | `manifest JSON OK` |
| `npm run check` | **0 errors, 0 warnings, 0 hints** (35 archivos) |
| `npm run build` | **OK** — 4 páginas, `Complete!`, `sitemap-index.xml` creado |

### Inspección de `dist/index.html`

- `og:title` = `Lex&B \| Estudio Jurídico` ✅
- `og:description` = `Soluciones legales. Estrategias que generan confianza.` ✅
- `og:image` = `https://lexb.example/og-image.png` (absoluta) ✅
- `og:image:width` = `1200`, `og:image:height` = `630` ✅
- `twitter:card` = `summary_large_image`; `twitter:title`/`twitter:description` con el copy social; `twitter:image` absoluto ✅
- Favicons: `favicon.ico` (`sizes="any"`), `favicon-32x32.png`, `favicon-16x16.png`, `apple-touch-icon` (180), `manifest` ✅
- Sin `/favicon.svg`, `og-image.jpg` ni `tudominio.com` ✅
- 4 `<img>` de logo con `width="624" height="245"` (header, 2 decorativos, footer) ✅
- `dist/site.webmanifest` con `name`/`short_name`/`start_url`/colores `#171717` ✅

## Registro de commits

_(No se realizan commits: la tarea no los autoriza explícitamente.)_

---

## Incidentes y desvíos

1. **`alt` en `site.ts` (desviación del plan, exigida por el programador):** el plan componía `alt` en cada componente; el requisito nuevo pide `alt` dentro de la constante `logo`. Se implementó `site.logo.alt` y los componentes lo consumen. No contradice ADR-007 (mantiene `alt="Lex&B — Estudio Jurídico"`).
2. **Header sin `fetchpriority="high"` (exigido por el programador):** el plan lo incluía; el requisito nuevo lo prohíbe (LCP es el hero). Se omitió.
3. **Header `lg:h-12`:** altura responsive adicional pedida por el programador; sigue dentro de `h-20` (80 px) sin romper el header.
4. **`.docs/` ya modificado en el working tree:** al iniciar, `.docs/` presentaba cambios previos (ADR-007 y enmiendas del Architect). No fueron tocados por este agente.
5. **Deuda heredada (fuera de alcance):** `og-image.png` real mide 1672×941 (~1.8 MB) y los metadatos declaran 1200×630; `site.url` sigue en `https://lexb.example`. No se modificaron por estar fuera de alcance.

## Estado final

🟢 **COMPLETADO**

---

## Puntos Auditados

> **Auditado:** 2026-12-01 13:22 -05
> **Auditor:** Agente Auditor
> **Veredicto global:** APROBADO CON OBSERVACIONES
> **Fuente de verdad:** .docs/ (requirements → architecture → decisions → plan → código)
> **Evidencia:** working tree sin commitear (`git diff`/`git status`), `dist/` regenerado con `npm run build`

### Criterios auditados

| # | Nivel | Criterio | Fuente en .docs | Veredicto |
|---|-------|----------|-----------------|-----------|
| 1 | Requirements | Logo real `/images/logo-without-bg.png` con `width`/`height`, proporción ≈2.55:1 (624×245) preservada, `alt` descriptivo, sin CLS, reemplazable | mvp-scope AC-NAV-06 | ✅ |
| 2 | Requirements | Foco visible y área táctil ≥44 px en el enlace del header | mvp-scope AC-NAV-05/06; styling §Accesibilidad | ✅ |
| 3 | Requirements | Wordmark textual sustituido en Header, Footer y decorativos de About/FeaturedService, sin deformación (`object-contain`, `h-auto`/`w-auto`) | mvp-scope A/J; structure §Assets | ✅ |
| 4 | Architecture | Set de favicons en `<head>` (ico `any`, 16, 32, apple 180, manifest) y ausencia total de `/favicon.svg` | seo-and-performance §Favicons | ✅ |
| 5 | Requirements/Architecture | `site.webmanifest` válido: `name`/`short_name` Lex&B, colores `#171717`, iconos 192/512 | ADR-007 dec. 2; seo-and-performance | ✅ |
| 6 | Requirements/Architecture | OG/Twitter exactos (`og:type=website`, `og:title`, `og:description`, `og:image` absoluta, 1200×630, `twitter:card`) | seo-and-performance §`<head>`; AC-SEO-03 | ✅ |
| 7 | Decisions | ADR-007: PNG real como logo oficial, set de favicons, `og-image.png` conservado | ADR-007 | ✅ |
| 8 | Architecture | `.docs` actualizado coherentemente (ADR-007, AC-NAV-06, structure, seo, changelog) | structure; seo; changelog; ADR-007 | ⚠️ |
| 9 | Plan | Ejecución de los 8 pasos; desvíos registrados (`alt` en `site.ts`, sin `fetchpriority`, `lg:h-12`) | Plan del Planner | ✅ |
| 10 | Requirements (deuda) | OG image real 1672×941 / ~1.8 MB frente a presupuesto <300 KB y 1200×630 | seo-and-performance §`<head>` y §Rendimiento; AC-SEO-03 | ⚠️ |
| 11 | Código | `npm run check` 0 errores y `npm run build` reproducible | TR-10/TR-11 | ✅ |

**Verificación en `dist/` (regenerado):** 5 `<link>` de iconos/manifest en las 4 rutas; 0 ocurrencias de `favicon.svg`, `og-image.jpg` y `tudominio.com`; 4 `<img>` de logo con `width="624" height="245"`; `dist/site.webmanifest` con `name`/`short_name`/`#171717`.

### Detalle de hallazgos

#### Architecture — Incoherencia documental sobre `site.webmanifest` (criterio 8)

**Fuente:** `.docs/architecture/seo-and-performance.md:88`, `.docs/architecture/structure.md:48`, `.docs/decisions/ADR-007-logo-definitivo-y-favicons.md:22` y `:37`
**Archivos afectados:** `public/site.webmanifest`

**Qué se encontró:** los documentos siguen afirmando que `name`/`short_name` están vacíos y "pendientes de completar", pero el manifest ya fue completado (`"name":"Lex&B — Estudio Jurídico"`, `"short_name":"Lex&B"`, colores `#171717`) y se copia igual a `dist/`. `.docs` queda contradiciendo el estado real.
**Cómo corregirlo:** que el Architect actualice esas líneas a "completado 2026-12-01" (o retire la nota de pendiente). No requiere cambio de código.
**Severidad: MEDIA** — No rompe funcionalidad; afecta la coherencia de la fuente de verdad y puede inducir a re-trabajo.

#### Requirements (deuda) — OG image no cumple presupuesto ni dimensión declarada (criterio 10)

**Fuente:** `.docs/architecture/seo-and-performance.md` (`og:image` "1200×630, < 300 KB"), AC-SEO-03
**Archivos afectados:** `public/og-image.png` (1672×941, 1.801.014 B ≈ 1.8 MB); declaración en `src/layouts/BaseLayout.astro:62-63`

**Qué se encontró:** el asset real mide 1672×941 y pesa ~1.8 MB, mientras los metadatos declaran 1200×630 y el presupuesto documentado es <300 KB. El build y el HTML no fallan; algunas redes pueden recortar/letterbox y el scraping social es lento.
**Cómo corregirlo:** regenerar `og-image.png` a 1200×630 y <300 KB (o registrar excepción vía ADR). El plan y ADR-007 lo difieren explícitamente al programador; queda como deuda.
**Severidad: MEDIA** — Violación de un presupuesto documentado, sin impacto en build ni en SEO on-page.

#### Código — Deudas menores registradas (criterios 1/9)

- **`site.url` placeholder** (`src/data/site.ts:7`): canonical/OG usan `https://lexb.example`. Documentado; debe reemplazarse antes de producción. **Severidad: BAJA.**
- **`alt` literal en `site.ts`** (`src/data/site.ts:19`): difiere del plan (que lo componía desde `site.name`/`site.descriptor`); un cambio de `site.name` no propaga el `alt`. Desvío registrado en el reporte; `alt` coincide con ADR-007. Corrección sugerida: derivarlo o documentar la excepción en ADR-007. **Severidad: BAJA.**
- **`structure.md:6`** aún afirma que el código "todavía corresponde a Lex Aurea" (arrastre previo). El Architect debería actualizarlo. **Severidad: BAJA.**
- **OG/Twitter uniformes en rutas legales:** `og:title`/`twitter:title` usan el copy social en `/aviso-legal`, `/privacidad` y `/404`, no el `title` de cada página (el ejemplo de `seo-and-performance` usaba `{title}`). Es la decisión del plan aprobado; considerar copy por ruta a futuro. **Severidad: BAJA.**

### Resumen ejecutivo

**Total de criterios evaluados:** 11 · **Aprobados:** 9 ✅ · **Con observaciones:** 2 ⚠️ · **Fallidos:** 0 ❌

**Acción requerida:** Aprobar la iteración. Ninguna falla CRÍTICA ni ALTA. Corregir la coherencia documental del manifest (Architect) y planificar la regeneración del OG image antes de producción.

**Deuda técnica identificada:**
- [ ] Actualizar `.docs` (manifest completado) — Severidad: MEDIA
- [ ] Regenerar `og-image.png` 1200×630 / <300 KB — Severidad: MEDIA
- [ ] Reemplazar `site.url` placeholder antes de producción — Severidad: BAJA
- [ ] Decidir `alt` derivado vs literal en `site.ts` — Severidad: BAJA
