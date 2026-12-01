# Estrategia de estilos y sistema de diseño — Lex&B

> **Referencias:** ADR-003 (estrategia de estilos), ADR-006 (identidad visual Lex&B)
> **Última actualización:** 2026-11-30
> **Sustituye a:** identidad Lex Aurea (ADR-005, supersedido)

Este documento define cómo se escriben los estilos, qué tokens existen y qué reglas visuales son vinculantes. Cualquier desviación requiere un ADR nuevo.

## Base técnica

- **Tailwind CSS 4.3.x** integrado con **`@tailwindcss/vite` 4.3.x** desde `astro.config.mjs`.
- **CSS-first.** La configuración vive en `src/styles/global.css` con `@import "tailwindcss"` y `@theme`.
- **No existe `tailwind.config.js` ni `postcss.config.js`.** No se instala Autoprefixer: Tailwind 4 lo gestiona.
- El escaneo de clases es automático. Si se requiere excluir o incluir una ruta, se usa `@source` en el CSS, nunca un array `content`.
- `global.css` se importa una sola vez, en `src/layouts/BaseLayout.astro`.

### Configuración esperada en Astro

```js
// astro.config.mjs
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://lexb.example", // placeholder documentado — reemplazar antes de producción
  output: "static",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
```

### Archivo global

```css
/* src/styles/global.css */
@import "tailwindcss";

@theme {
  /* tokens — ver tabla siguiente */
}

@layer base {
  /* reset mínimo, tipografía base, foco visible */
}
```

## Paleta

La identidad Lex&B es editorial y contemporánea: **negro carbón** y **marfil**, con **dorado champán metálico** como acento decorativo. El dorado **nunca** es color de cuerpo; su uso para texto depende del fondo y requiere la variante accesible correspondiente.

| Token | Valor | Uso | Contrastes clave |
|-------|-------|-----|------------------|
| `--color-carbon` | `#171717` | Fondo oscuro principal; texto sobre claro | 15.8:1 sobre marfil |
| `--color-black-deep` | `#101010` | Fondo oscuro profundo (hero, CTA final) | — |
| `--color-graphite` | `#292929` | Superficie oscura secundaria; texto alterno sobre claro | 12.8:1 sobre marfil |
| `--color-ivory` | `#F4F0E8` | Fondo claro principal | — |
| `--color-warm-white` | `#FAF9F6` | Superficies alternas, tarjetas | — |
| `--color-gold` | `#C5A46D` | Acento **decorativo**: líneas, detalles, iconos | 8.2:1 sobre carbón; 1.9:1 sobre marfil (**no texto**) |
| `--color-gold-light` | `#D9C49A` | Acento sobre fondo oscuro: texto, iconos, líneas | 10.5:1 sobre carbón |
| `--color-gold-ink` | `#7A5A2A` | Dorado **accesible para texto/iconos/bordes sobre claro** | 5.5:1 sobre marfil |
| `--color-gray` | `#898989` | Texto secundario sobre oscuro; borde de formulario sobre claro | 5.1:1 sobre carbón; 3.1:1 sobre marfil (borde) |
| `--color-muted-ink` | `#5C5C5C` | Texto secundario sobre fondo claro | 5.9:1 sobre marfil |
| `--color-line` | `#D8D2C6` | Bordes y separadores decorativos sobre claro | Decorativo (no texto) |
| `--color-danger` | `#9B2C2C` | Mensajes de error (si se implementan) | 6.6:1 sobre marfil |

### Reglas de uso del dorado

1. **Decorativo** (`--color-gold`, `--color-gold-light`): líneas finas, separadores, iconos sobre fondo oscuro, detalles, subrayados. No texto de párrafo.
2. **Texto sobre fondo oscuro:** usar `--color-gold-light` (`#D9C49A`), que supera 4.5:1. `--color-gold` también cumple sobre oscuro, pero se reserva para iconos/líneas para mantener jerarquía.
3. **Texto sobre fondo claro:** usar **siempre** `--color-gold-ink` (`#7A5A2A`). El dorado ornamental `#C5A46D` no cumple AA sobre marfil y está prohibido como texto.
4. **Botón principal dorado:** fondo `--color-gold` con texto `--color-carbon` (contraste del par ≥ 8:1). En hover, `--color-gold-light` o un oscurecimiento sutil del fondo; mantener contraste.
5. No usar dorado brillante, amarillo intenso, degradados metálicos excesivos ni sombras doradas. El dorado debe sentirse metálico y elegante, no ostentoso.
6. No introducir colores fuera de esta paleta sin ADR. Los estados semánticos (`danger`, `success`) se definen como tokens si el formulario los necesita.

