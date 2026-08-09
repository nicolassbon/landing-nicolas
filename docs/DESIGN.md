---
version: alpha
name: Nicolás Bon - Registro de decisiones de diseño
description: Registro de decisiones aprobadas, restricciones, estados responsive y pendientes para la landing profesional de Nicolás Bon.
colors:
  primary: "{colors.blue}"
  background: "{colors.base}"
  surface: "{colors.surface0}"
  surface-raised: "{colors.surface1}"
  border-subtle: "{colors.surface2}"
  accent-primary: "{colors.blue}"
  accent-secondary: "{colors.lavender}"
  text-primary: "{colors.text}"
  text-secondary: "{colors.subtext1}"
  success: "{colors.green}"
  warning: "{colors.yellow}"
  error: "{colors.red}"
  rosewater: "#F5E0DC"
  flamingo: "#F2CDCD"
  pink: "#F5C2E7"
  mauve: "#CBA6F7"
  red: "#F38BA8"
  maroon: "#EBA0AC"
  peach: "#FAB387"
  yellow: "#F9E2AF"
  green: "#A6E3A1"
  teal: "#94E2D5"
  sky: "#89DCEB"
  sapphire: "#74C7EC"
  blue: "#89B4FA"
  lavender: "#B4BEFE"
  text: "#CDD6F4"
  subtext1: "#BAC2DE"
  subtext0: "#A6ADC8"
  overlay2: "#9399B2"
  overlay1: "#7F849C"
  overlay0: "#6C7086"
  surface2: "#585B70"
  surface1: "#45475A"
  surface0: "#313244"
  base: "#1E1E2E"
  mantle: "#181825"
  crust: "#11111B"
themes:
  dark: mocha
  light: latte
  fallback: mocha
  manual-preference-values:
    - dark
    - light
spacing:
  micro: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  2xl: 64px
rounded:
  control: 8px
  button: 12px
  card: 16px
  pill: 9999px
omitted:
  - section: typography
    reason: Las familias y los roles tipográficos están aprobados, pero la escala numérica, los pesos, el line-height y el tracking todavía requieren validación en mockups high-fi.
  - section: components
    reason: Hay muestras y roles visuales aprobados, pero el conjunto completo de tokens, variantes y estados por componente todavía no está aprobado.
---

# Nicolás Bon - Decisiones de diseño

**Estado actual:** la estructura de información desktop/mobile y los fundamentos visuales base están aprobados. El documento, `landing-foundations-mocha.fig` y `landing-foundations-latte.fig` se encuentran en estado **Approved / canonical**: no son un sistema visual completo y no cierran los detalles pendientes de componentes.

Este documento registra únicamente decisiones confirmadas, restricciones, estados responsive y pendientes. Los aliases existentes de colors mantienen compatibilidad con consumidores alpha y representan los roles Mocha por defecto; las dos paletas normativas y el comportamiento de tema se detallan en este documento. Los tokens de spacing y rounded del frontmatter son normativos; typography y components permanecen omitidos de forma intencional. Astro 7.2.0 está seleccionado como framework de producción inicial; las demás tecnologías y servicios operativos siguen fuera de selección.

## Overview

La experiencia corresponde a un único sitio profesional bajo la identidad personal **Nicolás Bon**. Debe servir a empleadores y recruiters, potenciales clientes freelance, colaboradores de networking y referencias familiares sin crear identidades separadas.

La estructura debe permitir dos recorridos claros:

- **Companies:** proyectos, evidencia, contribución técnica, educación, credenciales y acceso al CV.
- **Clients:** servicios, resultados, demos, proceso y opciones de contacto.

La propuesta debe comunicar tanto empleabilidad como resultados de servicios profesionales mediante una dirección azul dominante, profesional y cercana, disponible en temas oscuro y claro. El flujo vigente es mockup-first: estos fundamentos orientan los mockups high-fi antes de cualquier decisión técnica.

## Colors

