# Canonical Landing Copy / Copy Canónico de la Landing

This document contains the approved canonical bilingual landing copy for future mockups and implementation.

Este documento contiene el copy canónico bilingüe aprobado de la landing para futuros mockups e implementación.

## Bilingual content and routing strategy

### Supported languages

- Spanish is published as `es` and uses Argentine Spanish (`es-AR`) for copy and formatting.
- English is published as generic `en` unless a future requirement justifies a regional variant.
- Spanish is the default fallback language.

### Content source

- This document is the canonical editorial source for the approved Spanish and English copy.
- The implementation must expose the copy as structured locale content rather than duplicating user-facing strings inside components.
- Both locales must contain the same required content keys. Missing translations must fail validation during development or build instead of producing a partially translated page.

### Localized URLs and discovery

- `/es/` is the indexable Spanish version.
- `/en/` is the indexable English version.
- `/` is the neutral entry point and uses the visitor's browser language only on the first visit to choose between `/es/` and `/en/`.
- Browser preferences beginning with `en` select `/en/`; preferences beginning with `es` select `/es/`; unsupported or unavailable preferences fall back to `/es/`.
- Direct visits to `/es/` or `/en/` must never be automatically redirected to another language.
- Each localized page must be independently rendered with its corresponding `<html lang>`, title, description, canonical URL, and reciprocal `hreflang` links for `es`, `en`, and `x-default`.

### Language selector and persistence

- The visible `ES / EN` selector navigates between the equivalent localized URLs and clearly identifies the active language.
- Switching language should preserve the current section or hash when an equivalent destination exists.
- A manual selection is stored in `localStorage` and takes precedence over browser detection on later visits to `/`.
- Cookies are not used for language preference because the static landing does not need locale state on every server request.
- The URL remains the source of truth on localized pages; stored preference must not override an explicitly requested locale.

### Runtime fallback

- Missing translation keys must not silently mix Spanish and English on the same page.
- Spanish is the emergency fallback only when locale detection or stored preference is absent, invalid, or unsupported.
- Invalid localized routes return the normal not-found response rather than guessing or redirecting to another language.

## Español

### Hero

- **Introducción:** Hola, soy Nicolás Bon.
- **Título principal:** Desarrollador de software especializado en productos web.
- **Propuesta de valor:** Desarrollo productos web sólidos y mantenibles, con foco en backend, arquitectura clara y calidad de código.

#### Recorridos de audiencia

- **Etiqueta del recorrido:** Empresas
- **Texto de apoyo:** Conocé mis proyectos, capacidades y formación.
- **CTA:** Ver proyectos y CV

#### Recorrido de clientes

- **Etiqueta del recorrido:** Clientes
- **Pregunta:** ¿Tenés un proyecto en mente?
- **Texto de apoyo:** Contame qué necesitás y veamos cómo puedo ayudarte.
- **CTA:** Hablemos de tu proyecto

### Qué hago / Servicios

Soluciones web pensadas para comunicar con claridad, generar oportunidades y simplificar procesos.

#### Sitios web profesionales

- **Resultado:** Construí una presencia clara y confiable para tu negocio o perfil.
- Incluye: landing pages y sitios institucionales compactos.

#### Sitios para generar oportunidades

- **Resultado:** Convertí visitas en consultas mediante mensajes y recorridos claros.
- Incluye: estructura de conversión, CTAs, formularios y SEO técnico básico.

#### Aplicaciones web a medida

- **Resultado:** Digitalizá un proceso con una herramienta adaptada a tu forma de trabajar.
- Incluye: backend, APIs, autenticación, bases de datos e integraciones acordadas.

#### Diseño web y contenido guiados

- **Resultado:** Definí una experiencia clara y usable antes de comenzar a construir.
- Incluye: estructura, orientación de interfaz y contenido dentro del proyecto.

### Sobre mí / About

- **Eyebrow:** `Sobre mí`
- **Headline:** `Entender primero. Construir mejor.`
- **Copy:** `Soy Nicolás Bon, Técnico Universitario en Desarrollo Web y desarrollador de software enfocado en productos web. Me gusta comprender qué necesita una persona antes de decidir cómo construirlo. Disfruto especialmente del backend, la arquitectura clara y convertir ideas en soluciones útiles y mantenibles. Aprendo haciendo, y hoy exploro cómo la IA está transformando el desarrollo: la uso para ampliar posibilidades y acelerar el aprendizaje, sin reemplazar el criterio ni la comprensión. Cada proyecto es una oportunidad para resolver mejor y seguir creciendo.`
- **Fotografía aprobada:** Foto real de perfil como imagen principal del About. El pixel art queda como recurso secundario/decorativo y no reemplaza la foto humana.
- **Asset importado y fuente aprobada:** La fuente local `/home/nico/Escritorio/Pdfs/foto-perfil.jpeg` fue copiada sin modificaciones a `src/assets/profile-picture.jpeg`; ese asset importado es la fuente aprobada para el About.
- **Preparación final completada:** `src/assets/profile-picture.webp` es la derivada publicable con recorte físico `x=24, y=0, 1152×1440` (relación 4:5) para retirar la marca `Galaxy A15` y corrección sutil compatible con Catppuccin Mocha. `src/assets/profile-picture.jpeg` queda conservada e intacta como fuente interna aprobada.

