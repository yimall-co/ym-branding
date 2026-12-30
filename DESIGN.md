---
version: alpha
name: Yimall
description: Visual identity for Yimall, a technology suite of digital services and products. Deep purple, warm white, a mango accent, Montserrat, and rounded modular shapes.
colors:
  primary: "#1C0832"
  secondary: "#402D63"
  tertiary: "#FFB23E"
  neutral: "#F5F1EB"
  surface: "#F5F1EB"
  surface-raised: "#FFFFFF"
  on-primary: "#F5F1EB"
  on-secondary: "#F5F1EB"
  on-tertiary: "#1C0832"
  on-surface: "#1C0832"
  on-surface-muted: "#402D63"
  on-primary-muted: "#C4B5E0"
  outline: "#6F56A0"
  outline-subtle: "#DDD4EC"
  success: "#1B6B3A"
  warning: "#8A4B00"
  error: "#B3261E"
  info: "#1F5FA8"
  mono-black: "#000000"
  mono-white: "#FFFFFF"
typography:
  display-xl:
    fontFamily: Montserrat
    fontSize: 96px
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: -0.03em
  display:
    fontFamily: Montserrat
    fontSize: 56px
    fontWeight: 800
    lineHeight: 1.05
  headline-lg:
    fontFamily: Montserrat
    fontSize: 40px
    fontWeight: 500
    lineHeight: 1.1
  headline-md:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.2
  title-md:
    fontFamily: Montserrat
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
  lead:
    fontFamily: Montserrat
    fontSize: 22px
    fontWeight: 400
    lineHeight: 1.45
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label-md:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.2
  label-sm:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.08em
  code-md:
    fontFamily: ui-monospace
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: 0px
  sm: 8px
  md: 12px
  lg: 20px
  xl: 32px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  xxl: 64px
  section: 128px
motion:
  feedback:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  transition:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  converge:
    duration: 900ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
components:
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  text-muted:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-sm}"
  hero:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.display}"
    padding: "{spacing.xxl}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: "{spacing.md}"
  button-primary-hover:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
  button-accent:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: "{spacing.md}"
  button-on-dark:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: "{spacing.md}"
  banner:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    typography: "{typography.title-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  card:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  chip:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
  chip-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  tag-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "{spacing.sm}"
  status-success:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.success}"
    typography: "{typography.label-md}"
  status-warning:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.warning}"
    typography: "{typography.label-md}"
  status-error:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.error}"
    typography: "{typography.label-md}"
  status-info:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.info}"
    typography: "{typography.label-md}"
  text-muted-on-dark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary-muted}"
    typography: "{typography.body-sm}"
  input:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
    height: 44px
  link:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
    typography: "{typography.body-md}"
  service-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.lead}"
    padding: "{spacing.xl}"
  case-study:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.headline-md}"
  product-tile:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    typography: "{typography.title-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  footer:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-md}"
    padding: "{spacing.xxl}"
  logo-mono:
    backgroundColor: "{colors.mono-white}"
    textColor: "{colors.mono-black}"
---

# Yimall Design System

Where each rule comes from:

