## Project Configuration

- **Language**: TypeScript
- **Package Manager**: bun
- **Add-ons**: mdsvex, sveltekit-adapter

---

## Objetivo del Proyecto

1. **Migración del sitio web en WordPress a SvelteKit**: [malagaeventgear.com](https://malagaeventgear.com/)
   - **Páginas**: Migración de todas las páginas del sitio web actual (incluyendo las páginas legales, etc.).
   - **Migración de imágenes**: Transferencia y optimización de imágenes a Cloudflare CDN.
   - **Migración de todos los posts**: Migración en formato mdsvex (.svx) de todos los posts detallados en el [sitemap](https://malagaeventgear.com/sitemap_index.xml).

2. **Creación / actualización de contenido**

3. **Sitio multilingüe**: publicar todo el sitio en los 13 idiomas de
   [Idiomas soportados](#idiomas-soportados).

> **Este archivo es la única fuente de instrucciones del proyecto.** `docs/CLAUDE.template.md`
> NO describe este proyecto: es una plantilla genérica (datos ficticios, "Northwind Events") para
> arrancar un sitio NUEVO con este mismo stack, junto con `docs/scaffold-prompt.md`. Se llama
> `.template.md` a propósito, para que Claude Code no la cargue como memoria al trabajar dentro de
> `docs/`. Ningún agente la sigue en este repo y nunca se edita con datos de MEG: cambia solo
> cuando cambia el stack que la plantilla enseña.

---

## Idiomas soportados

El sitio se publica en **13 idiomas** (decisión del usuario, 2026-09-24). El inglés es la versión
base y vive en la raíz. Cada uno de los demás idiomas vive bajo su propio prefijo de URL.

| Locale | Idioma (nombre nativo) | Prefijo URL | Valores hreflang |
| :--- | :--- | :--- | :--- |
| `en` | English | (raíz) | `en`, `x-default` |
| `fr` | Français | `/fr/` | `fr` |
| `it` | Italiano | `/it/` | `it` |
| `de` | Deutsch | `/de/` | `de` |
| `nl` | Nederlands | `/nl/` | `nl` |
| `pt-pt` | Português (Portugal) | `/pt-pt/` | `pt-PT` |
| `pt-br` | Português (Brasil) | `/pt-br/` | `pt-BR` |
| `sv` | Svenska | `/sv/` | `sv` |
| `da` | Dansk | `/da/` | `da` |
| `nb` | Norsk (bokmål) | `/nb/` | `nb`, `no` |
| `zh-hans` | 简体中文 | `/zh-hans/` | `zh-Hans`, `zh` |
| `zh-tw` | 繁體中文 (台灣) | `/zh-tw/` | `zh-Hant-TW`, `zh-Hant` |
| `zh-hk` | 繁體中文 (香港) | `/zh-hk/` | `zh-Hant-HK` |

**Sin español (decisión del usuario, 2026-09-24, tarde).** El sitio NO tiene versión en español.
Esa misma mañana se había decidido sumarlo con `/es/`, y se revirtió. No existe `es` en `LOCALES`
ni hay copia en español en ningún lado. MEG igual ATIENDE en español (ver "Hechos del negocio"):
eso es atención al cliente, no contenido del sitio. Volver a sumar el español es una decisión
explícita y fechada del usuario, como cualquier otro idioma.

El portugués de Portugal y el de Brasil tienen **contenido propio cada uno**, no una copia con
otra etiqueta. Las tres variantes de chino cubren a cualquier lector chino, venga de donde venga.

**Estado (2026-10-01): páginas principales, paquetes y blog publicados en los 13 idiomas. Los 77
posts publicados están traducidos a los 12 idiomas (924 archivos), con el mecanismo de posts
traducidos en producción (ver "Posts traducidos" en "Blog Content Authoring").** Un idioma se publica recién cuando TODO su contenido está
traducido: la lista de idiomas publicados es `PAGE_LOCALES` en `src/lib/i18n/availability.ts`
(hoy los 13). Si un idioma no tiene posts publicados, el menú lleva a "Blog (in English)" y ningún listado muestra
títulos de posts en inglés (`i18n.postsPublished`). La implementación va por fases:

| Fase | Qué | Estado |
| :--- | :--- | :--- |
| 0 | Documentación (este archivo) | hecha |
| 1 | Mapa de contenido (keyword, URL) por idioma | hecha para páginas, paquetes, categorías y posts (los posts se mapearon en la Fase 4) |
| 2 | Infraestructura de URLs por idioma, hreflang y sitemaps | hecha |
| 3 | Páginas principales y paquetes en los 13 idiomas | hecha (2026-09-24): 17 páginas y 5 paquetes por idioma, 18 HTML prerenderizados por idioma |
| 4 | Posts del blog, por lotes de silo | hecha (2026-10-01): los 77 posts en los 12 idiomas (924 archivos), con palabras estructurales por idioma, sitemaps por idioma y guards. Sigue la etapa de corrección con revisión nativa por muestreo |

Todo lo marcado **"(pendiente, Fase N)"** en este archivo describe el objetivo, no lo que existe.
Al cerrar cada fase se actualiza este archivo con rutas y conteos reales. Una fase no se da por
cerrada con este archivo desactualizado.

### Reglas mandatorias de idioma

1. **Todo contenido nuevo se crea en los 13 idiomas, en el mismo cambio.** Vale para páginas,
   paquetes, posts, FAQ, copy de UI y el texto de las imágenes. Un contenido no se publica hasta
   tener sus 14 versiones. Para páginas y paquetes lo impone
   `src/lib/i18n/localized-completeness.test.ts`: cada idioma de `PAGE_LOCALES` tiene su
   diccionario, su copia de paquetes y FAQ con la misma forma que el inglés, y fecha propia en
   cada página y paquete. Para posts, `src/lib/i18n/post-freshness.test.ts` controla cada
   traducción por su fecha de corte (`sourceUpdated`), nunca con un allowlist, y `bun run build`
   falla ante una traducción mal formada.
2. **Toda edición de contenido inglés se propaga a los 12 idiomas restantes en el mismo cambio.**
   Cada traducción guarda en `sourceUpdated` la fecha de la versión inglesa que tradujo, y la
   suite falla si el inglés es más nuevo (`src/lib/i18n/post-freshness.test.ts`). Un arreglo como el de Shure a Audix
   no puede quedar corregido en inglés y desactualizado en otros 12 idiomas.
3. **Agregar o quitar un idioma es una decisión explícita del usuario, con fecha**, igual que
   crear una categoría del blog. Ningún agente lo decide por su cuenta.
4. **Un post inglés nunca se commitea ni se publica sin sus 12 traducciones (decisión del usuario,
   2026-10-07).** El post inglés y sus traducciones salen en UN solo commit, hecho cuando las 12
   existen. Un post que no está listo se queda en `draft: true`. Por qué: el post
   `outdoor-movie-screen-and-projector-rental` se commiteó y desplegó solo en inglés, y la página en
   vivo salió sin `hreflang` y sin selector de idioma (el selector se oculta si la página existe en un
   solo idioma). Se impone en tres capas:
   - **Suite**: `src/lib/i18n/post-freshness.test.ts` (`missingTranslations` de
     `src/lib/data/translation-audit.ts`) falla si un post inglés publicado no está publicado en
     alguno de los 12 idiomas (traducción ausente, borrador, `publishDate` futuro o sin entrada en el
     mapa de contenido). La solución es la traducción que falta, nunca un allowlist.
   - **Commit**: el guard `scripts/translate/commit-guard.ts` (hook `translations-guard` de
     `.pre-commit-config.yaml`, se instala una vez por clon con `just hooks-install`) mira el ÍNDICE y rechaza un commit que agrega o modifica un
     post inglés no borrador si alguno de los 12 idiomas no tiene su traducción en ese mismo commit,
     o la tiene como borrador o con `sourceUpdated` anterior al último cambio inglés. Un post
     `draft: true` queda exento (`just post-new` lo crea antes de traducirlo). `--no-verify` lo salta:
     las recetas que lo usan (`keywords-commit`, `todo-commit`...) no tocan posts.
   - **Flujo**: `just post-translate-finish <slug> [--message "feat(blog): <slug> ..."]` hace el
     commit único del post inglés, sus 12 traducciones, `content-map`, `post-faqs.json`,
     `post-toc.json`, `.agents/CHANGELOG.md` y el archivo de términos del SERP. Nada del post se
     commitea antes, tampoco "el inglés primero".

### Hechos del negocio sobre idiomas (confirmados por el usuario, 2026-09-24)

- **MEG atiende solo en inglés y español.** Toda página en otro idioma lo aclara en su propio
  idioma, en la página de contacto y junto al formulario (en alemán, por ejemplo: "Wir antworten
  auf Englisch oder Spanisch"). `LocalBusiness` declara `availableLanguage` solo con `en` y `es`.
  Los emails transaccionales salen en inglés, salvo a un lead cuyo navegador está en español.
  **Nunca prometer atención en otro idioma.**
- **Páginas legales: prevalece la versión inglesa.** Cada traducción de privacy, terms, gdpr y
  cookie lo dice arriba de todo, en su idioma, con enlace a la versión inglesa.
- **Los nombres de paquete no se traducen** (`Eco Pack`, `Wedding Pack`, `MICE Pack`...), para
  que cualquier cliente se refiera al mismo paquete en cualquier idioma. Se traducen la
  descripción, lo incluido, lo opcional y el resto del copy.

---

## Internacionalización (i18n)

Arquitectura objetivo y reglas de traducción. Las fuentes se verificaron el 2026-09-24 contra
Google Search Central y el PDF de Quality Raters. Ante una duda se vuelve a leer la fuente, no
este resumen: la copia local está en `.agents/context/seo/search/docs/specialty/international/`.

### Lo que dice Google (citas textuales)

- **Detección de idioma**: "Google uses the visible content of your page to determine its
  language. We don't use any code-level language information such as `lang` attributes, or the
  URL." ([managing-multi-regional-sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites))
- **Un idioma por página**: "use a single language for content and navigation on each page, and
  by avoiding side-by-side translations".
- **Redirección**: "Avoid automatically redirecting users from one language version of a site to
  a different language version of a site."
- **URLs**: "Use words in your audience's language in the URL (and, if applicable, transliterated
  words)." Los caracteres no ASCII van con percent encoding.
  ([url-structure](https://developers.google.com/search/docs/crawling-indexing/url-structure))
- **hreflang**: "Each language version must list itself as well as all other language
  versions." Las URLs van absolutas. Se admiten `zh-Hans` y `zh-Hant`, también combinados con
  región. No se admite un código de país solo. Sobre combinar HTML, cabeceras HTTP y sitemap:
  "there's no benefit in Search".
  ([localized-versions](https://developers.google.com/search/docs/specialty/international/localized-versions))
- **Traducción y calidad**: la política de spam menciona traducir solo como forma de ofuscar
  contenido scrapeado. El PDF (4.6.5, p. 42) dice: "Creating an abundance of content with little
  effort or originality with no editing or manual curation is often the defining attribute of
  spammy websites." Lo que protege una traducción es la **edición y la curación**, no el método.

### Arquitectura (implementada en la Fase 2)

| Pieza | Dónde |
| :--- | :--- |
| Locales, hreflang, `og:locale`, nombre nativo | `src/lib/i18n/locales.ts` (`LOCALE_META`) |
| Idiomas publicados | `src/lib/i18n/availability.ts` (`PAGE_LOCALES`). Los posts de cada idioma los calcula el build desde sus traducciones (`virtual:blog-availability`, `scripts/vite-blog-meta.mjs`) |
| Posts traducidos | `src/content/blog/<locale>/<slug-en>.svx`, ver "Posts traducidos" en "Blog Content Authoring" |
| Palabras estructurales de un post (FAQ, resumen, destacados, índice) y su chrome | grupo `blogStructure` de `src/lib/i18n/messages/<locale>.ts`, publicado para los plugins rehype por `vite.config.ts` (`scripts/blog-structure.ts`) |
| Slug y keyword por idioma (fuente única) | `src/lib/i18n/content-map/locales/<locale>.ts`, validado por `content-map.test.ts` |
| URL traducida a ruta inglesa | hook `reroute` en `src/hooks.ts` (tabla del mapa del idioma, cargada bajo demanda) |
| Ruta inglesa a URL traducida | `i18n.href('/packages/eco/')` en componentes. Si no está publicada en el idioma, devuelve la inglesa |
| Idioma de la página, `<html lang>` | `(public)/+layout.server.ts` (idioma y alternates), `hooks.server.ts` (`%lang%`) |
| Diccionario de UI | `src/lib/i18n/messages/<locale>.ts` (`satisfies Messages`, cargado bajo demanda) |
| Copia de cada página | `src/routes/(public)/<ruta>/i18n/<locale>.ts` (`export const updated`, `default satisfies Copy`), cargada por el `+page.ts` de la ruta con `loadPageCopy` |
| Unión de textos en un template | `i18n.space`, `i18n.comma` e `i18n.stop`: espacio, `, ` y `.` en escritura latina, nada, `，` y `。` en chino. Nunca un `' '`, `', '` ni `.` literal entre dos textos traducidos |
| Copia de paquetes y FAQ | inglés en `packages.ts` / `faq.ts` (fuente). Resto en `src/lib/i18n/data/<locale>.ts`, leído con `pkgCopy()` / `faqCopy()` |
| Alt de las imágenes de la galería | inglés en `src/lib/data/gallery.ts` (fuente). Resto en el bloque `gallery` de `src/lib/i18n/data/<locale>.ts`, con la URL de la imagen como clave, leído con `galleryAlt()` dentro de `ImageMarquee` (así toda página y todo post que usa el carrusel sale traducido). Una imagen nueva en `gallery.ts` lleva su alt en los 12 idiomas en el mismo cambio: lo exige `localized-completeness.test.ts`, y `tests/gallery-alt.prod.spec.ts` revisa el HTML servido |
| hreflang, canonical, `og:locale` | `SeoHead.svelte`, desde `page.data.alternates` |
| Sitemaps por idioma | `page-sitemap-[locale].xml`, listados en `sitemap_index.xml` solo si el idioma está publicado. Todos los sitemaps se generan en el build (`prerender = true`, los de idioma con `entries` de `src/lib/utils/locale-sitemaps.ts`) y se sirven con `max-age=0`: un sitemap dinámico con `s-maxage` queda congelado hasta 24 h en la caché del Worker, que un deploy no purga. Lo controla `tests/locale-sitemaps.prod.spec.ts` |
| Precache del PWA | `vite.config.ts`: lista explícita (home, paquetes y `/map` en inglés). Páginas traducidas y el blog en todos los idiomas quedan FUERA del precache. Los chunks JS de la copia traducida también quedan fuera: el plugin `skipTranslatedCopyInPrecache` los detecta en el bundle y los suma a `globIgnores`, porque SvelteKit nombra los chunks solo por hash. Se cargan bajo demanda al abrir una página de ese idioma. Build del 2026-09-24: 311 entradas y 9.417 KiB (551 y 10.065 antes del plugin, 293 en `main`). Lo controla `tests/pwa-precache.prod.spec.ts` |

Cada idioma carga su diccionario, su mapa y su copia de datos como chunks propios: una página
nunca descarga los otros 12 idiomas. Por eso la copia traducida NO va dentro de `packages.ts`.

- **Subdirectorios por idioma**, con el inglés en la raíz y sin cambios de URL. Verificado el
  2026-09-24: Google nunca indexó URLs en español ni en otro idioma (WordPress era solo inglés y
  GSC no muestra ninguna), así que no hace falta ningún redirect.
- **El locale se detecta por el primer segmento completo de la ruta**, nunca con
  `startsWith('/es')`. `/essential-items-for-wedding-rentals/` empieza con `/es` y no es español.
- **Una URL de idioma existe solo si su contenido principal está traducido.** No hay páginas de
  relleno en inglés bajo un prefijo, ni índices de blog o categorías vacíos.
- **El texto traducido va en el HTML servido** (prerender o SSR). Traducir solo en el cliente es
  invisible para Google, y es el fallo de fondo del selector `en/es` actual.
- **Sin redirección automática** por idioma del navegador ni por IP. El selector de idioma son
  enlaces con el nombre nativo del idioma, sin banderas, al equivalente de la página actual.
- **hreflang solo en el `<head>`**, vía `SeoHead`: recíproco, autorreferente, con URLs absolutas
  y trailing slash, y solo en páginas indexables. Los sitemaps listan las URLs sin `xhtml:link`.
- **Sitemaps por idioma**: un sitemap hijo por tipo y locale en `sitemap_index.xml`
  (`page-sitemap-de.xml`, `post-sitemap-zh-hans.xml`...). Un sitemap sin URLs no se emite.
- **Slugs en el idioma del público**: transliterados a ASCII en los idiomas latinos (`ü` pasa a
  `ue`, `å` pasa a `a`) y en caracteres chinos con percent encoding en chino (única palabra
  latina permitida: el préstamo `cookie`, como en `/zh-hans/cookie政策/`). Las keywords, en
  cambio, se escriben con sus letras reales (tildes, umlauts, å). La fuente única es
  `src/lib/i18n/content-map/locales/<locale>.ts`.
- **Todas las páginas públicas se prerenderizan**, en todos los idiomas. El crawler de prerender
  descubre las URLs traducidas por los enlaces del selector de idioma, y una URL de idioma no
  publicada no se genera, así que responde 404 en lugar de servir inglés bajo un prefijo.
- **Un solo nodo `#organization`** en todos los idiomas, con NAP y marca sin traducir.

### Reglas de traducción

- **Keywords**: se construyen con el vocabulario con el que busca un nativo, no traduciendo la
  keyword inglesa. No hay datos de volumen por idioma en el repo, así que toda keyword nace con
  `status: 'propuesta'` y pasa a `'validada'` solo con datos del país. Nunca dar a entender que se
  validó.
- **Sin traducir**: NAP, nombre de la empresa, nombres de paquete, marcas y modelos de equipo
  (`Audix RAD-360`, `Vivitek D5`).
- **Localidades**: en su forma local o su exónimo habitual en el idioma (`Malaga` en alemán,
  `马拉加` en chino). La dirección del NAP no cambia.
- **Precios**: siempre `formatPrice(amount, locale)`, nunca un literal.
- **Imágenes**: se traduce todo lo textual: `alt`, `title`, `figcaption`, `og:image:alt`,
  `twitter:image:alt`, `caption` y `name` del `ImageObject`, y los `alt` dentro de los posts. El
  archivo de imagen es el mismo en todos los idiomas. En los sitemaps de imágenes va solo
  `image:loc`.
- **Reseñas**: NUNCA se traducen (decisión del usuario, 2026-09-24). Se muestran siempre en su
  idioma original, tal cual las escribió el cliente, en los 13 idiomas del sitio, con su atributo
  `lang`. No existe campo de traducción de reseñas: no lo agregues.
- **Revisión**: cada lote de traducciones lleva revisión nativa por muestreo. Nunca se publica
  traducción automática sin revisar (PDF 4.6.5).
- **Tipografía**: la regla 12 se aplica igual en todos los idiomas latinos. La puntuación china de
  ancho completo es idioma y queda exenta (ver §12).
- **Fuentes CJK**: pila de fuentes del sistema (PingFang, Microsoft YaHei/JhengHei, Noto Sans CJK).
  Nunca webfonts CJK, que pesan varios MB.

---

# Contexto del Proyecto y Reglas para el Asistente de IA

## Rol del Asistente
Eres un Ingeniero de Software Senior especializado en SvelteKit, integraciones con Cloudflare (Workers, Pages, D1, R2) y un experto absoluto en Technical SEO, Holistic SEO y Generative SEO. Tu objetivo es escribir código limpio, tipado, modular y optimizado para métricas Core Web Vitals (FCP, LCP, CLS, INP).

## Base de Conocimiento de la Compañía (Knowledge Base)
Toda la información institucional, catálogo de equipos, áreas de servicio logísticas, flujos de negocio y especificaciones de los paquetes de alquiler de Malaga Event Gear (MEG) se encuentran consolidados en **[.agents/BUSINESS.md](file:///Users/hlorenzoz/databank/Development/%5BMEG%20-%20Malaga%20Event%20Gear%20%28malagaeventgear.com%29%5D/projects/website/.agents/BUSINESS.md)**. Es obligatorio consultar este archivo para cualquier tarea que requiera contexto de negocio, tarifas, especificaciones técnicas o descripciones de servicios.

## Stack Tecnológico
- **Frontend/Fullstack:** SvelteKit (Client-side routing para el dashboard, SSR/Prerendering para la web pública).
- **Procesamiento de Contenido:** mdsvex (.svx - Markdown + Svelte) para el blog.
- **Base de Datos:** Cloudflare D1 (SQLite) - Usaremos Drizzle ORM en el futuro.
- **Almacenamiento/CDN:** Cloudflare R2 / Cloudflare Images.
- **Entorno:** Node.js (desarrollo) -> Cloudflare Edge (producción).

---

## Infraestructura: Captura de Leads & Email Lifecycle

El sitio dejó de ser puramente estático: las páginas de paquete (`/packages/[slug]/`) capturan
leads y disparan correos transaccionales. Antes de tocar cualquier pieza de este flujo, entendé
la arquitectura. Los pasos de provisioning/deploy están en **[docs/lead-capture-deployment.md](file:///Users/hlorenzoz/databank/Development/%5BMEG%20-%20Malaga%20Event%20Gear%20%28malagaeventgear.com%29%5D/projects/website/docs/lead-capture-deployment.md)** (consultá ese runbook para D1, Resend, Turnstile y secrets).

### Flujo de un lead
1. El usuario completa `LeadForm.svelte` (embebido en cada página de paquete) → `POST /api/leads`.
2. El endpoint valida en orden: **Zod → honeypot → Turnstile siteverify (`/turnstile/v0/siteverify`) → rate-limit**, luego inserta el lead.
3. Se envían 2 correos vía Resend: **confirmación al lead** + **notificación a destinatarios internos**.
4. Se agenda un `review_request` para el día siguiente al `event_date`.
5. Post-evento, el Worker de cron (`workers/review-reminders/`) envía el pedido de reseña de Google
   con un link trackeado `/r/[token]`; máx 3 envíos, un día de por medio, **corte al primer clic**.

### Componentes y reglas
- **Storage (Cloudflare D1):** binding `DB`, esquema normalizado en `migrations/0001_init.sql`
  (tablas `leads`, `lead_events`, `email_messages`, `review_requests`, `recipients`). Pensado como
  base del CRM propio. En desarrollo se simula con SQLite local (`wrangler ... --local`, miniflare).
  Migraciones: `bunx wrangler d1 migrations apply meg-leads [--local|--remote]`.
- **Lógica de servidor (`src/lib/server/`):** separá SIEMPRE lo **puro** de lo **I/O**. `reviews/sequence.ts`
  y `email/templates/*` son funciones puras (testeadas con Vitest sin DB). `db/`, `email/resend.ts`,
  `leads/service.ts` hacen I/O. `leads/recipients.ts` resuelve destinatarios: **D1 primero, fallback a
  `LEAD_NOTIFY_EMAILS` (env)**.
- **Email (Resend):** se usa vía `fetch` (Workers-safe), NO el SDK de Node. Plantillas **bilingües** (EN/ES)
  reciben `locale` explícito y NO usan el store i18n del cliente. Los demás idiomas del sitio reciben la
  plantilla inglesa, porque MEG atiende solo en inglés y español (ver [Idiomas soportados](#idiomas-soportados)).
  **Fallo de email NO debe revertir el lead**
  (se persiste estado `failed` en `email_messages` y se devuelve `leadId` igual).
- **Cron (Worker separado):** `adapter-cloudflare` NO expone handler `scheduled` en su `_worker.js`. Por eso el
  cron vive en `workers/review-reminders/` con su propio `wrangler.toml`, bindeado a la **misma D1** y al mismo
  `RESEND_API_KEY`, reutilizando el código compartido de `src/lib/server/`. **Es un segundo target de deploy.**
- **Anti-spam (Turnstile):** modo managed/invisible. Widget cliente con `PUBLIC_TURNSTILE_SITE_KEY`; verificación
  server-side con `TURNSTILE_SECRET_KEY` contra **`v0/siteverify`** (NO existe `v1` - usar v0 siempre). Si el secret
  no está seteado, la verificación se OMITE (modo dev); con el secret presente, se ENFUERZA (fail-closed).
- **Endpoints dinámicos vs prerender:** `/api/leads` y `/r/[token]` llevan `export const prerender = false;`
  (las páginas de paquete siguen prerenderizadas). No rompas esa coexistencia.
- **i18n (gotcha):** el módulo activo es `$lib/i18n.svelte` y `i18n.t` es un **getter** → acceso por propiedad
  `i18n.t.leadForm.x`, NUNCA como función `i18n.t('...')`. El directorio `src/lib/i18n/`, que tenía un segundo
  i18n sin usar, se borró en el commit `2271787`. Hoy ese directorio es la infraestructura de idiomas (ver
  [Internacionalización (i18n)](#internacionalización-i18n)). El idioma sale de la URL vía `page.data`, nunca de `localStorage`.

### Secrets / vars (ver runbook para cómo cargarlos)
`RESEND_API_KEY`, `RESEND_FROM`, `TURNSTILE_SECRET_KEY` (secrets) · `LEAD_NOTIFY_EMAILS`,
`PUBLIC_SITE_URL`, `PUBLIC_TURNSTILE_SITE_KEY` (vars públicas). Dev: `.dev.vars` (gitignored).

---

## Router de Skills de IA (AI Skills Router)

Cuando detectes o inicies una tarea en este proyecto, **cargá inmediatamente** la skill relevante según el contexto antes de escribir código o realizar diagnósticos. Esto garantiza que apliquemos de manera estricta los mejores estándares de desarrollo:

| Contexto / Tarea | Skill a Cargar | Enfoque Principal |
| :--- | :--- | :--- |
| **Componentes y Reactividad**<br>Eventos, stores, lógica de renderizado, y sintaxis de Svelte 5. | `svelte-core-bestpractices [Local]`<br>`svelte-code-writer [Local]` | Buenas prácticas de Svelte 5, modularidad, tipado estricto y aserciones. |
| **Estética y Visuales Premium**<br>Uso de variables CSS, glassmorphism, paleta de colores (DESIGN.md), y micro-animaciones. | `ui-ux-pro-max [Global]`<br>`frontend-design [Global]`<br>`high-end-visual-design [Global]`<br>`glassmorphism [Global]`<br>`minimalist-ui [Global]` | Wow-factor visual, glassmorphism sofisticado, paletas balanceadas e interacciones fluidas. |
| **HTML5 & CSS Moderno**<br>Efectos de scroll, View Transitions, container queries, :has(), y APIs nativas del DOM. | `modern-web-guidance [Local]` | Estándares HTML5, optimización visual y compatibilidad con APIs de navegador avanzadas. |
| **SEO, Contenido & Conversión**<br>Estrategia SEO, auditorías locales/técnicas, E-E-A-T, backlinks, topic clustering, copywriting y CRO. | Ver **[SEO y Contenido: agentes globales](#seo-y-contenido-agentes-globales)** y **[SEO.md](.agents/context/SEO.md)** | **MANDATORIO:** para SEO técnico, estructura local (GBP) y E-E-A-T, la sección "SEO y Contenido: agentes globales" (más abajo) es el contrato operativo, y `.agents/context/SEO.md` es la estrategia de contenido. Orden de precedencia ante conflicto: **PDF de Google y documentación de Search Central (`.agents/context/seo/`) > esta sección > SEO.md**. |
| **Rendimiento & Cloudflare**<br>Diagnóstico de cuellos de botella de JS, Edge Rendering, Wrangler y restricciones de Cloudflare Workers/Pages. | `performance-investigation [Local]`<br>`cloudflare-guard [Global]`<br>`cloudflare [Global]`<br>`cloudflare-deploy [Global]`<br>`workers-best-practices [Global]`<br>`wrangler [Global]`<br>`performance [Global]`<br>`web-perf [Global]`<br>**`lighthouse [Global]` + `chrome-devtools-mcp` (MANDATORIO, ver §10)** | Edge compatibility, wrangler config, optimizaciones críticas de carga y eliminación de scripts bloqueantes. Medición real de CWV con `chrome-devtools-mcp` y validación con `lighthouse`. |
| **Mobile & PWA Readiness**<br>Compatibilidad PWA, touch targets (mín 44px), safe areas (safe-area-inset-*), notch compliance y Capacitor. | `mobile-readiness-lead [Global]` | Compatibilidad fluida con dispositivos móviles y preparación Capacitor/PWA. |
| **Accesibilidad (a11y)**<br>Navegación por teclado, etiquetas ARIA, contraste WCAG 2.1 AA, y semántica HTML5. | `a11y-debugging [Global]` | Accesibilidad web global, inclusión, usabilidad y SEO Holístico. |
| **Testing de Interfaces**<br>Validación visual, logs del navegador, y pruebas de integración locales con Playwright. | `webapp-testing [Global]`<br>`e2e-testing-patterns [Global]`<br>`tdd [Global]`<br>`test-driven-development [Global]` | Pruebas de integración automatizadas, desarrollo guiado por pruebas (TDD) y Playwright. |
| **Seguridad & Autenticación**<br>Protección contra ataques en la web, flujos de sesión del CRM y seguridad de base de datos. | `security-best-practices [Global]`<br>`better-auth-best-practices [Global]` | Prácticas sólidas de autenticación, escape de entradas de usuario y robustez de APIs. |

## SEO y Contenido: agentes globales

Cuatro agentes de SEO/Local-SEO y sus comandos están instalados de forma **global**, no en
este repo. Son compartidos por todos los proyectos de cliente.

### Dónde viven (y por qué no están en el repo)

| Tipo | Ubicación |
| :--- | :--- |
| Agentes | `~/.claude/agents/` (`seo-auditor`, `seo-fixer`, `gbp-site-architect`, `local-content-writer`) |
| Comandos | `~/.claude/commands/seo/`, `~/.claude/commands/local-seo/` |
| Search Quality Rater Guidelines (PDF) | `~/.agents/context/google-eeat-guideline/searchqualityevaluatorguidelines.pdf` |

Dos consecuencias. **No sobreviven a un clone limpio**: una máquina nueva los instala
aparte. Y **editar un agente global afecta a TODOS los clientes** a la vez, así que nunca se
edita un agente global para adaptarlo a este proyecto: se hace que el proyecto se
autodescriba (ver "Lo que este proyecto declara").

Prohibido copiar aquí la metodología Core 30, las reglas de E-E-A-T o los checklists de
auditoría. `gbp-site-architect` tiene la metodología; `seo-auditor` tiene el checklist. Una
segunda copia deriva en silencio porque son instrucciones en prosa, no código.

### Contexto global vs por proyecto

- `~/.agents/context/` es material **global**, idéntico para todo cliente (ahí vive el PDF de
  Google; se direcciona con el prefijo `~/`).
- `.agents/context/` es material de **este** cliente. Los documentos (`.md`, `.csv`, etc.) se
  trackean normalmente en git ([.gitignore](.gitignore) solo excluye imágenes dentro de
  `.agents/context/**` - `.png`/`.jpg`/`.jpeg`/`.gif`/`.webp`); no asumir que un archivo nuevo
  ahí es local-only sin chequear `git status`. Un agente que NO encuentre un dato esperado
  igual debe DECIR que corrió sin él, jamás inventarlo.
- Layout esperado cuando se agregue material: `Google Search Console Errors/YYYY-MM-DD/` (una
  carpeta fechada por export; los agentes globean la MÁS RECIENTE, nunca hardcodean fecha),
  `gbp/`, `brief/`.
- Contenido real hoy: `google-business-profile/gmbeverywhere.com/meg/generic.md` y
  `google-business-profile/gmbeverywhere.com/meg/fixed.md` (catálogo de categorías GBP y
  servicios candidatos por categoría, ya resuelto en `content-map.md`, en la misma carpeta), el
  PDF `google-business-profile/Google Business Profile Categories (Complete List - 2026).pdf`
  (lista completa de categorías GBP), `inventario/` (inventario real de equipo, ver más abajo),
  `REPORT_Merchant_Center.md`, `REPORT_Universal_Cart.md`, y
  `link-building/media-and-pr-plan.md` (plan de link building y PR del 2026-09-28: por qué no se
  compran enlaces, con la cita de la política de Google, reglas de anchor y de `sponsored`,
  historias publicables, medios y listas de proveedores verificados en los 13 idiomas del sitio,
  con la prensa MICE y de congresos como sector prioritario (decisión del usuario, 2026-09-28)
  con la URL de MEG a la que apunta cada enlace, medios cerrados que no se usan, cómo proceder y el registro
  de enlaces conseguidos). Ante cualquier tarea de link building, backlinks, PR, directorios o
  `sameAs`, se lee ese archivo primero y se anota ahí cada enlace conseguido. Al lado,
  `link-building/outreach-crm-analysis.md` (2026-09-28): el diseño del CRM de outreach (flujo
  local a través de Claude con commit y push, datos personales fuera del repo público), el estado
  real de Resend (el cron de reseñas nunca envió: su worker no tiene `RESEND_API_KEY`), las
  cuotas de Resend y las decisiones pendientes. `local-seo/`: el resumen de SEO local de Caleb
  Ulku y sus fuentes (ver la regla 9 de "Instrucciones para agentes globales"). Y `seo/`: la copia local de la documentación de
  Google Search Central (ver "Google Search Central: leer la copia local" más abajo).
  **Sí hay export de GSC**: dos zips en
  `google-search-console-gsc/` (2026-08-06 y 2026-09-23, el más reciente con 486 consultas). Se
  leen con `unzip -p <zip> Consultas.csv` (cabeceras en español: `Consultas principales,Clics,
  Impresiones,CTR,Posición`), nunca asumiendo que no hay datos de Search Console. El importador de
  `.agents/data/keywords.json` (ver "Investigación de keywords") toma siempre el zip más reciente por nombre de
  archivo.

### El orden de operaciones

Estructura antes que contenido, contenido antes que auditoría, auditoría antes que fix. Cada
paso lee lo que guardó el anterior, y dos se niegan a correr sin ello.

| Comando | Argumento | Escribe | Requisito duro |
| :--- | :--- | :--- | :--- |
| `/local-seo:website-structure-review` | URL o nombre del negocio; vacío = audita este repo | `gbp-structure/{slug}` | ninguno |
| `/local-seo:create-supporting-content` | lista de páginas / servicio; vacío = batch del gap Core 30 | `gbp-content/{slug}/{page-slug}` | BLOQUEA sin `gbp-structure/{slug}` |
| `/seo:reverse-silo-review` | keywords, estructura/URL, o vacío = audita este repo | `reverse-silo/{slug}` | ninguno |
| `/local-seo:blog-posts-structure-review` | keywords, URL, o vacío = audita el blog de este repo | `reverse-silo/{slug}` | ninguno |
| `/seo:review` | vacío = último commit, `working`, `all`, una ruta o una URL | `seo-audit/{slug}` | ninguno |
| `/seo:fix` | findings/páginas; vacío = arregla la última review | `seo-fix/{slug}` | BLOQUEA (`status: blocked`) sin auditoría |

- `/seo:review` es **report-only por capacidad**: `seo-auditor` no tiene tools Write ni Edit,
  así que el contrato lo impone la capacidad, no la instrucción. `/seo:fix` es el único que
  edita código.
- El slug de ESTE proyecto es **`malagaeventgear.com`** (`mem_current_project`, si no, el
  nombre del directorio del repo). Nunca se arrastra el slug de otro cliente, o los findings
  de un negocio terminan escritos en otro.
- Separación deliberada: `gbp-site-architect` para **ESTRUCTURA** (el árbol de URLs que
  espeja la jerarquía del GBP); `seo-auditor` para **SEÑALES** (schema, consistencia NAP,
  rastreabilidad, on-page). No se le pide a uno el trabajo del otro.

### E-E-A-T: leer el PDF, nunca contestar de memoria

Ante CUALQUIER pregunta de E-E-A-T, leé
`~/.agents/context/google-eeat-guideline/searchqualityevaluatorguidelines.pdf` antes de
responder (Read tool, parámetro `pages`). No un blog, no memoria de entrenamiento, no este
archivo. Si el PDF y otra fuente discrepan, gana el PDF, incluido cuando la otra fuente es
este archivo o `.agents/context/SEO.md`.

| Pregunta | Sección |
| :--- | :--- |
| Qué significa E-E-A-T | 3.4 (p. 26) |
| Reputación, y qué hacer cuando no hay | 3.3.4 - 3.3.5 (p. 25) |
| Scaled content abuse, contenido generado por IA | 4.6.5 - 4.6.6 (p. 42) |
| Qué exige la calificación Lowest | 4.0 - 4.1 (p. 29-31) |
| Información escasa sobre el negocio | 5.5 - 5.6 (p. 63) |
| Qué aspecto tiene la calidad High | 7.0 - 7.3 (p. 71-73) |

Tres puntos que casi todos citan mal, no los repitas de memoria:

1. **Trust es el CENTRO** de E-E-A-T, no un cuarto par. Experience, Expertise y
   Authoritativeness existen para sostener la evaluación de Trust. Si una página no es
   confiable por cualquier razón, tiene E-E-A-T bajo.
2. **Authoritativeness** es ser la fuente de referencia SOBRE el tema, no enlazar hacia
   fuentes autorizadas. Un negocio local es la fuente autoritativa sobre sí mismo. (Esto
   contradice explícitamente a `.agents/context/SEO.md`, que sugiere enlazar afuera para "construir
   autoridad"; gana el PDF.)
3. **Reputación ausente NO es señal negativa** para un negocio chico. Una página puede
   calificar High sin información de reputación. Nunca bloquees una página por no tenerla.

### Google Search Central: leer la copia local, nunca contestar de memoria

La documentación oficial de Google para dueños de sitios está copiada en `.agents/context/seo/`,
con las mismas rutas que el sitio oficial: `https://developers.google.com/search/docs/appearance/snippet`
vive en `.agents/context/seo/search/docs/appearance/snippet.md`, y `/crawling/docs/...` en
`.agents/context/seo/crawling/docs/...`. El índice es `.agents/context/seo/INDEX.md`: el árbol del
menú oficial, con los títulos en español, enlazado a cada archivo. Son 181 páginas descargadas el
2026-09-28 del Markdown que publica Google (`<url>.md.txt`). Están en inglés porque Google sirve
el Markdown solo en inglés, que es además la versión canónica.

**Cuándo se lee**: antes de responder o de tocar código en cualquier tema de SEO técnico,
rastreo e indexación, sitemaps, canonical, redirects, datos estructurados, apariencia en la
Búsqueda (title, snippet, imágenes, fechas, favicon), sitios multilingües y hreflang, políticas de
spam, contenido hecho con IA o funciones de IA de Google. También antes de auditar (`/seo:review`)
o corregir (`/seo:fix`), y al delegar: al subagente se le pasa la ruta del archivo, no un resumen
de memoria. No un blog, no memoria de entrenamiento, no este archivo.

**Precedencia**: en calidad y E-E-A-T gana el PDF de Quality Raters (sección anterior). En lo
técnico gana esta documentación. Las dos están por encima de este archivo y de `.agents/context/SEO.md`. Si una
regla de este archivo contradice la documentación, se avisa al usuario y se propone corregir este
archivo, en vez de seguirla en silencio.

**Frescura**: Google cambia estas páginas. La primera línea de cada archivo dice de qué URL salió
y cuándo se bajó, y `search/updates.md` es el registro de cambios de Google (qué se agregó y qué se
retiró). Si una decisión depende de un detalle que pudo cambiar (una función en beta, un campo
requerido de un tipo de datos estructurados), se baja la versión vigente con
`curl -sL https://developers.google.com/<ruta>.md.txt` y se actualiza el archivo local en el mismo
cambio.

| Pregunta | Archivo (bajo `.agents/context/seo/`) |
| :--- | :--- |
| hreflang y versiones por idioma | `search/docs/specialty/international/localized-versions.md`, `.../managing-multi-regional-sites.md` |
| Estructura de URL y slugs por idioma | `search/docs/crawling-indexing/url-structure.md` |
| Canonical y URLs duplicadas | `search/docs/crawling-indexing/consolidate-duplicate-urls.md`, `.../canonicalization.md` |
| Sitemaps y sitemaps de imágenes | `search/docs/crawling-indexing/sitemaps/overview.md`, `.../image-sitemaps.md` |
| robots.txt | `search/docs/crawling-indexing/robots/intro.md`, `crawling/docs/robots-txt/robots-txt-spec.md` |
| noindex, meta robots, `data-nosnippet` | `search/docs/crawling-indexing/robots-meta-tag.md` |
| Redirects y cambios de URL | `search/docs/crawling-indexing/301-redirects.md`, `.../site-move-with-url-changes.md` |
| Códigos HTTP y errores de rastreo | `crawling/docs/troubleshooting/http-status-codes.md` |
| Enlaces rastreables, `nofollow`, `sponsored` | `search/docs/crawling-indexing/links-crawlable.md`, `.../qualify-outbound-links.md` |
| JavaScript y renderizado | `search/docs/crawling-indexing/javascript/javascript-seo-basics.md` |
| Title y meta description | `search/docs/appearance/title-link.md`, `search/docs/appearance/snippet.md` |
| Fechas visibles y `dateModified` | `search/docs/appearance/publication-dates.md` |
| Nombre del sitio y favicon | `search/docs/appearance/site-names.md`, `.../favicon-in-search.md` |
| Imágenes (alt, formatos, sitemaps) | `search/docs/appearance/google-images.md` |
| Core Web Vitals y page experience | `search/docs/appearance/core-web-vitals.md`, `.../page-experience.md` |
| Datos estructurados: reglas generales | `search/docs/appearance/structured-data/sd-policies.md` |
| LocalBusiness, Organization, Article, BreadcrumbList, reseñas | `search/docs/appearance/structured-data/` (`local-business.md`, `organization.md`, `article.md`, `breadcrumb.md`, `review-snippet.md`) |
| Datos del negocio en la Búsqueda | `search/docs/appearance/establish-business-details.md` |
| AI Overviews, AI Mode, "GEO" | `search/docs/fundamentals/ai-optimization-guide.md`, `search/docs/appearance/ai-features.md` |
| Contenido útil y contenido hecho con IA | `search/docs/fundamentals/creating-helpful-content.md`, `.../using-gen-ai-content.md` |
| Spam: scaled content, link spam, cloaking | `search/docs/essentials/spam-policies.md` |
| Caída de tráfico | `search/docs/monitor-debug/debugging-search-traffic-drops.md` |
| Qué cambió o se retiró | `search/updates.md` |

Dos hechos de esta copia que contradicen prácticas comunes, no los repitas de memoria:

1. **Google ya no muestra el resultado enriquecido de FAQ** desde el 7 de mayo de 2026
   (`search/updates.md`), y borró su documentación. El `FAQPage` que emite el sitio no produce
   ese resultado en Google. Quitarlo o mantenerlo queda pendiente de decisión del usuario
   (2026-09-28).
2. **Google Search no usa `llms.txt`** (`search/docs/fundamentals/ai-optimization-guide.md`): ni
   ayuda ni perjudica. El `/llms.txt` del sitio se mantiene por decisión del usuario (2026-09-28),
   para otros sistemas, no como señal para Google.

### Instrucciones para agentes globales (overrides del proyecto)

Los agentes globales (`seo-auditor`, `seo-fixer`, `local-content-writer`, `content-gap-analyst`,
`reverse-silo-architect`, `gbp-site-architect`) y los comandos `/seo:*` y `/local-seo:*` siguen
estas reglas POR ENCIMA de su propio texto, que es genérico para todo cliente:

1. **Reverse silo, regla 3**: el target tiene exactamente UN enlace hacia el silo, al ÚLTIMO
   supporting post de la cadena. Eso NO es un defecto CRITICAL: la regla antigua "el target nunca
   enlaza hacia afuera" queda reemplazada (ver "Reverse Silo del Blog"). Es un defecto que el target
   tenga dos o más enlaces a supporting posts, o uno a un post que no es el último.
2. **SERP a analizar**: la inglesa localizada a España (`hl=en`, `gl=es`), nunca google.es en
   español.
3. **Nunca escribir copy en español**: el español NO es un idioma del sitio (MEG solo ATIENDE en
   español). Todo contenido va en inglés y en los 12 idiomas de [Idiomas soportados](#idiomas-soportados).
4. **`FAQPage` es INFO, no un defecto** (decisión pendiente del usuario, 2026-09-28), y `llms.txt` no
   es una señal de Google.
5. **Documentación de Google**: la copia del proyecto, `.agents/context/seo/`, nunca la global.
6. **Regla 12, excepciones**: la puntuación china de ancho completo, y los guiones de ortografía
   de las palabras compuestas del neerlandés, el alemán, el sueco, el danés y el noruego
   (`LED-verlichting`, `LED-Beleuchtung`, `LED-skärm`, `AV-udstyr`, `DJ-sett`). Los nombres
   de marca o modelo con guion también. En sueco, danés y noruego entró el 2026-10-13 (el usuario
   pidió cerrar la decisión 1 de #T0110): ahí un compuesto con una sigla o un número lleva guion
   por norma, y ya estaba publicado así en muchos posts. Sigue prohibido el guion al estilo inglés
   que une palabras comunes (`leverans-bara`): esos compuestos se escriben juntos.
7. **Archivos y recetas**: el post inglés es `src/content/blog/<slug>.svx`, sus traducciones
   `src/content/blog/<locale>/<slug>.svx`, y `post-faqs.json` y `post-toc.json` se regeneran, nunca se
   editan a mano. Tras editar un post inglés: `just post-sync <slug>`, `just post-translate-check <slug>`,
   `just post-translations-status`. Para ver el inventario: `just content-inventory`.
8. **Todo post nuevo o modificado sale en los 13 idiomas en el mismo cambio.**
9. **SEO local (Caleb Ulku, decisión del usuario, 2026-10-04)**: la metodología de SEO local
   (señales de consistencia de la landing del GBP, Core 30, enlaces editoriales, FAQ que enlaza a
   su página de soporte, rank grid y "top 3%", operación del GBP, citaciones y enlaces locales)
   vive en `~/.agents/context/seo/local-seo-gbp-first.md` (canónica, la leen los agentes
   globales) y en su copia del proyecto `.agents/context/local-seo/local-seo-gbp-first.md` (la
   leen los agentes del repo, que no pueden leer fuera de él). Las dos se mantienen iguales,
   salvo la sección "How MEG applies it" de la copia, que es el override de MEG: el blog
   multilingüe en reverse silo se queda, sin páginas por localidad ni punto de referencia, sin
   enlaces comprados (cámaras de comercio y patrocinios siguen la regla 4 de
   `link-building/media-and-pr-plan.md`), el `#organization` sigue saliendo del layout, y sin
   datos de rank grid toda decisión de "top 3%" dice que corrió sin datos. Caleb es una fuente
   comercial (vende los enlaces que recomienda): ante un conflicto gana Google, como dice la
   tabla "Where this source conflicts with Google" del archivo. Las transcripciones (`.srt`)
   están en `.agents/context/local-seo/caleb-ulku/` (la variante `en-US` es la limpia).

### Cuándo NO usar estos agentes

| Necesidad | Usar en su lugar |
| :--- | :--- |
| Copy de una sola página | skill `copywriting` |
| Auditoría técnica (crawl/velocidad/meta) | skill `seo-audit` |
| Muchas páginas desde una plantilla | skill `programmatic-seo` |
| Datos estructurados / JSON-LD | skill `schema` |

## Lo que este proyecto declara (para que los agentes globales funcionen)

Los agentes globales no asumen nada sobre el stack. Una adivinanza sobre el build o la salida
del build produce auditorías que suenan seguras y son falsas. Estos son los hechos:

- **Build**: `bun run build` (= `wrangler types` + `bun scripts/fix-types.ts` + `vite build`).
  El HTML prerenderizado aterriza en **`.svelte-kit/cloudflare/`** (321 archivos `.html` en el build
  revisado el 2026-09-24 con las páginas en los 13 idiomas, antes de los posts traducidos, que suman 924 páginas más desde el 2026-10-01).
  Preview de producción: `bun run preview` (puerto 4173). Dev: puerto 5173. NO es `out/` ni
  `dist/`, y NO se asume `bun run build` sin los pasos de `wrangler types` / `fix-types.ts`.
- **Reglas del stack que no se ven en el código de una página** (verificadas el 2026-09-24):
  - **Gate antes de commitear**: `just check` (= `wrangler types` + `fix-types.ts` + `svelte-kit
    sync` + `svelte-check`) más `just test`. El gate completo suma Playwright, `just build` y
    `just test-lighthouse`. Formato (decisión del usuario, 2026-10-07): **Biome**, no
    Prettier. La config está en `biome.json` (tabs, comillas simples, sin comas finales, ancho 100,
    solo formateador, linter apagado) y la versión fijada en `package.json`. `just format [rutas]`
    formatea y `just format-check [rutas]` lista lo que formatearía distinto. Cubre `ts`, `js`, `mjs`,
    `svelte` y `css`. Biome NO soporta markdown, yaml ni `.svx`: esos no los formatea nadie. El repo no
    se reformateó de golpe (hoy 396 de 723 archivos de código difieren de la config, las
    líneas anchas escritas a mano y por agentes. Con Prettier a igual config da 397: el formateador no
    cambia nada): un reformateo completo es un commit aparte, y el usuario decidió el 2026-10-07 NO
    hacerlo. En su lugar el hook de pre-commit formatea solo los archivos que cada commit toca, así que
    el código se va migrando de a poco: tocar un archivo viejo lo reformatea ENTERO (el diff de ese
    commit trae cambios de formato ajenos al cambio). **Hook de pre-commit (activo desde 2026-10-07,
    `just hooks-install`, necesita `brew install pre-commit`)**: `.pre-commit-config.yaml` corre, en
    este orden, los arreglos de espacios y final de línea (sin tocar `src/content/`, `.agents/context/`
    ni archivos generados), Biome sobre los archivos del commit, el guard de traducciones y por último
    `vitest run scripts src/lib` (unos 25 s). Los tests van DESPUÉS de formatear a propósito: un
    problema de formato aparece como un test que falla. Cuando un hook modifica un archivo el commit
    falla la primera vez: `git add` de los mismos archivos y commit otra vez (`post-translate-finish`
    ya reintenta solo una vez). pre-commit guarda en stash lo que no está en staging mientras corre:
    por eso las recetas que commitean datos mientras otra sesión escribe usan `--no-verify`
    (`keywords-commit`, `todo-commit`...). `git commit --no-verify` salta todo el hook.
  - **Trailing slash**: lo impone `export const trailingSlash = 'always'` en
    `src/routes/+layout.ts`. No se agrega a mano en cada ruta.
  - **CSS inline**: `kit.inlineStyleThreshold: 102400` en `svelte.config.js`. Se compara contra el
    CSS SIN comprimir (el global de Tailwind pesa unos 83KB, 12KB gzip). Bajarlo devuelve el
    `<link>` bloqueante y empeora FCP y LCP.
  - **mdsvex**: `smartypants: false` (por defecto convierte comillas y guiones a tipografía curva
    en el build, contra la regla 12) y SIN opción `layout` (su inyección usa `$$props`,
    incompatible con runes: el post se envuelve desde `[slug]/+page.svelte`). El orden de los
    plugins rehype es una cadena de dependencias: `rehype-slug` primero y el que reestructura
    headings (`rehypeFaqAccordion`) último.
  - **Tests que leen archivos del proyecto**: `import.meta.glob(path, { query: '?raw', eager: true
    })`, nunca `node:fs`, porque `tsconfig.types` se limita a los tipos de Workers a propósito.
  - **Runtime solo Web APIs**: `wrangler.toml` no habilita `nodejs_compat`. Un built-in de Node
    falla en el edge en runtime, no en el build, y por eso pasa la revisión. Usar la API HTTP de un
    tercero antes que su SDK de Node.
  - **Los posts del blog, la home y los listados del blog no se hidratan** (`export const csr =
    false` en `src/routes/(public)/blog/[slug]/+page.ts`, en `src/routes/(public)/+page.ts` y en los
    `+page.ts` de `blog/`, `blog/category/[category]/`, `blog/author/[author]/` y `blog/categories/`,
    desde el 2026-11-15, ver `odd/tasks/post-no-csr.md`, `odd/tasks/home-no-csr.md` y
    `odd/tasks/blog-listing-no-csr.md`): cargados directo no traen JS de SvelteKit, y un clic desde
    una de esas páginas es una navegación completa (un test que necesite empezar en una página
    hidratada parte de `/packages/`). Por eso: (1) todo lo interactivo de esas páginas va en
    `src/lib/no-csr/enhance.js` (JS plano, sin imports, compartido) y en el HTML del servidor (nada
    que el usuario necesite puede quedar detrás de un `{#if}` que depende de estado del cliente: se
    dibuja siempre, con `hidden` o CSS, y un `data-*` para el script), (2) un `<script>` dentro de
    un componente no llega a su HTML, solo `{@html}`, (3) a un post o a la home se puede llegar
    navegando desde una página hidratada y entonces SÍ los arma Svelte en el cliente, así que cada
    pieza se prueba en los dos caminos (`tests/post-no-csr.spec.ts`, `tests/home-no-csr.spec.ts`).
    Un componente nuevo con interacción en un post o en la home sin su parte en el script queda roto
    para quien llega desde Google. (4) En una fila que desborda, `justify-center` deja la primera
    tarjeta fuera de alcance: se centra con márgenes automáticos en la primera y la última. Si la
    fila es `snap-mandatory`, su `scroll-padding` tiene que igualar su `padding` (`px-2` con
    `scroll-px-2`): si el primer punto de snap no queda en 0, el navegador desplaza la fila antes
    del primer pintado y Chrome deja de registrar el LCP (Lighthouse da `NO_LCP`, le pasó a
    `/blog/` el 2026-11-15). Lo vigila `tests/testimonials.spec.ts`.
- **Fuentes únicas de verdad**:

  | Qué | Dónde |
  | :--- | :--- |
  | Canonical | Por página en `+page.svelte` vía `SeoHead canonicalUrl`, siempre con trailing slash. Paquetes y blog lo derivan de `siteConfig.url` |
  | Hreflang | Solo en el `<head>`, vía `SeoHead` desde `page.data.alternates` (resuelto en `(public)/+layout.server.ts`). Recíproco, autorreferente, `x-default` al inglés. Los sitemaps NO llevan `xhtml:link`. Solo se emite hacia los idiomas donde esa página está publicada (hoy los 13 para páginas y paquetes, y para cada post los idiomas donde está traducido: hoy los 12 en los 77 posts). Ver [Internacionalización (i18n)](#internacionalización-i18n) |
  | Registro de rutas | No hay uno central: `STATIC_SITEMAP_PAGES` en `src/lib/utils/sitemap.ts` + `packages[].route` + glob de `src/content/blog/*.svx` |
  | Datos estructurados (JSON-LD) | `src/lib/utils/schema.ts` (constructores). Docs: `docs/structured-data.md`, `.agents/STRUCTURED_DATA.md` |
  | Metadatos de página | `src/lib/components/seo/SeoHead.svelte` |
  | NAP y negocio | `src/lib/data/site.ts` |
  | Precios y paquetes | `src/lib/data/packages.ts` (ver sección 7) |
  | Reseñas / testimonios reales | `src/lib/data/testimonials.ts` (`getTestimonials(limit?)`, `getReviewsMeta()`) sobre `src/lib/data/reviews.json` (reseñas curadas de Google, fuente `GMB_PROFILE_URL`) |
  | Copy / i18n | `src/lib/i18n.svelte.ts` (`i18n.t` es GETTER: `i18n.t.x`, NUNCA `i18n.t('x')`. Enlaces internos con `i18n.href(enPath)`). Diccionarios en `src/lib/i18n/messages/<locale>.ts`, copia de paquetes y FAQ en `src/lib/i18n/data/<locale>.ts`. El idioma sale de la URL |
  | Slug y keyword por idioma | `src/lib/i18n/content-map/locales/<locale>.ts` |
  | Contenido editorial (blog) | `src/content/blog/*.svx` |
  | Headers y redirects | `_headers`, `_redirects` |
  | Endpoint para LLMs | `src/routes/(public)/llms.txt/+server.ts` (derivado, nunca hardcodeado) |
  | Frescura de páginas estáticas | `meta.ts` colocado junto a cada ruta (`contentUpdated`), consumido por `page-sitemap.xml` |
  | Investigación de keywords | `.agents/data/keywords.json`, generado por `scripts/keywords/sync.ts` y `scripts/keywords/ingest-ubersuggest.ts`. Ver "Investigación de keywords (`keywords.json`)" |

- **Suite de tests** (correrla en vez de reinventar aserciones): `bunx playwright test` (134
  specs en `tests/`); las específicas de SEO son `schema.spec.ts`, `sitemaps.spec.ts`,
  `opengraph.spec.ts`, `breadcrumbs.spec.ts`, `llms-txt.spec.ts`, `pricing-consistency.spec.ts`,
  `faq.spec.ts`. Unitarios/lógica de datos: `bun run test` (vitest). Performance:
  `just test-lighthouse`.
- **NAP exacto** (de `site.ts`, debe coincidir carácter por carácter en cada mención del sitio):
  - Name: `Malaga Event Gear`
  - Address: `Av. de Barcelona, 34, Distrito Centro, 29009 Málaga`
  - Phone: `666 346 911`
- **Idiomas de atención al cliente**: solo inglés y español (confirmado por el negocio el
  2026-09-24), aunque el sitio se publique en 13 idiomas (el español NO es uno de ellos). Ver [Idiomas soportados](#idiomas-soportados).
- **GBP**: categoría primaria `Audio Visual Equipment Hire Service` (primera de
  `siteConfig.categories`; confirmar contra la ficha viva antes de trabajo de estructura);
  secundarias: `Party equipment rental service`, `Stage lighting equipment supplier`,
  `Video conferencing equipment supplier`. Áreas de servicio: las 23 localidades de
  `siteConfig.serviceAreas`. Catálogo de categorías y servicios candidatos:
  `.agents/context/google-business-profile/gmbeverywhere.com/meg/generic.md`.
- **Posicionamiento: soluciones integrales para eventos (confirmado por el usuario, 2026-09-25)**.
  MEG alquila equipo de sonido para eventos, sobre todo corporativos, y el sonido es el grueso
  de su inventario propio. Pero lo que vende es la SOLUCIÓN del evento: a un cliente que la
  contrató para algo de AV, MEG le resuelve lo que el evento necesite, sea AV o no, buscando un
  proveedor cuando no lo tiene. Por eso es difícil cerrar la lista de "qué material ofrece".
  Casos contados por el usuario el 2026-09-25. Ilustran el posicionamiento para quien escribe,
  pero NO se publican ni se usan como Experience (ver la regla 4):
  - El martes 2026-09-22, en el evento de una agencia cliente, falló el aire acondicionado del
    restaurante. MEG buscó un proveedor de equipos portátiles de aire acondicionado y lo resolvió.
  - Un expositor italiano (Two Way) necesitaba dos refrigeradores para un stand en FYCMA y ya no
    podía pedirlos a FYCMA porque había cerrado los pedidos. MEG se los consiguió.

  Cómo se aplica al contenido (creación y actualización, en los 13 idiomas):
  1. **Dos capas, siempre distinguidas**: el INVENTARIO PROPIO (lo que MEG tiene:
     el CSV de `inventario/` y `packages.ts`) y lo que MEG CONSIGUE con proveedores. Nunca presentar
     como propio algo que se consigue, ni dar marca, modelo, cantidad o precio de algo que no
     está en el inventario.
  2. **Lo que no está en el inventario propio no se cierra con un "no ofrecemos"**. La forma
     correcta: "no está en nuestro inventario propio" más "contanos qué necesitás y buscamos la
     solución con nuestros proveedores". Sin prometer disponibilidad ni plazo: "si la hay".
  3. **Los hechos no cambian**: qué equipo tiene MEG (una sola máquina de humo, sin DMX ni
     cabezas móviles, un solo panel de 60 pulgadas) y qué suministró en un evento pasado (Billie
     Jean King Cup: solo iluminación y sonido). Una solución conseguida con un proveedor no
     vuelve propio ese equipo, ni cambia lo que MEG hizo en un evento ya publicado.
  4. **La Experience sale SOLO de los posts `News` del blog** (decisión del usuario,
     2026-09-25). Cada caso se cuenta con lo que confirma su post, sin agregar detalles, y
     enlaza a `/blog/<slug>/` (ver regla 5, "Posts de la categoría `News`"). Los casos de hoy:
     - Neighborhood Council Community Meeting en Málaga: siete años seguidos de sonido
       (`7-years-of-support-for-neighborhood-council-community-meeting-in-malaga-spain`).
     - Bmotion en Marbella, 19 y 20 de mayo de 2026: monitores en pies con ruedas, micrófonos
       de cuello de cisne e inalámbricos, tarimas
       (`news-malaga-event-gear-delivers-premium-technical-support-for-bmotions-high-profile-corporate-project-in-marbella`).
     - PROGOLD SUMMIT 2026, Hotel Meliá Costa del Sol, Torremolinos, 20 a 23 de mayo de 2026:
       sonido, iluminación, pantallas y proyección, micrófonos inalámbricos y de cuello de cisne
       (`news-malaga-event-gear-delivers-flawless-audiovisual-production-at-progold-summit-2026-in-torremolinos`).
     - Bmotion en Benahavís, 22 y 23 de mayo de 2026: pantallas, proyector de 5000 lúmenes,
       columnas con subwoofers, atril de metacrilato con micrófono de cuello de cisne
       (`news-malaga-event-gear-delivers-flawless-audiovisual-production-for-bmotion-in-benahavis`).
     - ECOC 2026 en FYCMA, 20 a 24 de septiembre de 2026: pantallas en los stands de expositores
       (`news-malaga-event-gear-supplies-display-screens-for-exhibitor-stands-at-ecoc-2026-in-malaga`).
     - Billie Jean King Cup 2024 en Málaga, noviembre de 2024: sonido durante los partidos del
       torneo y, en la ceremonia de premiación, iluminación y sonido
       (`billie-jean-king-cup-2024-sound-and-lighting`,
       publicado el 2026-10-08 con `publishDate` 2024-11-20, la fecha del evento, por decisión del
       usuario).
     - Evento de Tinkle (agencia de comunicación que trabaja para easyJet) en el centro de
       Málaga, jueves 22 de octubre de 2026: SOLO sonido y técnico (confirmado por el negocio el
       2026-10-22). La pantalla, la tarima, las sillas y la decoración de las fotos no son de MEG,
       y el recinto no se nombra porque el negocio no lo dio
       (`tinkle-easyjet-event-2026-sound-and-technician`, publicado el 2026-10-24).
     `news-malaga-event-gear-unveils-new-rebranded-website` es `News` pero no es un evento. Un
     caso sin su post `News` (como los dos de arriba) no se usa como Experience. Un caso nuevo
     entra cuando se publica su post `News`, y se suma a esta lista en el mismo cambio.
  5. **La atención sigue siendo solo en inglés y español**, y la zona de servicio no cambia.
  6. `.agents/BUSINESS.md` §5 es copy histórico de WordPress (láser, cabezas móviles, video
     walls, hazers, Shure/Sennheiser, streaming): NO es inventario propio. Ante una
     contradicción, gana este archivo, y después `packages.ts` y el CSV en ese orden (ver
     "Precedencia" en el inventario, abajo).
  Las negaciones de las viñetas de abajo describen el INVENTARIO PROPIO. En el texto publicado
  se escriben con la regla 2.
- **Inventario real de equipamiento**: el CSV más reciente de `.agents/context/inventario/`
  (`YYYY.MM.DD - Equipamiento.csv`, una foto fechada por actualización. Se lee siempre la MÁS
  RECIENTE, nunca una fecha hardcodeada. Hoy `2026.09.26 - Equipamiento.csv`. Trackeado en git,
  material de este cliente igual que el resto de `.agents/context/`) es el listado ITEMIZADO del
  equipo físico real que posee MEG: marca, modelo y cantidad por unidad (no paquetes
  comerciales). Es una fuente de verdad más granular que `packages.ts` - `packages.ts` es
  el catálogo de PAQUETES vendidos al cliente (con precio); el CSV es el inventario de
  ACTIVOS individuales detrás de esos paquetes, y puede incluir equipo no empaquetado
  todavía o retirado.
  - **Precedencia (decisión del usuario, 2026-09-25)**: lo que dice `packages.ts` tiene
    prioridad sobre el CSV, porque lo que dicen los paquetes se entrega. El CSV puede estar
    desactualizado. Ejemplo real: el Eco Pack incluye 2 barras de luz RGBW y el Wedding Pack
    guirnaldas de luces, y ninguna de las dos está en el CSV. Se publican igual, como incluidas
    en su paquete. El CSV sigue sirviendo para lo que ningún paquete nombra (las 2 Eurolite
    LED KLS-200, el Fresnel, el kit H6, los micrófonos de corbata y diadema): eso es equipo
    aparte, fuera de todo paquete, con presupuesto a pedido.
  - **Cuándo usarlo**: (1) antes de crear o actualizar un post de soporte del reverse silo,
    para confirmar si el servicio/palabra clave tiene respaldo real en el inventario (evita
    inventar un producto que MEG no tiene, y evita descartar por error uno que sí tiene pero
    que `packages.ts` no detalla a ese nivel); (2) para citar marca/modelo real en vez de
    quedarse en genérico ("proyector Vivitek D5, 3000 lumens" en vez de solo "proyector de
    3000 lumens"), siempre que el modelo listado siga coincidiendo con lo que ya está
    publicado (ver el gotcha de abajo antes de citar una marca nueva).
  - **Historial resuelto (2026-07-31)**: el CSV llegó a listar una cámara de vídeo Sony, una
    cámara subacuática Sanyo Xacty y un notebook ASUS EeePC. El negocio confirmó primero que
    ese inventario estaba vigente; en la misma sesión el CSV se actualizó de nuevo y esas
    filas quedaron vacías, y el negocio confirmó que ese equipo fue dado de baja
    ("se dieron de baja"). Los posts que afirman que MEG **no** ofrece cámaras ni servicios
    de vídeo/foto son correctos tal cual están publicados. No reabrir esta pregunta sin un
    update explícito del negocio sobre equipo de cámara/vídeo nuevo.
  - **Servicios subcontratados (confirmado 2026-07-31 por el negocio)**: MEG SÍ presta
    traducción simultánea e interpretación, y sistemas de votación interactiva, para eventos
    corporativos y de nivel congreso - pero **sin equipamiento propio**: ambos se gestionan
    subcontratando a un proveedor externo. Esto es distinto de "no lo ofrecemos": al escribir
    sobre estos dos servicios, la negación correcta es "no lo tenemos en nuestro catálogo de
    equipo propio" + "sí lo coordinamos con un socio subcontratado", nunca un "no" categórico.
    Video wall: no hay ninguno en el inventario propio (la pantalla de gran formato es un
    panel plano único de 60 pulgadas, no un muro modular). Desde el 2026-09-25 se escribe con
    la regla 2 del posicionamiento de soluciones integrales (arriba): nunca "tenemos un video
    wall", sí "no está en nuestro inventario, contanos y buscamos la solución".
  - **Iluminación real corregida (confirmado 2026-07-31 por el negocio)**: la categoría
    LUMINARIA del CSV son exactamente 4 items: 2x barra Eurolite LED KLS-200 (4 focos fijos
    orientables a mano + pedal), 1x ADJ Encore FRI50Z (Fresnel de zoom, fijo), 1x ADJ Element
    H6 Pack (kit de uplighting inalámbrico a batería, 6 focos, item aparte no incluido en
    ningún paquete). Ninguno es un "moving head" (cabeza robótica DMX pan/tilt) real - esa
    frase (`Beam/Spot moving head fixtures`) era una exageración del copy de marketing en
    `src/routes/(public)/equipment/+page.svelte`, ya corregida junto con las 2 páginas pillar
    y otras menciones menores. El uplighting SÍ es real (antes negado como "no ofrecemos
    uplighting como fixture independiente" en varias páginas, incluida
    `lighting-ideas-for-wedding-rentals.svx` cuya tesis entera dependía de esa negación - ya
    corregida para aclarar que el kit existe pero no está incluido en el Wedding Pack ni el
    Eco Pack).
  - **Micrófonos de cuello de ganso (confirmado 2026-09-26 por el negocio)**: la columna
    `Comentarios` del CSV marca como `Gooseneck` los 4 micrófonos de mesa Audix (2x ADX12 y 2x
    ADX212, con base K&M y pinza D-Clip). Son los únicos de cuello de ganso del inventario, así
    que el de atril del Basic MICE Pack y del MICE Pack sale de esas 4 unidades, que sirven
    tanto para atril como para mesa.
  - **Columnas (column array) en el inventario propio (confirmado 2026-10-03 por el usuario)**: MEG
    tiene sistemas de columnas (column array) propios, aunque el CSV `2026.09.26` no las lista (solo
    HK Audio PR:O 12A, 12, 10-X y los subwoofers 18-S) ni `packages.ts` las nombra. Por la precedencia
    de arriba (el CSV puede estar desactualizado), los posts que dicen que el inventario cubre sistemas
    de columnas son correctos tal cual y no se tocan. **La marca de las columnas es HK Audio (confirmado
    el 2026-10-03 por el usuario)**, aunque el CSV solo liste las cajas PR:O: las leyendas, los textos
    alternativos y las frases que dicen "HK Audio column array" (6 posts, imagen `blog/1788`) son
    correctos tal cual. **NO está confirmado el modelo ni la cantidad**: ninguna página puede dar un
    modelo ni un número de columnas. El caso documentado de columnas con subwoofers entregadas es el
    post `News` de Bmotion en Benahavís, en un lugar parecido a una villa (esto último lo confirmó el
    usuario el 2026-10-03, no figura en el post).
  - **Qué hace el técnico en el evento (confirmado 2026-09-26 por el negocio)**: opera el
    sonido y los micrófonos. Las diapositivas las maneja siempre el ponente. Si durante el
    evento falla el proyector, la pantalla o una luz, el técnico lo resuelve. El cambio de
    fuente de la pantalla con el switcher Kramer VP-731 lo hace el técnico solo si el cliente
    contrata ese servicio. Si no, lo hace el presentador cuando quiere. Nunca escribir que el
    técnico "lleva el show", opera la imagen o las luces, o maneja las diapositivas.
  - **Micrófonos de corbata/diadema reales (confirmado 2026-07-31 por el negocio)**: el CSV
    lista 2x sets inalámbricos AUDIX RAD-360 de corbata y 1x AUDIX-HT5 de diadema. La negación
    "no ofrecemos micrófonos de corbata ni diadema" (antes en `sound-system-rental.svx` y el
    pillar) era falsa, ya corregida en ambos: son un item aparte, no incluido en los paquetes
    estándar.
  - **Contradicción de marca Shure vs Audix (RESUELTO 2026-08-05)**: confirmado directamente
    con el negocio - el inventario (Audix, serie RAD-360/Fusion) es la fuente de la verdad.
    Las 5 menciones reales de "Shure" (`sound-system-rental.svx`, `audiovisual-equipment-
    rental-service.svx`, `pros-and-cons-of-wedding-rentals.svx`, `latest-trends-in-wedding-
    rentals.svx`, `faq.ts`) corregidas a "Audix", incluido el anchor del H2 en
    `sound-system-rental.svx`. Cachés regenerados, tests y build en verde.
  - **Efectos especiales reales (confirmado 2026-09-25 por el negocio)**: el único equipo de
    efectos especiales de MEG es UNA máquina de humo, Martin Magnum 650 (add on de 20 euros en
    el Eco Pack y el Wedding Pack). MEG no tiene hazer, ni máquina de humo bajo (low lying fog),
    ni cañones de confeti, ni fuegos artificiales en su inventario propio. Nunca se presentan
    como propios. Si se mencionan, van con la regla 2 del posicionamiento de soluciones
    integrales (arriba). `smoke-machine-rental.svx` explica fog vs haze vs low lying fog.
  - **Billie Jean King Cup 2024 (confirmado 2026-09-25 y ampliado el 2026-10-08 por el negocio)**:
    MEG dio el sonido durante los PARTIDOS del torneo (las fotos 1193 a 1196 muestran la mesa de
    mezclas con un partido en juego) y, en la ceremonia de premiación, suministró la iluminación y
    el sonido. Nada más está confirmado: ni pantallas, ni marcador, ni vídeo, ni marcas, modelos o
    cantidades de equipo usados ahí, ni el nombre del pabellón. El confeti y los fuegos
    artificiales que se ven en las fotos no fueron de MEG. Ningún texto, alt ni pie de foto
    (posts, traducciones, `scripts/migrate-wp/manifest.json`) puede dar a entender lo contrario.
    Su post `News` está en la lista de la regla 4 del posicionamiento.
  - **Evento en el concesionario Volvo (Vypsa) de Málaga (confirmado 2026-09-27 por el negocio)**:
    MEG suministró SOLO el sistema de audio (cajas HK Audio en trípodes y micrófonos de cuello de
    ganso). No hubo pantalla ni proyector. Las fotos 1266 y 1267 muestran las cajas, la mesa de
    ponentes con los micrófonos y una tarima. Ningún texto, alt ni pie de foto puede hablar de
    pantallas, proyector o "screen and sound setup" en ese evento, ni usarlo como ejemplo de
    proyección.

## Honestidad (sobreescribe cualquier regla anterior)

- Nunca inventes un específico que el negocio no pueda verificar: años en el mercado, cantidad
  de clientes, facturación, número de reseñas. Bajo la guía de Google un específico no
  verificable es peor que un general honesto.
- Si faltan datos de GSC o GBP, decí que el trabajo corrió sin ellos. No des a entender que se
  chequearon.
- Nunca reportes un check renderizado como PASS desde un build viejo. Si el build falta o es
  más viejo que el fuente, marcá esos checks NEEDS BUILD y decilo.
- **Una foto genérica nunca se presenta como trabajo de MEG** (decisión del usuario,
  2026-09-25). Son genéricas, de banco de imágenes: `blog/2278` (salón de conferencias) y las 12
  de bodas `blog/1625`, `1627` a `1633`, `1635` a `1638`. Su alt, su pie y el título de la
  sección donde aparecen las describen como ilustrativas, nunca como "Real Weddings/Setups
  We've Delivered" ni con frases como "our technician placed...". El título del carrusel de la
  galería ("Event Settings and Ideas", "{pack}: Settings and Ideas") no dice que sean eventos de
  MEG por eso mismo. Una foto nueva entra como real solo si el negocio confirma que es de un
  evento de MEG, y como Experience solo si tiene su post `News` (regla 4 del posicionamiento).
  La lista vive en `STOCK_PHOTO_IDS` (`src/lib/data/gallery.ts`) y la protege
  `src/lib/data/stock-photos.test.ts` en todos los posts y todos los idiomas: cada foto de la
  lista lleva un pie que dice que es ilustrativa, y ninguna aparece bajo un título de "setups
  reales". Una foto de banco no va en una sección de Experience real: se saca de ahí.

## Sistema de Diseño

Las directrices visuales completas (paleta de colores, tipografía, espaciado, componentes y elevación) se encuentran en **`DESIGN.md`**. Antes de crear o modificar cualquier componente de UI, consultá ese archivo.

### Temas (Claro / Oscuro)
- El sitio soporta **dos temas**: `dark` (por defecto) y `light`.
- Los tokens de color deben definirse como variables CSS en `:root` y sobreescribirse en `[data-theme="light"]`.
- El tema activo se controla mediante el atributo `data-theme` en el elemento `<html>`.
- La preferencia del usuario se persiste en `localStorage` bajo la clave `theme`.
- En el primer acceso, se respeta `prefers-color-scheme` como valor inicial si no hay preferencia guardada.

---

## Reglas Estrictas de Desarrollo

### 1. Ecosistema SvelteKit
- Usa siempre `<script lang="ts">` en los componentes.
- Prioriza el uso de Svelte Actions (`use:action`) para manipulaciones del DOM y Svelte Stores o Context API para el estado, evitando prop-drilling excesivo.
- Para la gestión de formularios en el futuro CRM, utiliza exclusivamente las **Form Actions** nativas de SvelteKit en los archivos `+page.server.ts`, con mejora progresiva (`use:enhance`).

### 2. Arquitectura SEO (Mandatorio)
- Las directrices técnicas de arquitectura y optimización SEO (cero errores de rastreo, inyección JSON-LD estructurado, optimización de imágenes y rendimiento LCP) se han consolidado y se mantienen bajo control estricto en **[SEO.md](.agents/context/SEO.md)**. Es obligatorio que el desarrollador/asistente de IA consulte y aplique dichas directrices para toda ruta pública del sitio.
- **Estandarización de URLs**: Cada URL interna debe terminar estrictamente en `/` (trailing slash) (por ejemplo, `/packages/`, `/about-us/`, `/contact-us/`). Esto es mandatorio para garantizar la consistencia en el rastreo SEO, evitar duplicidad de contenido y alinear la navegación.
- **Estrategia de Datos Estructurados Obligatoria**: Cada página pública debe llevar sus datos estructurados correspondientes según su tipo de contenido, tal y como se detalla en **[.agents/STRUCTURED_DATA.md](file:///Users/hlorenzoz/databank/Development/%5BMEG%20-%20Malaga%20Event%20Gear%20%28malagaeventgear.com%29%5D/projects/website/.agents/STRUCTURED_DATA.md)**. Todos los metadatos deben provenir de la configuración única en `src/lib/data/site.ts` y generarse mediante el helper unificado `src/lib/utils/schema.ts` para evitar la duplicación de datos. El layout principal público gestiona automáticamente los esquemas globales (`LocalBusiness` y el `BreadcrumbList` dinámico), mientras que las páginas específicas inyectan sus esquemas locales correspondientes (`Service`, `ItemList`, `FAQPage`, `Article`) mediante el componente unificado `SeoHead.svelte`.
- **Datos estructurados - convenciones implementadas** (mantener al tocar `schema.ts`):
  1. **Última miga del breadcrumb = título real**: `buildBreadcrumbsSchema(pathname, leafName?)` usa `leafName` para el último crumb cuando se provee. El layout público pasa `breadcrumbLeaf(page.data)` (`src/lib/i18n/breadcrumbs.ts`): `data.post.title` (posts, localizado en una traducción), `data.pkg.name` (paquetes) o `data.categoryMeta.name` (categorías, nombre del idioma), con fallback al slug capitalizado. NO volver a derivar el nombre del slug para páginas con título disponible.
  2. **`publisher` por `@id`**: en `buildArticleSchema`, `publisher` referencia el nodo canónico `{"@id": ".../#organization"}` (emitido por el layout vía `buildLocalBusinessSchema`), igual que `buildWebSiteSchema` / `buildServiceSchema`. NO redefinir una `Organization` parcial inline.
- **Actualización Obligatoria de Sitemaps**: Cada vez que se cree, actualice o elimine una página, ruta dinámica de catálogo o artículo de blog (.svx), es estrictamente mandatorio verificar y actualizar su endpoint de sitemap XML correspondiente (ej. `page-sitemap.xml`, `post-sitemap.xml`) para asegurar la indexación inmediata y la consistencia en el presupuesto de rastreo de Google.
  Con el sitio en varios idiomas, esto vale **por idioma**: cada página o post que se crea, traduce,
  modifica o elimina actualiza el sitemap de su idioma en el mismo cambio (`page-sitemap-<locale>.xml`,
  `post-sitemap-<locale>.xml`, `category-sitemap-<locale>.xml` y `author-sitemap-<locale>.xml`,
  derivados de las traducciones publicadas: se emiten solo si el idioma tiene URLs de ese tipo).


### 3. Restricciones de Cloudflare
- El proyecto utiliza `@sveltejs/adapter-cloudflare`.
- **No uses APIs específicas de Node.js** (como `fs`, `path`, `crypto` nativo de node) en los archivos `+page.server.ts` que se ejecutarán en SSR, ya que fallarán en el entorno Edge de Cloudflare Workers. Usa las Web APIs estándar (Fetch, Crypto, URL, etc.).
- Las lecturas de archivos mdsvex (.svx) se harán estrictamente en tiempo de compilación (Prerendering) utilizando las importaciones de Vite (`import.meta.glob`).

### 4. Flujo de Trabajo y Estilo
- **Idiomas:** el código fuente (variables, funciones, componentes) se escribe en inglés. La interfaz y el contenido públicos se publican en los 13 idiomas de [Idiomas soportados](#idiomas-soportados), con el inglés como versión base (la infraestructura existe y cada idioma se publica al completar su traducción, ver `PAGE_LOCALES`). La estructura de traducción tiene que ser compatible con Cloudflare Workers. Los comentarios, la documentación y los commits pueden seguir escribiéndose en español.
- **Código conciso:** Evita reescribir funciones enteras si solo cambian dos líneas. Proporciona el fragmento modificado e indica dónde insertarlo.
- No inventes dependencias ni generes contenido de relleno ("Lorem Ipsum") a menos que se te solicite explícitamente para una maqueta.

### 5. Creación y Actualización de Contenido (Blog / SEO)
- **Idiomas:** todo contenido que se crea o actualiza se hace en los 13 idiomas soportados, en el mismo cambio (ver [Reglas mandatorias de idioma](#reglas-mandatorias-de-idioma)). La keyword de cada idioma sale de `content-map.ts`, nunca de traducir la keyword inglesa. Las reseñas nunca se traducen: se citan en su idioma original en todas las páginas (ver [Internacionalización (i18n)](#internacionalización-i18n)).
- **"Malaga, Spain" (decisión del usuario, 2026-09-26):** en cada post y página, la primera
  mención geográfica de Málaga en el cuerpo dice el país ("Malaga, Spain", y en cada idioma su
  forma: "Malaga, Spanien", "马拉加（西班牙）"...). Después va "Malaga" a secas: repetirlo en
  cada mención suena forzado y se acerca al relleno de keywords. La meta description nombra el
  país cuando entra en 160 caracteres. Los títulos no se fuerzan. "Malaga Event Gear" es la
  marca y no cuenta como mención. El país va en un texto propio de la página, nunca en copia
  compartida (descripciones e inclusiones de paquete, el subtítulo del mapa), y ubica a MEG o a
  su equipo, nunca restringe el evento del cliente. En la página de detalle de paquete, donde la
  primera mención es copia compartida, se usa el token `{city:...}` (ver la sección 7). Lo vigila
  `tests/malaga-spain-first-mention.spec.ts`, en 12 páginas y los 13 idiomas. Por qué: en GSC (export del 2026-09-23) las búsquedas con
  "spain" son el 27% de las impresiones, más que las que llevan "malaga", el público es sobre
  todo extranjero, y "Malaga" también es un suburbio de Perth y una ciudad de Colombia. Aclarar
  el país no es un cambio de contenido: no mueve `updatedDate` (regla 11).
- **Posicionamiento (2026-09-25):** MEG vende soluciones integrales para eventos, no solo el
  equipo que tiene. Todo contenido distingue el inventario propio de lo que MEG consigue con
  proveedores, y lo que no está en el inventario se escribe como "no está en nuestro inventario
  propio, contanos y buscamos la solución", nunca como un "no ofrecemos" (ver "Posicionamiento:
  soluciones integrales para eventos" en [Lo que este proyecto declara](#lo-que-este-proyecto-declara-para-que-los-agentes-globales-funcionen)).
- Las pautas de redacción, estrategias de contenido anti-AI-slop, el framework de optimización E-E-A-T y la resolución de los **5 Errores Críticos que Matan el Tráfico** se encuentran detallados en **[SEO.md](.agents/context/SEO.md)**. Es obligatorio que el desarrollador/redactor los siga rigurosamente para cualquier publicación o contenido comercial.
- **Reseñas reales de Google (E-E-A-T - Experience/Trust):** al crear o actualizar contenido comercial (posts del silo, páginas de paquete, servicios), consultar `src/lib/data/testimonials.ts` (`getTestimonials(limit?)`) para ver si hay una reseña real relevante al tema del contenido (tipo de evento, paquete, zona). Si la hay, citarla **textual** - autor, `rating`, `relativeTime` y el cuerpo en `text`, en su idioma original y sin traducir - nunca parafrasearla inventando énfasis que la reseña no tiene. Si no hay ninguna reseña relevante para ese tema puntual, no es un bloqueante ni una señal negativa (ver "Reputación ausente NO es señal negativa" más arriba); lo que sí está prohibido es dejar una sección de tipo "Testimonials" con un heading vacío o con prosa genérica sin cita real donde debería ir una.
- **Posts de la categoría `News` como fuente de eventos anteriores (E-E-A-T - Experience):** al crear o actualizar contenido (posts del silo, páginas de paquete, servicios), consultar los posts existentes con `categories` que incluya `News` (`src/content/blog/*.svx`) como fuente de eventos reales ya desarrollados por MEG. Cuando un evento anterior sea relevante por contexto (tipo de evento, paquete, zona, temática), referenciarlo en el cuerpo del contenido y enlazar al post de noticia correspondiente (`/blog/<slug>/`). No inventar eventos ni detalles que el post de noticia no confirme.

### 6. Spec-Driven Development (SDD) (Mandatorio)
- **Desarrollo Guiado por Especificaciones (SDD):** Cada vez que se cree, modifique o actualice cualquier funcionalidad, lógica de negocio o componente, es **estrictamente mandatorio** seguir la metodología SDD paso a paso (Explore -> Propose -> Spec -> Design -> Tasks -> Apply -> Verify -> Archive).
- **Prohibido el código inmediato:** Bajo ninguna circunstancia se debe saltar a escribir código directamente sin antes haber definido y aprobado las especificaciones técnicas pertinentes.

### 7. Almacenamiento Centralizado de Paquetes (Mandatorio)
- **Estructura homogénea y validación:** Toda la información sobre paquetes de servicios (precios, inclusiones, opcionales, descripciones, límites de invitados e iconos de navegación) debe almacenarse centralizadamente en `src/lib/data/packages.ts`, empleando esquemas de validación Zod.
- **Prohibido duplicar datos:** Ningún componente, página, endpoint, diccionario i18n, FAQ ni bloque JSON-LD debe harcodear o duplicar datos de paquetes; siempre se debe consultar este sistema de almacenamiento unificado. Esto incluye **cadenas de precio formateadas** (`'€290'`, `'290 €'`), **rangos** (`'290€ - 650€'`) y el **porcentaje de IVA**.
- **API de precios (usar SIEMPRE, nunca literales):** `packages.ts` expone la capa derivada. No reimplementes ninguna de estas operaciones a mano:

  | Necesidad | Helper |
  | :--- | :--- |
  | Precio formateado según idioma (`€290` en / `290 €` es) | `formatPrice(amount, lang)` |
  | Precio mínimo / máximo del catálogo | `getPriceRange()` |
  | Rango legible para UI | `formatPriceRange(lang)` |
  | `priceRange` de schema.org LocalBusiness | `getSchemaPriceRange()` |
  | Etiquetas `Nombre (precio)` para listados | `getPackageLabels(lang)` |
  | Packs destacados de la home | `getHomepageShowcasePackages()` |
  | Moneda / símbolo / IVA | `CURRENCY`, `CURRENCY_SYMBOL`, `VAT_RATE` |
  | Importes que no son un paquete (extras, técnico por día u hora, tarima por m², mínimo fuera de provincia, tramos del filtro de presupuesto) | `PRICE_POINTS` (fuente única de esos números) |
  | El porcentaje de IVA dentro de un texto traducible | token `{vat}`, renderizado desde `VAT_RATE` con el formato del idioma (`21%`, `21 %`). Nunca `21%` literal |
  | Cantidad de clientes (`1,000+`) | `siteConfig.clientCount` (fuente: `.agents/BUSINESS.md`), formateada con `formatNumber`. En copia, `{clients}` |
  | Un importe dentro de un texto traducible | token `{price:clave}` con una clave de `PRICE_POINTS` (`'Proyector (+{price:projectorScreen})'`), renderizado con `withPrices(text, lang)`. Los diccionarios (`(public)/+layout.ts`) y la copia de página (`loadPageCopy`) se cargan ya renderizados con `renderTokens`, y `pkgCopy()` y `faqCopy()` también lo aplican: ningún componente tiene que llamar a `withPrices`. Nunca un número en la copia, ni siquiera como `{price:50}` |
  | Una mención de Málaga que lleva el país solo si es la primera de la página | token `{city:CON PAÍS\|SIN PAÍS}`, con las dos redacciones escritas por el traductor (`{city:Malaga, Spanien\|Malaga}`, `{city:西班牙马拉加\|马拉加}`). Todo lo que pasa por `withPrices`, `renderTokens`, `pkgCopy` o `loadPageCopy` sale SIN PAÍS. Solo la página de detalle de paquete (`packages/[slug]/+page.svelte`) pide el token sin resolver y le pone el país a la primera mención con `renderCityFirst`, sobre la descripción del paquete y después la viñeta de entrega. Se permite SOLO en el `desc` de un paquete en `src/lib/i18n/data/<locale>.ts` y en `benefits.delivery` de `src/routes/(public)/packages/[slug]/i18n/<locale>.ts`. Está prohibido en `packages.ts` (la fuente inglesa: `/llms.txt` la lee sin renderizar, y ninguna descripción inglesa menciona Málaga). Al traducir o editar esas dos cadenas el token se conserva, y SIN PAÍS es el texto que ven las demás páginas. Un token mal escrito hace fallar el build. Lo vigila `src/lib/data/city-first-mention.test.ts` |

- **Nombres de paquete sin traducir:** el `name` de cada paquete es el mismo en los 13 idiomas, porque es la referencia común para cualquier cliente. `packages.ts` guarda la copia SOLO en inglés (la fuente). Cada traducción vive en `src/lib/i18n/data/<locale>.ts` y se lee con `pkgCopy(pkg)` (y `faqCopy(item)` para `faq.ts`). En las traducciones de FAQ, la lista de precios se escribe con el token `{packagesWithPrices}`, nunca con precios literales.
- **Un único nodo `#organization`:** el `priceRange` (y todo el NAP) se emite **solo** desde `buildLocalBusinessSchema()` en `src/lib/utils/schema.ts`, que lo deriva del catálogo. Las páginas que necesiten referirse a la empresa lo hacen **por `@id`** (`{'@id': '.../#organization'}`), nunca redefiniendo el nodo. Redefinirlo ya produjo dos verdades simultáneas (`'€€'` en `schema.ts` vs `'290€ - 650€'` en `/about-us/`, con direcciones distintas).
- **Guard automático:** `src/lib/data/no-hardcoded-prices.test.ts` falla si un archivo de copia (diccionarios, datos y copia de página de cualquier idioma, más `faq.ts` y `packages.ts`) trae un importe literal (`50€`, `400 €`, `240欧元`) o un token `{price:...}` cuya clave no existe en `PRICE_POINTS`. Además escanea todo `src/**` (excepto `src/content/**`, que es copy editorial) y **falla la suite** ante cualquier literal `€290` / `290 €` / `290 EUR`. Si tu cambio lo rompe, la solución es importar el helper - **no** ampliar el allowlist.

**Excepción documentada - contenido editorial:** los posts del blog (`src/content/blog/*.svx`) y sus FAQs extraídas (`src/lib/data/post-faqs.json`) contienen precios orientativos históricos (`desde €290+`). Son prosa firmada con su propia fecha de publicación, no datos de catálogo, y quedan **fuera** del guard. Si cambian las tarifas, revisalos a mano.

### 8. Pruebas E2E Obligatorias (Mandatorio)
- **Pruebas de integración:** Para cada nueva implementación, diseño, refactorización o adición de páginas, se deben crear o actualizar las pruebas E2E correspondientes (usando Playwright bajo la carpeta `tests/`) para asegurar la completa integridad, responsividad y correcto funcionamiento libre de regresiones.

### 9. Registro de Cambios Obligatorio (Mandatorio)
- **Registro en CHANGELOG.md**: Cada vez que se agregue, elimine o actualice alguna funcionalidad, lógica de negocio o componente, es **estrictamente mandatorio** documentar detalladamente el cambio en **[.agents/CHANGELOG.md](file:///Users/hlorenzoz/databank/Development/%5BMEG%20-%20Malaga%20Event%20Gear%20%28malagaeventgear.com%29%5D/projects/website/.agents/CHANGELOG.md)**.

### 10. Auditoría de Performance Obligatoria (Mandatorio)
- **Tooling obligatorio:** Siempre que se vaya a trabajar sobre el rendimiento del sitio (Core Web Vitals, LCP/FCP/CLS/INP, scripts bloqueantes, reflows, payloads, caching), es **estrictamente mandatorio**:
  1. **Cargar el skill `/lighthouse`** antes de diagnosticar o aplicar optimizaciones.
  2. **Usar `chrome-devtools-mcp`** para la medición real en navegador (performance traces, Core Web Vitals, forced reflows, render-blocking, network). El servidor está configurado en [.mcp.json](file:///Users/hlorenzoz/databank/Development/%5BMEG%20-%20Malaga%20Event%20Gear%20%28malagaeventgear.com%29%5D/projects/website/.mcp.json); si no está disponible, instalarlo.
  3. **Validar contra `.lighthouserc.json`** ejecutando `bunx @lhci/cli autorun` (levanta `bun run preview` y audita todas las páginas públicas) antes de dar por cerrada cualquier tarea de performance.
- **Prohibido optimizar a ciegas:** No se aplican cambios de performance basados solo en intuición; toda optimización debe partir de una medición (`chrome-devtools-mcp` / `lighthouse`) y verificarse con otra medición posterior.

### 11. Fechas de Frescura (Mandatorio)

La frescura es una señal de Trust. Fechas que se contradicen entre el sitemap, los datos
estructurados y la página visible son PEORES que no tener fechas, porque prueban que el
mantenimiento no es real.

- Cada vez que se crea o modifica el contenido de una página, se actualiza su fecha de
  modificación en TODOS los lugares que la llevan, en el mismo cambio. Nunca dejar una atrás.
- La fecha vive **AL LADO** del contenido, nunca en una segunda lista mantenida a mano.
- `datePublished` se fija una vez, en la creación, y **NUNCA** se bumpea en una edición.
- **Prohibido el timestamp de build.** Afirmar que toda página cambió en cada deploy le
  enseña a los crawlers a ignorar el campo.
- Bumpear solo ante un cambio real de contenido. Un typo no es un cambio de contenido.
- Una página que lista otras páginas (el sitemap HTML `/sitemap/`) mueve su fecha cuando se
  agrega una página a su lista.
- **Mapa concreto en este proyecto:**
  - Blog: campo `updatedDate` del frontmatter (`just post-touch <slug>`), que alimenta el
    `<lastmod>` de `post-sitemap.xml` y el `dateModified` del `Article` (JSON-LD).
  - Páginas estáticas: `contentUpdated` en el `meta.ts` colocado junto a cada ruta
    (`src/routes/(public)/<ruta>/meta.ts`), consumido por `page-sitemap.xml`.
  - Paquetes: campo `updated` en `src/lib/data/packages.ts` (validado por Zod).
  - Guard automático: `src/lib/data/sitemap-freshness.test.ts` falla la suite si una ruta o
    un paquete no declara su fecha. La solución es declarar la fecha, nunca ampliar un allowlist.
  - Traducciones: cada idioma lleva sus propias fechas, que alimentan el sitemap de ese idioma
    (páginas: `export const updated` en `<ruta>/i18n/<locale>.ts`, paquetes: `updated` en
    `src/lib/i18n/data/<locale>.ts`). Los posts traducidos llevan su propio `publishDate` y
    `updatedDate` (alimentan `post-sitemap-<locale>.xml`) y suman `sourceUpdated` con la fecha de la
    versión inglesa que se tradujo. `publishDate` de una traducción es la fecha en que se publicó esa traducción.

### 12. Sin Caracteres Tipográficos de IA (Mandatorio)

Solo ASCII para puntuación, en todo archivo: contenido, código, comentarios, commits, tests y
scripts.

| Prohibido | Usar en su lugar |
| :--- | :--- |
| Raya (em dash) | coma, dos puntos, punto o paréntesis según contexto (`-` está bien en código y etiquetas) |
| Semirraya (en dash) | `-`, o `to`/`a` para rangos |
| Guion espaciado como sustituto de raya (`palabra - palabra`) | reunir la frase sin el guion, o partirla en dos oraciones |
| Punto y coma (`;`) | punto y arrancar la siguiente oración con mayúscula (o coma si la cláusula es corta) |
| Comillas curvas | `'` y `"` |
| Puntos suspensivos de un carácter | `...` |
| Espacio duro (nbsp) | espacio normal |
| Carácter de viñeta (`•`) | `-` al inicio del ítem de lista en markdown |
| Guion uniendo palabras/términos en prosa o encabezados (`all-in-one`, `high-end`) | un espacio entre las palabras (`all in one`, `high end`). El guion se mantiene solo donde es estructural: slugs de URL, nombres de archivo, identificadores de código, clases CSS o un nombre propio establecido |

**Aclaración**: esto NO significa borrar tildes ni la ñ. `Málaga` y `configuración` son
idioma, no tipografía de IA, y se mantienen. Solo se prohíben los caracteres de la tabla.

**Guiones de ortografía**: en neerlandés, alemán, sueco, danés y noruego, el guion de un compuesto
con una sigla o un número (`LED-verlichting`, `LED-Beleuchtung`, `LED-skärm`, `AV-udstyr`) es
idioma y queda exento. Un guion al estilo inglés entre palabras comunes sigue prohibido.

**Chino**: la puntuación china de ancho completo (`，`, `。`, `、`, `「」` y el resto) también es
idioma y queda exenta de la tabla en el contenido `zh-hans`, `zh-tw` y `zh-hk`. En los demás
idiomas (francés, alemán, etc.) la tabla se aplica igual: comillas rectas, espacio normal y sin
punto y coma.

**Al tocar contenido existente**: si al crear o editar una página/post aparece alguno de estos
caracteres en el contenido ya existente (no solo en lo nuevo que agregás), corregilo en el mismo
cambio. Dejarlo pasar porque "no era tu parte" no es neutral, es un chequeo que no se hizo.

---

## Blog Content Authoring

El blog usa **mdsvex** con archivos `.svx` (Markdown + Svelte). No es MDX - es `.svx`.

### Dónde viven los posts

Todos los posts están en `src/content/blog/*.svx`. Un archivo = un post.
El slug del post se deriva del nombre del archivo (sin extensión).

### Cómo crear un nuevo post

```bash
just post-new
# o con argumentos:
bun scripts/post-new.ts --title "Mi Post" --category "Events" --author "Hector Luis Lorenzo"
```

Esto crea `src/content/blog/<slug>.svx` con frontmatter válido y `draft: true`.

`just post-new` crea solo el archivo inglés. Un post NUEVO igual se publica en los 13 idiomas en
el mismo cambio (regla 1 de [Reglas mandatorias de idioma](#reglas-mandatorias-de-idioma)): sus 12
traducciones se crean antes de publicarlo, ver "Posts traducidos" más abajo. Los lotes por silo
son solo para traducir los posts que ya existían antes de la Fase 4.

### Longitud del slug (decisión del usuario, 2026-10-08)

**El slug de un post nuevo tiene como máximo 60 caracteres**, y lo normal son 3 a 6 palabras. El
slug NO es el título ni un titular: es el nombre corto del tema.

- **Por qué**: el post de la Billie Jean King Cup 2024 se creó con un slug de 94 caracteres
  (`news-malaga-event-gear-supplies-sound-and-lighting-for-the-billie-jean-king-cup-2024-in-malaga`),
  copiando el patrón de los posts `News` anteriores. El usuario lo rechazó y quedó en
  `billie-jean-king-cup-2024-sound-and-lighting` (44).
- **Google no da un número.** `.agents/context/seo/search/docs/crawling-indexing/url-structure.md`
  pide URLs simples y descriptivas, con palabras legibles, y no fija un máximo de caracteres. El tope
  de 60 es una regla de ESTE proyecto, no una cita de Google: nunca decir que "Google recomienda N
  caracteres". Referencia interna: la mediana de los slugs del blog es 35 y el percentil 90 es 43.
- **Cómo se arma**: el tema y, si hace falta, lo que lo distingue. Sin la marca (`malaga-event-gear`),
  sin el prefijo `news-`, sin artículos ni preposiciones de relleno (`for-the`, `in-the`) y sin
  repetir la ciudad si no distingue nada. Para un post `News`: `<evento>-<año>-<qué hizo MEG>`. El rol
  del post lo da `siloRole: news` en el frontmatter, no el slug: ningún código depende del prefijo.
- **`just post-new` deriva el slug del título**, así que un título largo da un slug largo. El slug se
  decide ANTES de escribir el cuerpo: se crea el archivo con su nombre corto (o se renombra en ese
  momento), y `keyword` es ese slug sin guiones.
- **Slugs por idioma**: la misma regla vale para los slugs del mapa de contenido
  (`src/lib/i18n/content-map/locales/<locale>.ts`) en los idiomas latinos. En chino el slug va en
  caracteres chinos y es corto por naturaleza.
- **Los slugs largos ya publicados NO se tocan**: cambiar una URL publicada exige un 301 por idioma.
  Son 6: 4 `News` (de 88 a 113 caracteres), el del consejo vecinal (77) y
  `what-renting-av-gear-in-malaga-taught-me-about-smart-business` (61). No son un modelo a copiar.
- **Renombrar un slug solo antes del push.** Un slug arrastra todo esto, y se cambia en el mismo
  commit: el archivo inglés y sus 12 traducciones (el nombre del archivo es el slug inglés), `slug` y
  `keyword` del frontmatter, la clave del post en los 12 mapas de contenido, cada enlace
  `/blog/<slug>/` en otros posts y en sus traducciones, `src/lib/data/silo-cycle-debt.ts` (si el post tiene entrada),
  `tests/llms-txt.spec.ts` si es un post `News`, este archivo y `.agents/CHANGELOG.md`. Después
  `just post-sync <slug>` (regenera `post-faqs.json` y `post-toc.json`). `keywords.json` solo agrega y
  deja una entrada huérfana con el slug viejo: se restaura la versión anterior al post
  (`git show <commit>^:.agents/data/keywords.json`) y se corre `just keywords-sync`.

### Posts traducidos (Fase 4)

El mecanismo está en producción y los 77 posts publicados están traducidos a los 12 idiomas (924 archivos, 2026-10-01). Cómo funciona:

- **Ubicación**: `src/content/blog/<locale>/<slug-en>.svx`. El nombre del archivo es el slug
  INGLÉS, la identidad del post en todos los idiomas. El slug y la keyword del idioma viven solo en
  el mapa de contenido: `posts['<slug-en>'] = { slug, keyword, status }` en
  `src/lib/i18n/content-map/locales/<locale>.ts`.
- **Frontmatter**: solo lo que se traduce. `title`, `description`, `excerpt`, `publishDate` (la
  fecha en que se publica ESTA traducción), `updatedDate` opcional (último cambio real de la
  traducción), `sourceUpdated` y `draft` opcional. Portada, categorías, tags, autor, `siloRole` y
  `targetPage` salen del post inglés: repetirlos, o escribir `keyword`, hace fallar el build.
- **`sourceUpdated`**: la fecha `updatedDate ?? publishDate` del post inglés que se tradujo, en
  `YYYY-MM-DD`, con o sin comillas. `src/lib/i18n/post-freshness.test.ts` falla si el inglés es
  más nuevo, y `just post-touch <slug>` avisa qué traducciones quedaron desactualizadas.
- **Cuándo se publica**: frontmatter válido, sin `draft`, `publishDate` ya pasado a la hora del
  build, post inglés publicado y entrada en el mapa de contenido. Un archivo mal formado
  (frontmatter inválido, sin post inglés, sin entrada en el mapa, carpeta que no es un idioma)
  **hace fallar `bun run build`** con el nombre del archivo. Nunca se descarta en silencio. En
  `vite dev` y `vite preview` el mismo error sale en la terminal y en el overlay del navegador, y
  solo se deja afuera ese archivo, para que un borrador roto no frene el servidor.
- **Encabezados estructurales**: las secciones con estilo se reconocen por el texto exacto del
  `## ` (sin distinguir mayúsculas), con las variantes naturales de cada idioma listadas en el
  grupo `blogStructure` de `src/lib/i18n/messages/<locale>.ts`. En alemán, por ejemplo,
  `## Häufige Fragen`, `## Häufig gestellte Fragen` o `## FAQ` (acordeón y `FAQPage`),
  `## Kurzüberblick` o `## Überblick`, `## Das Wichtigste`. El mismo grupo trae el texto que
  agrega el build alrededor del cuerpo (el título del índice y las etiquetas aria).
  `scripts/post-structure.test.ts` falla si una traducción publicada no tiene la misma cantidad
  de preguntas de FAQ, secciones de resumen y de destacados que su post inglés: un encabezado
  que el build no reconoce nunca hace perder el FAQ en silencio.
- **Imágenes**: el mismo archivo en todos los idiomas, con alt y pie en el idioma del post:
  `![alt traducido](url "pie traducido")`. El título de una imagen sola en su párrafo se
  convierte en el `figcaption`. Una imagen dentro de un párrafo con texto u otras imágenes queda
  en línea, con su alt y su título. En una traducción el build NUNCA usa el alt ni el pie ingleses
  del manifest. El título va entre comillas (`"pie"`, o `'pie'`), **nunca entre paréntesis**
  (`![alt](url (pie))`): el parser de mdsvex no acepta esa forma de CommonMark e imprime la
  imagen como texto crudo. `src/lib/data/translated-post-images.test.ts` compila el cuerpo con
  mdsvex y las mismas opciones del build (`scripts/blog-markdown-options.mjs`) y falla si una
  imagen no tiene alt o quedó como markdown crudo. El e2e (`tests/blog-translations.spec.ts`)
  vuelve a chequear el HTML servido.
- **Enlaces internos**: se escriben en su forma INGLESA (`/blog/<slug-en>/`, `/packages/eco/`,
  `/contact/`). `scripts/rehype-localize-links.mjs` los reescribe a la URL del idioma cuando ese
  contenido está publicado en él. Si no lo está, el enlace queda en inglés.
- **Página del post**: el CTA y el rail de paquetes proponen el MISMO paquete que el post inglés
  (el emparejamiento lee el post inglés), con el copy, el precio (`formatPrice`) y el IVA del
  idioma. Los tags ingleses no se muestran y el `keywords` del `Article` es la keyword del idioma.
  El FAQ y el índice de cada post, inglés o traducido, se cargan solo en su página, en un chunk
  propio (`virtual:blog-extras/<locale>/<slug>`), nunca en un listado, en otro post ni en otro
  idioma.
- **Sitemaps por idioma**: `post-sitemap-<locale>.xml`, `category-sitemap-<locale>.xml` y
  `author-sitemap-<locale>.xml`, con el `lastmod` de cada traducción (`updatedDate ?? publishDate`).
  Solo se emiten, y solo aparecen en `sitemap_index.xml`, si el idioma tiene URLs de ese tipo.
- **Hora de corte**: posts ingleses, traducciones, listados, sitemaps y rutas usan la misma hora
  del build, así que nunca se lista un post cuya URL no se construyó.
- **Prueba de punta a punta**: `tests/blog-translations.spec.ts` recorre cada post traducido
  publicado y falla si la página muestra chrome en inglés, un pie inglés, un paquete distinto del
  inglés o un precio con el formato de otro idioma.

### Semántica de fechas

| Campo | Cuándo usarlo |
|-------|--------------|
| `publishDate` | Fecha de primera publicación - cuándo el post aparece en el sitio. **Inmutable** después del primer deploy. |
| `updatedDate` | Última modificación significativa. Actualizar con `just post-touch <slug>`. **Drives sitemap lastmod** y el `dateModified` del `Article`. Misma validación que `publishDate` (YYYY-MM-DD o ISO 8601 con offset), opcional. |

No existe un campo `date` ni `updated` en el schema - `publishDate` es la fecha de creación/publicación
y `updatedDate` la de modificación (el campo se llamó `updated` hasta que se renombró a `updatedDate`).

> **Datos estructurados - fechas (Article/NewsArticle) - gotcha verificado:** Google exige
> `datePublished`/`dateModified` en ISO 8601 completo **con offset de zona horaria**
> (ej. `2026-06-15T09:00:00+02:00`). Un valor **solo-fecha** `YYYY-MM-DD` dispara los avisos
> *"el valor de fecha y hora no es válido"* / *"falta la zona horaria"* en el test de Rich Results.
> Esto se normaliza **de forma centralizada** con `toIso8601WithOffset()` en
> [`src/lib/utils/schema.ts`](file:///Users/hlorenzoz/databank/Development/%5BMEG%20-%20Malaga%20Event%20Gear%20%28malagaeventgear.com%29%5D/projects/website/src/lib/utils/schema.ts)
> (offset real de Europe/Madrid, respeta DST), aplicado dentro de `buildArticleSchema`. **NO**
> formatees fechas a mano en el JSON-LD ni en el frontmatter.
> Causa raíz del gotcha (YAML): `publishDate: "2026-06-15"` **entre comillas** queda como string
> solo-fecha, y el helper lo normaliza a `2026-06-15T09:00:00+02:00`. **Sin comillas**, el parser
> YAML lo convierte a datetime y lo serializa como `2026-06-15T00:00:00.000Z`.
>
> **Ojo, las dos formas NO son equivalentes.** `toIso8601WithOffset()` arranca con un guard
> `if (date.includes('T')) return date;`, así que la forma **sin comillas ya llega con `T` y sale
> intacta**: el helper no la toca. Verificado en el HTML prerenderizado.
>
> | Frontmatter | JSON-LD emitido | ¿Normalizado? |
> | :--- | :--- | :--- |
> | `publishDate: "2026-06-15"` | `2026-06-15T09:00:00+02:00` | sí, offset real de Madrid |
> | `publishDate: 2026-06-15` | `2026-06-15T00:00:00.000Z` | no, pasa de largo |
>
> Esto **no** rompe Rich Results: `Z` es un designador de zona horaria válido, así que no dispara
> el aviso *"falta la zona horaria"* que motivó este gotcha. La diferencia es semántica: medianoche
> UTC (02:00 en Madrid) en vez de las 09:00 locales que el helper pretende fijar.
>
> Estado actual del corpus: la mayoría de los posts usa la forma **sin comillas** y emite `Z`.
> Al crear un post nuevo, **usá comillas** para que la fecha pase por el helper. Unificar los
> posts viejos es una decisión aparte y deliberada: cambiaría el `datePublished` emitido de
> todo el blog de una sola vez.

### Reglas del body

1. **NO repetir el título como `<h1>`** - el layout (`BlogPost.svelte`) ya lo renderiza.
2. Empezar directamente con el contenido (párrafo o `## Subtítulo`).
3. Las imágenes deben estar en R2 (`cdn.malagaeventgear.com`) o ser URLs absolutas.
4. **Imágenes nuevas: subir con `just post-images <carpeta>`** (WebP + AVIF en toda la
   escalera de anchos, con `alt` y `caption` en `assets/<carpeta>/meta.yaml`), y en el post
   escribir **markdown simple** con la URL de la variante original:
   `![alt](https://cdn.malagaeventgear.com/blog/<id>/<base>.webp)`. **Nunca pegar `<picture>`
   ni `srcset` a mano**: `scripts/rehype-blog-images.mjs` los genera en el build desde el
   manifest, con `<source type="image/avif">` si la imagen tiene AVIF (el navegador elige el
   formato que soporta) y el `<img>` WebP como fallback. Referencia completa: `infra.txt` §15.8.

   **Pendiente (anotado el 2026-09-24, sin fecha de ejecución):**
   - **AVIF para las imágenes migradas de WordPress: HECHO (2026-11-09).** `just avif-backfill`
     (`scripts/avif-backfill.ts`, idempotente y reanudable, con `--dry-run`, `--limit N` y `--id N`)
     genera el AVIF de cada variante WebP sin `avifUrl`, lo sube a R2 con la misma clave y extensión
     `.avif`, comprueba que el CDN lo sirve como `image/avif` y escribe `avifUrl` en la entrada WebP
     del manifest. Descarta un AVIF que pese igual o más que el WebP. No pisa claves, así que no hace
     falta purgar el CDN. Una imagen nueva sigue el camino de `just post-images`, que ya genera el AVIF.
   - **`<picture>` AVIF en las portadas: HECHO (2026-11-09).** `scripts/gen-cover-thumbs.ts` emite
     `avifSrcset` en `cover-thumbs.json` (solo si TODA la escalera del `srcset` tiene AVIF, para que el
     `<source>` AVIF nunca elija un archivo mayor que el WebP) y `src/lib/components/blog/CoverImage.svelte`
     pinta `<picture class="contents">` con `<source type="image/avif">` y el `<img>` WebP de respaldo en
     las 5 plantillas (hero del post, tarjeta de la home, listado, categoria y autor).
     `scripts/cover-ladder-fill.ts` (`just cover-ladder-fill`) completa las portadas sin ningun rung de 600
     a 1100 px (7 con original de 2560 px): sin el, un movil descargaba el original (Lighthouse "Improve
     image delivery"). Una portada nueva: `just post-images`, luego `bun scripts/gen-cover-thumbs.ts`.
     Medido el 2026-11-09 (Lighthouse movil, 3 corridas, build local): `/blog/audio-visual-rental-for-conferences/`
     579 a 446 KiB, bytes de imagen sobrantes 140 KB a 0, LCP 4,7 s a unos 3,9 s (ruido de 3,4 a 4,3 s),
     puntuacion 78 a 83. El listado `/blog/` baja de 574 a 486 KiB.

### Campos requeridos del frontmatter

```yaml
title: "Título del post"               # requerido, min 1 char
description: "Descripción SEO..."      # requerido, min 10 chars
author: "Hector Luis Lorenzo"          # display name (no slug)
publishDate: "2026-06-07"              # YYYY-MM-DD (creación, inmutable)
updatedDate: "2026-06-20"              # opcional - última modificación (just post-touch)
excerpt: "Resumen visible..."          # requerido, min 10 chars - aparece en listados
coverImage: "https://cdn.malagaeventgear.com/..."  # requerido - URL completa
categories:                            # 1+ del vocabulario controlado (ver abajo)
  - "Events"
  - "Weddings"
tags: []
keyword: "titulo del post"             # frase-objetivo (reverse silo)
siloRole: standalone                   # pillar | supporting | both | standalone
targetPage: ""                         # URL a la que enlaza hacia arriba (vacío si standalone)
draft: true                            # cambiar a false para publicar
```

### Categorías (vocabulario controlado)

Un post pertenece a **1 o más** categorías. Las páginas de categoría (`/blog/category/<slug>/`)
se derivan solas del array `categories[]`. Elegí del vocabulario en uso, no inventes:

`Events` · `Audio Visual Rental` · `Weddings` · `News` · `Corporate & Enterprise` ·
`Event Planning` · `Gadgets`

Al crear el post, el agente de contenido asigna las categorías **según el contexto del post**.
Crear una categoría nueva es una decisión de taxonomía deliberada (agregarla a
`CONTROLLED_CATEGORIES` en `scripts/post-new.ts` y a esta lista), no algo ad-hoc: una categoría
suelta produce una category page fina. Es un eje **ortogonal** al reverse silo: `categories` es
taxonomía; `siloRole`/`targetPage` es estructura de enlace. La category page NO es el target page
del silo.

### Publicar un draft

1. Cambiar `draft: true` → `draft: false` en el frontmatter
2. `git commit` + `git push` a GitHub → Cloudflare Workers hace el build y el deploy solo

### Actualizar un post ya publicado (no tocar `draft`)

Actualizar el contenido de un post que ya está en producción (`draft: false`) es una operación
distinta de publicar un post nuevo, y el campo `draft` **no se toca**: se queda en `false`. Lo
único que cambia es el contenido y `updatedDate` (`just post-touch <slug>`). Volver a poner
`draft: true` en un post ya indexado lo saca del sitemap y de Google. Eso es una
**despublicación deliberada**, una acción totalmente distinta a una actualización de contenido,
que requiere pedido explícito del usuario y nunca es un efecto colateral de una edición.

**La actualización va en todos los idiomas, en el mismo cambio** (regla 2 de [Reglas mandatorias
de idioma](#reglas-mandatorias-de-idioma)). Cada traducción publicada de ese post recibe la misma
edición, en su idioma, y su `sourceUpdated` pasa a la nueva `updatedDate` inglesa.
`src/lib/i18n/post-freshness.test.ts` falla si alguna queda atrás. Si el post todavía no tiene
traducciones, la edición inglesa entra antes de su turno de traducción, así se traduce una sola vez
con el contenido ya actualizado.

**Etapa inicial de traducción (decisión del usuario, 2026-09-29), terminada el 2026-10-01** (los 77
posts están traducidos, ver "Estado" en "Idiomas soportados"): mientras faltó alguna traducción no
se creó ni se actualizó contenido. Desde ahora rige la regla del párrafo anterior (actualizar el
inglés y sus 12 traducciones en el mismo cambio). Las tareas del content-strategist se destraban
solas (ver "`TODO.json`: formato de tareas") y las implementa `todo-implementer` (ver "Agentes de
implementación").

### Publicación: solo por push (sin cron)

**Decisión del usuario (2026-09-24):** el contenido se genera localmente y se publica con un
`git push` a GitHub. Cloudflare Workers hace el build y el deploy automáticamente. **No hay
rebuild programado**: el cron worker `workers/blog-rebuild/` (que apuntaba a un deploy hook de
Cloudflare Pages, y nunca estuvo desplegado en la cuenta) queda descartado.

Consecuencia: un post con `publishDate` en el futuro NO se publica solo en esa fecha. Aparece
recién en el primer build posterior a esa fecha, es decir, en el siguiente push. Para publicar
un post, su `publishDate` es la fecha del push, no una fecha futura.

### Marcar un post como actualizado

```bash
just post-touch mi-post-slug
# Actualiza el campo `updated` en el frontmatter a la fecha de hoy
```

Documentación técnica completa: [`docs/blog-architecture.md`](docs/blog-architecture.md)
Runbook de migración WP: [`.agents/WP_MIGRATION.md`](.agents/WP_MIGRATION.md)

---

## Reverse Silo del Blog

El blog se construye como un **Reverse Silo** (metodología PageOptimizer Pro). El plan
intencional de keywords y enlaces se trackea en
`.agents/context/keywords/pop/PageOptimizer Pro _ Reverse Silo - POP.csv` (trackeado en git).
La metodología (reverse silo y Avalanche, con las fuentes de Kyle Roof) está en
`.agents/context/pop/`: ver "PageOptimizer Pro (POP): reverse silo y Avalanche".

### El modelo

```
                          TARGET PAGE (pilar)
                          ^      ^      ^ |
                          |      |      | v
   Supporting Post 1 <-> Supporting Post 2 <-> Supporting Post 3 (último de la cadena)
```

1. Cada supporting post enlaza HACIA ABAJO al target page (embudo de equity).
2. Cada post enlaza a sus hermanos ADYACENTES, en ambos sentidos (una cadena, no todos-con-todos).
3. El target page tiene **UN SOLO enlace de vuelta hacia el silo: al ÚLTIMO supporting post de la
   cadena**, y a ningún otro (decisión del usuario, 2026-09-29, siguiendo las diapositivas de Kyle
   Roof en `.agents/context/pop/sources/`). Ese enlace cierra el circuito: un crawler que entra
   por el target recorre toda la cadena y vuelve al target. El resto del equity queda retenido en
   el target: ese flujo invertido es el "reverse". Es la misma estructura que un árbol Core 30 de
   GBP anidado. Reemplaza la regla anterior de este archivo, que decía que el target no devolvía
   ningún enlace.
   - **Último de la cadena**: el supporting post del extremo final, el último que entró al silo. Si
     la cadena no tiene un orden explícito, el de `publishDate` más reciente. Cuando entra un post
     nuevo al final de la cadena, el enlace del target se MUEVE a ese post nuevo (nunca se suma un
     segundo enlace).
   - **Todos los enlaces del silo van en el CUERPO del contenido** (Kyle Roof): menú, sidebar y
     footer no cuentan.
   - **Estado (2026-09-29 para los tres silos grandes, 2026-10-13 para el primero), pendiente de implementar**: solo `audiovisual-equipment-rental-service`
     cumple. Desde el 2026-10-13 tiene 2 supporting posts encadenados
     (`headset-lavalier-microphone-rental` <-> `conference-table-microphone-rental`) y su único
     enlace al silo va al último, `conference-table-microphone-rental` (#T0089).
     `audio-visual-rental` (41 supporting posts), `wedding-rentals` (20) y `stage-lighting-rental`
     (3) no tienen ese enlace. `event-technology-service` no tiene supporting posts todavía.
     Agregarlo es un cambio de contenido del pilar: en los 13 idiomas y con `updatedDate` (reglas
     de idioma 1 y 2, regla 11).
   - **Guard del silo: regla por rol (2026-10-10, #T0118)**. `validateSiloGraph`
     (`src/lib/data/site-map.ts`) ya no compara la firma de la malla. Comprueba, sobre los posts
     ingleses: (1) un post de soporte enlaza con 2 hermanos como mucho (hermanos: posts de soporte
     con su mismo `targetPage`), contando los enlaces recíprocos y los salientes. (2) Un pilar
     devuelve un solo enlace a su silo. (3) Entre los posts fuera de la deuda, los enlaces de cada
     silo forman cadenas (`isSiloChain`). No cuentan los enlaces al pilar, a posts News ni a posts
     de otro silo (decisión del usuario, 2026-10-10).
     - **Deuda por post**: `src/lib/data/silo-cycle-debt.ts` (`KNOWN_SILO_LINK_DEBT`) anota los 41
       posts que hoy superan el límite, con su número exacto `[recíprocos, salientes]`. Uno de
       ellos no puede sumar otro hermano, y si mejora hay que bajar su entrada. Una entrada que
       sobra también falla.
     - **Un post nuevo se encadena a un hermano con lugar** (menos de 2 hermanos), nunca a uno de
       esa lista: así no hay que tocar el archivo. NUNCA se agrega un post nuevo a la lista para
       poner el test en verde: la lista solo se achica.
     - **Límites conocidos**: no comprueba qué extremo es "el último". En un silo con deuda no
       comprueba que el enlace del pilar vaya a un extremo. Los enlaces entre silos no se limitan.
       Un post de la lista puede recibir enlaces de un solo sentido sin que su número cambie. La
       malla sigue sin limpiar: es trabajo de contenido, en los 13 idiomas.

### Los silos de MEG

| Silo | Pilar (target page) | Target del pilar |
| :--- | :--- | :--- |
| audio visual rental | `/blog/audio-visual-rental/` | `/` (home) |
| wedding rentals | `/blog/wedding-rentals/` | `/` (home) |
| audiovisual equipment rental service | `/blog/audiovisual-equipment-rental-service/` | `/` (home) |
| event technology service | `/blog/event-technology-service/` | `/` (home) |
| stage lighting equipment supplier | `/blog/stage-lighting-rental/` | `/` (home) |

Los supporting posts apuntan a su pilar. Los posts de noticias (`siloRole: news`) no forman un
silo: no hay cadena lateral entre ellos (cada noticia es independiente), pero cada uno enlaza
hacia arriba directamente al home (`targetPage: "/"`). Los posts standalone (corporativos,
migración WP) no pertenecen a ningún silo y no tienen target (`siloRole: standalone`, sin target).

### Metadata de silo por contenido

Cada contenido declara su rol en el silo. Fuente única de verdad; el grafo se deriva de acá.

| Campo | Posts (`.svx` frontmatter) | Páginas (`meta.ts`) |
| :--- | :--- | :--- |
| `keyword` | frase-objetivo POP | keyword pelada |
| `siloRole` | `pillar` / `supporting` / `both` / `news` / `standalone` | idem (solo si la página es nodo de silo) |
| `targetPage` | URL a la que enlaza hacia arriba (pilar -> `/`, supporting -> su pilar, news -> `/`) | idem |
| `url` | **derivado**, NO se almacena | **derivado** del route path |

Reglas `keyword` / `url`:
- **Post**: `keyword` = la URL bajo `/blog/` (el slug de-hyphenado). Excepción: los posts near-me
  llevan la frase POP pelada (su slug arrastra el sufijo `-in-malaga-spain`). `url` = `/blog/<slug>/`.
- **Página**: `keyword` pelada. `url` = `/<slug>/`.
- Ejemplos: página `/keyword/` ; post `/blog/keyword/`.

Hoy ninguna página estática es nodo de silo (el silo vive 100% en el blog; el home es solo el
sink `/`). La convención de página queda documentada para cuando una página entre a un silo.

### El mapa del sitio (grafo)

La ruta **`/map`** es el mapa COMPLETO del sitio (páginas + paquetes + reverse silo del blog),
renderizado como un **mindmap Mermaid** más secciones navegables. Es un artefacto **DERIVADO en
vivo**: no hay archivo committeado ni paso de generación: `src/lib/data/site-map.ts`
(`buildSiteMap`) lo computa desde el frontmatter de cada post y el catálogo de paquetes en el
`load()` de la ruta. `/map` está **excluida de los sitemaps** (no está en `STATIC_SITEMAP_PAGES`) y
marcada `noindex`: es una herramienta interna. **Nunca se edita a mano** (no hay nada que editar).

### Reglas mandatorias

- Al crear o editar una página/post, declarar su metadata de silo (o `standalone`). No hay mapa que
  regenerar: `/map` deriva en vivo. El guard `src/lib/data/site-map.test.ts` (`validateSiloGraph`)
  falla la suite si un post no-fixture no declara `siloRole` o si un `targetPage` no resuelve.
- El backfill inicial se hizo con `scripts/backfill-silo-meta.ts` (idempotente) desde el CSV.
- Caveats del CSV de POP (tenerlos presentes al leerlo o alimentarlo a un script):
  - Usa URLs **RAÍZ ANTIGUAS** (`/<slug>/`); la estructura actual es `/blog/<slug>/` con redirects.
    El CSV es el PLAN intencional, no el estado live.
  - ~13 filas con `#REF!`, palabras de status (`/published`, `/draft`) o el placeholder `/Keyword`
    en las columnas de supporting link: limpiar antes de usarlas.
  - Algunas filas usan el slot de hermano (`Supporting link 2`) para un link comercial a una
    página de paquete (`/wedding-pack/`) en vez de a un post hermano: no es reverse silo puro.

### Herramientas (globales, cross-cliente)

- `/seo:reverse-silo-review` - define un silo desde una lista de keywords, o audita el interlinking
  existente contra el modelo.
- `/local-seo:blog-posts-structure-review` - audita la estructura de posts del blog contra el
  reverse silo (el análogo de `/local-seo:website-structure-review` para GBP/Core 30).

Ambos delegan en el agente `reverse-silo-architect`. Son globales (`~/.claude/`): llevan solo
metodología agnóstica y leen los hechos de MEG desde este `CLAUDE.md` (Mode B).

---

## PageOptimizer Pro (POP): reverse silo y Avalanche

La metodología de POP (Kyle Roof) que usa este proyecto vive en `.agents/context/pop/`, versionada
en el repo, con sus fuentes primarias al lado:

| Archivo | Qué es |
| :--- | :--- |
| `.agents/context/pop/reverse-silo-topical-authority.md` | Reverse silo, siloing y topical authority. Copia del documento global `~/.agents/context/seo/reverse-silo-topical-authority.md` (2026-09-29), ampliada con el video original de Kyle y sus diapositivas. Para MEG manda esta copia. La global queda intacta porque la usan los agentes globales de todos los clientes |
| `.agents/context/pop/avalanche-content-theory.md` | Avalanche Content Theory (Chris Carter, Builder's Society) aplicada por POP al reverse silo: traffic tiers y cómo elegir las keywords de los supporting posts |
| `.agents/context/pop/sources/` | Transcripciones de los 3 videos de POP (`youtube-<id>.txt`) y las diapositivas de Kyle Roof (`kyle-roof-reverse-silo-and-avalanche-slides.pdf`) |

Al delegar en un agente global de silos (`reverse-silo-architect`, `/seo:reverse-silo-review`,
`/local-seo:blog-posts-structure-review`), se le pasa la ruta de la copia del proyecto: los
agentes globales leen la global por defecto.

### Cómo encajan

- El **reverse silo** decide cómo se enlazan las páginas: los supporting posts se encadenan con
  sus vecinos y todos enlazan hacia el target (el pilar), siempre con enlaces en el CUERPO del
  contenido (menú, sidebar y footer no cuentan). Kyle arma unos 15 supporting posts por target, en
  tandas de 5.
- **Avalanche** decide EN QUÉ ORDEN se trabaja: primero las keywords con un volumen mensual
  dentro del traffic tier actual del sitio, porque son las que el sitio puede ganar rápido. **El
  tier solo prioriza, nunca filtra** (decisión del usuario, 2026-09-29): al final se crea o se
  actualiza todo el contenido relevante para el sitio, tenga el volumen que tenga. Si una keyword
  merece contenido lo deciden la documentación de Google, el silo, la canibalización y el
  inventario, nunca el tier.
  El target mantiene su keyword principal, más competitiva. A medida que los supporting posts
  rankean, suben las impresiones, el sitio pasa al tier siguiente y el próximo lote de supporting
  posts puede apuntar a keywords de más volumen.

### Cuándo se aplica

- Antes de elegir las keywords de supporting posts NUEVOS: al planificar un silo, al armar un lote
  de posts, al revisar `.agents/data/TODO.json` y al pedirle contenido a un agente.
- Con cada export nuevo de GSC en `.agents/context/keywords/google-search-console-gsc/`: se
  recalcula el tier, porque cambia con el tráfico.
- Ordena tanto la creación como la actualización: posts nuevos, secciones y FAQs de posts que ya
  existen. No se aplica a la keyword del target.

### Cómo se procede

1. **Tier**: del `Gráfico.csv` del zip de GSC más reciente (impresiones diarias de 3 meses), la
   media entre el día más alto y el más bajo: `(máximo + mínimo) / 2`. Se busca ese valor en la
   tabla del tier de `avalanche-content-theory.md`. Se usan **impresiones**, no clics: POP cambió
   el método el 2024-03-21 (video de actualización en `sources/`).
2. **Orden**: primero las keywords de `.agents/data/keywords.json` cuyo volumen mensual cae dentro del rango
   del tier (`sources["google-ads"].stats.avgMonthlySearches` o `sources.ubersuggest.stats.volume`,
   diciendo cuál se usó), después las de menos volumen, las sin volumen medido y, al final, las de
   más volumen que el tier. En `.agents/data/TODO.json` eso es la prioridad: `alta` dentro del tier, `media`
   debajo o sin volumen, `baja` encima.
3. **Filtro de Google**: una keyword dentro del tier es una candidata, nunca una razón para escribir
   por sí sola. Pasa igual por todo lo que exige la documentación de Google en
   `.agents/context/seo/` (people first, sin scaled content, sin doorway pages) y por el inventario
   real y el posicionamiento de este archivo. **Si POP y Google chocan, gana Google**: Avalanche y
   el reverse silo son heurísticas de POP, no guías de Google.
4. **Silo**: la keyword entra como supporting post del silo que le corresponde, con sus enlaces de
   reverse silo (ver "Reverse Silo del Blog").

**Tier de MEG al 2026-09-29** (export del 2026-09-23, del 2026-06-22 al 2026-09-21): impresiones
diarias entre 8 y 291, media 149,5: **Level 100**, keywords de 100 a 200 búsquedas mensuales. El
export anterior (2026-08-06) daba Level 200: el sitio bajó un tier. Es una foto: se recalcula con
cada export.

### Límites conocidos

- Las lecciones de POP Academy (incluido el video de Maria sobre cómo filtrar keywords) están
  detrás de un login y no se leyeron. Lo que agreguen sobre el filtrado no está en estos archivos.
- **El tier lo calcula un script, no el agente** (`just keywords-tier`, `scripts/keywords/traffic-tier.ts`):
  impresiones diarias del `Gráfico.csv` del zip de GSC más reciente, `(máximo + mínimo) / 2` y su
  nivel de la tabla (un valor igual al tope de un rango pasa al nivel siguiente). `just
  content-candidates` lo incluye (`tier`) y le suma a cada candidata `volume` (Ubersuggest primero,
  si no Google Ads), `volumeSource` y `avalancheFit` (`in-tier`, `below`, `above`, `unknown`). El
  orden es dentro del tier, debajo, sin volumen, encima del tier, y dentro de cada grupo el de
  antes. Las de `above` también se listan, como último grupo (se cuentan en `totals.aboveTier`):
  si son relevantes se planifican con prioridad `baja` y esperan en `.agents/data/TODO.json`. Sin zip de GSC, `tier` es `null`, todo es
  `unknown` y `tierError` lo explica. El plan copia `run.tier` y `avalancheFit` por ítem, y el
  TODO los muestra. Sigue siendo una heurística de POP: Google manda.
- **El enlace de vuelta del target (decidido el 2026-09-29).** Las diapositivas de Kyle Roof dibujan
  una flecha de ida y vuelta entre el target y el ÚLTIMO supporting post de la cadena, y guías
  secundarias de su método lo describen igual. Los videos no lo mencionan. El usuario adoptó esa
  versión: el target tiene un solo enlace hacia el silo, al último supporting post de la cadena.
  La regla, cómo se elige el último y el estado actual de los 5 pilares están en "Reverse Silo del
  Blog", regla 3.

---

## Investigación de keywords (`keywords.json`)

Un único archivo (`.agents/data/keywords.json`) une lo que antes vivía disperso en fuentes que no se
hablaban entre sí: el CSV de POP, los zips de GSC, los CSV de Google Ads y de Ubersuggest, los
`.md` de investigación manual, el frontmatter de los posts, `post-faqs.json`, `faq.ts` y el
`content-map.md` de GBP. Por cada keyword dice: clúster, URL que satisface la intención, estado en
la creación de contenido, oportunidad y, **por cada fuente que la vio**, sus propias métricas.

### `sources`: un registro por fuente, nunca una lista plana (rediseño 2026-09-29)

Cada `KeywordEntry` tiene un campo `sources`, un objeto con una clave por fuente
(`google-ads`, `google-search-console`, `ubersuggest`, `google-autocomplete`, `blog`, `pop`,
`gbp`, `research`, `content-plan`), NUNCA un array. Una keyword vista por tres fuentes tiene exactamente tres
claves, y volver a ingerir una fuente actualiza SOLO la suya. **No existe un `metrics` de nivel
superior ni un `summary` derivado: ningún valor numérico vive fuera de `sources`** (decisión del
usuario, 2026-09-29). Para leer el volumen o la dificultad de una keyword se lee directo de la
fuente que la midió:

```jsonc
"sources": {
  "google-ads": {
    "firstSeen": "2026-09-29", "lastSeen": "2026-09-29",
    "stats": {                          // null cuando la fuente solo listó la frase (listas por tema)
      "asOf": "2026-09-29", "period": { "from": "2025-09", "to": "2026-08" }, "currency": "EUR",
      "avgMonthlySearches": 320, "threeMonthChange": 0, "yoyChange": -33,
      "competition": "Medium", "competitionIndex": 41,           // competencia PAGA, no dificultad SEO
      "topOfPageBidLow": 0.47, "topOfPageBidHigh": 2.41,
      "adImpressionShare": null, "organicImpressionShare": null, "organicAveragePosition": null,
      "monthlySearches": { "2025-09": 480, "...": 0, "2026-08": 260 }
    }
  },
  "google-search-console": { "firstSeen", "lastSeen", "stats": { "asOf", "impressions", "clicks", "ctr", "position" } },
  "ubersuggest": { "firstSeen", "lastSeen", "via": ["suggestions", "domain", "project", "competitor:avhirespain.com", "..."],
                    "stats": { "asOf", "volume", "difficulty", "cpc", "position", "rankingUrl", "serp", "contentIdeas", "titleIdeas" } },
  "google-autocomplete": { "firstSeen", "lastSeen" },  // sin stats: es texto, nunca una métrica
  "blog": { "firstSeen", "lastSeen" }, "pop": {...}, "gbp": {...}, "research": {...}
}
```

`firstSeen`/`lastSeen` de cada fuente salen de la fecha PROPIA de esa fuente (la del nombre del
archivo, la del lote, la del zip de GSC), nunca de "hoy": así una reconstrucción desde cero es
estable. Cuando la misma fuente entrega `stats` dos veces (el Google Ads de 2025 y el de 2026),
gana entero el lado con el `asOf` más nuevo, nunca una mezcla campo a campo.

Ninguna keyword tiene un campo `research` de nivel superior: la investigación de Ubersuggest
(SERP, ideas de contenido, ideas de título) vive dentro de `sources.ubersuggest.stats`.

### Se edita SOLO por scripts, nunca a mano

Ningún agente ni humano edita `.agents/data/keywords.json` directamente. Dos scripts lo escriben, ambos en
`scripts/keywords/`:

- `sync.ts` (`just keywords-sync`): relee las fuentes estáticas del repo (blog, `post-faqs.json`,
  `faq.ts`, el CSV de POP, el zip de GSC más reciente, los CSV de Google Ads/Ubersuggest,
  `content-map.md` de GBP, `keyword-research-conferences-2026-09-25.md`) **y además reproduce, en
  orden de fecha, cada lote diario ya commiteado en `.agents/context/keywords/ubersuggest/*.json`**,
  así el archivo es 100% derivable de lo que está en el repo: una reconstrucción desde cero no
  pierde la investigación diaria. El upsert es idempotente: correrlo dos veces seguidas no produce
  diff, incluso reproduciendo los lotes.
- `ingest-ubersuggest.ts` (`just keywords-ingest <archivo>`): mergea un lote diario del agente de
  investigación (`.agents/context/keywords/ubersuggest/YYYY-MM-DD.json`, validado contra
  `scripts/keywords/batch.schema.ts`, que no cambia con este rediseño). Si el lote no valida, no
  escribe nada. Su resultado es el mismo que produciría una reconstrucción completa con `sync.ts`.

Toda la lógica de transformación es pura y testeada (`scripts/keywords/*.test.ts`,
`scripts/keywords/importers/*.test.ts`, strict TDD): `normalize.ts` (id estable), `relevance.ts`
(descarta ciudades/países fuera de España e intenciones sin encaje), `score.ts` (oportunidad,
NUNCA a mano, leída directo de `sources`), `merge.ts` (upsert por fuente) y `seed-mappings.ts`
(los clústeres reales de `keyword-silo-map.md`).

### Google Ads: dos tratamientos distintos, misma carpeta

`.agents/context/keywords/google-ads/` tiene tres tipos de archivo, y `importers/google-ads.ts`
los trata distinto:

1. Las 12 listas por tema y el export viejo de volumen (`Keyword Stats 2025-09-01 ...
   Keywords.csv`): ya auditados y cerrados (engram `google_ads_keyword_audit_2026-08-06`). Una
   frase relevante entra como `covered`, nunca como `idea` nueva.
2. El export completo `Keyword Stats <fecha> at <hora>.csv` (UTF-16LE, separado por tabs. El más
   reciente es el de 2026-09-29, 618 filas), sin auditar: pasa por `relevance.ts`/
   `seed-mappings.ts` igual que GSC. Una keyword nueva de este archivo entra como `idea` (o
   `covered`/`rejected` si matchea un seed mapping), NUNCA `covered` de arranque.
3. El CSV sin encabezado `... Ubersuggest.csv` es una fuente DISTINTA
   (`importers/ubersuggest-csv.ts`), aunque comparta carpeta: entra bajo `sources.ubersuggest`
   con `via: ['csv']`, no bajo `sources['google-ads']`.

Si aparece un `Keyword Stats <fecha> at <hora>....csv` nuevo, `pickMostRecentStatsFile` toma
siempre el más reciente por fecha del nombre del archivo, no uno fijo a mano.

### Estados

`idea` (sin evaluar) -> `planned` (URL decidida) -> `draft` -> `published` (su propia URL la
satisface) -> `covered` (la cubre otra URL, como sección o FAQ) -> `rejected` (con `reason`
obligatorio). El estado de una keyword nunca retrocede: `merge.ts` protege `status`/`url`/
`reason`/`cluster`/`notes` de cualquier entrada que ya haya salido de `idea` ("el blog publicado
siempre gana"), aunque una fuente de menor confianza (un CSV viejo, una sugerencia de
autocompletado) proponga otra cosa. Solo `sources` (por su propia clave) se sigue actualizando.

### Honestidad (regla del proyecto, aplicada acá)

Ninguna métrica se inventa. `difficulty` solo puede existir dentro de `sources.ubersuggest.stats`:
es una garantía ESTRUCTURAL, ninguna otra fuente tiene siquiera un campo `difficulty` en su
schema (la "Competencia" de Google Ads es puja paga, nunca dificultad SEO, y nunca se deriva del
punto medio de su rango de puja). Todo lo demás queda en `null` hasta que una fuente real lo
confirme. Un volumen `0` es un dato, no un `null`. `opportunity` nunca lo pone a mano un importer
ni el agente: lo calcula siempre `score.ts` leyendo `sources` directamente (nunca un `metrics` ni
un `summary` de nivel superior, que no existen), así el campo nunca queda desincronizado de los
números que lo justifican.

### El agente diario

`.claude/agents/ubersuggest-analyst.md` corre sin supervisión (`just keywords-research`, o
programado a las 09:30 con `just keywords-schedule-install`, plantilla en
`scripts/keywords/launchd/`) contra el MCP de Ubersuggest, que está en **este Mac**, no en la nube
(por eso el scheduler es `launchd`, no un cron remoto). Límites reales:

- **Ubersuggest está en free tier**: el límite que manda es `reports`, 3 por DÍA (medido en la
  primera corrida, 2026-09-29: una sola llamada a `keyword_suggestions` lo agotó). `google_suggestions`,
  `industry_prompts` y `article_title_suggestions` siguieron funcionando con `reports` en 0, así que
  el agente hace PRIMERO el reporte del día (ver más abajo), después esas llamadas gratuitas para las
  3 semillas, y gasta los `reports` que sobren en la primera semilla. Cuota mensual de
  `brand_operations` para AI Prompt Ideas. El agente lee `user_limits` al arrancar y se detiene si
  no hay cuota, dejándolo registrado en el lote del día.
- **El autocompletado de Google y las FAQs NO son de este agente** (ver "El agente de FAQs"). No tiene
  `google_suggestions` y deja `faqs` vacío. El autocompletado nunca es People Also Ask.
- El agente **solo descubre** (`idea`) y actualiza métricas. Nunca escribe contenido, nunca cambia
  un estado a `published`, nunca hace `push` (solo commit local, rama actual).
- **Reporte del día (2026-09-30)**: cada día corre UN reporte distinto de Ubersuggest, en rotación
  (`scripts/keywords/report-of-day.ts`): `seo-opportunities`, `ai-visibility`, `domain-keywords`,
  `competitor-keywords`, `rank-tracking`, `backlinks`, `top-pages`. Elige el que hace más tiempo no
  corre (no un día fijo de la semana), así un día con el Mac apagado atrasa la rotación y no saltea
  nada. Un reintento el mismo día repite el mismo reporte, y uno `failed` cuenta como corrido. El
  agente copia los datos a `report` en el lote y NUNCA redacta hallazgos, claves ni tareas: los
  deriva `report-findings.ts` y los convierte en tareas `report-tasks.ts`.
  - **Tareas** (`TODO.json`, Origen `ubersuggest (<reporte>, <clave>)`, sin fecha: un hallazgo que se
    repite es UNA tarea). Prioridad `alta` para `seo-opportunities`, `ai-visibility`,
    `domain-keywords` y `competitor-keywords`. `backlinks` y `top-pages` solo van al registro hasta
    tener un lote real. **Bloqueo por traducciones (decisión del usuario, 2026-09-30)**: solo los
    fixes de auditoría (`site-audit/...`) NO se bloquean. El resto (keywords, prompts de IA, caídas
    de ranking) nace `bloqueada` y se destraba sola al terminar las traducciones.
  - **Visibilidad en IA**: un prompt está evaluado solo si `total_answers` es mayor que 0. Uno sin
    evaluar es "sin datos", nunca "no aparecemos". Hay tarea solo para un prompt evaluado sin la marca.
  - **Cierre y reapertura**: una tarea se cierra cuando una vista COMPLETA (`status: ok`) del mismo
    reporte ya no trae el hallazgo. Una respuesta cortada o un 403 nunca cierra nada. Las de
    `competitor-keywords` solo se cierran si `keywords.json` marca la keyword `covered` o
    `published`. Si el hallazgo vuelve 7 días o más después de `Hecha`, la tarea se reabre, salvo que
    su Nota diga `no reabrir`.
  - **Registro**: `.agents/data/ubersuggest.json` lo genera un script desde los lotes commiteados
    (`just keywords-report-log`, y lo corre `keywords-commit`). Nadie lo edita a mano.
- Cadencia del resto: `keyword_metrics` (SD e intent) es mensual (`meta.lastMonthlyRun`), dentro de
  la cuota, y la fecha vive en `.agents/data/keywords.json`. El agente nunca abre ese archivo (pesa
  unos 1,7 MB): `just keywords-seeds` le da la agenda del día (`monthlyDue`, `report`) y las 3
  semillas, que salen de keywords `published` o `planned`, nunca de los clusters `news` ni
  `standalone` (su keyword es un titular, no una búsqueda). `run.weeklyRun` y `meta.lastWeeklyRun`
  quedan en los schemas solo porque el lote del 2026-09-30 los usa.
- **Commit**: solo por `just keywords-commit <lote>`, que corre los tests de `scripts/keywords` y
  commitea SOLO `.agents/data/keywords.json`, el lote y `.agents/data/ubersuggest.json` (lo regenera
  antes de commitear). Va con `--no-verify` a propósito: el hook de pre-commit guarda en stash los
  cambios sin stagear y pisaría el trabajo de otra sesión que edite el repo al mismo tiempo (las
  traducciones, por ejemplo).
- **Permisos (la barrera real, no el prompt)**: `just keywords-research` corre con
  `--setting-sources ""`, sin cargar ningún settings. El `allow` global del usuario y el de
  `.claude/settings.json` (local, con cientos de reglas) se sumarían a `--allowedTools`. Por eso el
  MCP de Ubersuggest se declara con `--mcp-config` y `--strict-mcp-config` (el token OAuth sale del
  llavero, verificado el 2026-09-29). Sin settings el CLI tampoco carga los agentes de proyecto, así
  que el agente entra por `--agents`, generado desde su `.md` con `scripts/keywords/agent-json.ts`
  (el `.md` sigue siendo la única fuente). Además: `--permission-mode default` (el modo `auto` del
  usuario aprobaría con un clasificador lo que no está en la lista), `--disallowedTools` para
  `git push`, `reset`, `checkout`, `stash`, `restore` y `rm`, `Write` limitado a
  `.agents/context/keywords/ubersuggest/`, `--model claude-sonnet-5-6` y `--max-budget-usd 4` (solo el
  arranque cuesta unos 0,31 USD, porque este `CLAUDE.md` suma unos 48k tokens de contexto). Si se
  agrega una tool de Ubersuggest al agente, se agrega también a esa lista y al `tools` del agente.
- **Log**: `~/Library/Logs/meg-keyword-research.log`. La última línea de cada corrida resume
  altas, descartes, cuota antes y después, y el commit o el motivo del corte.

### El agente de FAQs (faq-researcher)

`.claude/agents/faq-researcher.md` (decisión del usuario, 2026-09-30) es un agente INDEPENDIENTE del
de Ubersuggest: un solo dueño por fuente. Corre en la cadena de `just keywords-daily`, después de
la investigación y antes del plan (`just faq-research`, mismo aislamiento que los otros dos, tope
2 USD, una corrida real costó 0,56 USD). Su única herramienta es `google_suggestions` (autocompletado
de Google vía el MCP de Ubersuggest, gratis, no gasta `reports`). El agente de Ubersuggest ya no la
tiene.

- **Entrada**: `just faq-seeds` (`faq-seeds.ts`), 10 keywords `published` o `planned` (nunca los
  clusters `news` ni `standalone`). Primero las nunca consultadas, de la keyword más corta a la más
  larga (el autocompletado devuelve preguntas para "projector rental" y casi nada para "audio
  visual rental for corporate events"), y después las que hace más tiempo no se consultan. Con 10
  por día recorre el catálogo entero en rotación.
- **Lote**: `.agents/context/keywords/faqs/YYYY-MM-DD.json` (`faq-batch.schema.ts`, estricto). El
  agente pregunta de a 2 semillas por llamada y copia frases crudas con su semilla, solo de la
  lista `questions` de la respuesta y solo las que empiezan con palabra de pregunta, hasta 15 por
  semilla. Las demás frases de autocompletado ya no entran a `keywords.json`: eran las 43 del lote
  del 2026-09-30 del agente de Ubersuggest.
- **`seeds` (2026-10-10)**: el lote guarda el id de TODAS las semillas que se enviaron a la
  herramienta, también las que no devolvieron ninguna pregunta. La rotación lee ese campo. Antes
  leía solo `suggestions`, así que una semilla sin resultado no dejaba rastro y volvía a salir
  primera: del 2026-10-02 al 2026-10-10 se consultaron las mismas 10 semillas y entraron 0
  preguntas. `just faqs-ingest` rechaza un lote nuevo sin `seeds`, con una semilla que no es un id
  de `keywords.json`, o con una sugerencia cuya semilla no está en `seeds` (salvo un lote
  `aborted`). Los lotes anteriores al campo siguen validando, con `seeds` vacío.
- **Clasificación**: `just faqs-ingest <lote>` (`ingest-faqs.ts`). `isQuestion` decide qué es
  pregunta (primera palabra), `relevance.ts` filtra lo que no es del mercado de MEG (a `discarded`),
  y el merge es el mismo de las demás fuentes. Nunca se etiquetan como People Also Ask.
- **Registro, solo en `keywords.json`** (sin `FAQs.txt`): cada FAQ tiene `sources`, un registro con
  una clave por fuente que la vio: `google-autocomplete` (`seeds`: las keywords buscadas),
  `ubersuggest` (`stats`, solo si Ubersuggest midió la pregunta), `post` (`urls` de los posts que la
  responden), `site-faq` y `research`. El id es la pregunta normalizada: la misma pregunta vista por
  Google y por un post es UNA entrada con dos fuentes, y en dos posts, una con las dos URLs. Una
  fuente que se vuelve a ingerir actualiza solo su clave, y el estado nunca retrocede (`answered`
  gana). `keywordId` y `cluster` son los de la primera fuente que la vio.
- **Consulta sin abrir el archivo**: `just faqs [--keyword <id>] [--status idea] [--source
  google-autocomplete] [--since YYYY-MM-DD]` imprime JSON. `just content-candidates` sigue dándole al
  content-strategist las FAQs `idea` de cada keyword.
- **Commit**: `just faqs-commit <lote>` (tests de `scripts/keywords`, solo `keywords.json` y el
  lote, `--no-verify` por la misma razón que `keywords-commit`). `sync.ts` reproduce estos lotes.
- **Límite conocido**: el filtro de relevancia es de texto y deja pasar ruido (el 2026-09-30 entraron
  "do rental cars have microphones" y "how much does a wedding planner cost" como `idea`). Es
  descubrimiento: el content-strategist las descarta con su filtro de Google y el inventario.

### El agente de contenido (content-strategist)

`.claude/agents/content-strategist.md` corre después del investigador de keywords, en la misma
corrida programada: launchd ejecuta `just keywords-daily` a las 09:30, que hace `just
keywords-research` y, aunque esa falle, `just content-plan`. Decide, no escribe contenido. La
cadena y sus piezas deterministas (todas en `scripts/keywords/`, strict TDD):

- **Entrada, sin abrir `.agents/data/keywords.json`**: `just content-candidates [n]` (`opportunities.ts`)
  imprime las keywords `idea` que ningún plan miró todavía, ordenadas por `opportunity`, luego
  impresiones de GSC, búsquedas de Google Ads y volumen de Ubersuggest, cada una con una línea de
  evidencia (solo números medidos, "no measured data" si no hay ninguno), sus FAQs y AI prompts
  `idea`, más hasta 10 FAQs sueltas (`newFaqs`) y el cupo de posts nuevos del día
  (`newPostQuota`, de `new-post-quota.ts`). `just content-inventory [--cluster <cluster>]`
  (`content-inventory.ts`) imprime los posts ingleses publicados con su URL, keyword, rol de silo,
  clúster, H2/H3 en orden y preguntas de FAQ, para el chequeo de canibalización.
- **Cupo de posts nuevos (decisión del usuario, 2026-09-29)**: mientras algún post inglés
  publicado no tenga su traducción en alguno de los 12 idiomas, 1 post nuevo por día (el 2026-09-29
  faltaban 240 traducciones: 20 posts de 77, desde el 2026-10-01 no falta ninguna). Con todo traducido, el máximo alterna 1 y 2 por día
  (paridad del número de día, así no se corta a fin de mes). Es un techo, no una meta. Cada post
  nuevo sale con sus 12 traducciones en el mismo cambio. Lo impone el código:
  `plan-to-todo.ts --check` (dentro de `just content-plan-apply`) rechaza un plan que lo supere, y
  también uno con más de 8 ítems que no sean `skip` (los `skip` nunca cuentan). Las traducciones de
  los posts existentes no son ítems del plan: van por su propio carril y no cuentan para ningún
  tope.
- **El plan**: `.agents/context/keywords/content-plan/YYYY-MM-DD.json`, validado por
  `plan.schema.ts` (Zod). Cada ítem es `add-section`, `new-post`, `add-faq` o `skip`, con
  prioridad, evidencia y motivo. Un `new-post` apunta a uno de los 5 pilares de "Los silos de MEG".
- **`just content-plan-apply <plan>`**: valida el plan (sale con error si es inválido), corre
  `sync.ts` y ordena `.agents/data/TODO.json` con `scripts/todo/organize.ts`, que convierte cada ítem del plan en
  su propia tarea (ver "`TODO.json`: formato de tareas").
- **Cierre del ciclo en `.agents/data/keywords.json`**, siempre por `sync.ts`: (1) la fuente `content-plan`
  (`importers/content-plan.ts`, `stats: { asOf, action, targetUrl, priority }`, gana el último plan)
  se suma a cada keyword del plan y por eso `content-candidates` no la vuelve a proponer. NUNCA
  cambia el estado, y una keyword inexistente entra como `idea`. (2) `importers/plan-coverage.ts` pasa a `covered` (con el `targetUrl`) una keyword `idea` SOLO si un plan commiteado la lista en un ítem `add-section` o `add-faq` y el post destino ya tiene lo pedido: un H2/H3 que contiene el `heading` del ítem, o una pregunta igual a su `question` en `post-faqs.json` (ambos normalizados). Una keyword que nunca se planificó no se toca, aunque aparezca en un encabezado. Un ítem `new-post` no necesita nada extra: el importador del blog marca la keyword `published` cuando el post existe. Todo estado que no sea `idea` queda bloqueado por `merge.ts`.
- **Qué commitea y qué no**: `just content-plan-commit <plan>` corre los tests de
  `scripts/keywords` y commitea `.agents/data/keywords.json` y el plan (`--no-verify`, mismo motivo que
  `keywords-commit`), y después encadena `just todo-commit`, que commitea `.agents/data/TODO.json` en su
  propio commit `chore(todo)` (decisión del usuario, 2026-10-02, ver "Los agentes commitean
  `.agents/data/TODO.json`" más abajo). Nunca hace push.
- **Aislamiento**: `just content-plan` usa los mismos flags que `keywords-research`
  (`--setting-sources ""`, `--strict-mcp-config` con config MCP vacía, `--permission-mode default`,
  mismo `--disallowedTools`, `--max-budget-usd 10`), y el agente entra por `--agents` desde su `.md`
  (`agent-json.ts content-strategist`). `Write` y `Edit` solo bajo `content-plan/`. Todo lo que
  lee está dentro del repo: en modo `default` leer fuera del repo pide permiso, y en `-p` eso es
  una denegación (verificado el 2026-09-29). Por eso la metodología de POP vive en
  `.agents/context/pop/` y no se lee desde `~/.agents/`.
  - **Tope subido de 4 a 10 USD (pedido del usuario, 2026-10-02)** solo para este agente: la corrida
    de las 09:30 de ese día gastó 3,85 USD (50 turnos) de los 4. Los de Ubersuggest (4 USD, gastó
    1,11) y FAQs (2 USD, gastó 0,67) no cambian.
  - **Los tres agentes diarios (`ubersuggest-analyst`, `faq-researcher`, `content-strategist`) llevan la
    sección "How to call tools in this run"** (la exige `agent-json.test.ts`): un comando por llamada
    de Bash, nunca `cd` ni `&&`, sin scripts en `/tmp` ni `python3`, y un resultado demasiado grande
    se guarda fuera del repo y no se puede leer, así que se pide menos. En esa corrida hubo 3, 3 y 5
    llamadas denegadas por eso, y cada una cuesta un turno.
- **Las dos autoridades del agente (pedido del usuario, 2026-09-29)**: (1) la documentación de
  Google en `.agents/context/seo/`, de forma estricta. Lee `creating-helpful-content.md` completo
  en cada corrida, y `spam-policies.md` (scaled content, doorway, keyword stuffing),
  `seo-starter-guide.md`, `links-crawlable.md` y `ai-optimization-guide.md` cuando la decisión
  toca su tema. (2) El reverse silo de PageOptimizer Pro, en
  `.agents/context/pop/reverse-silo-topical-authority.md` (ver "PageOptimizer Pro (POP)"): un target por silo,
  clustering semántico por intención, supporting posts encadenados a sus vecinos y apuntando al
  pilar, el pilar sin enlaces de vuelta, sin solapamiento entre silos. Si chocan, gana Google: el
  reverse silo es una técnica de enlazado y las políticas de Google deciden qué contenido es
  aceptable. Por eso nunca propone páginas por localidad ni variantes "near me" (doorway abuse).

### `TODO.json`: formato de tareas

`.agents/data/TODO.json` es la lista de trabajo del usuario. Es JSON validado con Zod
(`scripts/todo/todo-json.ts`, strict TDD) y lo ordena `just todo-organize` (`scripts/todo/`).
Pasó del texto `TODO.txt` a JSON el 2026-09-30 (decisión del usuario) para poder filtrar y agrupar
por prioridad y por tipo de tarea. El texto viejo queda en el historial de git. Una tarea:

```json
{
  "id": "#T0041",
  "estado": "pendiente",
  "prioridad": "alta",
  "tipo": "seo-tecnico",
  "titulo": "Enlace del pilar al ultimo supporting post",
  "anotada": "2026-09-29",
  "hecha": null,
  "origen": "usuario",
  "notas": ["estado por confirmar"],
  "descripcion": ["una linea por elemento", "las lineas en blanco tambien son elementos"]
}
```

El archivo es `{ "version": 1, "updated": "YYYY-MM-DD", "tasks": [...] }`. `updated` solo se mueve
cuando el archivo cambia de verdad, así correr el organizador cada día no reescribe uno igual.

- **Campos**, en este orden fijo. `estado`: `pendiente`, `en curso`, `bloqueada` o `hecha`.
  `prioridad`: `alta`, `media` o `baja`. `tipo`: `contenido`, `traduccion`, `seo-tecnico`,
  `visibilidad-ia`, `keywords`, `link-building`, `imagenes`, `infraestructura`, `diseno`, `negocio`
  (datos o decisiones que dependen del negocio) u `otro`. `anotada`: fecha o `null`. `hecha`: la
  fecha solo en las hechas, `null` en el resto. `origen`: `usuario`, `migrada` o
  `content-strategist (plan YYYY-MM-DD, ítem N)`. `notas`: lista de textos cortos. El id es `#T` más
  4 dígitos, único, y no se reutiliza. La descripción no la reescribe nadie.
- **El schema es estricto**: una clave desconocida, un valor fuera de las listas, una fecha mal
  escrita o un id repetido hacen fallar el comando con un mensaje que empieza por `TODO.json` y
  nombra el campo, y no se escribe nada. Editarlo a mano sigue siendo válido: el próximo comando lo
  valida.
- **Orden del archivo**: primero las abiertas y después las hechas. Abiertas: prioridad `alta`,
  `media`, `baja`. Dentro de una prioridad, `en curso` antes que `pendiente` y que `bloqueada`, la
  `anotada` más nueva primero (sin fecha al final) y el id. Hechas: la `hecha` más nueva primero,
  luego la `anotada` más nueva y el id.
- **Leer y cambiar sin editar el JSON** (`scripts/todo/todo.ts`, con tests): `just todo-list
  [--estado] [--prioridad] [--tipo] [--origen texto] [--texto texto]` imprime una tabla,
  `just todo-add --titulo "..." [--prioridad] [--tipo] [--desc "..."] [--desc-file ruta]` crea una
  tarea del usuario con el siguiente id, y `just todo-set #T0007 [--estado] [--prioridad] [--tipo]
  [--add-nota "..."]` la cambia (pasarla a `hecha` pone la fecha de hoy, reabrirla la borra).
  `--file <ruta>` apunta a otro archivo.
- **Tareas del content-strategist**: por cada plan commiteado en `content-plan/*.json`, cada ítem
  que no es `skip` es su propia tarea, con `tipo: contenido` (título `Nueva sección H2 en
  /blog/<slug>/: "<heading>"`, `Pregunta FAQ en /blog/<slug>/: "<pregunta>"` o `Post nuevo
  /blog/<slug>/: <título>`, prioridad del ítem, `anotada` la fecha del plan, la línea de tier de
  Avalanche primero). Los `skip` de un plan son UNA tarea `hecha`, `Descartadas por
  content-strategist el <fecha>`. La clave del upsert es el `origen`: una tarea que ya existe nunca
  cambia de estado, prioridad, título ni notas (el usuario pudo editarlas), solo se completa una
  descripción vacía.
- **Cierre automático**: una tarea del content-strategist pasa a `hecha` (con `hecha` de hoy y la
  nota `marcada hecha por plan-coverage`) solo cuando `.agents/data/keywords.json` muestra la
  primera keyword del ítem como `covered` o `published` con la `url` igual al destino del ítem.
  Ninguna otra tarea cambia de estado sola: marcar las demás como hechas es decisión de una persona.
- **Bloqueo por traducciones (decisión del usuario, 2026-09-29)**: mientras algún post inglés
  publicado no tenga traducción en alguno de los 12 idiomas, `just todo-organize` pasa a `bloqueada`
  las tareas `pendiente` del content-strategist, con la nota `bloqueada hasta terminar las
  traducciones de todos los posts`. Cuando el backlog llega a 0 vuelven solas a `pendiente` y
  pierden esa nota. Las tareas `en curso`, las hechas y las de cualquier otro origen no se tocan:
  una tarea del usuario se bloquea a mano (`just todo-set #T0007 --estado bloqueada`).
- **Prioridades**: el plan puede traer `todo: [{ id, priority, reason }]` (`alta`, `media`, `baja`).
  Se aplica SOLO a tareas cuyas notas incluyen `prioridad por defecto`, y esa nota pasa a
  `prioridad asignada por content-strategist el <fecha>: <motivo>`. Cualquier otro id se ignora.
  `just todo-organize --needs-priority` imprime en JSON esas tareas (id, título, estado, anotada,
  primeras 3 líneas).
- **Escritura**: `just todo-organize` (`--dry-run` no escribe). Es atómica y solo ocurre si el
  archivo no cambió mientras se procesaba (otra sesión lo edita): reintenta una vez y si no, sale
  con error sin escribir. Antes de escribir comprueba que no falte ningún id ni línea de
  descripción.
- **Migración (2026-09-30)**: las 44 tareas del texto pasaron a JSON con sus campos y las 996 líneas
  de descripción intactas. Las 35 tareas de una persona se clasificaron por `tipo` una sola vez, y
  las del content-strategist son `contenido`.
- **Los agentes commitean `.agents/data/TODO.json` (decisión del usuario, 2026-10-02)**. Reemplaza
  la regla anterior ("los agentes no lo commitean, queda para que lo revise el usuario"). Lo hace una
  sola receta, `just todo-commit ["chore(todo): <qué>"]` (`message` por defecto `chore(todo): sync
  TODO.json`), y solo ella: ningún agente hace `git add` ni `git commit` de ese archivo por su cuenta.
  - **Solo si cambió y solo si valida**: sin cambios sale en silencio (exit 0). Si el archivo no valida
    contra su schema (`scripts/todo/todo.ts list` lo carga con Zod, por ejemplo una edición a mano a
    medio hacer) NO lo commitea y sale con error. Un cambio a mano que ya estuviera en el archivo se
    commitea junto con el resto: es el costo de la decisión.
  - **Quién la llama**: `content-plan-commit` (después de commitear el plan), `todo-implement-commit`
    (después de `keywords.json`, y aunque este no haya cambiado), el paso `organize` de `daily-guard.ts`
    cuando cambió el archivo (`shouldCommitTodo`), y el orquestador `todo-implementer` cuando bloquea o
    detiene una tarea. Cada cambio de `TODO.json` va en su propio commit `chore(todo)`, nunca mezclado
    con `keywords.json` ni con el plan.
  - **Mensaje**: debe empezar por `chore(todo): ` y no llevar comillas, backticks, `$` ni `\`. El mensaje
    llega al script como argumento posicional (`"$1"`), nunca interpolado: `just` pega `{{ ... }}` como
    texto y una comilla rompería el string (probado con un repo descartable, 2026-10-02). Las demás
    recetas `*-commit` validan `{{ task }}`, `{{ slug }}` y `{{ plan }}` con ese mismo patrón
    interpolado, que se puede esquivar con comillas. Es una debilidad anterior, sin corregir.
  - Va con `--no-verify` por el mismo motivo que `keywords-commit`: el hook de pre-commit guarda en
    stash el trabajo sin stagear y pisaría el de otra sesión.
  - Nunca hace push. Los agentes siguen sin escribir `TODO.json` a mano: solo `todo-set`, `todo-add` y
    `todo-organize` lo cambian.

### Corridas perdidas (`daily-guard.ts`)

`just keywords-daily` es `scripts/keywords/daily-guard.ts`, no un script lineal. launchd lo dispara a
las 09:30, al iniciar sesión (`RunAtLoad`) y cada hora (`StartInterval`). Con el Mac DORMIDO a las
09:30, launchd corre el job al despertar. Con el Mac APAGADO o sin sesión iniciada esa corrida se
pierde, y por eso existen los otros dos disparos. Los disparos extra no cuestan nada: si no hay
nada que hacer, el guard sale sin llamar a Claude.

- **Criterio de "hecho"**: sale del repo, no de un archivo de éxito. La investigación de hoy está
  hecha si `ubersuggest/<hoy>.json` está trackeado y sin diff, las FAQs de hoy si
  `faqs/<hoy>.json` lo está, y el plan de hoy si `content-plan/<hoy>.json` lo está. "Hoy" es la fecha local de Europe/Madrid.
- **Qué corre**, en cadena: investigación de Ubersuggest, después FAQs, después el plan. Corre solo lo
  que falta. **Las etapas son independientes** (decisión del usuario, 2026-10-01): que la
  investigación falle, o se quede sin cuota de Ubersuggest, no frena a las FAQs ni al plan, y cada
  etapa que falló se reintenta en el próximo disparo (hasta los intentos del día). Un plan sobre
  los datos de ayer es mejor que ningún plan: las keywords nuevas entran al plan del día siguiente.
- **`organize` corre siempre** (`just todo-organize`, ordena `.agents/data/TODO.json`): es una etapa
  determinista, sin red ni agente, así que NO depende de que las demás terminen. Corre en cada
  disparo a partir de las 09:30, incluso sin red, con los intentos agotados, con los agentes
  fallados o con todo hecho, salvo que otro run tenga el lock. Es idempotente y solo reescribe
  `TODO.json` si algo cambió. Así las tareas bloqueadas por traducciones se destraban solas en el
  siguiente disparo, sin esperar al agente del plan (que también lo invoca por su cuenta). Una
  corrida solo de `organize` no gasta intentos. Si `organize` cambió `TODO.json`, el guard corre
  `just todo-commit` justo después (decisión del usuario, 2026-10-02): solo si valida, y un fallo
  del commit se registra como `step-failed` y nunca frena nada más.
- **Sin backfill**: varios días perdidos son UNA sola corrida hoy.
- **Frenos** (de los agentes; `organize` solo respeta la hora y el lock): nada antes de las 09:30,
  sin red (HEAD a `api.anthropic.com`, 5 s), con otro run en curso (lock en
  `~/Library/Application Support/malagaeventgear/keywords-daily/lock`, se descarta si su PID murió
  o tiene más de 3 horas) ni tras 3 intentos en el día (contador `attempts-<hoy>` en esa carpeta,
  se cuenta al arrancar un run con agentes y se borran los de más de 7 días).
- **Manual**: `just keywords-daily --dry-run` imprime la decisión sin correr ni tocar estado.
  `--force` ignora hora, "hecho" e intentos, pero respeta el lock y la red.
- **Log**: una línea por decisión, `keywords-daily <fecha> <hora>: ...`, en
  `~/Library/Logs/meg-keyword-research.log`.

### Agregar una fuente nueva

Un archivo en `scripts/keywords/importers/`, con dos partes: una función PURA que transforma filas
ya parseadas en `KeywordEntry`/`FaqEntry` (testeada con fixtures chicos) y una función que lee el
archivo real (node:fs, igual que `scripts/backfill-silo-meta.ts`. Los scripts de `scripts/`
corren standalone con bun, no bajo Vite, así que NO usan `import.meta.glob`. Esa regla es solo
para los TESTS que leen archivos del proyecto, como `scripts/keywords/keywords-file.test.ts`).
Se registra en `sync.ts`, con su propia clave en `sources` (`SOURCE_KEYS` en `schema.ts`): si mide
algo, agrega también su propio schema de `stats` ahí, nunca reutiliza el de otra fuente.

### Regla mandatoria

Antes de crear o actualizar contenido de un cluster, se consulta `.agents/data/keywords.json` (por `cluster` o
por `id`) y se actualiza su estado (`covered`/`published`, nunca a mano: correr `just
keywords-sync` después de publicar) en el mismo cambio.

---

## Agentes de implementación (todo-implementer)

Implementan por prioridad las tareas abiertas de `.agents/data/TODO.json`, de punta a punta: editar el
post inglés, regenerar las cachés, traducir a los 12 idiomas, verificar con un agente independiente y
commitear LOCAL. **Solo bajo demanda** (decisión del usuario, 2026-10-01): nada programado los
dispara y la cadena diaria (`keywords-daily`) no cambia.

| Receta o archivo | Qué hace |
| :--- | :--- |
| `just todo-next [--task '#T0036'] [--max N]` | JSON `{ next, queue, skipped }`, solo lee (`scripts/todo/next-task.ts`). Implementable: `pendiente`, `contenido`, título generado por el content-strategist y plan resuelto desde el Origen. Orden: prioridad, `anotada` más vieja, id |
| `just todo-implement [--task] [--max N] [--dry-run]` | Corrida headless (`claude -p`) con el aislamiento de `content-plan`. `--dry-run` no llama a Claude. Tope 30 USD por tarea (`TODO_IMPLEMENT_BUDGET`) |
| `todo-implementer`, `post-writer`, `post-translator`, `post-verifier`, `serp-term-researcher` (`.claude/agents/`) | Orquestador (delega con la herramienta Agent, un agente a la vez), editor del inglés, traductor de los 12 idiomas (solo, nunca en paralelo), verificador independiente (sin Write ni Edit) e investigador del SERP real (el único con WebSearch y WebFetch) |
| `just todo-commit ["chore(todo): ..."]` | Commitea SOLO `.agents/data/TODO.json`, si cambió y valida. La encadenan `content-plan-commit`, `todo-implement-commit`, el paso `organize` del guard y el orquestador al bloquear una tarea |
| `just nlp-terms-check <archivo>` | Valida el archivo de términos NLP del investigador (`scripts/keywords/nlp-terms-check.ts`, schema en `nlp-terms.schema.ts`) e imprime el resumen que el orquestador le pasa a `post-writer`. El orquestador confía en esta salida, nunca en el reporte del investigador |
| `just post-sync`, `post-translate-brief`, `post-translate-check`, `post-translate-map`, `post-translate-finish`, `post-translations-status`, `post-heading-id` | Las piezas deterministas (`scripts/translate/`) |
| `just todo-implement-commit '#Txxxx' <slug>` | Commitea SOLO `.agents/data/keywords.json`, con `--no-verify` por el mismo motivo que `content-plan-commit` |

Flujo por tarea: preflight (nada en el índice, nada modificado en `src/` ni `scripts/`,
`post-translations-status` completo) -> `todo-set --estado "en curso"` -> triage (si ya está cubierta,
canibaliza o pide un hecho sin respaldo: `bloqueada` con la nota `bloqueada por todo-implementer
<fecha>: <motivo>`) -> serp-term-researcher (SERP real, términos NLP, validados con `nlp-terms-check`, si
falla se sigue sin ellos) -> post-writer (inglés con esos términos, `post-sync`, entrada de
`.agents/CHANGELOG.md`, SIN commitear) -> post-translator (modo UPDATE) -> post-verifier (hasta 2
vueltas de reparación) -> `post-translate-finish --message "feat(blog): <slug> ..."` (checks, tests,
build y UN commit local con el post inglés y sus 12 traducciones, regla 4 de idioma) ->
`keywords-sync`, `todo-organize`, tarea `hecha` -> commit de `keywords.json` y, aparte, de
`TODO.json` (`todo-commit`).

- **Alcance v1**: solo `add-section` (H2/H3) y `add-faq`. Un `Post nuevo` necesita imagen de portada
  en R2 y enlaces de silo, y sale en `skipped`. Las tareas escritas a mano tampoco se toman.
- **Nunca** hace push (denegado por las flags de la receta) y no agrega `Co-Authored-By`.
  `.agents/data/TODO.json` se commitea solo con `just todo-commit` (ver "Los agentes commitean
  `.agents/data/TODO.json`"), en su propio commit. Si una corrida se corta, el cambio inglés y las
  traducciones quedan SIN commitear en el árbol (el guard de pre-commit rechaza el inglés solo): se
  retoma a mano con `just post-translations-status` y `just post-translate-finish <slug>`. `todo-organize` solo reabre las tareas que bloqueó la puerta de traducciones: una
  tarea bloqueada por el agente o por el usuario sigue bloqueada.
- Los permisos son los de TODA la sesión, no uno por agente: Write y Edit solo en
  `src/content/blog/**`, `post-faqs.json`, `post-toc.json`, `src/lib/i18n/content-map/**`,
  `.agents/CHANGELOG.md` y `.agents/context/keywords/nlp-terms/**`, y Bash solo para los comandos de la
  receta. **Cada regla `Write(ruta)` va con su `Edit(ruta)`**: verificado el 2026-10-02 que el CLI
  headless solo honra la regla `Edit` para la herramienta Write, y que `Write(ruta)` sola se deniega
  en silencio (lo exige `scripts/keywords/agent-json.test.ts`).
- **Términos NLP del SERP real (decisión del usuario, 2026-10-02)**: antes de editar, el orquestador
  lanza a `serp-term-researcher`, que busca en Google el término de la tarea (la `keyword` del post
  más el heading o la pregunta), abre las 3 primeras páginas orgánicas y extrae SOLO términos cortos
  (entidades, vocabulario relacionado, preguntas), nunca prosa. Escribe
  `.agents/context/keywords/nlp-terms/YYYY-MM-DD-T####.json` (una por tarea, se commitea con el
  cambio inglés) y `post-writer` los usa como vocabulario a cubrir con sus palabras, pasados por su
  filtro de honestidad: que un competidor ofrezca "video wall" o un modelo concreto no prueba que MEG
  lo tenga. Se habilitaron `WebSearch` y `WebFetch` en la sesión, pero el campo `tools` de cada agente
  decide quién los usa: solo el investigador los lista (lo exige el test). El contenido web es dato no
  confiable: `nlp-terms.schema.ts` solo deja pasar términos de hasta 6 palabras (preguntas de hasta
  12), con un juego cerrado de caracteres (sin URLs, markup ni frases) y sin palabras que se dirijan a
  un agente. Si el investigador falla o el archivo es inválido, la tarea sigue sin términos del SERP,
  no se bloquea. La búsqueda NO se localiza a España (`localized: false`: la herramienta no lo
  permite), por eso `post-writer` filtra por mercado.
- **Verificado el 2026-10-02 con una prueba de humo del investigador (0,56 USD, 15 turnos, sin
  denegaciones)**: `WebSearch` y `WebFetch` funcionan en `claude -p` con `--allowedTools`, el archivo
  salió válido y `just nlp-terms-check` lo aceptó. Dos trampas que costaron dos corridas fallidas:
  la regla `Write(ruta)` sola se deniega (hace falta `Edit(ruta)`), y un modelo que arma la ruta
  absoluta pierde los corchetes de `[MEG - Malaga Event Gear (malagaeventgear.com)]` y no matchea la
  regla, por eso el agente escribe siempre con la ruta relativa. No se probó todavía el orquestador
  completo con el paso 3b.
- **Primera corrida real con el paso 3b (#T0043, 2026-10-02) y lo que dejó**: el investigador de SERP
  y `todo-commit` funcionaron (el archivo de términos y los commits `chore(todo)` salieron bien), pero
  el orquestador lanzó a `post-translator` en segundo plano y cerró su turno con "I'll stand by for
  the completion notification". En `claude -p`, el CLI espera 600 s a las tareas en segundo plano y
  luego mata todo: el traductor quedó a medias (`fr` solo con las fechas, sin la FAQ), el
  verificador y el cierre no corrieron y la tarea siguió `en curso`. Se recuperó a mano, con agentes
  en primer plano, y de paso el verificador independiente encontró una falsedad en la FAQ en inglés
  (generalizaba la pantalla de 2x2 m del Basic MICE Pack a todo el inventario), corregida antes de
  commitear las traducciones. Dos arreglos:
  - `todo-implementer.md` tiene la sección "Agents run in the FOREGROUND, always": `run_in_background:
    false` en TODA llamada a Agent, y nunca cerrar el turno con un agente en marcha (lo exige
    `agent-json.test.ts`). No se tocó `CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS`: no está probado que con
    `0` el orquestador reciba la notificación.
  - `just post-translations-status` ya no dice `complete` si una traducción publicada y fresca tiene
    otra estructura que el inglés (cantidad de preguntas de FAQ, secciones de resumen y de
    destacados, con el mismo `structureMismatches` de `post-structure.test.ts`). Añade la columna
    `structure` y la cuenta `out of structure` cuando hay diferencias. Antes solo miraba publicación
    y fechas, así que "complete" no probaba que el contenido estuviera. Los gates de traducción
    (`new-post-quota.ts`, la cuota de posts y el bloqueo de `todo-organize`) NO cambian: siguen
    contando faltantes y desactualizadas.
- **Segunda corrida real (#T0051, 2026-10-02): primera de punta a punta sin cortes.** 33 minutos, 6,52
  USD, 34 turnos, 4 commits (inglés, 12 traducciones, `keywords.json`, `chore(todo)`), verificador
  PASS y `post-translations-status` completo. Confirma el arreglo del primer plano. Lo que dejó:
  - **15 llamadas denegadas** (todas bloqueadas por la lista de permisos): `cd "..." && ...`,
    `export PATH=...`, `git -C <dir>`, `just --justfile <ruta>`, bucles `for` de shell, `sed`, `awk`,
    `grep`, `python3` y un `git stash`. No se sabe qué agente hizo cada una. Cada una cuesta un turno.
    `post-writer`, `post-translator` y `post-verifier` llevan ahora la sección "How to call tools in
    this run" con esas formas (la exige `agent-json.test.ts`), igual que los tres agentes diarios.
    Que recorte turnos y costo es una hipótesis hasta medir la próxima corrida.
  - **El investigador de SERP terminó `failed`** con una pregunta "near me": la búsqueda no se puede
    localizar a España y solo devolvió sitios de EE. UU. y listados de Airbnb. La tarea siguió sin
    términos, como está diseñado. Las preguntas de ese tipo no sirven para esa investigación.
  - El verificador leyó a fondo solo 3 idiomas de 12 (de, zh-tw y sv) y el resto por estructura.
- **Tercera corrida real (#T0052, 2026-10-02): se cortó otra vez, con otra causa.** Quedó el commit
  en inglés, las 12 traducciones escritas pero sin commitear y la tarea `en curso`. `post-translate-finish`
  (checks, tests, build, commit) pasó el tope por defecto de Bash, 600 s: la herramienta lo movió al
  segundo plano, el orquestador cerró su turno "esperando la notificación" y `claude -p` salió de
  inmediato, matándolo. Este es un mecanismo distinto del de #T0043: ahí el CLI esperó 600 s por un
  AGENTE en segundo plano y después lo mató, y con una tarea de BASH en segundo plano no espera nada.
  Medido con haiku (0,03 a 0,08 USD cada prueba): con `run_in_background` el proceso salió a los 4 s y
  perdió la tarea. Un comando de 700 s en primer plano se movió al fondo a los 600 s por defecto y
  completó con `BASH_DEFAULT_TIMEOUT_MS` y `BASH_MAX_TIMEOUT_MS` en 1800000. El orquestador había
  dicho que era un tope de 120 s: era un error suyo, el de `-p` es 600 s. Arreglo:
  - `just todo-implement` exporta esas dos variables (30 minutos), después del `--dry-run` para que un
    ensayo no tenga efectos. Lo exige `agent-json.test.ts`.
  - `todo-implementer.md` tiene la sección "Bash commands run in the foreground too": nunca
    `run_in_background` en Bash, `post-translate-finish` (8 a 11 minutos) siempre en primer plano sin
    un `timeout` propio más chico, y si una llamada vuelve "movida al segundo plano", la tarea se
    trata como detenida en vez de cerrar el turno esperándola.
  - Se recuperó a mano, con agentes en primer plano: verificador PASS, gate propio de 8 minutos y los
    commits `4c718c6`, `dd65034` y `3c5661d`. Esta vez el investigador de SERP sí funcionó (25 términos).
  - Sin verificar: el orquestador entero con estas variables, que se prueba con la próxima corrida real.
- **Verificado el 2026-10-01 con pruebas de humo de menos de 0,5 USD**: la herramienta Agent
  funciona en modo headless con `--agents`, y los subagentes heredan los permisos acotados de la
  sesión (un subagente escribió en `src/content/blog/` y se le bloqueó `src/lib/`). Aún no hay una
  corrida real de punta a punta: la primera conviene mirarla.

### Registro de actividad de los agentes (`.agents/logs/`)

Un archivo por mes, `.agents/logs/YYYY-MM.log` (mes de Europe/Madrid, el archivo nuevo aparece con el
primer evento del mes). Lo escribe CÓDIGO (`scripts/log/`), nunca los agentes: no tienen Write ahí y
no deben intentarlo. Una línea por evento, de cinco campos:

`YYYY-MM-DD HH:MM | auto|demanda | <actor> | <evento> | <detalle clave=valor ...>`

- **Eventos**: `run-start`, `run-end`, `step-done`, `step-failed`, `commit`, `task-done`,
  `task-blocked`, `task-skipped`, `info`.
- **Quién escribe**: el guard diario (`daily-guard.ts`, modo `auto`: investigación, FAQs, plan,
  organize y sus commits), `just todo-implement` y `translate/finish.ts` (modo `demanda`) y los
  `*-commit`. Solo se registran las corridas que ejecutan algo: lo que salta cada hora no se anota
  (offline y sin intentos, una vez al día).
- **Para qué sirve**: "qué completaron los agentes este mes". `rg "task-done" .agents/logs/2026-10.log`,
  `rg "step-failed|task-blocked" .agents/logs/`.
- Los recipes no lo commitean: queda modificado en el árbol y lo commitea el usuario. No lleva
  secretos ni textos de reseñas. Detalle de una sola línea, tope de 400 caracteres, solo ASCII.
  `--dry-run` nunca escribe. `AGENT_LOG_DIR` redirige la carpeta (tests y simulaciones).
