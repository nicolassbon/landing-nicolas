# Canonical Landing Copy / Copy Canónico de la Landing

This document contains the approved canonical bilingual landing copy for future mockups and implementation.

Este documento contiene el copy canónico bilingüe aprobado de la landing para futuros mockups e implementación.

## Bilingual content and runtime strategy

### Supported languages

- Spanish uses Argentine Spanish (`es-AR`) for copy and formatting.
- English uses generic `en` unless a future requirement justifies a regional variant.
- Spanish is the initial and fallback locale.

### Content source

- This document is the canonical editorial source for the approved Spanish and English copy.
- The implementation must expose the copy as structured locale content rather than duplicating user-facing strings inside components.
- Both locales must contain the same required content keys. Missing translations must fail validation during development or build instead of producing a partially translated page.

### Published routes and discovery

- `/` is the only indexable landing route. It renders Spanish initially and switches ES/EN client-side without changing the URL.
- `/404` and `/message-sent/` are static support routes and are not indexable.
- `/es/` and `/en/` are retired routes and must not be generated, linked, or validated as output artifacts.
- The root canonical URL and `x-default` alternate both point to `/`.

### Language selector and persistence

- The visible `ES / EN` selector updates declared DOM bindings in place and clearly identifies the active language.
- A manual selection is stored in `localStorage` and takes precedence over the server-rendered Spanish locale on later visits.
- Cookies are not used for language preference because the static landing does not need locale state on every server request.

### Runtime fallback

- Missing translation keys must not silently mix Spanish and English on the same page.
- Spanish is the emergency fallback when the stored locale is absent, invalid, or unsupported.
- Missing translation keys must be fixed in structured locale content; components must not add locale-specific fallback copy.

### Rendered single-page scope

- The root page contains Hero, Projects, About with the embedded Process content, Contact, and Footer.
- Services, Capabilities, Credentials, Privacy Notice, and standalone Process routes or navigation targets are not part of the published product.

## Claims and privacy

- Keep one personal professional identity; do not create separate identities for different audiences.
- Describe Nido honestly as a university capstone built by eight people, never as paid work or as a product owned only by Nicolás.
- Verify claims about individual contribution, projects, education, credentials and experience against current canonical evidence before publishing.
- Do not expose the personal phone number or a direct WhatsApp link in shared documentation or public copy.
- Do not present services or integrations that were not chosen as if they were set up.

## Español

### Hero

- **Introducción:** Hola, soy Nicolás Bon.
- **Título principal:** Desarrollador de software especializado en productos web.
- **Propuesta de valor:** Desarrollo productos web sólidos y mantenibles, con foco en backend, arquitectura clara y calidad de código.

### Sobre mí / About

- **Eyebrow:** `Sobre mí`
- **Headline:** `Entender primero. Construir mejor.`
- **Copy:** `Soy Nicolás Bon, Técnico Universitario en Desarrollo Web y desarrollador de software enfocado en productos web. Me gusta comprender qué necesita una persona antes de decidir cómo construirlo. Disfruto especialmente del backend, la arquitectura clara y convertir ideas en soluciones útiles y mantenibles. Aprendo haciendo, y hoy exploro cómo la IA está transformando el desarrollo: la uso para ampliar posibilidades y acelerar el aprendizaje, sin reemplazar el criterio ni la comprensión. Cada proyecto es una oportunidad para resolver mejor y seguir creciendo.`

### Formación, credenciales e idiomas

