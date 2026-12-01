# MVP Scope — Landing Lex&B v2.0

> **Referencias:** ADR-001, ADR-002, ADR-003, ADR-004, ADR-006, ADR-007
> **Última actualización:** 2026-12-01
> **Sustituye:** alcance v1.0 (Lex Aurea), 2026-11-19

## Filosofía del MVP

El MVP debe ser **una landing publicable, rápida y creíble**, no un portal legal. Incluye solo las secciones necesarias para que un visitante entienda el servicio, confíe en el estudio y decida contactar. Todo lo que implique backend, persistencia o captación real queda fuera.

La landing se entrega con el contenido confirmado en el brief vinculante. **No se inventan credenciales, casos ganados, años de experiencia, clientes, testimonios, certificaciones, dirección, RUC, razón social, horarios ni reseñas.** Los textos que dependan de datos no confirmados se marcan como pendientes de validación.

**Datos reales confirmados:** WhatsApp `+51 968 366 603` (`https://wa.me/51968366603`), correo `lexb331@gmail.com`, modalidad de atención remota, Facebook — Lex&B (URL pendiente). Dominio placeholder: `https://lexb.example`.

---

## Requerimientos transversales

| ID | Requerimiento | Criterio verificable |
|----|---------------|----------------------|
| TR-01 | Una sola página principal en `/` | `dist/index.html` existe y contiene las secciones A–J en orden |
| TR-02 | Páginas legales `/aviso-legal` y `/privacidad` | Ambas responden 200 y tienen contenido real, marcado como provisional |
| TR-03 | Página `/404` personalizada | Ruta inexistente muestra la 404 del sitio |
| TR-04 | Responsive de 360 px a 1440 px | Sin scroll horizontal; capturas en 360, 390, 768, 1024 y 1440 |
| TR-05 | HTML semántico | `header`, `nav`, `main`, `section`, `footer`; un solo `h1` |
| TR-06 | Accesibilidad WCAG 2.2 AA | Contraste, foco visible, navegación por teclado, labels |
| TR-07 | Sin JS de framework | `dist/_astro/*.js` < 20 KB gzip o inexistente |
| TR-08 | Sin peticiones a terceros | Network sin dominios externos en carga inicial |
| TR-09 | Marca centralizada | Cambiar `site.name` actualiza header, footer, metadatos y JSON-LD |
| TR-10 | TypeScript strict | `astro check` sin errores |
| TR-11 | Build reproducible | `npm ci && npm run build` termina sin errores |
| TR-12 | SEO base | `title`, `description`, canonical, OG y sitemap presentes |
| TR-13 | Sin datos personales | El formulario no envía, no simula éxito ni almacena información |
| TR-14 | Prohibición de datos inventados | Ninguna sección publica datos no confirmados (ver lista del brief) |
| TR-15 | Preferencia de movimiento | `prefers-reduced-motion: reduce` desactiva animaciones no esenciales |

---

## A. Navbar

**Contenido requerido:**

- Logotipo real **Lex&B** (`/images/logo-without-bg.png`, PNG 624×245 con transparencia; incluye monograma, wordmark y descriptor).
- Descriptor **ESTUDIO JURÍDICO** incluido en el logotipo; no duplicarlo como texto si ya aparece en la imagen.
- Enlaces: Inicio, Nosotros, Servicios, Contacto.
- Botón destacado: **"Solicitar asesoría"** (→ `#contacto` o WhatsApp).
- Transparente sobre el hero; sólida al desplazarse.
- En móvil: menú desplegable funcional.

**Criterios de aceptación:**

- [ ] AC-NAV-01: El header es sticky/visible y no tapa el título al navegar por anclas (`scroll-margin-top`).
- [ ] AC-NAV-02: Todos los enlaces tienen texto descriptivo y destino existente (`#inicio`, `#nosotros`, `#servicios`, `#contacto`).
- [ ] AC-NAV-03: Sobre el hero el header es transparente y cambia a fondo sólido al hacer scroll.
- [ ] AC-NAV-04: El menú móvil abre y cierra con JS < 1 KB, anuncia `aria-expanded` y se opera por teclado.
- [ ] AC-NAV-05: El foco es visible en cada enlace y en el botón del menú.
- [ ] AC-NAV-06: El logotipo usa el PNG real con transparencia (`/images/logo-without-bg.png`), con `width`/`height` o `aspect-ratio` explícitos, proporción preservada, `alt` descriptivo («Lex&B — Estudio Jurídico»), sin CLS y reemplazable desde `public/images/` sin alterar el layout.
- [ ] AC-NAV-07: El CTA conduce a `#contacto` sin quedar cubierto por el header.