### Contraste obligatorio (WCAG 2.2 AA)

| Combinación | Ratio aprox. | Uso permitido |
|-------------|--------------|---------------|
| `ivory` / `warm-white` texto sobre `carbon` | 15.8–17.0:1 | Texto normal ✅ |
| `gold-light` sobre `carbon` | 10.5:1 | Texto, iconos, enlaces ✅ |
| `gray` sobre `carbon` | 5.1:1 | Texto secundario sobre oscuro ✅ |
| `graphite` sobre `ivory` | 12.8:1 | Texto normal sobre claro ✅ |
| `muted-ink` sobre `ivory` | 5.9:1 | Texto secundario sobre claro ✅ |
| `gold-ink` sobre `ivory` / `warm-white` | 5.5–6.0:1 | Texto y enlaces sobre claro ✅ |
| `gray` como borde sobre `ivory` / `warm-white` | 3.1–3.3:1 | Bordes de formulario no textuales ✅ |
| `gold` sobre `ivory` / `warm-white` | 1.9–2.0:1 | **Solo decorativo** ❌ texto |
| `gold` sobre `carbon` | 8.2:1 | Iconos/líneas; texto reservado a `gold-light` ✅ |

- Los bordes de campos de formulario usan `--color-gray` (≥ 3:1) o `--color-gold-ink`. Prohibido `--color-line` como único borde de un campo.
- Nunca comunicar información solo por color.

## Tipografía

| Rol | Familia | Pesos | Uso |
|-----|---------|-------|-----|
| Display | **Cormorant Garamond** | 600, 700 | H1–H2, cifras destacadas, wordmark |
| Cuerpo | **Inter** | 400, 500, 600 (variable) | Párrafos, navegación, botones, UI |

El brief permite DM Serif Display / Playfair Display y Manrope / DM Sans; se **reutilizan Cormorant Garamond + Inter** por continuidad de assets self-hosted y licencia SIL OFL. Un cambio de familia requiere ADR.

- Fuentes **self-hosted** en `public/fonts/` en formato `woff2`, subset latin. Sin Google Fonts en runtime para evitar conexiones de terceros y CLS.
- `font-display: swap` en todos los `@font-face`.
- Se cargan como máximo **3 archivos** de fuente. Inter puede usarse como fuente variable.
- Tamaños base (mobile → desktop):

| Token | Móvil | Desktop | Interlineado | Uso |
|-------|-------|---------|-------------|-----|
| `--text-display-xl` | 2.75rem | 4.5rem | 0.95 | H1 del hero |
| `--text-display-lg` | 2.25rem | 3.25rem | 1.0 | H2 de sección |
| `--text-display-md` | 1.75rem | 2.25rem | 1.1 | H3 destacado |
| `--text-body-lg` | 1.125rem | 1.25rem | 1.65 | Entradilla |
| `--text-body` | 1rem | 1.0625rem | 1.7 | Párrafo |
| `--text-sm` | 0.875rem | 0.875rem | 1.5 | Metadatos, etiquetas |
| `--text-xs` | 0.75rem | 0.75rem | 1.4 | Legal, notas |

- Los títulos usan `text-wrap: balance`; los párrafos, `text-wrap: pretty`.
- Longitud de línea objetivo: 60–72 caracteres (`max-width: 68ch` en prosa).
- No se usa tracking negativo agresivo; en display se permite `letter-spacing: -0.01em`.
- Etiquetas de sección en mayúsculas (`ESTUDIO JURÍDICO`, `ÁREA DESTACADA`) con `letter-spacing: 0.12em`, tamaño `--text-xs`/`--text-sm` y `--color-gold-ink` (claro) o `--color-gold-light` (oscuro).

## Tokens en `@theme`

