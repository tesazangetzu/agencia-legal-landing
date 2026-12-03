# ADR-006: Identidad visual Lex&B

**Estado:** ACEPTADO
**Fecha:** 2026-11-30
**Sustituye a:** [ADR-005](ADR-005-identidad-visual.md) (Lex Aurea)

**Contexto:**
El programador aprobó un rebrand completo: la landing deja de usar la identidad placeholder "Lex Aurea" (tinta azul-noche + latón; secciones de Equipo, Testimonios y FAQ) y pasa a **Lex&B**, un estudio jurídico peruano. El brief vinculante está en `/tmp/opencode/lexb-brief.md` y define marca, concepto, paleta, tipografía, estructura de secciones y datos reales confirmados.

El objetivo es que la landing transmita profesionalismo, confianza, modernidad y calidad; que no parezca una plantilla genérica de abogados ni un sitio antiguo o excesivamente institucional. Debe sentirse como el sitio de una firma legal moderna, elegante y competitiva.

La identidad debe poder implementarse con los assets ya disponibles (Cormorant Garamond + Inter self-hosted) y ser reemplazable por el logo real del cliente sin reescribir componentes.

## Decisión

Adoptar la identidad **Lex&B — Estudio Jurídico**:

- **Nombre:** Lex&B.
- **Descriptor:** Estudio Jurídico.
- **Concepto creativo:** *"Claridad y estrategia para resolver tus desafíos legales."*
- **Personalidad:** seria, moderna, elegante, profesional, cercana sin perder formalidad, estratégica y confiable.
- **Dirección visual:** editorial jurídica contemporánea de alto contraste; fondos oscuros para el hero y secciones de impacto, marfil/blanco cálido para contenido; dorado champán exclusivamente como acento decorativo.
- **Tono de copy:** primera persona plural, frases claras, verbos concretos; sin jerga innecesaria ni promesas de resultado.
- **Fotografía/recursos:** arquitectura corporativa, interiores elegantes, texturas sobrias, iluminación cinematográfica; sin balanzas, martillos ni columnas griegas; sin stock evidente.
- **Iconografía:** lineal minimalista (Lucide o equivalente), SVG inline; sin fuente de iconos.
- **Logo:** wordmark tipográfico **Lex&B** provisional (Cormorant Garamond, tracking amplio), reemplazable por el archivo original del cliente. Monograma opcional para favicon.

> **Actualización 2026-12-01:** el cliente entregó el logo definitivo y el set de favicons. La landing usa el PNG real con transparencia (`public/images/logo-without-bg.png`). Esta enmienda no cambia la identidad, la paleta ni la tipografía; el detalle se registra en [ADR-007](ADR-007-logo-definitivo-y-favicons.md), que **complementa** (no supersede) a ADR-006.

### Paleta aprobada

| Rol | Hex | Token |
|-----|-----|-------|
| Negro carbón | `#171717` | `--color-carbon` |
| Negro profundo | `#101010` | `--color-black-deep` |
| Grafito | `#292929` | `--color-graphite` |
| Dorado champán | `#C5A46D` | `--color-gold` |
| Dorado claro | `#D9C49A` | `--color-gold-light` |
| Marfil | `#F4F0E8` | `--color-ivory` |
| Blanco cálido | `#FAF9F6` | `--color-warm-white` |
| Gris secundario | `#898989` | `--color-gray` |

Tokens derivados para accesibilidad (no forman parte de la paleta de marca, son necesarios para cumplir AA):

| Rol | Hex | Token | Justificación |
|-----|-----|-------|---------------|
| Dorado accesible sobre claro | `#7A5A2A` | `--color-gold-ink` | El dorado `#C5A46D` solo alcanza ~1.9:1 sobre marfil; esta variante alcanza ~5.5:1 para texto/enlaces/iconos. |
| Texto secundario sobre claro | `#5C5C5C` | `--color-muted-ink` | `#898989` no cumple AA como texto sobre claro (~3.1:1); esta variante alcanza ~5.9:1. |
| Línea decorativa | `#D8D2C6` | `--color-line` | Separadores sobre claro; no se usa como texto ni como único borde de campo. |
| Error | `#9B2C2C` | `--color-danger` | Estado semántico si se implementa validación visual. |

### Tipografía aprobada

| Rol | Familia | Pesos | Licencia |
|-----|---------|-------|----------|
| Display | Cormorant Garamond | 600, 700 | SIL Open Font License |
| Cuerpo / UI | Inter | 400, 500, 600 (variable) | SIL Open Font License |

Ambas se self-hostean en `public/fonts/` (woff2, subset latin). No se usan Google Fonts en runtime. El brief permite DM Serif Display / Playfair Display y Manrope / DM Sans; se reutilizan Cormorant + Inter por continuidad de assets, licencia y coherencia editorial.

### Uso del dorado