Catppuccin Mocha y Catppuccin Latte son las paletas normativas completas, con los mismos 26 nombres de token y roles semánticos. `primary` es un alias de interoperabilidad para consumidores alpha y referencia a `blue`; no agrega un color visual distinto. Los aliases `colors.*` existentes conservan Mocha como referencia compatible y no sustituyen la resolución activa del tema.

| Token | HEX | Uso aprobado |
| --- | --- | --- |
| `rosewater` | `#F5E0DC` | Detalle cálido puntual. |
| `flamingo` | `#F2CDCD` | Detalle cálido reservado. |
| `pink` | `#F5C2E7` | Detalle expresivo puntual. |
| `mauve` | `#CBA6F7` | Excepción visual, nunca dominante. |
| `red` | `#F38BA8` | Semántica de error o estado crítico. |
| `maroon` | `#EBA0AC` | Soporte semántico crítico reservado. |
| `peach` | `#FAB387` | Detalle cálido puntual. |
| `yellow` | `#F9E2AF` | Semántica de advertencia o revisión. |
| `green` | `#A6E3A1` | Semántica de éxito o disponibilidad. |
| `teal` | `#94E2D5` | Detalle de soporte reservado. |
| `sky` | `#89DCEB` | Detalle de soporte reservado. |
| `sapphire` | `#74C7EC` | Soporte azul reservado. |
| `blue` | `#89B4FA` | Identidad y acción principal; lidera la jerarquía. |
| `lavender` | `#B4BEFE` | Identidad de apoyo, foco y énfasis selectivo. |
| `text` | `#CDD6F4` | Lectura principal. |
| `subtext1` | `#BAC2DE` | Lectura secundaria prioritaria. |
| `subtext0` | `#A6ADC8` | Metadata y lectura secundaria suave. |
| `overlay2` | `#9399B2` | Texto tenue y estados de soporte. |
| `overlay1` | `#7F849C` | Texto deshabilitado o tenue. |
| `overlay0` | `#6C7086` | Separación y soporte de baja intensidad. |
| `surface2` | `#585B70` | Bordes, controles y separación tonal. |
| `surface1` | `#45475A` | Superficie elevada. |
| `surface0` | `#313244` | Panel y superficie de trabajo. |
| `base` | `#1E1E2E` | Fondo principal. |
| `mantle` | `#181825` | Capa profunda y framing. |
| `crust` | `#11111B` | Capa más profunda y contraste extremo. |

### Catppuccin Latte (tema claro)

Latte es la contraparte oficial clara y completa. Sus valores normativos son:

| Token | HEX | Uso aprobado |
| --- | --- | --- |
| `rosewater` | `#DC8A78` | Detalle cálido puntual. |
| `flamingo` | `#DD7878` | Detalle cálido reservado. |
| `pink` | `#EA76CB` | Detalle expresivo puntual. |
| `mauve` | `#8839EF` | Excepción visual, nunca dominante. |
| `red` | `#D20F39` | Semántica de error o estado crítico. |
| `maroon` | `#E64553` | Soporte semántico crítico reservado. |
| `peach` | `#FE640B` | Detalle cálido puntual. |
| `yellow` | `#DF8E1D` | Semántica de advertencia o revisión. |
| `green` | `#40A02B` | Semántica de éxito o disponibilidad. |
| `teal` | `#179299` | Detalle de soporte reservado. |
| `sky` | `#04A5E5` | Detalle de soporte reservado. |
| `sapphire` | `#209FB5` | Soporte azul reservado. |
| `blue` | `#1E66F5` | Identidad y acción principal; lidera la jerarquía. |
| `lavender` | `#7287FD` | Identidad de apoyo, foco y énfasis selectivo. |
| `text` | `#4C4F69` | Lectura principal. |
| `subtext1` | `#5C5F77` | Lectura secundaria prioritaria. |
| `subtext0` | `#6C6F85` | Metadata y lectura secundaria suave. |
| `overlay2` | `#7C7F93` | Texto tenue y estados de soporte. |
| `overlay1` | `#8C8FA1` | Texto deshabilitado o tenue. |
| `overlay0` | `#9CA0B0` | Separación y soporte de baja intensidad. |
| `surface2` | `#ACB0BE` | Bordes, controles y separación tonal. |
| `surface1` | `#BCC0CC` | Superficie elevada. |
| `surface0` | `#CCD0DA` | Panel y superficie de trabajo. |
| `base` | `#EFF1F5` | Fondo principal. |
| `mantle` | `#E6E9EF` | Capa profunda y framing. |
| `crust` | `#DCE0E8` | Capa más profunda y contraste extremo. |

