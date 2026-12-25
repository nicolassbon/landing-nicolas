---
name: Nicolás Bon Landing
description: Visual identity of a software developer's one-page portfolio
colors:
  primary: "#B4BEFE"
  primary-hover: "#CDD0FF"
  on-primary: "#11111B"
  action: "#89B4FA"
  action-hover: "#B4BEFE"
  bg: "#1E1E2E"
  surface: "#262738"
  surface-hover: "#313244"
  border: "#45475A"
  text: "#CDD6F4"
  muted: "#A6ADC8"
  focus: "#F5E0DC"
  success: "#A6E3A1"
  warning: "#F9E2AF"
  error: "#F38BA8"
  light:
    primary: "#1E66F5"
    primary-hover: "#1C5EDB"
    on-primary: "#FFFFFF"
    action: "#1E66F5"
    action-hover: "#1C5EDB"
    bg: "#EFF1F5"
    surface: "#FFFFFF"
    surface-hover: "#E6E9EF"
    border: "#ACB0BE"
    text: "#4C4F69"
    muted: "#5C5F77"
    focus: "#1E66F5"
    success: "#40A02B"
    warning: "#DF8E1D"
    error: "#D20F39"
typography:
  hero-title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "4.25rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.04em"
  contact-title:
    fontFamily: "Lato, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.1
  section-title:
    fontFamily: "Lato, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "0.08em"
  subsection-title:
    fontFamily: "Lato, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
  card-title:
    fontFamily: "Lato, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.25
  lead:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.125rem"
    lineHeight: 1.6
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.5
  body-sm:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.9375rem"
    lineHeight: 1.5
  caption:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
  small:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.8125rem"
  chip:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
rounded:
  control: "6px"
  card: "12px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  2xl: "64px"
  max-width: "1440px"
  touch-target: "44px"
motion:
  state-change:
    duration: "150ms"
    timingFunction: "ease"
  hover-lift:
    duration: "250ms"
    timingFunction: "cubic-bezier(0.4, 0, 0.2, 1)"
  reveal:
    duration: "800ms"
    timingFunction: "cubic-bezier(0.16, 1, 0.3, 1)"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.card}"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.card}"
    padding: "{spacing.lg}"
  chip:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.muted}"
    typography: "{typography.chip}"
    rounded: "{rounded.full}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    height: "44px"
---

# Nicolás Bon Landing

## Overview

A developer's code editor, turned into a portfolio: the Catppuccin theme, one column of thought and nothing blinking for attention. Blue-led, quietly warm.

It is read by recruiters and possible clients who decide in a minute. They should meet a person first, then see real work, then find an easy way to write. The projects carry the proof; the interface stays calm around them.

`src/styles/tokens.css` holds the tokens in use. The approved boards, `@design/landing-foundations-mocha.png`, `@design/landing-foundations-latte.png` and `@design/landing-components.png`, show the intent; where they differ from the site, the site wins. Copy lives in `@CONTENT.md`.

## Colors

Blue to orient, color to inform. The palette is Catppuccin: Mocha is the lead theme, at the top level of the tokens, and Latte is its light twin, under `light`. The site follows the visitor's saved choice, then the system, then Mocha.

- **Primary** fills the one main action. It is lavender on Mocha and blue on Latte.
- **Action** is the blue of links, section titles, the active nav item and icons.
- **Surface** lifts cards and fields one step from the background; **border** draws their edge.
- **Success, warning and error** only report a state, always with words.
- The other Catppuccin hues stay out until something needs a meaning of its own.

## Typography

Two voices. Lato gives headings a warm, human shape; Inter does the reading, the buttons and the hero statement. Section titles are uppercase, open and blue, like a label on a drawer. The hero title is fluid and shrinks to `2.25rem` on small screens.

## Layout

One page, read top to bottom: Hero, Projects, About with the process, Contact, Footer. The order never changes between phone and desktop. Content is capped at `1440px`, gutters included, and sections are separated by `64px` of air and a thin line. Columns collapse at `900px`, and the page must make sense as a single vertical read.

## Elevation & Depth

Depth comes from tone first: background, surface, border. Cards add one soft shadow and rise a little on hover. Blur belongs to the sticky header and to layers over a photo or a dialog.

## Shapes

Corners are soft and few: `6px` for fields and small controls, `12px` for buttons and cards. Full pills are for chips, round icon buttons and the wide "more projects" button. The hero portrait breaks out of a flat blue disc, the only decorative shape on the page.

## Motion

Content settles into place once, as it enters the screen, on a long, soft curve. Everything the visitor touches answers in `150–250ms`. The strip of technologies is the only thing that keeps moving. With `prefers-reduced-motion` content is simply there.

## Voice & Content Strategy

First person, plain and concrete, in Argentine Spanish or English: `¿Hablamos?`, `Entender primero. Construir mejor.` It says what was built and with which role, without superlatives. Buttons name the action: `Enviar mensaje`, `Ver CV`.

## Components

- **Buttons:** one filled primary per block; the second choice is an outline in the same hue.
- **Project card:** image, name, dates, short description and technologies. On hover devices the links appear over the image, and also on keyboard focus; on touch they are always visible.
- **Process card:** numbered step with an icon badge, a line of text and tags.
- **Contact form:** visible labels, errors under the field, result announced in a dialog.
- **Header:** sticky, with the language switch and a theme button that shows the available option.

## Do's and Don'ts

- **Do** keep every project fact readable without hover.
- **Do** keep focus visible with a solid outline and touch targets at 44×44px.
- **Do** check new color pairs in both themes; Latte has much less room.
- **Don't** use green, yellow or red as decoration.
- **Don't** add glows, gradients or browser frames around content.
- **Don't** turn cards, panels or general buttons into pills.
- **Don't** show invented metrics, logos or testimonials.