1. **Decorativo** (`--color-gold`, `--color-gold-light`): líneas, separadores, iconos sobre oscuro, detalles y subrayados. No texto de párrafo sobre claro.
2. **Texto sobre fondo oscuro:** `--color-gold-light` (`#D9C49A`, ~10.5:1 sobre carbón).
3. **Texto sobre fondo claro:** `--color-gold-ink` (`#7A5A2A`, ~5.5:1 sobre marfil). El dorado ornamental `#C5A46D` está prohibido como texto sobre claro.
4. **Botón principal:** fondo `--color-gold` con texto `--color-carbon`.
5. Prohibido dorado brillante, amarillo intenso, degradados excesivos y colores saturados. El dorado debe sentirse metálico y elegante, no ostentoso.
6. **Bordes de formulario:** `--color-gray` o `--color-gold-ink`, con contraste ≥ 3:1; nunca `--color-line` como único borde.

### Estructura de secciones aprobada (A–J)

| # | Sección |
|---|---------|
| A | Navbar |
| B | Hero |
| C | Presentación de Lex&B |
| D | Servicio destacado — Negociación de deudas |
| E | Áreas de especialización (Civil, Familia, Penal) |
| F | Diferencial — Por qué Lex&B |
| G | Metodología de atención |
| H | CTA final |
| I | Contacto (formulario visual + WhatsApp + correo + remoto + Facebook) |
| J | Footer |

Se **retiran** Equipo, Testimonios y FAQ, que no forman parte del brief Lex&B.

### Datos confirmados

- WhatsApp: `+51 968 366 603` (`https://wa.me/51968366603`).
- Correo: `lexb331@gmail.com`.
- Modalidad: atención remota.
- Facebook — Lex&B (URL pendiente).
- Dominio: placeholder `https://lexb.example` (no productivo).

**Prohibido inventar:** años de experiencia, clientes, casos ganados, porcentajes de éxito, testimonios, certificaciones, membresías, dirección física, RUC, razón social, horarios, cobertura geográfica específica y nombres de abogados.

## Consecuencias

### Positivas

- Identidad diferenciada de plantillas legales genéricas y de sitios institucionales anticuados.
- Paleta pequeña y accesible; el dorado se usa con moderación y variantes AA documentadas.
- La tipografía serif + sans mantiene autoridad y legibilidad sin introducir nuevas dependencias.
- La estructura A–J prioriza la conversión y da protagonismo comercial a la negociación de deudas.
- Los tokens permiten reemplazar la marca desde `global.css` y `site.ts` sin tocar componentes.
- La prohibición explícita de datos inventados reduce riesgo reputacional y legal.

### Negativas

- Cormorant Garamond tiene menor legibilidad en cuerpos pequeños; se limita a display y títulos.
- El dorado de marca no cumple AA como texto sobre claro; exige disciplina y el token `gold-ink`.
- La estética editorial exige buen copy e imágenes de calidad; sin ellas el diseño se percibe vacío.
- El wordmark provisional quedó reemplazado por el logo definitivo del cliente (ver ADR-007).
- La URL de Facebook y el dominio están pendientes; no se pueden publicar enlaces definitivos.
- La migración desde Lex Aurea implica retirar secciones y datos existentes, con riesgo de referencias huérfanas si no se revisa `index.astro`.

## Alternativas consideradas

| Alternativa | Razón para descartar |
|-------------|---------------------|
| **Conservar ADR-005 (Lex Aurea azul-noche + latón)** | Contradice el brief aprobado por el programador; la marca y la estructura cambian. |
| **Azul marino + dorado clásico** | Previsible y cercano a plantillas de despachos; el brief pide algo contemporáneo. |
| **Monocromo negro/blanco sin acento** | Elegante, pero sin el dorado se pierde el detalle metálico pedido en el brief. |
| **Dorado brillante/amarillo intenso** | Ostentoso y saturado; contradice el brief y falla contraste. |
| **DM Serif Display / Playfair + Manrope** | Válidas, pero implicarían descargar y alojar nuevas fuentes; Cormorant + Inter ya están self-hosted y cumplen el brief. |
| **Equipo/Testimonios/FAQ** | No forman parte del brief; exigirían datos no confirmados (invención prohibida). |

## Impacto en .docs

- `PROJECT.md`: marca, concepto, alcance, paleta y datos confirmados.
- `requirements/mvp-scope.md`: secciones A–J y criterios de aceptación.
- `architecture/styling.md`: tokens, contraste, tipografía, componentes y movimiento.
- `architecture/structure.md`: componentes objetivo, datos, rutas legales y assets.
- `architecture/seo-and-performance.md`: metadatos Lex&B, JSON-LD y dominio placeholder.
- `architecture/deployment.md`: dominio placeholder.
- `decisions/ADR-005-identidad-visual.md`: marcado como SUPERSEDIDO.
- `changelog/2026.md`: registro del rebrand.