---

## B. Hero

**Contenido requerido:**

- Ocupa ~85%–100% de la altura inicial del viewport.
- Fondo negro carbón (`--color-carbon` / `--color-black-deep`).
- Imagen arquitectónica o corporativa elegante a la derecha con overlay oscuro para legibilidad.
- Texto alineado a la izquierda; detalles dorados discretos; diseño asimétrico y editorial.
- Etiqueta: **ESTUDIO JURÍDICO | ASESORÍA LEGAL**.
- `h1`: **"Soluciones legales. Estrategias que generan confianza."**
- Texto: **"Brindamos asesoría legal personalizada y acompañamiento profesional para personas y empresas que buscan resolver sus desafíos legales con claridad y estrategia."**
- CTA principal: **"Conversemos sobre tu caso"** → WhatsApp (consulta general).
- CTA secundario: **"Conoce nuestros servicios"** → `#servicios`.
- Línea inferior: **"Atención personalizada para personas y empresas."**

**Criterios de aceptación:**

- [ ] AC-HERO-01: El `h1` coincide con el texto aprobado y es el único `h1` de la página.
- [ ] AC-HERO-02: No se usan afirmaciones de "resultados garantizados", "ganamos tu caso" ni promesas de éxito legal.
- [ ] AC-HERO-03: El CTA principal abre `https://wa.me/51968366603` con mensaje inicial contextual de consulta general.
- [ ] AC-HERO-04: El CTA secundario navega a `#servicios`.
- [ ] AC-HERO-05: La imagen tiene `width`, `height`, `fetchpriority="high"`, `alt` adecuado y no genera CLS.
- [ ] AC-HERO-06: Ambos CTA tienen contraste ≥ 4.5:1 y área táctil ≥ 44 px.
- [ ] AC-HERO-07: El LCP del hero es < 1.8 s en Lighthouse móvil.
- [ ] AC-HERO-08: En 360 px no hay scroll horizontal ni texto cortado.

---

## C. Presentación de Lex&B

**Contenido requerido:**

- Fondo marfil (`--color-ivory`).
- Título: **"Una visión estratégica del derecho."**
- Texto 1: **"En Lex&B somos un estudio jurídico comprometido con brindar soluciones legales eficientes, asesoría personalizada y acompañamiento profesional a nuestros clientes."**
- Texto 2: **"Abordamos cada situación con una perspectiva práctica y estratégica, buscando alternativas legales acordes con las necesidades de cada persona o empresa."**
- Composición editorial de dos columnas: título grande a la izquierda, texto a la derecha; detalles gráficos dorados; imagen arquitectónica o corporativa de apoyo.

**Criterios de aceptación:**

- [ ] AC-ABOUT-01: Existen ambos textos aprobados sin añadir cifras ni logros institucionales.
- [ ] AC-ABOUT-02: La composición es de dos columnas en desktop y apilada en móvil.
- [ ] AC-ABOUT-03: La imagen de apoyo tiene dimensiones explícitas, `loading="lazy"`, formato moderno y `alt` descriptivo o `alt=""` si es decorativa.
- [ ] AC-ABOUT-04: No se inventan años de trayectoria, clientes, reconocimientos ni cifras.

---

## D. Servicio destacado — Negociación de deudas

**Contenido requerido:**

- Mayor jerarquía comercial; fondo negro o grafito (`--color-carbon` / `--color-graphite`).
- Dos columnas: texto a la izquierda, imagen conceptual a la derecha; elementos dorados; indicadores visuales discretos.
- Etiqueta: **ÁREA DESTACADA**.
- Título: **"Recupera el control de tus obligaciones financieras."**
- Descripción: **"Te acompañamos en la revisión y negociación de tus deudas con bancos, entidades financieras y empresas de cobranza, buscando alternativas de pago y acuerdos que se ajusten a tu situación."**
- Servicios: Revisión de contratos, intereses y penalidades; Evaluación de condiciones de pago; Negociación y reprogramación de deudas; Acuerdos de pago; Acompañamiento en acuerdos extrajudiciales.
- Mensaje destacado: **"Cada situación financiera requiere una evaluación particular. Analizamos las alternativas legales disponibles para ayudarte a tomar decisiones informadas."**
- CTA: **"Consultar sobre mi deuda"** → WhatsApp con mensaje inicial relacionado.