**Tokens frecuentes / identidad:** `crust`, `mantle`, `base`, `surface0`, `surface1`, `surface2`, `text`, `subtext1`, `subtext0`, `overlay0`, `overlay1`, `overlay2`, `blue` y `lavender` existen en ambos temas. Blue lidera la identidad y Lavender la acompaña de forma controlada.

**Tokens reservados / semánticos:** `mauve` es excepcional; `green`, `yellow` y `red` son semánticos; `peach`, `pink` y `rosewater` quedan limitados a detalles puntuales. `flamingo`, `maroon`, `teal`, `sky` y `sapphire` permanecen disponibles solo como soporte reservado, no como identidad paralela.

La validación final de contraste se mantiene pendiente sobre componentes reales. El browser/macOS accent aprobado es un recurso localizado en el hero y, si aporta contexto, en framing de media o proyectos; no es el sistema visual completo del sitio.

## Theme system

La selección y el comportamiento del tema están decididos. El sistema usa Mocha para el tema oscuro y Latte para el tema claro, con roles semánticos compartidos y adaptación de superficies, bordes, foco, sombras y glows, browser framing, tratamientos de media y framing de imágenes. Cada tema tiene un artefacto editable independiente con la misma estructura visual y una única colección de 26 tokens oficiales. La implementación comparte los roles semánticos entre ambas paletas y no debe inventar colores derivados fuera de ellas.

| Área | Decisión normativa |
| --- | --- |
| Resolución inicial | `localStorage` con preferencia manual guardada (`dark` o `light`) → `prefers-color-scheme` del sistema operativo → Mocha como fallback técnico. La elección derivada del sistema no equivale a una preferencia manual persistida. |
| Alcance | La URL, el locale, el cambio de idioma, la sección/hash y la navegación no controlan ni reinician el tema. El tema es independiente del idioma y se conserva durante esos cambios. |
| Control | El header expone desde el primer render un control binario compacto, sin opción visible `System`. En oscuro muestra la acción de sol para activar claro; en claro muestra la acción de luna para activar oscuro. El icono representa la acción disponible, no el estado actual. |
| Accesibilidad | El control tiene un objetivo mínimo de `44×44px`, es operable por teclado, conserva foco visible y usa `aria-label` y tooltip localizados. |
| Primera pintura | La resolución ocurre antes de la primera pintura para evitar flash del tema incorrecto. El cambio es inmediato, sin reload ni layout shift; `color-scheme` y `meta[name="theme-color"]` siguen el tema activo. |
| Movimiento | Se permite una transición breve de color, desactivada cuando `prefers-reduced-motion` lo solicita. |

La validación concreta de contraste, estados y combinaciones sobre componentes reales sigue pendiente en mockups high-fi; la decisión del sistema y del control ya no es un pendiente.

## Typography

Las familias y los roles están aprobados, pero la escala numérica no lo está. Cualquier tamaño visible en `visual-foundations.png` o en el `.fig` es una muestra de revisión, no un token normativo.

| Familia | Rol aprobado | Criterio de uso |
| --- | --- | --- |
| **Lato** | Títulos y headings | Voz cálida, humana y cercana. |
| **Inter** | UI, body, data, cards de proyecto, botones y formularios | Precisión, legibilidad y lectura funcional. |

Pendiente: validar tamaños, pesos, line-height, tracking y la escala completa en mockups high-fi.

## Layout

La grilla normativa es de **8 px** con un micro-step de **4 px**. La escala derivada aprobada es:

| Token | Valor | Estado |
| --- | --- | --- |
| `micro` | `4px` | Normativo para micro-ajustes, labels y gaps compactos. |
| `xs` | `8px` | Normativo. |
| `sm` | `16px` | Normativo. |
| `md` | `24px` | Normativo. |
| `lg` | `32px` | Normativo. |
| `xl` | `48px` | Normativo. |
| `2xl` | `64px` | Normativo. |

Los roles concretos de cada valor, el ancho de contenido y la composición final se validan en mockups. La decisión responsive existente se conserva: desktop y mobile mantienen el orden de secciones aprobado, y el flujo debe ser comprensible sin hover.

## Elevation & Depth

La profundidad se construye primero con contraste tonal, bordes sutiles y capas `base`/`surface0`/`surface1` de cada tema. La elevación debe ordenar la información sin convertirse en decoración dominante.

- Usar glow y gradientes solo en hero, CTA principal y highlights.
- Mantener Lavender como apoyo localizado y Mauve solo como excepción; Blue domina.
- Usar el foco visible como outline claro y reconocible en ambos temas, no como halo difuso obligatorio.
- Usar el browser/macOS accent únicamente como marco localizado en la variante aprobada A.

## Shapes

Los radios normativos son:

| Token | Valor | Alcance |
| --- | --- | --- |
| `control` | `8px` | Fields, controles compactos y elementos de formulario. |
| `button` | `12px` | Botones y CTA. |
| `card` | `16px` | Cards, paneles y superficies principales. |
| `pill` | `9999px` | Exclusivo para chips, status y controles compactos. |

El pill no debe convertirse en la forma general del sitio. Cualquier excepción debe validarse en mockup.

## Components

El estado es **muestras aprobadas, sistema de componentes pendiente**. Las muestras del artefacto canónico documentan intención visual para botones, chip/status, field, card y foco visible; no cierran variantes ni estados completos.

- La acción primaria usa `blue`/`accent-primary` y `button`.
- El foco visible debe permanecer reconocible sobre el fondo activo.
- La información principal de una card de proyecto debe permanecer visible sin depender de hover.
- Los estados hover, active, disabled, error, loading y las variantes responsive requieren validación específica.

## Do's and Don'ts

| Do | Don't |
| --- | --- |
| Hacer que Blue lidere la acción y la jerarquía. | Dar a Lavender o Mauve el mismo peso que a Blue. |
| Usar capas tonales y bordes antes que sombras llamativas. | Convertir el glow en un tratamiento global. |
| Localizar el browser accent en el hero o en framing útil de media/proyectos. | Usar browser chrome como decoración repetida en toda la página. |
| Mantener foco visible y contenido esencial sin hover. | Ocultar evidencia, contexto o acciones detrás de hover. |
| Reservar el pill para chips, status y controles compactos. | Aplicar `9999px` a cards, paneles o botones generales. |
| Validar contraste, estados y responsive en mockups high-fi. | Interpretar las muestras del `.fig` como sistema terminado. |

Astro 7.2.0 es el framework de producción inicial seleccionado y fue verificado contra npm como `latest` en esta sesión. React, Netlify, Spotify, hosting, CMS, analytics y la entrega del formulario permanecen no seleccionados.

## Decisiones confirmadas

### Estructura de información

El orden aprobado para desktop y mobile es:

1. Header
2. Hero
3. Services
4. Selected projects
5. Process
6. About
7. Capabilities
8. Education and credentials
9. Contact
10. Footer

El hero debe presentar la identidad de desarrollador y lo que Nicolás construye, e incluir los recorridos **Companies** y **Clients**. El copy exacto y la jerarquía final de CTAs no están definidos.

### Servicios

La sección de servicios debe comunicar resultados y puede cubrir:

- Sitios web profesionales simples.
- Sitios web orientados a generar leads y clientes.
- Aplicaciones web a medida.
- Diseño web guiado y asistencia con copy o contenido del sitio.

### Proyectos seleccionados

Cada card de proyecto debe incluir, sin depender de hover:

- Visual del proyecto.
- Nombre.
- Fecha.
- Contexto y rol.
- Descripción breve.
- Chips de tecnologías.
- Acción **Demo** con icono de enlace externo.
- Acción **Code** con icono de GitHub.

