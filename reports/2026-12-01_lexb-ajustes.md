# Ajustes Lex&B — Hero sin wordmark, Diferencial sin números y QA de copy/espaciado

> **Creado:** 2026-12-01
> **Proyecto:** agencia-legal-landing
> **Stack:** Astro 7.4.x · Tailwind 4.3.x · TypeScript strict
> **Riesgo:** BAJO
> **Modo de ejecución:** AUTO (`TRIGGER=ORCHESTRATOR MODE=AUTO`)
> **Fuente de verdad:** `.docs/` + `/tmp/opencode/lexb-brief.md`
> **Estado:** 🟢 COMPLETADO

---

## Resumen

Se aplicaron tres ajustes sobre la landing ya implementada:

1. Se eliminó el wordmark incrustado "LA / LEX AUREA" de la imagen del hero, reemplazando el asset por la versión corregida y verificada.
2. Se retiró la numeración 01/02/03 del Diferencial y se recompuso el bloque (icono arriba, título y descripción), conservando 3 columnas en desktop y detalles dorados.
3. Se corrigieron dos faltantes de espacio reales en copy (formulario de privacidad y enlaces legales del footer) y se ejecutó QA responsive/consola.

Sin commits ni push (según instrucción; los realiza el Orchestrator).

---

## Cambios por archivo

| Archivo | Cambio |
|---------|--------|
| `public/images/hero-arquitectura.webp` | Reemplazado por `/tmp/opencode/hero-inspect/edited-clone.webp` (parche clonado con borde difuminado). Resultado: 1600×1200, WebP, sin wordmark ni costuras visibles. |
| `src/components/sections/Differentiators.astro` | Eliminado el `<span>` que renderizaba `{item.number}` y el contenedor `justify-between`. Nuevo orden: círculo con icono (detalle dorado `text-gold-ink`) → título → descripción. Se conservan separadores y 3 columnas desktop / apilado móvil. |
| `src/data/types.ts` | Retirado `number: string` de la interfaz `Differentiator`. `Step` conserva su `number`. |
| `src/data/differentiators.ts` | Retirados los campos `number: "01"/"02"/"03"`. Textos de Diversidad/Estrategia/Confianza intactos. |
| `src/components/ui/ContactForm.astro` | Corrección de espacio: "política de privacidad (obligatorio)." y separación explícita antes del enlace "Leer la política" (se retiró `ml-1`, ya no hace falta). |
| `src/components/layout/Footer.astro` | Corrección de espacio: "Aviso legal (provisional)" y "Política de privacidad (provisional)". |
| `reports/2026-12-01_lexb-ajustes.md` | Este reporte. |

---

## Verificación de la imagen del hero

- Dimensiones y formato finales: **1600×1200, WebP** (`sharp`).
- Recorte visual de la zona izquierda (aprox. x=100–400, y=150–450) revisado a escala: **sin letras ni costuras evidentes**.
- `alt` del hero intacto: `"Composición editorial con formas arquitectónicas geométricas."`
- `Hero.astro` no se modificó: sin cambios de layout.

Evidencia de assets en `/tmp/opencode/hero-inspect/`:
- `orig-zone.png` (antes, con "LA / LEX AUREA") vs `final-verify.png` (después, limpio).
- `edited-zoom.png` y `edited-zoom-norm.png` (zoom + contraste sobre la zona parcheada).
- Diff contra el original: cambios concentrados en la zona del wordmark; el resto son diferencias menores de recompresión WebP.

---

## Diferencial — sin números

- `dist/index.html`: la sección `#diferencial` **no contiene** `01/02/03`; conserva Diversidad, Estrategia y Confianza.
- Metodología (`#metodologia`) conserva **01, 02, 03, 04**.
- Sin referencias huérfanas: `rg` confirma que `differentiators[].number` ya no existe; `item.number` solo se usa en Metodología vía `Step.number`.
- Composición: icono arriba a la izquierda, título y descripción debajo; alturas y espaciado uniformes; separadores verticales en desktop y horizontales en móvil.

---

## Correcciones de copy (ortografía / espacios)

No se encontraron faltas de ortografía ni tildes incorrectas en el copy visible (revisados `src/data/*.ts`, `src/components/**/*.astro`, `src/pages/*.astro`). Se mantuvo el copy aprobado por el brief.

Se corrigieron **faltantes de espacio** detectados en el DOM renderizado (no eran erratas del brief):