```css
@theme {
  --color-carbon: #171717;
  --color-black-deep: #101010;
  --color-graphite: #292929;
  --color-ivory: #f4f0e8;
  --color-warm-white: #faf9f6;
  --color-gold: #c5a46d;
  --color-gold-light: #d9c49a;
  --color-gold-ink: #7a5a2a;
  --color-gray: #898989;
  --color-muted-ink: #5c5c5c;
  --color-line: #d8d2c6;
  --color-danger: #9b2c2c;

  --font-display: "Cormorant Garamond", ui-serif, Georgia, serif;
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;

  --text-display-xl: clamp(2.75rem, 6vw, 4.5rem);
  --text-display-lg: clamp(2.25rem, 4vw, 3.25rem);
  --text-display-md: clamp(1.75rem, 3vw, 2.25rem);
  --text-body-lg: clamp(1.125rem, 1.5vw, 1.25rem);

  --radius-sm: 2px;
  --radius-md: 4px;
  --radius-lg: 8px;

  --shadow-card: 0 1px 2px rgb(16 16 16 / 0.10), 0 12px 32px -16px rgb(16 16 16 / 0.30);
  --shadow-lift: 0 2px 4px rgb(16 16 16 / 0.14), 0 24px 48px -24px rgb(16 16 16 / 0.42);

  --ease-out-soft: cubic-bezier(0.22, 1, 0.36, 1);
}
```

- Los nombres generan utilidades (`bg-carbon`, `text-gold-ink`, `font-display`).
- Los valores deben existir **solo** aquí. No se duplican hex en componentes.
- Si un valor no encaja en la escala, se usa un arbitrary value puntual (`max-w-[68ch]`) y se documenta en el PR; no se crea un token nuevo sin necesidad repetida.

## Espaciado, layout y ritmo

- Contenedor: `max-width: 72rem` (1152 px), padding lateral `1.25rem` móvil / `2rem` tablet / `2.5rem` desktop.
- Secciones: `padding-block` de `4rem` móvil y `6.5rem` desktop. El hero usa `min-height: 88svh` (rango 85–100% del viewport) sin forzar scroll.
- Escala de espaciado basada en Tailwind (`4`, `6`, `8`, `12`, `16`, `24`). No se usan valores sueltos fuera de la escala salvo layout.
- Ritmo de fondos: **oscuro** (`black-deep`/`carbon`) → **claro** (`ivory`) → **oscuro** (`carbon`/`graphite`) → **claro** (`ivory`) → **oscuro** (`black-deep`), según la estructura A–J.
- Grid de áreas: 1 columna móvil, 2 tablet, 3 desktop. Diferencial: 1 / 3. Metodología: vertical móvil, horizontal desktop.
- Separadores: línea de `1px` `--color-line` sobre claro y `--color-gold`/`gold-light` con opacidad controlada sobre oscuro; nunca sombras duras para dividir secciones.

## Componentes visuales

Dirección general: composiciones limpias, espacios amplios, líneas finas doradas e iconografía lineal. Prohibido el cristal/glassmorphism excesivo, las sombras dramáticas, los degradados saturados y los bordes redondeados grandes.

### Botones

| Variante | Fondo | Texto | Borde | Uso |
|----------|-------|-------|-------|-----|
| Primario (dorado) | `gold` | `carbon` | `gold` | CTA principal sobre fondo oscuro y claro |
| Primario (oscuro) | `carbon` | `ivory` | `carbon` | CTA sobre fondo claro |
| Secundario | transparente | según fondo | `gold-ink` (claro) / `gold-light` (oscuro) | CTA alternativo |
| Enlace | — | `gold-ink` (claro) / `gold-light` (oscuro) | — | Navegación textual |

- Altura mínima 44 px; padding horizontal `1.25rem`–`1.5rem`.
- Radio `--radius-sm` (2 px): la identidad es editorial, no redondeada.
- Transición de `background-color`, `color` y `border-color` de 150 ms.
- Foco: `outline: 2px solid var(--color-gold-ink)` sobre claro y `outline: 2px solid var(--color-gold-light)` sobre oscuro, `outline-offset: 2px`, siempre visible.