La estructura de la card debe permitir entender el problema, el resultado, el contexto honesto del proyecto, la contribución de Nicolás y la evidencia disponible. Los datos concretos y los assets todavía requieren verificación.

### Secciones de confianza y contacto

- About debe contemplar una foto personal auténtica.
- Capabilities debe presentarse como una agrupación de capacidades con dirección iconográfica; el contenido y el conjunto de iconos están pendientes.
- Education and credentials forma parte de la jerarquía aprobada; sus datos publicables deben verificarse antes de incorporarse.
- Contact debe contemplar WhatsApp, email y formulario.
- Las intenciones del formulario deben cubrir oportunidad laboral, proyecto freelance, colaboración y otra consulta. Las etiquetas finales todavía están pendientes.

### Flujo de trabajo

El flujo vigente es **mockup-first**. Antes de cualquier implementación deben completarse el contenido, los fundamentos visuales, los mockups high-fi, los prototipos y las decisiones de arquitectura.

### Selección de producción

- Astro 7.2.0 queda seleccionado como framework de producción inicial y fue verificado contra npm como `latest` en esta sesión.
- React, Netlify, Spotify, hosting, CMS, analytics y la entrega del formulario no quedan seleccionados por el template.
- `astro-portfolio-template/` es una referencia visual y un donante de código selectivo bajo MIT; no es la base del producto ni una identidad para copiar.

### Dirección visual aprobada

- Catppuccin Mocha para oscuro y Catppuccin Latte para claro, ambas completas y oficiales, con una dirección azul dominante, profesional y cercana.
- Blue y Lavender lideran; Mauve es excepcional; Green, Yellow y Red son semánticos; Peach, Pink y Rosewater son detalles puntuales.
- La resolución prioriza preferencia manual guardada, luego preferencia del sistema operativo y finalmente Mocha como fallback técnico; el idioma y la URL no controlan el tema.
- El header usa un control binario sol/luna de al menos `44×44px`, con foco visible, teclado y etiquetas accesibles localizadas; no existe una opción visible `System`.
- La primera pintura evita el flash del tema incorrecto y el cambio no requiere reload ni produce layout shift. `color-scheme`, `theme-color`, superficies y framing se adaptan al tema activo.
- La transición de color es breve y se desactiva con `prefers-reduced-motion`.
- Profundidad sobria mediante contraste tonal, bordes y capas.
- Lato para títulos y headings; Inter para UI, body, data, cards de proyecto, botones y formularios.
- Browser/macOS accent localizado en hero y, si aporta, en framing de media/proyectos.
- La variante sin metáfora deja de ser la dirección principal y queda documentada solo como fallback histórico si el recurso distrae durante el mockup high-fi.

## Estados responsive

| Área | Desktop | Mobile |
| --- | --- | --- |
| Header | Navegación completa en la composición aprobada. | Header compacto en la composición aprobada. |
| Hero | Copy y acciones junto con las rutas Companies y Clients. | Mantiene la misma intención y las dos rutas dentro de un flujo vertical. |
| Services | Servicios presentados como un grupo de cards. | Servicios en un flujo vertical, conservando la jerarquía. |
| Selected projects | Tres cards iguales visibles en el estado actual. Los controles de desktop son condicionales y deben omitirse o estar deshabilitados cuando solo hay tres proyectos. | Una card visible por vez, con controles **Prev**, **1 of 3** y **Next**. |
| Contenido de proyecto | La información principal de cada card permanece visible. | Visual, nombre, fecha, contexto/rol, descripción, tecnologías y acciones permanecen visibles sin hover. |
| Controles de proyecto | No se muestran controles activos en el estado actual de tres proyectos. | Los controles táctiles deben tener un área de al menos 44 px por 44 px. Esta dimensión es una decisión responsive puntual, no un token global. |
| Resto de secciones | Conserva el orden aprobado de la página. | Conserva el orden aprobado en un flujo vertical. |