**Criterios de aceptación:**

- [ ] AC-DEBT-01: La sección aparece inmediatamente después de la presentación y es visualmente más prominente que las áreas de especialización.
- [ ] AC-DEBT-02: Los cinco servicios y el mensaje destacado están presentes sin omitir ni añadir promesas.
- [ ] AC-DEBT-03: No se promete reducción de deuda, condonación ni resultados garantizados.
- [ ] AC-DEBT-04: El CTA abre WhatsApp con un mensaje inicial específico sobre negociación de deudas.
- [ ] AC-DEBT-05: El layout es 2 columnas en desktop y apilado en móvil, sin overflow.
- [ ] AC-DEBT-06: Todos los textos sobre fondo oscuro cumplen contraste AA.

---

## E. Áreas de especialización

**Contenido requerido:**

- Título: **"Soluciones legales para diferentes desafíos."**
- Intro: **"Contamos con distintas áreas de práctica para brindar acompañamiento legal a personas y empresas."**
- Tres tarjetas (negociación de deudas ya tiene sección propia):

**1. Derecho Civil** — "Protegemos tus derechos e intereses en asuntos relacionados con contratos, obligaciones, bienes y responsabilidades civiles."
Servicios: Elaboración y revisión de contratos; Indemnización por daños y perjuicios; Cumplimiento de obligaciones contractuales; Desalojo y recuperación de bienes; Conflictos patrimoniales; Compraventa de inmuebles.

**2. Derecho de Familia** — "Brindamos orientación y soluciones legales para situaciones familiares, procurando proteger los derechos e intereses de sus integrantes."
Servicios: Divorcio y separación convencional; Pensión de alimentos; Aumento o reducción de pensiones; Tenencia y régimen de visitas; Reconocimiento de paternidad; Liquidación de sociedad de gananciales; Violencia familiar y medidas de protección.

**3. Derecho Penal** — "Ofrecemos asesoría y representación legal durante investigaciones y procesos penales, tanto para personas investigadas como para víctimas."
Servicios: Defensa de personas investigadas o acusadas; Asesoría a víctimas de delitos; Acompañamiento en investigaciones policiales y fiscales; Defensa en procesos judiciales; Presentación y seguimiento de denuncias; Solicitud de medidas de protección y reparación civil.

- Cada tarjeta: icono lineal elegante (Lucide o equivalente), nombre, descripción breve y enlace/botón **"Conocer servicio"**.

**Criterios de aceptación:**

- [ ] AC-AREAS-01: Existen exactamente tres tarjetas (Civil, Familia, Penal), cada una con `h3` y descripción no vacía.
- [ ] AC-AREAS-02: Cada tarjeta lista sus servicios aprobados sin inventar especialidades adicionales.
- [ ] AC-AREAS-03: La grilla es 1 columna en móvil, 2 en tablet y 3 en desktop.
- [ ] AC-AREAS-04: Los iconos son SVG lineales; no hay balanzas, martillos ni columnas.
- [ ] AC-AREAS-05: Las tarjetas no dependen del hover para ser legibles.
- [ ] AC-AREAS-06: "Conocer servicio" lleva a un destino válido (ancla o WhatsApp contextual); no hay `href="#"` sin destino.

---

## F. Diferencial — Por qué Lex&B

**Contenido requerido:**

- Título: **"Una forma más práctica de abordar los desafíos legales."**
- **Diversidad:** "Distintas áreas de especialización para atender necesidades legales de personas y empresas."
- **Estrategia:** "Analizamos cada situación para identificar alternativas y enfoques adecuados."
- **Confianza:** "Priorizamos la comunicación clara, la atención personalizada y el acompañamiento profesional."
- Fondo marfil; tres columnas o composición modular; números o detalles dorados; iconos minimalistas; espacios en blanco.

**Criterios de aceptación:**

- [ ] AC-DIFF-01: Los tres pilares están presentes con sus textos exactos.
- [ ] AC-DIFF-02: La sección usa fondo marfil y detalles dorados decorativos.
- [ ] AC-DIFF-03: No se inventan testimonios, certificaciones ni reconocimientos.
- [ ] AC-DIFF-04: En móvil los pilares se apilan sin perder jerarquía.

---

## G. Metodología de atención

**Contenido requerido:**