- **Formación universitaria:** Tecnicatura Universitaria en Desarrollo Web en la Universidad Nacional de La Matanza (UNLaM), cursada entre 2023 y julio de 2026. Formación académica finalizada; título formal en emisión.
- **Certificación:** Oracle Cloud Infrastructure 2025 Certified Foundations Associate, emitida el 13 de junio de 2026 y vigente hasta el 13 de junio de 2028. [Ver credencial pública de Oracle](https://catalog-education.oracle.com/pls/certview/sharebadge?id=74D8C273189B018BFD3928664985DF81126B95BD8889375DEB25D80BE1ACCA8C).
- **Formación complementaria:** ONE Tech Foundation G9 Back End de Alura Latam / Oracle Next Education, finalizada en febrero de 2026 (326 horas), y ONE Tech Advanced — Ruta hacia OCI Foundations Associate, finalizada en junio de 2026 (58 horas).
- **Idiomas:** Español nativo e inglés B2 autoevaluado, con foco en lectura técnica y comunicación profesional. La comunicación oral en inglés continúa en desarrollo.
- **Estado de verificación:** La formación y las fechas coinciden con el perfil y los CV canónicos de `ai-job-search`; los programas ONE cuentan con certificados de finalización y la certificación OCI posee una credencial pública de Oracle. El nivel B2 de inglés es una autoevaluación y no cuenta con una certificación independiente registrada.

### CV

- **Formato:** PDF A4 de dos páginas, con una versión pública en español y otra en inglés.
- **Archivo español:** `public/cv/nicolas-bon-cv-es.pdf`, publicado en `/cv/nicolas-bon-cv-es.pdf`.
- **CTA:** `Ver CV` opens the PDF that matches the active in-page locale.
- **Actualización:** Los nombres y las URLs son estables. Cada actualización reemplaza únicamente el PDF del idioma correspondiente.
- **Control previo a publicación:** Verificar enlaces, idioma, vigencia del contenido, metadatos y ausencia de teléfono o WhatsApp personal antes de desplegar una nueva versión.
- **Accesibilidad:** El enlace debe identificar el formato PDF y abrir o descargar el archivo sin depender de JavaScript. Los PDFs actuales no están etiquetados; su estructura para lectores de pantalla debe revisarse durante el QA de accesibilidad.

### Contacto

- **Eyebrow:** `Contacto`
- **Headline:** `¿Hablamos?`
- **Texto de apoyo:** `Si tenés una oportunidad laboral, un proyecto o una colaboración en mente, contame el contexto y te responderé por email.`
- **Canal principal:** Formulario de contacto.
- **Canales directos:** [Email](mailto:nicolasbon019@gmail.com), [LinkedIn](https://www.linkedin.com/in/niicolasbon) y [GitHub](https://github.com/nicolassbon).
- **CTA principal:** `Enviar mensaje`
- **WhatsApp y teléfono:** No se publica el número personal ni un enlace directo de WhatsApp. La versión pública del CV también debe omitir el teléfono.

#### Formulario de contacto

- **Nombre:** obligatorio.
- **Email:** obligatorio.
- **Mensaje:** obligatorio.
- **Success state:** communicated inline; the native `/message-sent/` action remains a fallback without a forced JavaScript redirect.
- **Estado de error:** `No pude enviar el mensaje. Intentá nuevamente o escribime por email.`

## English

### Hero

- **Introduction:** Hi, I’m Nicolás Bon.
- **Main heading:** Software Developer focused on web products.
- **Value proposition:** I build reliable, maintainable web products with a focus on backend development, clear architecture, and code quality.

### About me

- **Eyebrow:** `About me`
- **Headline:** `Understand first. Build better.`
- **Copy:** `I’m Nicolás Bon, a software developer focused on web products who completed a University Technical Program in Web Development. I like to understand what people need before deciding how to build it. I especially enjoy backend development, clear architecture, and turning ideas into useful, maintainable solutions. I learn by doing, and I’m currently exploring how AI is transforming software development: I use it to expand what is possible and accelerate learning, without replacing judgment or understanding. Every project is an opportunity to solve problems better and keep growing.`

### Education, credentials & languages

- **University education:** University Technical Program in Web Development at Universidad Nacional de La Matanza (UNLaM), attended from 2023 to July 2026. Academic requirements completed; formal diploma issuance pending.
- **Certification:** Oracle Cloud Infrastructure 2025 Certified Foundations Associate, issued on June 13, 2026 and valid through June 13, 2028. [View the public Oracle credential](https://catalog-education.oracle.com/pls/certview/sharebadge?id=74D8C273189B018BFD3928664985DF81126B95BD8889375DEB25D80BE1ACCA8C).
- **Additional training:** ONE Tech Foundation G9 Back End by Alura Latam / Oracle Next Education, completed in February 2026 (326 hours), and ONE Tech Advanced — Route toward OCI Foundations Associate, completed in June 2026 (58 hours).
- **Languages:** Native Spanish and self-assessed B2 English, focused on technical reading and professional communication. Spoken English remains an area of development.
- **Verification status:** Education details and dates are consistent across the canonical `ai-job-search` profile and résumés; both ONE programs have completion certificates, and the OCI certification has a public Oracle credential. The B2 English level is self-assessed, with no independent language certificate on record.

### Résumé

- **Format:** Two-page A4 PDF, with separate public Spanish and English versions.
- **English file:** `public/cv/nicolas-bon-cv-en.pdf`, published at `/cv/nicolas-bon-cv-en.pdf`.
- **CTA:** `View CV` opens the PDF that matches the active in-page locale.
- **Updates:** Filenames and URLs remain stable. Each update replaces only the PDF for the corresponding language.
- **Pre-publication check:** Verify links, language, content freshness, metadata, and the absence of a personal phone number or WhatsApp link before deploying a new version.
- **Accessibility:** The link must identify the PDF format and open or download the file without relying on JavaScript. The current PDFs are not tagged; their screen-reader structure must be reviewed during accessibility QA.

### Contact

- **Eyebrow:** `Contact`
- **Headline:** `Let’s talk.`
- **Supporting copy:** `If you have a job opportunity, a project, or a collaboration in mind, share the context and I’ll reply by email.`
- **Primary channel:** Contact form.
- **Direct channels:** [Email](mailto:nicolasbon019@gmail.com), [LinkedIn](https://www.linkedin.com/in/niicolasbon), and [GitHub](https://github.com/nicolassbon).
- **Primary CTA:** `Send message`
- **WhatsApp and phone:** Do not publish the personal phone number or a direct WhatsApp link. The public résumé must also omit the phone number.

#### Contact form

- **Name:** required.
- **Email:** required.
- **Message:** required.
- **Success state:** communicated inline; the native `/message-sent/` action remains a fallback without a forced JavaScript redirect.
- **Error state:** `I couldn’t send your message. Please try again or contact me by email.`
