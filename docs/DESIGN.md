---
version: current
name: Nicolás Bon - Decisiones de diseño
description: Decisiones durables de diseño, tokens, restricciones y alcance vigente de la landing profesional de Nicolás Bon.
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
---

# Nicolás Bon - Decisiones de diseño

## Estado actual

El producto publicado es una landing de una sola página en `/`. Renderiza español inicialmente y permite cambiar ES/EN en cliente sin cambiar la URL. La interfaz oscura Catppuccin Mocha está aprobada; el tema claro Latte permanece pendiente de pulido visual.

El orden actual de secciones es **Hero**, **Projects**, **About** con **Process** integrado, **Contact** y **Footer**. `docs/CONTENT.md` es la fuente editorial canónica. Services, Capabilities, Credentials, Privacy Notice y páginas o destinos de navegación independientes de Process no son arquitectura vigente.

## Dirección visual

- Catppuccin Mocha lidera la UI oscura; Catppuccin Latte es su contraparte clara.
- Blue es el color principal de identidad y acción. Lavender es un acento de apoyo controlado; Mauve es excepcional.
- Green, Yellow y Red son semánticos. Peach, Pink y Rosewater son detalles puntuales, no identidades competidoras.
- La profundidad surge de capas tonales y bordes sutiles antes que de sombras. Los glows y gradientes se reservan para el hero, CTA principal y highlights seleccionados.
- Lato se usa para headings. Inter se usa para UI, body, cards de proyecto, botones y formularios.
- El framing browser/macOS es un tratamiento localizado de hero o media, nunca decoración repetida.

## Tokens

### Mocha

| Token | Hex | Rol |
| --- | --- | --- |
| `blue` | `#89B4FA` | Identidad y acción principal. |
| `lavender` | `#B4BEFE` | Énfasis y foco de apoyo. |
| `text` / `subtext1` / `subtext0` | `#CDD6F4` / `#BAC2DE` / `#A6ADC8` | Lectura primaria y secundaria. |
| `surface2` / `surface1` / `surface0` | `#585B70` / `#45475A` / `#313244` | Bordes y superficies elevadas. |
| `base` / `mantle` / `crust` | `#1E1E2E` / `#181825` / `#11111B` | Capas de fondo. |
| `green` / `yellow` / `red` | `#A6E3A1` / `#F9E2AF` / `#F38BA8` | Éxito, advertencia y error. |

Los tokens Mocha restantes del front matter quedan reservados para sus roles semánticos o de apoyo documentados.

### Latte

Latte preserva los mismos nombres y roles de token.

| Token | Hex |
| --- | --- |
| `rosewater` | `#DC8A78` |
| `flamingo` | `#DD7878` |
| `pink` | `#EA76CB` |
| `mauve` | `#8839EF` |
| `red` | `#D20F39` |
| `maroon` | `#E64553` |
| `peach` | `#FE640B` |
| `yellow` | `#DF8E1D` |
| `green` | `#40A02B` |
| `teal` | `#179299` |
| `sky` | `#04A5E5` |
| `sapphire` | `#209FB5` |
| `blue` | `#1E66F5` |
| `lavender` | `#7287FD` |
| `text` | `#4C4F69` |
| `subtext1` | `#5C5F77` |
| `subtext0` | `#6C6F85` |
| `overlay2` | `#7C7F93` |
| `overlay1` | `#8C8FA1` |
| `overlay0` | `#9CA0B0` |
| `surface2` | `#ACB0BE` |
| `surface1` | `#BCC0CC` |
| `surface0` | `#CCD0DA` |
| `base` | `#EFF1F5` |
| `mantle` | `#E6E9EF` |
| `crust` | `#DCE0E8` |

### Espaciado y forma

| Grupo | Decisión |
| --- | --- |
| Espaciado | `4px`, `8px`, `16px`, `24px`, `32px`, `48px`, `64px`; grilla de 8px con micro-step de 4px. |
| Radio | `8px` controles, `12px` botones, `16px` cards, `9999px` solo chips, status y controles compactos. |
| Foco | Visible y reconocible sobre la superficie activa; no debe depender de un halo difuso. |

## Comportamiento de tema

| Área | Decisión |
| --- | --- |
| Resolución | Preferencia manual guardada (`dark` o `light`) → preferencia del sistema → fallback Mocha. |
| Independencia | Idioma, URL, hash y navegación interna no reinician ni controlan el tema. |
| Control | Control binario, localizado y operable con teclado, con objetivo mínimo de `44x44px`; el ícono muestra la acción disponible. |
| Renderizado | Resolver antes de la primera pintura; actualizar `color-scheme` y `meta[name="theme-color"]`; evitar reload y layout shift. |
| Movimiento | Mantener las transiciones de color breves y desactivarlas con `prefers-reduced-motion`. |

## Restricciones de componentes

- Las acciones principales usan Blue y el radio `button`.
- La información y acciones esenciales de proyecto permanecen disponibles sin hover.
- Las cards de proyecto comunican visual, nombre, contexto, descripción breve, tecnologías y acciones disponibles.
- Desktop y mobile preservan el mismo orden de secciones. Mobile debe ser comprensible en un flujo vertical sin hover.
- No usar forma pill para cards, paneles ni botones generales.

## Restricciones de contenido

- Mantener una identidad profesional personal; no crear identidades separadas para audiencias distintas.
- Describir Nido honestamente como un capstone universitario de ocho personas, nunca como trabajo pago ni producto de propiedad exclusiva de Nicolás.
- Verificar afirmaciones de contribución individual, proyectos, educación, credenciales y experiencia contra evidencia canónica vigente antes de publicar.
- No exponer teléfono personal ni enlace directo de WhatsApp en documentación compartida o copy público.
- No presentar servicios operativos o integraciones no seleccionados como configurados.

## Referencias vigentes

- `docs/CONTENT.md` - copy bilingüe canónico y reglas de idioma en runtime.
- `docs/design/landing-foundations-mocha.png` - foundations vigentes del tema oscuro.
- `docs/design/landing-foundations-latte.png` - foundations vigentes del tema claro.
- `docs/design/landing-components.png` - referencia vigente de componentes.

Las exploraciones históricas se conservan por separado bajo `docs/design/archive/`; no son autoridad de diseño para el producto actual.