| Antes | Después |
|-------|---------|
| `Acepto la política de privacidad(obligatorio).` | `Acepto la política de privacidad (obligatorio).` |
| `Aviso legal(provisional)` | `Aviso legal (provisional)` |
| `Política de privacidad(provisional)` | `Política de privacidad (provisional)` |

Causa: el whitespace del texto terminaba en salto de línea antes de un `<span>`, y Astro lo recortaba. Solución: espacios explícitos `{" "}`.

Consistencia de marca verificada: "Lex&B", "Estudio Jurídico", "WhatsApp", "Facebook", "Política de privacidad", "Aviso legal". No se alteraron textos de Diversidad/Estrategia/Confianza ni de Metodología.

---

## Ajustes de alineación / espaciado

Tras revisar las capturas a 360, 390, 768, 1024 y 1440:

- **Hero:** texto y CTAs sin solapamientos; línea inferior correcta; imagen sin texto incrustado.
- **Presentación:** dos columnas alineadas; tarjeta decorativa correcta.
- **Deudas:** lista, nota y CTA sin desbordes; composición circular centrada.
- **Áreas:** tarjetas de igual altura en grid (768+); "Conocer servicio" alineado al pie; en móvil se apilan correctamente.
- **Diferencial:** nueva composición sin huecos; títulos e iconos alineados.
- **Metodología:** timeline horizontal (desktop) y vertical (móvil) sin desalineaciones.
- **CTA final, Contacto y Footer:** columnas, gaps y ritmo vertical correctos; formulario y etiquetas legibles.
- **Sin overflow horizontal** en ningún breakpoint revisado.

No se rediseñaron secciones ni se cambiaron tokens.

---

## Evidencia de build y checks

```text
$ npx astro check
Result (35 files):
- 0 errors
- 0 warnings
- 0 hints

$ npm run build
[build] 4 page(s) built in 812ms
[build] Complete!
[@astrojs/sitemap] `sitemap-index.xml` created at dist
```

- `dist/` **no contiene** "Lex Aurea" (búsqueda en HTML/CSS/JS).
- `dist/images/hero-arquitectura.webp`: 1600×1200, WebP.
- Sección Diferencial en `dist/index.html`: sin `01/02/03`; Metodología con `01–04`.

---

## Evidencia Playwright (Chromium headless, `astro preview`)

| Ancho | Overflow horizontal | Errores de consola | Diferencial 01/02/03 | Metodología |
|-------|---------------------|--------------------|----------------------|-------------|
| 360   | No                  | 0                  | No                   | 01,02,03,04 |
| 390   | No                  | 0                  | No                   | 01,02,03,04 |
| 768   | No                  | 0                  | No                   | 01,02,03,04 |
| 1024  | No                  | 0                  | No                   | 01,02,03,04 |
| 1440  | No                  | 0                  | No                   | 01,02,03,04 |

- Imagen del hero cargada correctamente en todos los anchos (`naturalWidth=1600`, `naturalHeight=1200`, `complete=true`).
- Capturas generadas en `/tmp/opencode/lexb-qa/` (hero + Diferencial) y `/tmp/opencode/lexb-sections/` (todas las secciones).

---

## `git diff --stat`

```text
 public/images/hero-arquitectura.webp          | Bin 13716 -> 11868 bytes
 src/components/layout/Footer.astro            |   4 ++--
 src/components/sections/Differentiators.astro |  14 +++-----------
 src/components/ui/ContactForm.astro           |   6 +++---
 src/data/differentiators.ts                   |   3 ---
 src/data/types.ts                             |   1 -
 6 files changed, 8 insertions(+), 20 deletions(-)
```

Solo cambios intencionales. Sin commits ni push.

---

## Pendientes / observaciones

- El PR #1 (`develop → main`) sigue abierto; estos cambios quedan en el working tree para que el Orchestrator los commitee en `develop`.
- Las menciones históricas a "Lex Aurea" en `.docs/` son registro documental (dominio del Architect); no aparecen en `src/`, `public/` ni `dist/`.
- La URL de Facebook sigue pendiente (no se renderiza enlace roto).
- Los textos legales (`/aviso-legal`, `/privacidad`) siguen marcados como provisionales, a la espera de validación legal.

---

## Auditoría — Ajustes

> **Auditado:** 2026-12-01
> **Auditor:** Agente Auditor
> **Veredicto global:** APROBADO
> **Fuente de verdad:** `.docs/` (requirements → architecture → decisions → plan → código) + `/tmp/opencode/lexb-brief.md`
> **Alcance:** working tree sin commit · 6 archivos (`git diff --stat`)

