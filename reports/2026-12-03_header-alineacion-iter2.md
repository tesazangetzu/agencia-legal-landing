# Ejecución — Recalibración del logo del header tras reemplazo de imagen (iteración 2)

> **Creado:** 2026-12-03
> **Proyecto:** agencia-legal-landing (Lex&B — Estudio Jurídico)
> **Stack:** Astro 7.4.x estático + Tailwind 4.3.x + TypeScript strict
> **Riesgo:** BAJO
> **Modo de ejecución:** AUTO
> **Rama:** `develop`
> **Fuente de verdad:** `.docs/` (ADR-007, mvp-scope.md AC-NAV-01/03/06, structure.md)
> **Estado:** 🟢 COMPLETADO (pendiente de auditoría)

---

## Motivo

El programador reemplazó `public/images/logo-without-bg.png`. El nuevo asset mide **500×190** (antes 624×245), por lo que:

1. `src/data/site.ts` seguía declarando las dimensiones antiguas (624×245) → desactualizado respecto al archivo real.
2. El desplazamiento óptico `translate-y-0.5` (2 px) estaba calibrado para la geometría del PNG anterior y ya no compensaba el nuevo desfase del wordmark.

## Cambios

- `src/data/site.ts` — `site.logo.width` de `624` → `500` y `site.logo.height` de `245` → `190`. Se conservan `src`, `alt` y el bloque `insignia` sin tocar.
- `src/components/layout/Header.astro` — offset del `<img>` de `translate-y-0.5` (2 px) → `translate-y-[3px]` (3 px) y comentario actualizado con la geometría 500×190 y el desfase del wordmark. Se mantienen `h-10 w-auto object-contain sm:h-11 lg:h-12`, `width`/`height` y `alt`; no se alteró la imagen.
- `reports/2026-12-03_header-alineacion-iter2.md` — este reporte.

No se modificaron `.docs/`, `main`, `public/images/*` ni dependencias. No se hicieron commits ni push.

## Diff resumido

```diff
--- a/src/data/site.ts
+++ b/src/data/site.ts
@@ -15,8 +15,8 @@ export const site = {
   logo: {
     src: "/images/logo-without-bg.png",
-    width: 624,
-    height: 245,
+    width: 500,
+    height: 190,
     alt: "Lex&B — Estudio Jurídico",
   },
```

```diff
--- a/src/components/layout/Header.astro
+++ b/src/components/layout/Header.astro
@@ -20,13 +20,13 @@
-        {/* translate-y-0.5 (2px): el wordmark tiene más relleno transparente arriba que abajo, por lo que su centro óptico queda ~2px por encima del centro geométrico a 40–48px. */}
+        {/* translate-y-[3px]: el logo (500×190) tiene más relleno transparente arriba que abajo; el wordmark queda ~13.5px sobre el centro geométrico a tamaño nativo (~2.8–3.4px a 40–48px de alto renderizado). 3px lo alinea con la navegación/CTA. */}
         <img
           src={site.logo.src}
           alt={site.logo.alt}
           width={site.logo.width}
           height={site.logo.height}
-          class="h-10 w-auto translate-y-0.5 object-contain sm:h-11 lg:h-12"
+          class="h-10 w-auto translate-y-[3px] object-contain sm:h-11 lg:h-12"
           decoding="async"
         />
```

## Valores finales

| Campo | Valor |
|-------|-------|
| `site.logo.width` | `500` |
| `site.logo.height` | `190` |
| Ratio real / declarado | `500 / 190 = 2.6316` (≈ 2.632) |
| Clase de offset | `translate-y-[3px]` |
| Alturas renderizadas | `h-10` 40 px · `sm:h-11` 44 px · `lg:h-12` 48 px |
| Anchos renderizados (`w-auto`) | 105.26 · 115.79 · 126.32 px |

`width`/`height` declarados coinciden con el archivo real (`file`: `PNG image data, 500 x 190, 8-bit/color RGBA`). Con `w-auto` + `object-contain` el ratio renderizado es constante 2.632 → sin deformación.

## Justificación del offset

Medición del canal alfa del nuevo PNG (500×190): la región del wordmark (`x ≥ 55 % del ancho`) ocupa `y = 47..116` → centro `81.5`; centro geométrico de la imagen = `95`; desfase nativo = **13.5 px hacia arriba**.

Escalado a la altura renderizada `h`: `13.5 × h / 190`

| Altura render | Desfase del wordmark |
|---------------|----------------------|
| 40 px (`h-10`) | 2.84 px |
| 44 px (`sm:h-11`) | 3.13 px |
| 48 px (`lg:h-12`) | 3.41 px |

Se elige **3 px**: mantiene el error ≤ 0.9 px en los tres tamaños. Un offset de 4 px mejora el desktop pero empeora el móvil; 2 px deja el wordmark ~1.9 px por encima de la navegación en desktop.

## Verificación de alineación (headless, Chromium)

Medición real en navegador (Playwright, Chromium) del centro del wordmark — `img.top + (81.5/190) × img.height`, incluyendo el `translate` de 3 px — contra el centro de la navegación, CTA y `summary`:

| Viewport | Alto logo | Centro wordmark (3 px) | Referencia | Δ después (3 px) | Δ antes (2 px) |
|----------|-----------|------------------------|------------|------------------|----------------|
| 1440×900 | 48 px | 39.59 px | nav link 40.50 / CTA 40.00 | 0.91 / 0.41 px | 1.91 / 1.41 px |
| 1024×900 | 48 px | 39.59 px | nav link 40.50 / CTA 40.00 | 0.91 / 0.41 px | 1.91 / 1.41 px |
| 768×900 | 44 px | 39.87 px | summary 40.00 | 0.13 px | 1.13 px |
| 390×844 | 40 px | 40.16 px | summary 40.00 | 0.16 px | 0.84 px |

Diferencia ≤ 0.91 px en todos los breakpoints (≤ 0.41 px frente a nav/CTA en desktop). La proporción renderizada se mantiene constante en 2.632.

> Nota: en 768/390 px la navegación de escritorio está oculta (`lg:`); la referencia es el botón `summary` del menú móvil, ambos centrados a 40 px por `items-center`.

## Comandos y resultados

| Comando | Resultado |
|---------|-----------|
| `file public/images/logo-without-bg.png` | `PNG image data, 500 x 190, 8-bit/color RGBA, non-interlaced` |
| `npx astro check` | **0 errors, 0 warnings, 0 hints** (35 archivos) |
| `npx astro build` | **OK** — 4 páginas, `Complete!`, `sitemap-index.xml` creado |

## Deriva documental

- **ADR-007 aún documenta las dimensiones 624×245.** El Architect debe actualizar `.docs/decisions/ADR-007` (y cualquier referencia en `structure.md`) a **500×190 / ratio 2.632** para eliminar la deriva documental. Este Executor no modifica `.docs/`.

## Incidentes y desvíos

1. Sin desvíos respecto al plan. Se aplicó exactamente `translate-y-[3px]`.
2. `public/images/logo-without-bg.png` figura modificado en el working tree por el reemplazo del programador; no fue alterado por este agente.
3. Artefacto de herramienta `.playwright-cli/` generado por la verificación headless (untracked); no forma parte de los cambios de código.

## Riesgos / dudas

- Ninguno bloqueante. El offset es óptico y depende de la geometría del PNG actual; si el logo se reemplaza de nuevo, debe recalcularse la banda del wordmark y actualizarse `site.ts`.

## Estado final

🟢 **COMPLETADO** — pendiente de auditoría.

---

## Auditoría