El flujo debe ser comprensible sin hover en todos los tamaños. Los botones explícitos son el mecanismo principal de navegación del estado mobile aprobado; cualquier comportamiento adicional de gesto requiere prototipo y validación.

## Restricciones

- El wireframe aprobado es low-fi y usa auto-layout estructurado. Sus colores placeholder, tipografías, tamaños casuales y spacing no son tokens normativos.
- Las inconsistencias menores del wireframe se normalizarán según los tokens aprobados; no se deben interpretar como decisiones adicionales.
- No se deben crear identidades separadas para Companies y Clients.
- Nido debe describirse honestamente como un proyecto universitario o capstone realizado por un equipo de ocho personas. No debe presentarse como trabajo pago ni como producto de propiedad exclusiva de Nicolás.
- Toda afirmación sobre la contribución individual de Nicolás, proyectos, educación, credenciales o experiencia debe contrastarse con evidencia canónica antes de publicarse.
- No se deben presentar branding especializado, diseño de logos, fotografía o consultoría integral de marketing como servicios ofrecidos.
- Si se ofrece mantenimiento, debe limitarse a un período breve de defectos y soporte de lanzamiento, o a backups, actualizaciones, monitoreo y cambios menores dentro de un alcance fijo. Páginas nuevas, rediseños, integraciones y funcionalidades nuevas se cotizan por separado. No se promete soporte ilimitado.
- Los pagos transfronterizos y la facturación están diferidos y no deben presentarse como configurados.
- No se incluyen valores directos de contacto en esta documentación compartida.
- La selección de Astro 7.2.0 no autoriza implementación antes de superar el gate de mockups y prototipos.
- React, Netlify, Spotify, hosting, CMS, analytics y la entrega del formulario permanecen no seleccionados; no deben adoptarse silenciosamente por existir en el template.
- La implementación no comienza antes de superar el gate de aprobación de mockups y de resolver los pendientes previos.
- La variante sin metáfora no es la dirección principal; solo puede recuperarse como fallback histórico si el browser accent distrae en el mockup high-fi.

## Pendientes

Estos puntos siguen abiertos y no deben interpretarse como decisiones:

- Copy final de todas las secciones.
- Labels, CTAs y jerarquía definitiva de acciones.
- Evidencia y assets canónicos para proyectos, educación, credenciales y experiencia.
- Shortlist final de proyectos, facts de cada proyecto, screenshots, demos, código y disponibilidad de enlaces.
- Escala tipográfica numérica: tamaños, pesos, line-height, tracking y reglas por breakpoint.
- Estados completos de interacción por componente: hover, active, disabled, error, loading y focus derivados.
- Contraste final medido sobre componentes reales y validación de combinaciones de estado.
- Mockups high-fi y validación responsive final, incluida la composición mobile y cualquier gesto adicional.
- Definición final de capabilities y del conjunto de iconos.
- Foto personal.
- Validación mediante prototipos de los detalles de interacción responsive y de cualquier gesto adicional al uso de botones.
- Comportamiento operativo del formulario, incluyendo entrega, protección contra spam y privacidad.
- Entrega y comportamiento lingüístico del CV.
- Dominio, hosting, CMS, analytics, entrega del formulario, implementación y demás decisiones técnicas u operativas.

Los colores, spacing, grid base, radios, roles tipográficos y browser accent ya no son pendientes de decisión base; su aplicación concreta sigue sujeta a validación high-fi.

## Fuentes

- `HANDOFF.md`: contexto aprobado, restricciones de evidencia, límites del proyecto y pendientes.
- `landing-foundations-mocha.fig`: fuente editable canónica de los fundamentos visuales Catppuccin Mocha.
- `landing-foundations-latte.fig`: fuente editable canónica de los fundamentos visuales Catppuccin Latte.
- `visual-foundations.png`: export de revisión de los fundamentos visuales canónicos.
- `landing-wireframes.fig`: wireframe low-fi editable con las composiciones desktop y mobile inspeccionadas.
- `landing-wireframe-desktop.png`: export desktop usado para corroborar la composición visual.
- `landing-wireframe-mobile.png`: export mobile usado para corroborar la composición responsive.