### Tarjetas (áreas y diferencial)

- Fondo `warm-white` sobre sección `ivory`, o `graphite`/`carbon` sobre sección oscura.
- Borde `1px --color-line` (claro) o `1px` dorado translúcido (oscuro), radio `--radius-lg`.
- Sin sombra por defecto; `--shadow-card` solo al hover en tarjetas interactivas.
- Padding `1.5rem` móvil / `2rem` desktop.
- Icono lineal de 24–28 px con `--color-gold-ink` (claro) o `--color-gold-light` (oscuro).

### Formulario

- Labels visibles y asociados con `for`/`id`. Prohibido placeholder como única etiqueta.
- Inputs con altura mínima 44 px, borde `--color-gray` (≥ 3:1), fondo `warm-white`, radio `--radius-sm`.
- Estado de foco con borde `gold-ink` y `outline` visible; error con `--color-danger` y texto, no solo color.
- Mensaje de maqueta visible junto al botón: el formulario no envía datos.
- El botón de envío es `type="button"` si no hay acción; si se usa `type="submit"`, el formulario debe impedir el envío y mostrar el aviso.
- La casilla de privacidad y la advertencia de no compartir datos confidenciales son visibles sin interactuar.

### Aviso de maqueta / advertencia

Componente visual sobrio, no un banner amarillo:

```
Borde izquierdo gold · fondo warm-white (claro) o graphite (oscuro) · texto sm
"Formulario de demostración. En esta versión no se envían datos."
```

### Botón flotante de WhatsApp

- Fijo, esquina inferior derecha, área táctil ≥ 44 px, icono WhatsApp monocromo.
- Fondo `gold` con icono `carbon` o fondo `carbon` con borde `gold`; mantener contraste y no tapar contenido en móvil.
- `aria-label="Escribir por WhatsApp"`; respeta `prefers-reduced-motion`.

## Movimiento

- Animaciones discretas: fade/translate de 8–16 px, duración 200–400 ms, `--ease-out-soft`.
- Aparición progresiva al entrar en viewport con `IntersectionObserver` (< 2 KB) y fallback sin JS: el contenido es visible por defecto.
- Scroll suave para anclas, condicionado a `prefers-reduced-motion`.
- Respetar `prefers-reduced-motion: reduce` desactivando transforms, scroll suave y animaciones no esenciales.
- Prohibido: parallax, autoplay de carruseles, animaciones infinitas y scroll-jacking.
- El contenido debe ser visible sin JS y sin animaciones.

## Reglas de escritura CSS

1. Priorizar utilidades en el markup. `@apply` solo para patrones repetidos 3+ veces o estados complejos.
2. Estilos de componente dentro de `<style>` del `.astro` cuando sean específicos; nunca estilos globales nuevos sin justificación.
3. Prohibido `!important`.
4. Prohibidos selectores por ID y anidamiento profundo (> 2 niveles).
5. Variables CSS para valores que cambian por contexto (ej. sección oscura), no para cada medida.
6. Cero CSS muerto: si una clase no se usa en el mes, se elimina.

## Accesibilidad visual

- Contraste mínimo 4.5:1 para texto normal y 3:1 para texto grande (≥ 24 px o ≥ 18.66 px bold) y elementos no textuales.
- Nunca comunicar información solo por color.
- Foco visible en todos los elementos interactivos, incluidos enlaces del footer y botón flotante.
- Áreas táctiles ≥ 44×44 px.
- El menú móvil debe ser operable por teclado y anunciar su estado (`aria-expanded`).

## Checklist de estilo para el Executor

- [ ] `@import "tailwindcss"` y `@theme` en `src/styles/global.css`.
- [ ] Sin `tailwind.config.*` ni `postcss.config.*`.
- [ ] Fuentes self-hosted con `font-display: swap`.
- [ ] Ningún hex fuera de `global.css`.
- [ ] Dorado ornamental solo decorativo; `gold-ink` para texto sobre claro; `gold-light` para texto sobre oscuro.
- [ ] Bordes de formulario ≥ 3:1.
- [ ] Foco visible en todos los interactivos.
- [ ] `prefers-reduced-motion` respetado.
- [ ] Sin scroll horizontal a 360 px.