### Formación, credenciales e idiomas

- **Formación universitaria:** Tecnicatura Universitaria en Desarrollo Web en la Universidad Nacional de La Matanza (UNLaM), cursada entre 2023 y julio de 2026. Formación académica finalizada; título formal en emisión.
- **Certificación:** Oracle Cloud Infrastructure 2025 Certified Foundations Associate, emitida el 13 de junio de 2026 y vigente hasta el 13 de junio de 2028. [Ver credencial pública de Oracle](https://catalog-education.oracle.com/pls/certview/sharebadge?id=74D8C273189B018BFD3928664985DF81126B95BD8889375DEB25D80BE1ACCA8C).
- **Formación complementaria:** ONE Tech Foundation G9 Back End de Alura Latam / Oracle Next Education, finalizada en febrero de 2026 (326 horas), y ONE Tech Advanced — Ruta hacia OCI Foundations Associate, finalizada en junio de 2026 (58 horas).
- **Idiomas:** Español nativo e inglés B2 autoevaluado, con foco en lectura técnica y comunicación profesional. La comunicación oral en inglés continúa en desarrollo.
- **Estado de verificación:** La formación y las fechas coinciden con el perfil y los CV canónicos de `ai-job-search`; los programas ONE cuentan con certificados de finalización y la certificación OCI posee una credencial pública de Oracle. El nivel B2 de inglés es una autoevaluación y no cuenta con una certificación independiente registrada.

### CV

- **Formato:** PDF A4 de dos páginas, con una versión pública en español y otra en inglés.
- **Archivo español:** `public/cv/nicolas-bon-cv-es.pdf`, publicado en `/cv/nicolas-bon-cv-es.pdf`.
- **CTA:** `Descargar CV` descarga la versión española desde `/es/`.
- **Idioma alternativo:** La versión inglesa permanece disponible mediante un enlace secundario claramente identificado.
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
- **Organización:** opcional.
- **Motivo:** obligatorio, con las opciones `Oportunidad laboral`, `Proyecto`, `Colaboración` y `Otra consulta`.
- **Mensaje:** obligatorio.
- **Texto de privacidad:** `Usaré estos datos únicamente para responder y dar seguimiento a tu consulta. No los utilizaré para marketing.`
- **Consentimiento:** `Al enviar el formulario, confirmás que leíste el Aviso de privacidad.`
- **Estado de envío exitoso:** `Gracias por escribirme. Recibí tu mensaje y te responderé por email.`
- **Estado de error:** `No pude enviar el mensaje. Intentá nuevamente o escribime por email.`

#### Privacidad

- **Responsable:** Nicolás Bon.
- **Datos recopilados:** nombre, email, organización opcional, motivo y mensaje, además de los datos técnicos mínimos necesarios para prevenir abuso.
- **Finalidad:** responder y dar seguimiento a la consulta recibida.
- **Uso excluido:** no se utilizan los datos para marketing, listas de correo ni venta a terceros.
- **Conservación:** los datos se conservan solo durante el tiempo necesario para responder y dar seguimiento, y luego se eliminan.
- **Proveedores:** el proveedor de hosting y el servicio que procese el formulario podrán tratar los datos únicamente para operar el sitio y entregar el mensaje. Deben identificarse en el aviso final cuando sean seleccionados.
- **Derechos:** la persona puede solicitar acceso, corrección o eliminación escribiendo a [nicolasbon019@gmail.com](mailto:nicolasbon019@gmail.com).
- **Cookies y analítica:** evitar cookies no esenciales y analítica identificable. Si se incorpora una herramienta que cambie este criterio, el aviso debe actualizarse antes de activarla.
- **Enlace de footer:** `Privacidad`.

## English

### Hero

- **Introduction:** Hi, I’m Nicolás Bon.
- **Main heading:** Software Developer focused on web products.
- **Value proposition:** I build reliable, maintainable web products with a focus on backend development, clear architecture, and code quality.

#### Audience paths

- **Path label:** Companies
- **Supporting copy:** Explore my projects, skills, and background.
- **CTA:** View projects & résumé

#### Client path

- **Path label:** Clients
- **Question:** Have a project in mind?
- **Supporting copy:** Tell me what you need, and let’s explore how I can help.
- **CTA:** Let’s discuss your project

### What I do / Services

Web solutions designed to communicate clearly, generate opportunities, and simplify processes.

#### Professional websites

- **Outcome:** Build a clear, credible online presence for your business or professional profile.
- Includes: landing pages and compact business websites.

#### Lead-generation websites

- **Outcome:** Turn visits into enquiries through clear messaging and focused user journeys.
- Includes: conversion structure, CTAs, forms, and technical SEO foundations.

#### Custom web applications

- **Outcome:** Digitize a process with a tool tailored to the way you work.
- Includes: backend development, APIs, authentication, databases, and agreed integrations.

#### Guided web design & content

- **Outcome:** Shape a clear, usable experience before development begins.
- Includes: structure, interface guidance, and content direction within the project.

### About me

- **Eyebrow:** `About me`
- **Headline:** `Understand first. Build better.`
- **Copy:** `I’m Nicolás Bon, a software developer focused on web products who completed a University Technical Program in Web Development. I like to understand what people need before deciding how to build it. I especially enjoy backend development, clear architecture, and turning ideas into useful, maintainable solutions. I learn by doing, and I’m currently exploring how AI is transforming software development: I use it to expand what is possible and accelerate learning, without replacing judgment or understanding. Every project is an opportunity to solve problems better and keep growing.`
- **Approved photograph:** Use the real profile photograph as the primary About image. Pixel art remains a secondary or decorative resource and does not replace the human photograph.
- **Imported asset and approved source:** The local source `/home/nico/Escritorio/Pdfs/foto-perfil.jpeg` was copied without modification to `src/assets/profile-picture.jpeg`; that imported asset is the approved source for the About section.
- **Final preparation completed:** `src/assets/profile-picture.webp` is the publishable derivative with a physical crop at `x=24, y=0, 1152×1440` (4:5 ratio) to remove the `Galaxy A15` watermark and a subtle correction compatible with Catppuccin Mocha. `src/assets/profile-picture.jpeg` remains preserved and untouched as the approved internal source.

### Education, credentials & languages

- **University education:** University Technical Program in Web Development at Universidad Nacional de La Matanza (UNLaM), attended from 2023 to July 2026. Academic requirements completed; formal diploma issuance pending.
- **Certification:** Oracle Cloud Infrastructure 2025 Certified Foundations Associate, issued on June 13, 2026 and valid through June 13, 2028. [View the public Oracle credential](https://catalog-education.oracle.com/pls/certview/sharebadge?id=74D8C273189B018BFD3928664985DF81126B95BD8889375DEB25D80BE1ACCA8C).
- **Additional training:** ONE Tech Foundation G9 Back End by Alura Latam / Oracle Next Education, completed in February 2026 (326 hours), and ONE Tech Advanced — Route toward OCI Foundations Associate, completed in June 2026 (58 hours).
- **Languages:** Native Spanish and self-assessed B2 English, focused on technical reading and professional communication. Spoken English remains an area of development.
- **Verification status:** Education details and dates are consistent across the canonical `ai-job-search` profile and résumés; both ONE programs have completion certificates, and the OCI certification has a public Oracle credential. The B2 English level is self-assessed, with no independent language certificate on record.

### Résumé

- **Format:** Two-page A4 PDF, with separate public Spanish and English versions.
- **English file:** `public/cv/nicolas-bon-cv-en.pdf`, published at `/cv/nicolas-bon-cv-en.pdf`.
- **CTA:** `Download résumé` downloads the English version from `/en/`.
- **Alternative language:** The Spanish version remains available through a clearly labelled secondary link.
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
- **Organisation:** optional.
- **Reason:** required, with `Job opportunity`, `Project`, `Collaboration`, and `Other enquiry` as options.
- **Message:** required.
- **Privacy copy:** `I’ll use these details only to respond to and follow up on your enquiry. I won’t use them for marketing.`
- **Consent:** `By submitting the form, you confirm that you have read the Privacy Notice.`
- **Success state:** `Thanks for reaching out. I’ve received your message and will reply by email.`
- **Error state:** `I couldn’t send your message. Please try again or contact me by email.`

#### Privacy

- **Data controller:** Nicolás Bon.
- **Data collected:** name, email, optional organisation, reason, and message, plus the minimum technical data required to prevent abuse.
- **Purpose:** respond to and follow up on the enquiry.
- **Excluded uses:** no marketing, mailing lists, or sale of personal data to third parties.
- **Retention:** retain data only as long as needed to respond and follow up, then delete it.
- **Service providers:** the hosting provider and form-processing service may process data only to operate the site and deliver the message. Name them in the final notice once selected.
- **Rights:** people may request access, correction, or deletion by emailing [nicolasbon019@gmail.com](mailto:nicolasbon019@gmail.com).
- **Cookies and analytics:** avoid non-essential cookies and identifiable analytics. Update the notice before enabling any tool that changes this position.
- **Footer link:** `Privacy`.