**Contexto cargado desde .docs:** Lex&B · Astro 7.4.x + Tailwind 4.3.x + TS strict · 15 requisitos (TR-01..TR-15) · 6 ADRs (ADR-001..ADR-006) · 4 docs de arquitectura.

### Hallazgos

| # | Severidad | Área | Hallazgo | Estado |
|---|-----------|------|----------|--------|
| — | — | — | Sin hallazgos: no se detectó ninguna desviación respecto a `.docs/` ni al brief. | — |

**Total de criterios evaluados:** 9 · **Aprobados:** 9 [✓] · **Observaciones:** 0 [!] · **Fallidos:** 0 [✗]

| Criterio | Fuente | Veredicto |
|----------|--------|-----------|
| Solo cambios intencionales (6 archivos), `.docs/` intacto | `git status` / `git diff --stat` | [✓] |
| Imagen 1600×1200 WebP, texto incrustado eliminado | Brief §6 / reporte | [✓] |
| Diferencial sin 01/02/03; Metodología conserva 01–04 | `mvp-scope.md` F/G, ADR-006 | [✓] |
| Composición Diferencial (icono→título→desc., 3 col desktop / apilado móvil) | Brief §5.F | [✓] |
| Ortografía y copy contra brief (tildes, marca, WhatsApp, Facebook, legales) | Brief §2/§5/§9 | [✓] |
| Alineación/espacios y 0 overflow en 360/390/768/1024/1440 | TR-04, `mvp-scope.md` | [✓] |
| Áreas: tarjetas de igual altura y "Conocer servicio" alineado (desktop) | `mvp-scope.md` E | [✓] |
| Regresiones: build + `astro check` en verde; WhatsApp/form/SEO/a11y intactos | TR-10, TR-11, TR-12, TR-13 | [✓] |

### Evidencia ejecutada

**1. Cambios y documentación**

```text
$ git diff --stat
 public/images/hero-arquitectura.webp          | Bin 13716 -> 11868 bytes
 src/components/layout/Footer.astro            |   4 ++--
 src/components/sections/Differentiators.astro |  14 +++-----------
 src/components/ui/ContactForm.astro           |   6 +++---
 src/data/differentiators.ts                   |   3 ---
 src/data/types.ts                             |   1 -
 6 files changed, 8 insertions(+), 20 deletions(-)
```

`git status --short .docs/` → vacío (`.docs/` intacto). Rama actual: `develop`. Sin commits.

**2. Imagen del hero — verificación cuantitativa de píxeles**

Conteo de píxeles con luminancia `L = 0.2126R + 0.7152G + 0.0722B < 100` (bajo `sharp`, WebP decodificado a raw RGBA 1600×1200):

| Región | Imagen original (HEAD) | Imagen actual |
|--------|------------------------|---------------|
| Antiguo texto `x=125..345, y=170..375` | **6640 / 45100** oscuros (14.723 %), `minL=10.7` | **0 / 45100** oscuros (**0.000 %**), `minL=224.9` |
| Zona amplia `x=110..360, y=150..400` (incluye línea dorada `x≈120`) | 6640 / 62500 (10.624 %), `minL=10.7` | **0 / 62500** (**0.000 %**), `minL=105.5` |

- La métrica detecta el wordmark en el original (14.7 % de píxeles oscuros) y da **0** en la versión actual: el texto "LA / LEX AUREA" fue eliminado.
- La línea dorada (`x≈120`) queda por encima del umbral (`minL=105.5 > 100`), por lo que no contamina el conteo.
- Recorte generado (`x=0..520, y=100..480`, escalado ×2) e inspeccionado visualmente: sin letras ni trazas del wordmark.
- Metadata: `file` → `Web/P image, VP8 encoding, 1600x1200`; `naturalWidth=1600`, `naturalHeight=1200`, `complete=true` en navegador.

**3. Diferencial vs Metodología en `dist/index.html`**

```text
#diferencial : numeric-tokens = []          → h3: Diversidad, Estrategia, Confianza
#metodologia : numeric-tokens = ["01","02","03","04"] → h3: Primer contacto, Evaluación, Estrategia, Acompañamiento
"Lex Aurea" en dist/index.html: false
Ocurrencias globales de 01/02/03/04 como nodo: 1 cada una (solo Metodología)
```

**4. Playwright/Chromium (astro preview, `reducedMotion: reduce`)**