- Título: **"Te acompañamos en cada etapa."**
- **01 Primer contacto:** "Cuéntanos brevemente qué situación necesitas resolver."
- **02 Evaluación:** "Revisamos la información inicial para comprender tu situación."
- **03 Estrategia:** "Identificamos alternativas y posibles caminos de acción."
- **04 Acompañamiento:** "Te brindamos orientación y seguimiento profesional según el servicio requerido."
- Timeline horizontal en desktop, vertical en móvil.

**Criterios de aceptación:**

- [ ] AC-METH-01: Existen los cuatro pasos con título y descripción, sin pasos vacíos.
- [ ] AC-METH-02: La secuencia es lineal y legible: horizontal en desktop (≥1024 px) y vertical en móvil.
- [ ] AC-METH-03: La numeración es semántica (lista ordenada) o está decorada con `aria-hidden`.
- [ ] AC-METH-04: No se prometen plazos ni resultados.

---

## H. CTA final

**Contenido requerido:**

- Fondo negro carbón, detalles dorados, composición elegante.
- Título: **"Tu situación merece una estrategia clara."**
- Texto: **"Conversemos sobre tus necesidades legales y descubre cómo podemos orientarte."**
- Botón principal: **"Contactar con Lex&B"** (→ `#contacto`).
- Botón secundario: **"Escribir por WhatsApp"** (→ WhatsApp, consulta general).

**Criterios de aceptación:**

- [ ] AC-CTA-01: Ambos botones funcionan y tienen destinos válidos.
- [ ] AC-CTA-02: El contraste de botones y texto sobre fondo oscuro cumple AA.
- [ ] AC-CTA-03: Área táctil ≥ 44 px en ambos botones.

---

## I. Contacto

**Contenido requerido:**

- Título: **"Estamos aquí para escucharte."**
- WhatsApp: **+51 968 366 603** (enlace `https://wa.me/51968366603`).
- Correo: **lexb331@gmail.com** (enlace `mailto:`).
- Modalidad: **Atención remota.**
- Red social: **Facebook — Lex&B** (URL pendiente; mostrar sin enlace roto o deshabilitado de forma accesible).
- **Formulario visual** no funcional:
  - Nombre.
  - Número de WhatsApp.
  - Correo electrónico (opcional).
  - Área legal de interés (select).
  - Mensaje breve.
  - Casilla de aceptación de política de privacidad.
- Formulario preparado para futura integración; **no simular envíos exitosos ni almacenar datos**.
- Advertencia visible: **"No compartas documentos, contraseñas ni información confidencial en este formulario. La información inicial permitirá coordinar el primer contacto."**
- No solicitar DNI, patrimonio, estado civil, ingresos ni detalles financieros sensibles.

**Criterios de aceptación:**

- [ ] AC-CONT-01: Los datos de WhatsApp y correo coinciden exactamente con los confirmados y usan `site.ts`.
- [ ] AC-CONT-02: No se muestra dirección física, RUC, razón social ni horarios inventados.
- [ ] AC-CONT-03: La modalidad indica "Atención remota" sin inventar cobertura geográfica.
- [ ] AC-CONT-04: Facebook no genera un enlace roto si la URL no está confirmada.
- [ ] AC-CONT-05: El formulario no tiene `action` externo ni ejecuta `fetch`/`XMLHttpRequest`.
- [ ] AC-CONT-06: Al intentar enviar no se produce petición de red y se muestra el aviso de maqueta.
- [ ] AC-CONT-07: El aviso de privacidad y el texto de la casilla son visibles sin interactuar.
- [ ] AC-CONT-08: Todos los campos tienen `label` asociado; el select tiene opción por defecto no seleccionable.
- [ ] AC-CONT-09: Los campos obligatorios se indican de forma textual, no solo con color.
- [ ] AC-CONT-10: El formulario es usable con teclado y en móvil sin zoom; bordes de campo ≥ 3:1.
- [ ] AC-CONT-11: No se escribe en `localStorage`, cookies ni analítica.
- [ ] AC-CONT-12: No se solicitan DNI, patrimonio, estado civil, ingresos ni datos financieros sensibles.

---

## J. Footer

**Contenido requerido:**

- Diseño oscuro y elegante.
- Lex&B; **Estudio Jurídico**; breve descripción institucional.
- Navegación (Inicio, Nosotros, Servicios, Contacto).
- Áreas de especialización.
- WhatsApp, correo y Facebook.
- Enlaces provisionales a **Política de Privacidad** y **Aviso Legal**, claramente identificados como pendientes de validación.
- Copyright: **"© 2026 Lex&B. Todos los derechos reservados."**

**Criterios de aceptación:**

