# PROJECT CONTEXT

## Nombre del proyecto

`agencia-legal-landing` — landing estática para un estudio jurídico peruano.

**Marca:** **Lex&B** — **Estudio Jurídico**.

> El rebrand es aprobado y vinculante (ver `decisions/ADR-006-identidad-visual-lexb.md`). La marca, el descriptor, los metadatos y los datos de contacto derivan de un único punto de configuración: `src/data/site.ts`. Reemplazar la marca en el futuro es una edición de ese archivo (más los assets en `public/`), no una búsqueda global en el código. El logotipo es el **archivo real entregado por el cliente** (PNG con transparencia, ver `decisions/ADR-007-logo-definitivo-y-favicons.md`).

---

# Visión

Lex&B es la presencia digital de un **estudio jurídico** que necesita transmitir **profesionalismo, confianza, modernidad y calidad** en los primeros segundos de visita.

El producto no es un portal de gestión legal ni un SaaS. Es una **landing estática de una sola página** cuyo objetivo es que un potencial cliente entienda qué hace el estudio, confíe en él y solicite atención o asesoría legal. La landing debe cargar rápido, leerse sin fricción desde el móvil y sostener una identidad visual elegante y contemporánea, sin parecer una plantilla genérica de abogados.

**Concepto creativo:** *"Claridad y estrategia para resolver tus desafíos legales."*
Combina la solidez de una firma jurídica con una estética contemporánea y sofisticada. Se evita deliberadamente el bufete tradicional, conservador y recargado.

---

# Objetivos de negocio del estudio

La landing debe permitir a Lex&B:

- Presentarse como un estudio jurídico serio y moderno.
- Generar confianza desde el primer impacto visual.
- Presentar sus áreas de especialización.
- **Destacar especialmente el servicio de negociación de deudas.**
- Invitar a contactar mediante WhatsApp y correo.
- Funcionar como primera herramienta comercial para captar potenciales clientes.

Objetivo principal de conversión: **conseguir que el visitante solicite atención o asesoría legal**.

Objetivos medibles del MVP:

| Objetivo | Métrica | Meta |
|----------|---------|------|
| Claridad del mensaje | Usuario identifica el servicio y el estudio sin scroll excesivo | Propuesta de valor en el hero |
| Jerarquía comercial | Negociación de deudas es la sección de mayor peso tras el hero | Sección destacada presente |
| Captación | Clics en CTA de WhatsApp / correo | Instrumentación manual futura |
| Rendimiento | Lighthouse móvil (Performance) | ≥ 95 |
| Accesibilidad | Lighthouse (Accessibility) | ≥ 95 |
| SEO técnico | Lighthouse (SEO) | 100 |
| Estabilidad visual | CLS | < 0.05 |

---

# Filosofía de producto

La landing debe priorizar:

- **Mensaje antes que decoración.** Cada sección responde una pregunta del visitante.
- **Autoridad sin distancia.** Tono profesional, claro y cercano; sin jerga innecesaria.
- **Rendimiento como parte del diseño.** Fuentes, imágenes y JS se presupuestan, no se improvisan.
- **Accesibilidad por defecto.** Contraste, foco visible, navegación por teclado y HTML semántico.
- **Móvil primero.** La mayoría del tráfico de una landing legal llega desde búsqueda y redes en móvil.
- **Simplicidad mantenible.** Una sola página, datos tipados y componentes pequeños.
- **Confianza sin invención.** No se publican logros, cifras, casos, testimonios ni credenciales no confirmadas.

Evitar: carruseles automáticos, animaciones que bloqueen la lectura, librerías de UI pesadas, texto genérico de relleno y efectos visuales que compitan con el contenido. Evitar también los clichés legales (martillos de juez, balanzas gigantes, columnas griegas).

---

# Alcance del MVP

Una landing pública de una sola ruta principal (`/`), en español, con estas secciones en este orden:

| # | Sección | Composición |
|---|---------|-------------|
| A | **Navbar** | Logo real Lex&B (PNG con transparencia, incluye descriptor), enlaces Inicio/Nosotros/Servicios/Contacto, botón "Solicitar asesoría"; transparente sobre hero, sólida al hacer scroll; menú móvil funcional |
| B | **Hero** | Fondo oscuro, imagen arquitectónica a la derecha con overlay, etiqueta, `h1`, texto, CTA a WhatsApp y CTA a servicios; ~85–100% de la altura del viewport |
| C | **Presentación** | Fondo marfil, título editorial + texto en dos columnas, detalles dorados, imagen de apoyo |
| D | **Servicio destacado — Negociación de deudas** | Fondo oscuro, dos columnas, lista de servicios, mensaje destacado y CTA a WhatsApp contextual |
| E | **Áreas de especialización** | Derecho Civil, Derecho de Familia y Derecho Penal en tarjetas con icono lineal, descripción y enlace |
| F | **Diferencial — Por qué Lex&B** | Fondo marfil, tres pilares (Diversidad, Estrategia, Confianza) con detalles dorados |
| G | **Metodología de atención** | Cuatro pasos (01 Primer contacto, 02 Evaluación, 03 Estrategia, 04 Acompañamiento); timeline horizontal en desktop y vertical en móvil |
| H | **CTA final** | Fondo oscuro, título, texto y dos botones (contacto y WhatsApp) |
| I | **Contacto** | WhatsApp, correo, modalidad remota, Facebook y formulario visual no funcional con aviso de privacidad |
| J | **Footer** | Logo real, descripción breve, navegación, áreas, contacto, enlaces legales provisionales y copyright |

Páginas legales mínimas (provisionales, pendientes de validación legal):

- `/aviso-legal`
- `/privacidad`
- `/404`

El detalle funcional y los criterios de aceptación están en `requirements/mvp-scope.md`.

---

# Fuera de alcance (explícito)

El MVP **no incluye**:

- **Backend** de ningún tipo.
- **Base de datos** ni persistencia de datos.
- **Autenticación**, cuentas de usuario o área privada.
- **CMS** o panel de administración.
- **Envío real de formularios** ni integración con email/CRM. El formulario es visual: no simula envíos exitosos ni almacena datos.
- **Pagos** o reservas de consultas.
- **Blog** o publicación de artículos.
- **Equipo, testimonios y FAQ**: no forman parte del brief Lex&B y se retiran de la landing.
- **Internacionalización** (i18n). El producto es monolingüe en español.
- **Deploy ejecutado** en Vercel como parte de este scaffolding. La configuración se documenta; la ejecución corresponde al programador.
- Analítica, cookies de marketing o píxeles de terceros.
- Frameworks de islas (React, Vue, Svelte, Solid) salvo ADR que lo justifique.
- Datos inventados de cualquier tipo: años de trayectoria, clientes, casos ganados, porcentajes de éxito, testimonios, certificaciones, membresías, dirección física, RUC, razón social, horarios o cobertura geográfica específica.

> **¿Por qué no existen `.docs/api/` ni `.docs/database/`?**
> Porque el producto no tiene servidor propio, ni endpoints, ni esquema de datos. El formulario es una maqueta de interfaz: no transmite ni almacena información. Crear documentación de API o base de datos para un sitio estático introduce fuentes de verdad ficticias y contradice el alcance. Si en el futuro se añade captación real, se documentará primero un ADR y después se crearán las carpetas correspondientes.

---

# Stack tecnológico

## Objetivo

| Tecnología | Versión objetivo | Propósito |
|-----------|------------------|-----------|
| Astro | 7.4.x (`7.4.12` al scaffolding) | Framework de sitio estático |
| Tailwind CSS | 4.3.x (`4.3.5` al scaffolding) | Utilidades de estilo |
| `@tailwindcss/vite` | 4.3.x | Integración Tailwind ↔ Vite/Astro |
| TypeScript | 5.x, `strict: true` | Tipado de datos y componentes |
| Node.js | 22 LTS | Runtime de build local/CI |
| Vercel | — | Hosting estático futuro |
| `@astrojs/sitemap` | última compatible | Generación de `sitemap-index.xml` |

## Reglas de versión

- Las versiones se fijan en `package.json` con rangos `~` o `^` según el ADR-001; el lockfile es la referencia reproducible.
- Astro se configura con `output: 'static'` (comportamiento por defecto). No se añaden adaptadores de servidor.
- Tailwind se integra exclusivamente mediante el plugin Vite oficial. No se usa `postcss.config.*` ni `tailwind.config.js` como fuente de tokens.
- No se añaden dependencias sin justificar su peso y su función en un ADR o en el plan del Planner.
- Iconografía: Lucide (o equivalente) como SVG inline; no se instala una fuente de iconos.

## Identidad visual (resumen)

La identidad Lex&B es **editorial jurídica contemporánea**: fondos negro carbón y marfil, acento dorado champán metálico, tipografía serif de display y sans de lectura, y el logo real entregado por el cliente. Los tokens y reglas están en `architecture/styling.md`; las decisiones en `decisions/ADR-006-identidad-visual-lexb.md` y `decisions/ADR-007-logo-definitivo-y-favicons.md`.