| Ancho | Overflow H | Errores consola | `#diferencial` 01/02/03 | `#metodologia` | Tarjetas de áreas | Contacto/Footer |
|-------|-----------|-----------------|--------------------------|----------------|-------------------|-----------------|
| 360   | No (360=360) | 0 | No | 01,02,03,04 | apiladas (1 col) | sin solape |
| 390   | No (390=390) | 0 | No | 01,02,03,04 | apiladas (1 col) | sin solape |
| 768   | No (768=768) | 0 | No | 01,02,03,04 | 710 / 710 / 710 px | sin solape |
| 1024  | No (1024=1024) | 0 | No | 01,02,03,04 | 797 / 797 / 797 px | sin solape |
| 1440  | No (1440=1440) | 0 | No | 01,02,03,04 | 719 / 719 / 719 px | sin solape |

- Secciones A–J presentes en todos los anchos: `inicio, nosotros, servicios, areas, diferencial, metodologia, cta, contacto, footer`. Un solo `h1`.
- Diferencial: en 1024/1440 las 3 columnas comparten `iconTop/titleTop/pTop` (4249/4317/4362 y 4308/4376/4428) e `iconLeft=titleLeft=pLeft` por columna → alineación consistente; 768 y móvil apilados con separadores horizontales (`border-t`), desktop con separador vertical (`lg:border-l`).
- Áreas: "Conocer servicio" comparte `linkBottom` y `cardBottom` en cada fila (desktop 3833/3866 y 3870/3903), por `mt-auto` → alineado al pie; alturas iguales por fila.
- Contacto/Footer: `contactBottom == footerTop` (6605 == 6605) → adyacentes, sin solape (el desplazamiento de 12 px con movimiento activo es el `translateY` de `data-reveal`, no layout). Formulario sin solape entre campos.
- Capturas en `/tmp/opencode/audit-qa/` (`hero-*`, `diferencial-*`, `contacto-*`, `footer-*`); recorte del hero y verificación en `/tmp/opencode/audit-hero-*`.

**5. Ortografía / copy (contra brief vinculante)**

- Títulos y párrafos de A–J coinciden literalmente con el brief (Hero, Presentación, Negociación de deudas, Áreas, Diferencial, Metodología, CTA final, Contacto, Footer). Sin cambio de copy aprobado.
- Marca consistente: `Lex&B`, `Estudio Jurídico`, `WhatsApp`, `Facebook`, `Política de privacidad`, `Aviso legal`. Sin `Lex Aurea`/`LEX AUREA` en `src/`, `public/` ni `dist/`.
- Tildes correctas en todos los textos revisados (`asesoría`, `jurídico`, `negociación`, `situación`, `atención`, `acompañamiento`, `información`, `política`). Sin faltas detectadas.
- Correcciones de espacio verificadas en DOM renderizado: `Acepto la política de privacidad (obligatorio).` · `Aviso legal (provisional)` · `Política de privacidad (provisional)`.

**6. Regresiones, SEO y accesibilidad**

```text
$ npm run build   → 4 page(s) built · Complete! · sitemap-index.xml creado
$ npx astro check → Result (35 files): 0 errors · 0 warnings · 0 hints
```

- SEO intacto: `title`, `description`, `canonical` (`https://lexb.example/`), OG/Twitter, `robots.txt`, `sitemap-index.xml`, JSON-LD `LegalService` (`Lex&B`).
- WhatsApp: 9 enlaces a `https://wa.me/51968366603` con los 5 mensajes contextuales (general/deudas/civil/familia/penal).
- Formulario maqueta: `button type="button"`, sin `action`, nota "Formulario de demostración"; los 6 campos tienen `<label>` asociado.
- A11y: `lang="es"`, `main#contenido`, único `h1`, imagen con `alt` + `width`/`height` + `fetchpriority="high"`, 0 enlaces sin nombre accesible.

### Confirmaciones explícitas

- [✓] Texto de la imagen eliminado: 0 píxeles oscuros en la zona del antiguo wordmark (antes 6640), sin trazas visibles en recorte.
- [✓] Números fuera de Diferencial: `#diferencial` sin 01/02/03; `#metodologia` conserva 01–04; `Differentiator` ya no declara `number`.
- [✓] Ortografía correcta: copy conforme al brief, sin faltas ni cambios no aprobados; espacios legales corregidos.
- [✓] Alineación/espacios sin problemas bloqueantes: 0 overflow horizontal, 0 errores de consola (360–1440), tarjetas alineadas, footer/formulario sin solapes.

**Acción requerida:** ninguna. Aprobado para que el Orchestrator commitee en `develop`.