- [ ] AC-FOOT-01: Incluye enlaces a `/aviso-legal` y `/privacidad`, marcados como provisionales.
- [ ] AC-FOOT-02: El año se calcula en build (`new Date().getFullYear()`), no está hardcodeado.
- [ ] AC-FOOT-03: Los enlaces tienen foco visible y contraste AA sobre fondo oscuro.
- [ ] AC-FOOT-04: No hay enlaces rotos ni `href="#"` sin destino.
- [ ] AC-FOOT-05: No se inventa dirección física, RUC, razón social ni jurisdicción de atención.

---

## Requerimientos transversales de calidad

### Responsive

- [ ] AC-RESP-01: Mobile 360–767, Tablet 768–1023, Desktop 1024+; sin overflow horizontal en 360 px.
- [ ] AC-RESP-02: Botones con área táctil ≥ 44 px; tarjetas apiladas en móvil; navegación compacta.
- [ ] AC-RESP-03: Imágenes adaptadas sin deformación (`aspect-ratio` / `object-fit`).

### Accesibilidad

- [ ] AC-A11Y-01: Contraste AA (4.5:1 texto normal, 3:1 texto grande y elementos no textuales).
- [ ] AC-A11Y-02: Foco visible en todos los interactivos; skip link al inicio del `<body>`.
- [ ] AC-A11Y-03: `lang="es"` en `<html>`; landmarks semánticos y jerarquía de encabezados sin saltos.
- [ ] AC-A11Y-04: `prefers-reduced-motion: reduce` desactiva animaciones no esenciales.
- [ ] AC-A11Y-05: El dorado nunca se usa como texto de cuerpo sobre fondo claro (solo `--color-gold-ink` cuando aplique).

### SEO

- [ ] AC-SEO-01: `title` y `description` únicos por página; el home incluye "Lex&B" y "Estudio Jurídico".
- [ ] AC-SEO-02: Canonical absoluto en todas las páginas (dominio placeholder `https://lexb.example`).
- [ ] AC-SEO-03: OG image 1200×630 existe y se referencia con URL absoluta.
- [ ] AC-SEO-04: `sitemap-index.xml` incluye `/`, `/aviso-legal`, `/privacidad`.
- [ ] AC-SEO-05: JSON-LD `LegalService` sin dirección, horarios, reseñas ni datos inventados.

### Rendimiento

- [ ] AC-PERF-01: JS de página < 20 KB gzip.
- [ ] AC-PERF-02: CSS < 40 KB gzip.
- [ ] AC-PERF-03: LCP < 1.8 s, CLS < 0.05, INP < 200 ms en móvil lab.
- [ ] AC-PERF-04: Lighthouse Performance/Accessibility/Best Practices ≥ 95 y SEO 100.

---

## Fuera del MVP (explícito)

| Elemento | Estado | Nota |
|----------|--------|------|
| Backend / API | Excluido | ADR-002 |
| Base de datos | Excluido | No hay persistencia |
| Autenticación / área privada | Excluido | — |
| CMS / panel admin | Excluido | Contenido en Git |
| Envío real del formulario | Excluido | Maqueta; requiere ADR nuevo |
| Email transaccional / CRM | Excluido | — |
| Pagos / reservas | Excluido | — |
| Blog / recursos | Excluido | — |
| Equipo / testimonios / FAQ | Excluido | No forman parte del brief Lex&B |
| i18n | Excluido | Solo español |
| Analítica / cookies de marketing | Excluido | — |
| Deploy ejecutado | Excluido de esta fase | Lo ejecuta el programador |
| Framework de islas | Excluido | Requiere ADR |
| Mapa embebido | Excluido | No aplica (atención remota) |
| Datos no confirmados | Prohibido | Dirección, RUC, razón social, horarios, cifras, casos |

---

## Definition of Done

Una entrega se considera completa cuando:

1. `npm ci && npm run build` termina sin errores.
2. `npx astro check` no reporta errores de TypeScript.
3. Las secciones A–J existen y cumplen sus AC.
4. El formulario no ejecuta peticiones de red ni almacena datos.
5. Lighthouse móvil cumple los umbrales de rendimiento y accesibilidad.
6. No hay contenido de relleno tipo lorem ipsum en secciones visibles.
7. No se publica ningún dato no confirmado.
8. La marca se puede reemplazar desde `src/data/site.ts` sin tocar componentes.
9. `.docs/changelog/2026.md` registra los cambios documentales de la entrega.