| Token | Valor base | Uso |
|-------|-----------|-----|
| `--color-carbon` | `#171717` | Fondo oscuro principal, texto sobre claro |
| `--color-black-deep` | `#101010` | Fondo oscuro profundo (hero, CTA final) |
| `--color-graphite` | `#292929` | Superficie oscura secundaria, texto alterno sobre claro |
| `--color-gold` | `#C5A46D` | Acento decorativo (líneas, detalles, iconos) |
| `--color-gold-light` | `#D9C49A` | Acento sobre fondo oscuro (texto/iconos/líneas) |
| `--color-gold-ink` | `#7A5A2A` | Dorado accesible para texto/iconos/bordes sobre fondo claro |
| `--color-ivory` | `#F4F0E8` | Fondo claro principal |
| `--color-warm-white` | `#FAF9F6` | Superficie clara secundaria / tarjetas |
| `--color-gray` | `#898989` | Texto secundario sobre oscuro; borde de formulario sobre claro |
| `--color-muted-ink` | `#5C5C5C` | Texto secundario sobre claro |
| `--color-line` | `#D8D2C6` | Bordes y separadores decorativos |
| `--font-display` | Cormorant Garamond | Títulos |
| `--font-sans` | Inter | Cuerpo y UI |

---

# Datos de contacto confirmados

| Dato | Valor | Estado |
|------|-------|--------|
| Marca | Lex&B | Confirmado |
| Descriptor | Estudio Jurídico | Confirmado |
| WhatsApp | `+51 968 366 603` (`https://wa.me/51968366603`) | Confirmado |
| Correo | `lexb331@gmail.com` | Confirmado |
| Modalidad | Atención remota | Confirmado |
| Facebook | Lex&B | Confirmado, **URL pendiente** |
| Dominio | `https://lexb.example` | **Placeholder** — reemplazar antes de producción |
| Dirección / RUC / razón social / horarios | — | **No confirmados — prohibido inventar** |

---

# Principios de arquitectura frontend

- **Una página, secciones componentes.** `src/pages/index.astro` compone secciones; cada sección es un `.astro` independiente.
- **Contenido separado de presentación.** Los textos repetibles viven en `src/data/*.ts` tipados; los componentes no hardcodean listas largas.
- **Componentes de UI sin estado global.** Sin stores, sin contexto compartido, sin hidratación.
- **Cero islas por defecto.** La interactividad se resuelve con HTML nativo (anclas, `<details>` si hiciera falta) y JS mínimo para el menú móvil y el scroll del header.
- **CSS-first.** Los tokens se declaran con `@theme` en `src/styles/global.css`; no hay configuración JS de Tailwind.
- **Assets locales.** Imágenes en `public/images/`, fuentes self-hosted en `public/fonts/`.

La estructura objetivo completa está en `architecture/structure.md`.

---

# Rendimiento, SEO y despliegue

- Presupuesto de rendimiento, metadatos, Open Graph y sitemap: `architecture/seo-and-performance.md`.
- Procedimiento y configuración de Vercel: `architecture/deployment.md`.
- Decisión de hosting: `decisions/ADR-004-despliegue-en-vercel.md`.

Resumen de metas:

| Métrica | Presupuesto |
|---------|-------------|
| JS de página (gzip) | < 20 KB |
| CSS crítico (gzip) | < 40 KB |
| LCP (móvil, lab) | < 1.8 s |
| CLS | < 0.05 |
| Peso total inicial | < 800 KB |
| Lighthouse Performance / Accessibility / SEO | ≥ 95 / ≥ 95 / 100 |

---

# Criterios de calidad

| Criterio | Objetivo |
|----------|----------|
| HTML válido y semántico | Sin errores en validador |
| Accesibilidad | WCAG 2.2 AA en contraste, foco y formularios |
| Responsive | Correcto de 360 px a 1440 px (con verificación adicional a 320 px sin overflow) |
| TypeScript | `astro check` sin errores |
| Build | `npm run build` reproducible y sin warnings bloqueantes |
| Contenido | Sin lorem ipsum en secciones visibles; placeholders identificados |
| Veracidad | Prohibido inventar datos no confirmados (ver tabla de contacto y brief) |
| Marca | Reemplazable desde `src/data/site.ts` |
| Identidad | Coherente con ADR-006; dorado usado con moderación |

---

# Visión a largo plazo

El proyecto debe poder evolucionar sin reescribirse a:

- Captación real de leads (endpoint serverless o servicio externo) mediante un ADR nuevo.
- Blog o recursos legales con Content Collections de Astro.
- Multi-página (áreas de práctica con detalle propio).
- i18n español/inglés.
- Analítica respetuosa con la privacidad.

Cada evolución deberá justificarse con un ADR y actualizar este documento antes de implementarse. El MVP se mantiene deliberadamente pequeño: una landing rápida, clara y creíble.
