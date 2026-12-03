# ADR-007: Logo definitivo y set de favicons

**Estado:** ACEPTADO
**Fecha:** 2026-12-01
**Complementa a:** [ADR-006](ADR-006-identidad-visual-lexb.md) (no lo supersede)

**Contexto:**
ADR-006 adoptó la identidad Lex&B con un **wordmark tipográfico provisional** (Cormorant Garamond) a la espera del archivo original del cliente. El programador entregó el **logotipo definitivo** y un **set completo de favicons** ya presentes en `public/`, y pidió usarlos. Esto entra en conflicto con criterios documentales que exigían un logo texto/SVG sin dependencia de raster (AC-NAV-06) y con el árbol de `public/` que todavía listaba un `favicon.svg` inexistente.

La identidad, la paleta, la tipografía y la estructura de secciones de ADR-006 **no cambian**. Este ADR solo resuelve la pieza de logo y los iconos de sitio.

## Decisión

1. **Logo:** adoptar el PNG real del cliente con transparencia como logotipo oficial.
   - `public/images/logo-without-bg.png` — 624×245 px, PNG RGBA con transparencia; contiene monograma + wordmark «Lex&B» + descriptor «ESTUDIO JURÍDICO». Uso principal en header y footer.
   - `public/images/logo.png` — misma pieza con fondo; uso alternativo cuando la transparencia no sea adecuada.
   - Renderizar con `width`/`height` o `aspect-ratio` explícitos (proporción ≈2.55:1), `alt="Lex&B — Estudio Jurídico"` y sin CLS. No se redibuja ni se sustituye por un SVG inventado.
   - Fallback textual «Lex&B» desde `site.name` si el asset no carga.

2. **Favicons y manifest:** usar el set entregado.
   - `favicon.ico` (16×16 + 32×32), `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png` (180×180), `android-chrome-192x192.png`, `android-chrome-512x512.png`.
   - `site.webmanifest` referencia los iconos Android. Sus campos de marca están completados en la implementación: `name: "Lex&B — Estudio Jurídico"`, `short_name: "Lex&B"`, `start_url: "/"`, `theme_color`/`background_color: "#171717"`.
   - `favicon.svg` **no existe** y no debe referenciarse.

3. **OG image:** `public/og-image.png` (1200×630) se mantiene vigente; el programador lo reemplazará más adelante. Este ADR no altera su tratamiento.

## Consecuencias

### Positivas
- La landing usa el logo real entregado por el cliente, alineado con la marca oficial.
- Los favicons cubren navegador, iOS y Android con un set consistente.
- El árbol de `public/` y los criterios de aceptación dejan de referenciar assets inexistentes.

### Negativas
- El logo es raster y no escala con la nitidez de un SVG; compensado con tamaño nativo suficiente (624×245) y proporción preservada.
- `logo-without-bg.png` pesa ~187 KB y `logo.png` ~226 KB; se sirve un solo archivo en el header para no duplicar peso.
- `site.webmanifest` ya está completo con la marca (`name`, `short_name`, `start_url`, `theme_color`/`background_color`); no queda pendiente de contenido.

## Alternativas consideradas

| Alternativa | Razón para descartar |
|-------------|---------------------|
| **Conservar el wordmark tipográfico provisional** | Contradice la entrega real del cliente y el pedido explícito de usar su logo. |
| **Vectorizar el logo a SVG manualmente** | No se dispone de fuente vectorial oficial; redibujarlo introduce riesgo de alterar la marca. |
| **Mantener `favicon.svg` como referencia** | El archivo fue eliminado; referenciarlo produce un 404. |
| **Enmendar ADR-006 sin nuevo ADR** | Menos trazable; un ADR-007 mantiene historial claro de la entrega y su alcance acotado. |

## Impacto en .docs

- `requirements/mvp-scope.md`: AC-NAV-06 y contenido del navbar al logo real.
- `architecture/structure.md`: árbol de `public/` con assets reales y sección de logo.
- `architecture/seo-and-performance.md`: set de favicons y `site.webmanifest` junto al OG.
- `PROJECT.md`: eliminación de la mención al logo provisional.
- `decisions/ADR-006-identidad-visual-lexb.md`: anotación de enmienda que apunta a este ADR.
- `changelog/2026.md`: registro del cambio.