- **Decision**: made by the brand owner, with its date. Binding, and listed under [Brand Decisions](#brand-decisions).
- **Manual**: stated in the [2026 brand manual](manual/yimall-essential-brand-manual.pdf) or [color sheet](colors/yimall-colors.png). Binding.
- **Observed**: seen in the manual's layouts or the [mockups](mockups/), but not written as a rule.
- **Proposed**: added here so the system can be used in interfaces. Open to change.

If rules conflict, a Decision wins over the Manual, and the Manual wins over everything else. Between two Decisions, the newer one wins.

The evidence behind the 2026-12-30 changes is in the [brand audit](../audit/AUDIT-002-marca-y-sistema-visual.md) (in Spanish, in the main Yimall repository).

## Overview

**Decision (2026-12-30).** Yimall is a technology suite of digital services and products. It sells services under its own name and owns products that have their own brands but remain fully linked to Yimall. The marketplace described in the manual is one of those products.

**Decision (2026-12-30).** Read "mall" as the idea behind the company: one place, many specialists. This keeps the manual's concept of convergence and only changes what converges, from stores to disciplines and products.

The website has two audiences: companies that want to hire Yimall, and people who arrive from one of its products. Its first job is to start a sales conversation. Its second is to show the work.

**Manual.** The symbol comes from convergence and grouping: many businesses in one digital space. Its enclosing, modular form conveys structure, connection, and unity. The inner blocks stand for the stores, products, and services inside the ecosystem. The brand is made to live in digital environments and should feel modern, technological, accessible, and trustworthy.

**Observed.** Layouts use large calm areas of warm white or deep purple, a few oversized shapes cropped from the symbol, and small, well-spaced text.

### Services

**Decision (2026-12-30).** Yimall offers custom software development, content creation (including video production and editing), and marketing.

**Decision (2026-12-30).** The symbol has three separate pieces, and each one stands for a line of service. A new service must fit within one of the three lines. Use this mapping wherever the services appear together:

| Piece of the symbol | Service | Verb in Spanish copy |
| --- | --- | --- |
| Base: left column and bottom | Software | Construir |
| Center block: the distinctive element | Content and video | Contar |
| Arch: upper right | Marketing | Vender |

### Brand architecture

**Decision (2026-12-30).** Each product has its own name and branding and is always tied to Yimall, as Instagram and WhatsApp are to Meta.

**Decision (2026-12-30).** What a product owns and what it inherits:

| Element | Yimall (company and services) | Product |
| --- | --- | --- |
| Name and logo | Yimall logo | Its own. It never contains or alters the Yimall symbol. |
| Color | See [Colors](#colors) | One accent color of its own, over the shared neutrals |
| Voice | Company voice | Adapted to its audience |
| Endorsement | Not applicable | "de Yimall" on the launch screen, website footer, "about" screen, and store listing |
| Account | Runs it | Signs in with the Yimall account; those screens always use the Yimall brand |
| Interface typeface, spacing, status colors, focus, accessibility | Defined here | Inherited without changes |

- **Endorsement line:** set "de Yimall" in Montserrat 600, one color, at no less than 12px, and separate from the product logo. Do not recreate the Yimall logo with text. Where the logo is wanted, use the official horizontal file at 180px or wider.
- **Accent color:** it needs 4.5:1 against the text placed on it and 3:1 against the surface behind it. It must differ clearly from purple, from mango, from the four status colors, and from other products.
- **Product icon:** place the product's own glyph in the distinctive-element shape, filled with its accent color. The shared shape shows the family; the glyph and color tell products apart.
- **Internal platforms**, such as the identity provider, are not products. They use the Yimall brand and get no name or logo of their own.

The marketplace copy applies only to the marketplace.

## Logo

**Manual.** The symbol reads "Yi" and the wordmark completes it with "mall". The wordmark is a customized drawing based on Qurova, so always use the supplied files and never typeset it.

| Version | Use | Minimum, digital | Minimum, print | Files |
| --- | --- | --- | --- | --- |
| Vertical | Primary logo | 140px wide | 30 mm wide | [`primary-logo/`](primary-logo/) |
| Horizontal | Alternative lockup | 180px wide | 40 mm wide | [`logo-versions/`](logo-versions/) |
| Symbol | Icon | 24px tall (Decision) | 15 mm wide | [`isotype/`](isotype/) (`isotype-*`) |
| Distinctive element | Secondary identifier when the full logo is not needed, and the mark below 24px | 16px wide (Decision) | Not defined | [`isotype/`](isotype/) (`element-*`) |

- **Clear space (Manual):** the margin is set by the base module, the distinctive element. Nothing may enter it. The diagram shows one module on each side, at the size it has inside the symbol.
- **Construction (Manual):** the symbol is built on a modular grid with rounded ends. Do not redraw it.

| Background | Logo files |
| --- | --- |
| Warm white or white | `*-purple`, `*-light-purple` |
| Deep or medium purple | `*-warm-white`, `negative/*-white` |
| One-color printing | `negative/*-black`, `negative/*-white` |

- **Small sizes (Decision, 2026-12-30):** use the symbol from 24px tall, including navigation bars and app icons. Below that, use the distinctive element, as in a 16px favicon. This replaces the manual's 64px minimum.
- **Gradient (Decision):** the logo may use a gradient within the purple range. This replaces the manual's ban on effects for gradients only. Shadows and other effects are still forbidden.
- **Gradient details (Proposed):** on light backgrounds, go from medium purple to deep purple. On purple backgrounds, start from warm white and keep every part of the mark at 3:1 or higher against the background. Use solid colors for small sizes and one-color printing. No official gradient files exist yet.
- **Empty canvas in the files (measured 2026-12-30):** the SVG canvases are larger than the artwork, so the width set in CSS is not the width of the logo. The minimum sizes above refer to the artwork. Until the files are exported again, crop the `viewBox`:

| File | Artwork share of canvas width | Cropped `viewBox` |
| --- | --- | --- |
| `isotype-purple.svg` | 48% | `0 0 1430 2057` |
| `element-purple.svg` | 28% | `922 0 1060 1064` |
| `logo-horizontal-purple.svg` | 100% (46% of the height) | `0 558 2094 943` |
| `logo-vertical-purple.svg` | 55% | `466 0 1162 2059` |

- **First contact (Proposed):** the symbol alone is not easily read as "Yi". Wherever someone may not know the brand, write "Yimall" as text near the logo, and always set the accessible name to "Yimall". On account screens, the page title and the address already do this.

Prefer SVG. The exceptions are `isotype-black.svg` and `isotype-white.svg`, which contain embedded bitmaps. For a vector symbol, use `isotype-purple.svg` or `isotype-warm-white.svg`.

## Colors

**Manual.** The base palette has three colors:

| Name | Manual name | Token | Hex | RGB | CMYK |
| --- | --- | --- | --- | --- | --- |
| Deep purple | Morado profundo | `primary` | `#1C0832` | 28, 8, 50 | 99.12, 100, 42.94, 61.62 |
| Medium purple | Morado medio | `secondary` | `#402D63` | 64, 45, 99 | 88.17, 92.84, 27.31, 19.28 |
| Warm white | Blanco cálido | `neutral` | `#F5F1EB` | 245, 241, 235 | 4.83, 5.35, 8.76, 0 |

- **Deep purple** conveys trust, innovation, and solidity. It gives the brand an accessible sense of status.
- **Medium purple** supports and transitions. It adds depth and hierarchy. Asset files call it `light-purple`.
- **Warm white** brings clarity, closeness, and cleanliness. It balances the purple and helps legibility.

Black and white are for the one-color logo files.

**Proposed.** The `surface` and `on-*` tokens assign the palette to interface roles. `surface-raised` is white, as on the cards in the e-commerce mockup.

Contrast ratios, calculated with the WCAG formula:

| Pair | Ratio | Text use |
| --- | --- | --- |
| Deep purple and warm white | 16.51:1 | Any size |
| Deep purple and white | 18.58:1 | Any size |
| Medium purple and warm white | 10.52:1 | Any size |
| Medium purple and white | 11.84:1 | Any size |
| Deep purple and medium purple | 1.57:1 | Never; decoration only |

**Decision (2026-12-30).** Three tints of the same purple, for interfaces only. The manual's palette has no step between medium purple and warm white, so borders, disabled states, and secondary text on dark had no color to use:

| Token | Hex | Use | Contrast |
| --- | --- | --- | --- |
| `outline-subtle` | `#DDD4EC` | Dividers and decorative borders | Decorative only |
| `on-primary-muted` | `#C4B5E0` | Secondary text and borders on purple | 9.76:1 on deep purple, 6.22:1 on medium purple |
| `outline` | `#6F56A0` | Input and control borders on light surfaces | 5.31:1 on warm white, 5.98:1 on white |

**Decision (2026-12-30).** Yimall has one accent color, **mango `#FFB23E`** (`tertiary`). It is close to the opposite of purple, so it stands out on the brand backgrounds.

| Pair | Ratio | Use |
| --- | --- | --- |
| Deep purple on mango, or mango on deep purple | 10.34:1 | Any text size |
| Mango on medium purple | 6.59:1 | Any text size |
| Mango on warm white | 1.60:1 | Fill only, never text or thin lines |
| Mango on white | 1.80:1 | Fill only, never text or thin lines |

- **Use it sparingly:** one accent element per screen, usually the main action.
- **Use it as a fill** with deep purple text. Never write in mango on a light background.
- **Keep the logo intact:** the official logo stays in its approved colors. Only illustrations and animation may light up the center block of the symbol in mango.

**Decision (2026-12-30).** Status colors, for interfaces only. Never use them in the logo or as brand accents:

| Status | Token | Hex | On warm white | On white |
| --- | --- | --- | --- | --- |
| Success | `success` | `#1B6B3A` | 5.81:1 | 6.54:1 |
| Warning | `warning` | `#8A4B00` | 6.04:1 | 6.80:1 |
| Error | `error` | `#B3261E` | 5.80:1 | 6.53:1 |
| Info | `info` | `#1F5FA8` | 5.72:1 | 6.44:1 |

They are meant for light backgrounds. On purple, put the message on a light surface. Always pair the color with an icon or text.

The orange stars, red hearts, and indigo prices in the e-commerce mockup are not brand colors.

## Typography

**Manual.** Montserrat is the typeface for text, interfaces, communications, and digital pieces. It is modern, geometric, and highly legible. Fonts are in [`typography/montserrat/`](typography/montserrat/). Qurova was only the starting point for the wordmark, so do not use it for text.

**Observed.**

- Section titles are uppercase, medium weight, with tight line spacing.
- Body text is light or regular, with key phrases in a heavier weight.
- Captions and some supporting text are italic.
- The name "YIMALL" appears in a very heavy weight when used as a title.

**Proposed.** The manual sets no sizes, so the type scale above is a starting point for interfaces. Use 400 or heavier for small text, and `system-ui, sans-serif` as the fallback.

**Proposed, for the website:**

- Montserrat is a common typeface, so scale and weight must do the work. Pair one very large 800 headline with plain 400 text, and avoid many middle sizes.
- `display-xl` is for the hero only: `clamp(44px, 8vw, 96px)`. Scale `display` with `clamp(36px, 5vw, 56px)`.
- Write headings in sentence case. Uppercase belongs to the manual's print layouts and to short outlined tags.
- `code-md` is only for code, keys, and one-time codes.
- Serve the variable font from Yimall's own domain as WOFF2, limited to Latin characters, with `font-display: swap`. The repository has only TTF files today.

## Layout

**Observed.** Wide margins, left-aligned text in narrow columns, and one main idea per layout. Large shapes often run off the edge.

**Proposed.** Use the `spacing` tokens, based on multiples of 4px. Keep body text under about 70 characters per line. The manual defines no columns or breakpoints, so use these:

| Viewport | Columns | Side margin | Gutter |
| --- | --- | --- | --- |
| Below 640px | 4 | 16px | 16px |
| 640px to 1023px | 8 | 40px | 24px |
| 1024px and wider | 12, up to 1280px of content | 64px | 24px |

Separate page sections with `section` on wide screens and `xxl` on small ones. Align text to the left.

### Website: landing page and portfolio

**Decision (2026-12-30).** The website is the starting point for sales and also works as a portfolio.

**Decision (2026-12-30).** The signature idea is **the symbol as a window**, followed by services, selected work, products, and contact. In the hero, the three pieces of the symbol are very large and each one frames real work: a product screen, a video, a campaign. Everything else on the page stays quiet.

```text
Wide                                      Narrow
+--------------------------------------+  +------------------+
| logo          Servicios Trabajo  CTA |  | logo        menu |
|                                      |  | Headline         |
| Headline, 800          .---------.   |  | Lead text        |
| two or three lines  .-.| arch:   |   |  | [CTA]            |
|                     |b|| campaign|   |  |   .--------.     |
| Lead text           |a|[video]   |   |  | .-| arch   |     |
| [CTA]  See the work |se:       |_|   |  | |b|[video] |     |
|                     | software_____  |  | |ase______.      |
+--------------------------------------+  +------------------+
```

**Proposed.** What each section must do:

| Order | Section | What it must do |
| --- | --- | --- |
| 1 | Hero | Say what Yimall does for a client, and offer one main action |
| 2 | Services | Present the three lines, each with its piece of the symbol, what is delivered, and a link to related work |
| 3 | Selected work | Show three to five case studies, large, one per row |
| 4 | Products | Show the Yimall products with their own icon and color, and the line "de Yimall" |
| 5 | Contact | A short form with the same action name as the hero |

- **Case study page:** the problem, what Yimall did, the result, and the services involved. Lead with images or video at full width. Give each case one color taken from the work, used only on that page.
- **Real content only:** publish no invented clients, figures, or testimonials. If there is no client work to show yet, use Yimall's own products and label them as such.
- **Main action:** "Cuéntanos tu proyecto", with the same words in the navigation, hero, form, and confirmation.
- **Loading:** show the hero text and still images first, then load video. Hero video is muted, has no essential information, and can be paused.

## Elevation & Depth

**Observed.** Depth comes mainly from contrasting areas of color and from gradients between medium purple, deep purple, and near-black. Cards and color swatches have soft, diffuse shadows.

**Proposed.** Start with flat color. Use one soft shadow level, `0 4px 16px rgba(28, 8, 50, 0.12)`, for cards and floating layers. Keep gradients inside the purple family.

**Manual.** Shadows and effects are never applied to the logo. The only exception is the gradient described under [Logo](#logo).

## Shapes

**Manual.** Rounded ends express modernity and fluidity. The overall structure keeps a sense of order and stability.

Three shapes carry the identity:

- **Distinctive element:** a square with only the top-left and bottom-right corners rounded. In the SVG, the radius is about 30% of the side. CSS approximation: `border-radius: 30% 0 30% 0`. Use the SVG when it acts as a brand mark.
- **Arch (Observed):** a long band with a semicircular end and a thin rounded slot down the middle. Use it large and cropped, in any direction.
- **Pill (Observed):** used for buttons, outlined tags, and the arrow marker beside section titles.

**Proposed.** The `rounded` tokens cover interface corners: `full` for buttons and tags, `lg` for banners, `md` for cards, `sm` for chips.

## Motion & Micro-interaction

**Decision (2026-12-30).** The manual defines no motion, so Yimall sets its own. The principle is **convergence**: separate pieces travel in straight lines, arrive, and lock into place. They do not bounce, spin, or blur.

**Proposed.** Durations and details:

| Token | Use |
| --- | --- |
| `feedback` | Hover, press, and focus |
| `transition` | Menus, dialogs, and expanding content |
| `converge` | The symbol coming together |

- **Hero:** the three pieces converge once, on load. Do not repeat it on scroll, and do not add entrance animations to every section.
- **Logo in video:** pieces converge in 900ms, the wordmark appears, and the logo holds for at least one second. Use the solid logo in its final frame.
- **Titles and captions in video:** Montserrat 700, warm white on a deep purple box with `rounded.sm`, inside the central 80% of the frame. One key word may be in mango.
- Animate only position and opacity in interfaces.
- With `prefers-reduced-motion`, show the final state directly and do not play video automatically.

## Voice & Content Strategy

**Manual.** The manual has no voice section. Its brand attributes are modern, technological, accessible, and trustworthy.

**Observed.** Spanish copy, informal "tú", and short, direct sentences. Examples from the mockups:

- "Un solo lugar. Todo lo que buscas."
- "Más opciones, un solo destino."
- "Lo que quieres, directo a tu puerta."

**Decision.** These lines belong to the marketplace product. Do not use them for the company or its other software and SaaS products, where they only serve as a tone reference.

**Decision (2026-12-30).** Company voice:

- Speak to the client with "tú" and use plain verbs: construir, contar, vender.
- Say what is delivered before saying how good it is. "Desarrollamos tu app y producimos los videos que la venden" is better than "Soluciones digitales innovadoras".
- Avoid "soluciones integrales", "transformación digital", "360", and "ecosistema" in sales copy.
- Opening line for the hero: "Construimos tu producto. Contamos su historia. Te ayudamos a venderlo."

**Decision.** The official domain is `yimall.co`, and the official email is `hola@yimall.co`.

**Proposed.** Write "Yimall" in running text. The manual uses "YIMALL", which also works in titles.

## Components

The tokens above are normative for this file. All component values are **Proposed**, based on the mockups where noted.

- **Primary button:** deep purple pill with warm white text. The mockups use pills in banners. Hover changes to medium purple.
- **Accent button:** mango pill with deep purple text, for the single most important action on a screen.
- **Button on dark:** warm white pill with deep purple text, for purple backgrounds.
- **Banner:** medium purple panel with a short title and one action, as in the e-commerce mockup.
- **Card:** white, rounded, with an optional soft shadow.
- **Chip:** white by default and deep purple when selected, as in the category filters.
- **Outlined tag:** pill with a 1px deep purple border and a short label, such as "SOBRE NOSOTROS".
- **Status message:** status color for the text and icon on a light surface.
- **Hero:** deep purple area with a large cropped symbol in medium purple as decoration, and warm white text.
- **Input:** white with a 1px `outline` border and a visible label above. On error, use a 2px `error` border and a message that says how to fix it.
- **Link:** medium purple and underlined in running text.
- **Service panel:** no card. A piece of the symbol, a title, and a short list of what is delivered, on the page background.
- **Case study:** one large image or video with its title and one line below it. No shadow and no box.
- **Product tile:** product icon, name, one-line description, and "de Yimall". The accent color stays in the icon.
- **Account screens:** Yimall horizontal logo on warm white, then a single white card. No product colors. If the request comes from a product, name it in text.
- **App icon:** light symbol on a purple gradient, as in the mockups.
- **Icons:** thin line icons with rounded ends. No official icon set exists.
- **Focus (Proposed):** a 2px outline with a 2px offset, deep purple on light backgrounds and warm white on purple.

## Do's and Don'ts

**Manual, for the logo**

- Do keep the original proportions.
- Do use the official colors.
- Do respect the clear space.
- Do use backgrounds that guarantee contrast.
- Don't distort or stretch it.
- Don't change its colors.
- Don't apply shadows or effects, except the gradient allowed by Decision.
- Don't place it on backgrounds that hurt legibility.
- Don't alter the composition of the symbol or the typography.

**Proposed, for interfaces**

- Do let warm white and deep purple cover most of the layout, with medium purple in support.
- Do keep text contrast at 4.5:1 or higher.
- Don't put text or a logo in one purple on top of the other.
- Do use mango on one element per screen.
- Don't write in mango on light backgrounds, and don't color the logo with it.
- Don't add other accent colors to Yimall. Products have one each. Status colors are only for status messages.
- Don't fill a layout with brand shapes. One large one is usually enough.
- Don't use the manual's blurred black shapes or blurred numerals in digital pieces. They reduce legibility and are not part of the symbol.
- Don't use shopping bags, boxes, carts, or marketplace screens to present the company.

## Brand Decisions

Made by the brand owner on 2026-12-30:

| Topic | Decision |
| --- | --- |
| Positioning | Yimall is a technology suite of digital services and products. Services: custom software, content creation including video, and marketing. This replaces the positioning of 2026-12-02. |
| Products | Each has its own branding and stays fully linked to Yimall. |
| Concept | "Mall" means one place with many specialists. |
| Services in the symbol | Base: software. Center block: content and video. Arch: marketing. |
| Accent color | Mango `#FFB23E`: one element per screen, as a fill, and never on the official logo. |
| Interface colors | Three purple tints and four status colors, with the values in [Colors](#colors). |
| Small sizes | The symbol from 24px tall, and the distinctive element below that. Replaces the 64px rule of 2026-12-02. |
| Motion | Convergence: the three pieces arrive in straight lines and lock into place, without bouncing. |
| Link to Yimall | The line "de Yimall", the Yimall account, and an icon built on the distinctive-element shape. |
| Marketplace | It gets its own name and brand when its development starts. Publish nothing with its current material until then. |
| Email | `hola@yimall.co`. |
| Voice | "Tú", plain verbs, and concrete deliverables. Opening line: "Construimos tu producto. Contamos su historia. Te ayudamos a venderlo." |
| Website hero | The symbol as a window onto real work. |
| Website | A landing page that is the starting point for sales and also a portfolio. |

Made by the brand owner on 2026-12-02:

| Topic | Decision |
| --- | --- |
| Marketplace | It is one of Yimall's products, and its copy is used only there. |
| Logo gradient | Allowed within the purple range. |
| Domain | `yimall.co`. |
| Brand manual | The PDF in this repository is the final version. |

## Pending Work

Needs production:

- **Hero material:** at least three strong pieces, one each for software, video, and marketing.
- **Logo files:** export every SVG and PNG cropped to the artwork, redraw `isotype-black.svg` and `isotype-white.svg` as vectors, straighten the edges of the symbol against its grid, and produce the gradient versions.
- **Web files:** favicon, app icons, social sharing image, and Montserrat in WOFF2.
- **Animated logo:** the convergence sequence, for video and for the website.
- **Mockups:** replace the shopping bags, delivery boxes, and marketplace screens with software, video, and campaign pieces. Keep the current ones for the marketplace. Replace `yimall.com` and `yimall.com.co` with `yimall.co`, and `contacto@yimall.com` with `hola@yimall.co`.
- **Manual, next edition:** rewrite "Concepto de marca" and "Experiencia de marca", add every decision listed above, and fix the title typo "CONTRUCCIÓN".
