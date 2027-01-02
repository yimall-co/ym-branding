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
    lineHeight: 1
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
  section-md: 96px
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
  expand:
    duration: 400ms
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
  button-solid:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: "{spacing.md}"
  button-solid-hover:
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
  button-soft:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: "{spacing.md}"
  button-quiet:
    textColor: "{colors.on-surface}"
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
    height: 48px
  link:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
    typography: "{typography.body-md}"
  service-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.lead}"
    rounded: "{rounded.lg}"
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
- **Manual**: taken from the first edition of the brand manual (2026) or the [color sheet](colors/yimall-colors.png). Binding.
- **Observed**: seen in the manual's layouts or the [mockups](mockups/), but not written as a rule.
- **Proposed**: added here so the system can be used in interfaces. Open to change. On 2026-12-31 the brand owner reviewed every proposed rule, so none is open today.

If rules conflict, a Decision wins over the Manual, and the Manual wins over everything else. Between two Decisions, the newer one wins.

**Decision (2026-12-30).** This file is the main reference for the brand. The [brand manual, second edition](manual/yimall-essential-brand-manual.pdf) presents these rules in Spanish for clients and suppliers. If the two differ, this file wins and the manual must be corrected from its [source](manual/source/).

The evidence behind the 2026-12-30 changes is in the [brand audit](../../audit/AUDIT-002-marca-y-sistema-visual.md) (in Spanish, in the main Yimall repository).

## Overview

**Decision (2026-12-30).** Yimall is a technology suite of digital services and products. It sells services under its own name and owns products that have their own brands but remain fully linked to Yimall. The marketplace described in the first edition of the manual is one of those products.

**Decision (2026-12-30).** Read "mall" as the idea behind the company: one place, many specialists. This keeps the manual's concept of convergence and only changes what converges, from stores to disciplines and products.

The website has two audiences: companies that want to hire Yimall, and people who arrive from one of its products. Its first job is to start a sales conversation. Its second is to show the work.

**Manual.** The symbol comes from convergence and grouping. Its enclosing, modular form conveys structure, connection, and unity. The brand is made to live in digital environments and should feel modern, technological, accessible, and trustworthy.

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
| Warm white or white | `*-purple`, `*-light-purple`, `*-purple-gradient` |
| Deep or medium purple | `*-warm-white`, `*-warm-white-gradient`, `negative/*-white` |
| One-color printing | `negative/*-black`, `negative/*-white` |

- **Small sizes (Decision, 2026-12-30):** use the symbol from 24px tall, including navigation bars and app icons. Below that, use the distinctive element, as in a 16px favicon. This replaces the manual's 64px minimum.
- **Website navigation (Decision, 2026-12-31):** the website uses the distinctive element at 36px as its mark in the navigation. The full logo appears in the intro and the footer. This is an exception to the rule above, for the website only.
- **Gradient (Decision):** the logo may use a gradient within the purple range. This replaces the manual's ban on effects for gradients only. Shadows and other effects are still forbidden.
- **Gradient details (Decision, 2026-12-31):** both gradients run diagonally, from the top left to the bottom right of the whole mark. Use solid colors for small sizes and one-color printing.
  - On light backgrounds, `*-purple-gradient` goes from medium purple to deep purple.
  - On purple backgrounds, `*-warm-white-gradient` goes from warm white to `#C4B5E0`. Its lowest contrast is 6.22:1, on medium purple. This is the only use of an interface tint in the logo.
- **Files have no margin:** every SVG and PNG is cropped to the artwork, so the size set in CSS is the size of the logo. Add the clear space in the layout.
- **First contact (Decision, 2026-12-31):** the symbol alone is not easily read as "Yi". Wherever someone may not know the brand, write "Yimall" as text near the logo, and always set the accessible name to "Yimall". On account screens, the page title and the address already do this. On the website, the headline or the lead text of the hero does it.

Prefer SVG. All color versions of a logo share the same geometry. PNG files measure 2160px on their longest side.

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

**Decision (2026-12-31).** Warm white and deep purple cover most of the layout, with medium purple in support. The `surface` and `on-*` tokens assign the palette to interface roles. `surface-raised` is white, as on the cards in the [marketplace mockups](mockups/marketplace/).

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

- **Use it sparingly (Decision, 2026-12-31):** one accent element visible at a time, usually the main action. While the mango button of the hero is in view, the one in the navigation is warm white; it turns mango when the hero button leaves the screen.
- **Use it as a fill** with deep purple text. Never write in mango on a light background.
- **Keep the logo intact:** the official logo stays in its approved colors. Only illustrations and animation may light up the center block of the symbol in mango.

**Decision (2026-12-31).** The gradient mesh uses only the purple family and adds depth without adding colors to the brand:

| Version | Colors | Text on it |
| --- | --- | --- |
| **Dark**, the main one | `#1C0832`, `#402D63`, and `#6F56A0` | Warm white: 5.31:1 at the lightest point |
| **Light** | `#F5F1EB`, `#FFFFFF`, and `#DDD4EC` | Deep purple: 13.01:1 at the darkest point |

- **Amount:** only one leading mesh surface visible per screen.
- **Secondary text:** do not use `#C4B5E0` on the dark version, because it drops to 3.14:1 on the light areas. Use warm white at a smaller size or lighter weight.
- **Tints:** this extends the use of `#6F56A0` and `#DDD4EC`, approved above for borders, to the mesh.

**Decision (2026-12-31).** The website has a light and a dark theme. It follows the system until the person picks one.

| Role | Light | Dark |
| --- | --- | --- |
| Page | Warm white | Deep purple |
| Text | Deep purple | Warm white |
| Mesh (hero, contact) | Light version | Dark version |
| Logo and distinctive element | `*-purple` | `*-warm-white` |

Brand cells keep their purples in both themes, mango stays a fill, and forms stay on a white card so that status colors remain on a light surface.

**Decision (2026-12-31).** Cells and cursor light:

| Element | Color |
| --- | --- |
| Leading cell | Dark mesh or deep purple |
| Other cells | White with the soft shadow, or medium purple |
| Light that follows the cursor | `#C4B5E0` on purple and `#DDD4EC` on light surfaces. Never mango. Text keeps 4.5:1 with the light behind it |

**Decision (2026-12-30).** Status colors, for interfaces only. Never use them in the logo or as brand accents:

| Status | Token | Hex | On warm white | On white |
| --- | --- | --- | --- | --- |
| Success | `success` | `#1B6B3A` | 5.81:1 | 6.54:1 |
| Warning | `warning` | `#8A4B00` | 6.04:1 | 6.80:1 |
| Error | `error` | `#B3261E` | 5.80:1 | 6.53:1 |
| Info | `info` | `#1F5FA8` | 5.72:1 | 6.44:1 |

They are meant for light backgrounds. On purple, put the message on a light surface. Always pair the color with an icon or text.

The orange stars, red hearts, and indigo prices in the marketplace mockups are not brand colors.

## Typography

**Manual.** Montserrat is the typeface for text, interfaces, communications, and digital pieces. It is modern, geometric, and highly legible. Fonts are in [`typography/montserrat/`](typography/montserrat/). Qurova was only the starting point for the wordmark, so do not use it for text.

**Observed.**

- Section titles are uppercase, medium weight, with tight line spacing.
- Body text is light or regular, with key phrases in a heavier weight.
- Captions and some supporting text are italic.
- The name "YIMALL" appears in a very heavy weight when used as a title.

**Decision (2026-12-31).** The manual sets no sizes, so interfaces use the type scale above. Use 400 or heavier for small text, and `system-ui, sans-serif` as the fallback.

**Decision (2026-12-31), for the website:**

- Montserrat is a common typeface, so scale and weight must do the work. Pair one very large 800 headline with plain 400 text, and avoid many middle sizes.
- `display-xl` is for the hero only: `clamp(44px, 8vw, 96px)`. Scale `display` with `clamp(36px, 5vw, 56px)`.
- `display-xl` has a line height of 1, so descenders do not touch lowercase accents. Break lines so that an accented capital never falls under a descender.
- Write headings in sentence case. Uppercase belongs to the manual's print layouts and to short outlined tags.
- `code-md` is only for code, keys, and one-time codes.
- Serve the variable font from Yimall's own domain as WOFF2, limited to Latin characters, with `font-display: swap`. The files are in [`typography/montserrat/web/`](typography/montserrat/web/), and the [web package](web/) explains how to load them.

## Layout

**Observed.** Wide margins, left-aligned text in narrow columns, and one main idea per layout. Large shapes often run off the edge.

**Decision (2026-12-31).** Use the `spacing` tokens, based on multiples of 4px. Keep body text under about 70 characters per line. The manual defines no columns or breakpoints, so use these:

| Viewport | Columns | Side margin | Gutter |
| --- | --- | --- | --- |
| Below 640px | 4 | 16px | 16px |
| 640px to 1023px | 8 | 40px | 24px |
| 1024px and wider | 12, up to 1280px of content | 64px | 24px |

Separate page sections with `xxl` on phones, `section-md` on tablets, and `section` on wide screens. Align text to the left.

### Website: landing page and portfolio

**Decision (2026-12-30).** The website is the starting point for sales and also works as a portfolio.

**Decision (2026-12-31).** The signature idea is **the symbol as a window**, followed by services, selected work, products, and contact. In the hero, the three pieces of the symbol are very large and each one frames real work: a product screen, a video, a campaign.

**The rest of the page is dynamic and interactive, and the hero remains its most intense moment.** Each section has a single leading moment that helps people understand or explore its content. Long texts, the contact form, and legal pages stay quiet.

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

**Decision (2026-12-31).** What each section must do:

| Order | Section | What it must do |
| --- | --- | --- |
| 1 | Hero | Say what Yimall does for a client, and offer one main action |
| 2 | Services | Present the three lines in a [Bento Grid](#bento-grid), each with its piece of the symbol, what is delivered, and a demonstration |
| 3 | Selected work | Show up to five case studies, starting with the first one published, large, one per row |
| 4 | Products | Show the Yimall products in a [Bento Grid](#bento-grid), with their own icon and color, and the line "de Yimall" |
| 5 | Contact | A form with one question per step and the same action name as the hero |

- **Empty sections:** selected work and products stay hidden, along with their links, until they have real content.
- **Case study page:** the problem, what Yimall did, the result, and the services involved. Lead with images or video at full width. Give each case one color taken from the work, used only on that page.
- **Real content only:** publish no invented clients, figures, or testimonials. If there is no client work to show yet, use Yimall's own products and label them as such.
- **Main action:** "Cuéntanos tu proyecto", with the same words in the navigation, hero, form, and confirmation. In English, "Tell us about your project".
- **Loading:** show the hero text and still images first, then load video. Hero video is muted, has no essential information, and can be paused.

### Bento Grid

**Decision (2026-12-31).** Services and products are presented in a **Bento Grid**: cells of different sizes that fit into one grid, like the pieces of the symbol. The size of each cell shows its importance.

| Topic | Rule |
| --- | --- |
| Size | Three to six cells per grid, on the 12, 8, or 4 columns defined above |
| Leading cell | Only one per grid, covering about half of its area. In services, it is software |
| Shape | `rounded.lg` corners. The leading cell takes the shape of the distinctive element: only the top-left and bottom-right corners are rounded, at 64px (40px on phones) |
| Material | The leading cell may use mesh, video, or glass. The others are flat, unless they show an image or a video |
| Content | One idea per cell: a title, one line, and a demonstration. No filler cells |
| Phones | One column, with the leading cell first and no horizontal carousels |

**Decision (2026-12-31).** Interaction:

- **One action per cell:** it opens or it leads to another page, never both. Service cells lead to the page of their service.
- **Opening:** the cell grows inside the grid with `expand`. It closes with a visible button or with Escape.
- **Nothing essential is hidden:** what is delivered can be read without opening the cell or hovering over it.
- **Keyboard:** every interactive cell works with the keyboard and shows its focus.

With one or two products, use large tiles instead; the Bento Grid starts at three.

Selected work stays outside the Bento Grid: large, one case per row.

## Elevation & Depth

**Observed.** Depth comes mainly from contrasting areas of color and from gradients between medium purple, deep purple, and near-black. Cards and color swatches have soft, diffuse shadows.

**Decision (2026-12-31).** Depth is built with four materials: **flat color, mesh, grain, and glass**. Flat color is the base and carries reading. The other three are used where they help separate layers or highlight the leading moment of a section.

| Material | Where to use it | Limit |
| --- | --- | --- |
| **Flat color** | Long texts, forms, legal pages, and most cells | The default |
| **Mesh** | Hero, contact, and the leading moment of a section | Purple family only; see [Colors](#colors) |
| **Grain** | Over mesh and large purple surfaces | Static, at up to 10% opacity. Never over text, the logo, photos, or video |
| **Glass** | Navigation, panels, and featured cells with mesh, an image, or video behind them | Cells never use it over flat color. The navigation and panels may, because content passes behind them. Never over other glass |
| **Liquid glass** | Refraction at the edge of the glass, only in the navigation and the leading cell | Optional enhancement: the design must look complete without it |

**Decision (2026-12-31).** Glass rules:

- **Amount:** up to three glass surfaces visible at once on wide screens, and two on phones.
- **Blur:** up to 20px, never animated.
- **Navigation:** it turns opaque while it crosses a glass cell, so glass is never stacked on glass.
- **Contrast:** 4.5:1 or higher for text, measured over the least favorable background.
- **Opaque version:** required when the person asks for less transparency or more contrast, or when the browser does not support the effect.

**Decision (2026-12-31).** Use one soft shadow level, `0 4px 16px rgba(28, 8, 50, 0.12)`, for cards and floating layers. Glass adds a light 1px border and an inner highlight at the top, which give it volume without more shadows.

**Manual.** Shadows and effects are never applied to the logo. The only exception is the gradient described under [Logo](#logo).

## Shapes

**Manual.** Rounded ends express modernity and fluidity. The overall structure keeps a sense of order and stability.

Three shapes carry the identity:

- **Distinctive element:** a square with only the top-left and bottom-right corners rounded. In the SVG, the radius is about 30% of the side. CSS approximation: `border-radius: 30% 0 30% 0`. Use the SVG when it acts as a brand mark.
- **Arch (Observed):** a long band with a semicircular end and a thin rounded slot down the middle. Use it large and cropped, in any direction.
- **Pill (Observed):** used for buttons, outlined tags, and the arrow marker beside section titles.

**Decision (2026-12-31).** The `rounded` tokens cover interface corners: `full` for buttons and tags, `lg` for banners and Bento Grid cells, `md` for cards, `sm` for chips and inputs.

## Motion & Micro-interaction

**Decision (2026-12-31).** The manual defines no motion, so Yimall sets its own. The principle is **convergence**: separate pieces travel in straight lines, arrive, and lock into place. They do not bounce, spin, or blur. **The interface also responds to the person: it follows the cursor, the finger, or the scroll, and settles without bouncing.**

**Decision (2026-12-31).** Durations and details:

| Token | Use |
| --- | --- |
| `feedback` | Hover, press, and focus |
| `transition` | Menus, dialogs, and small expanding content |
| `expand` | Grid cells that open |
| `converge` | The symbol coming together |

- **Hero:** the three pieces converge once, on load. Do not repeat it on scroll.
- **Scroll entrances:** only for the leading moment of each section, once, with pieces that arrive and lock into place. Text never waits for the animation.
- **Cursor:** a soft light follows the cursor inside a cell, or the cell's content shifts by up to 8px. No 3D tilt. On touch screens, the cell responds when touched.
- **Logo in video:** pieces converge in 900ms, the wordmark appears, and the logo holds for at least one second. Use the solid logo in its final frame.
- **Titles and captions in video:** Montserrat 700, warm white on a deep purple box with `rounded.sm`, inside the central 80% of the frame. One key word may be in mango.
- **What to animate:** position, opacity, scale between 0.97 and 1.03, and clipping (`clip-path`) to expand content. Never animate blur.
- **Continuous motion:** only the gradient mesh background. It moves slowly, can be paused, and stops when off screen.
- **Reduced motion:** with `prefers-reduced-motion`, show the final state directly, do not play video automatically, and turn off cursor tracking and mesh motion.

## Voice & Content Strategy

**Manual.** The manual has no voice section. Its brand attributes are modern, technological, accessible, and trustworthy.

**Observed.** Spanish copy, informal "tú", and short, direct sentences. Examples from the first mockups:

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

**Decision (2026-12-31).** Write "Yimall" in running text. The manual uses "YIMALL", which also works in titles.

## Components

The tokens above are normative for this file. **Decision (2026-12-31).** The component rules below are approved. They are based on the mockups where noted.

- **Accent button:** mango pill with deep purple text, for the single most important action on a screen.
- **Solid button:** deep purple pill with warm white text, to move forward in a flow. Hover changes to medium purple.
- **Button on dark:** warm white pill with deep purple text, for purple backgrounds.
- **Soft button:** secondary action. A soft pill with its icon inside the distinctive-element shape: translucent warm white on purple, and warm white on white surfaces.
- **Quiet button:** text with an icon and no background, for actions such as going back.
- **Touch size:** buttons and inputs are 48px tall. Any other action outside a paragraph is at least 44px tall.
- **Banner:** medium purple panel with a short title and one action, as in the marketplace mockups.
- **Card:** white, rounded, with an optional soft shadow.
- **Chip:** white by default and deep purple when selected, as in the category filters.
- **Outlined tag:** pill with a 1px deep purple border and a short label, such as "SOBRE NOSOTROS".
- **Status message:** status color for the text and icon on a light surface.
- **Hero:** the three pieces of the symbol frame real work over a dark mesh with grain, with warm white text.
- **Input:** white with a 1px `outline` border and a visible label above. On error, use a 2px `error` border and a message that says how to fix it.
- **Link:** medium purple, underlined only inside a paragraph.
- **Service panel (Decision, 2026-12-31):** a Bento Grid cell with a piece of the symbol, a title, a short list of what is delivered, and a demonstration.
- **Case study (Decision, 2026-12-31):** one large image or video with its title and one line below it. No shadow and no box.
- **Product tile (Decision, 2026-12-31):** a Bento Grid cell with the product icon, name, one-line description, and "de Yimall". The accent color stays in the icon.
- **Account screens:** Yimall horizontal logo on warm white, then a single white card. No product colors. If the request comes from a product, name it in text.
- **App icon:** warm white symbol on a gradient from medium to deep purple. The icons, favicon, and social sharing image are in the [web package](web/).
- **Icons:** Lucide, with a 2px line and rounded ends. Icons never replace the pieces of the symbol.
- **Focus:** a 2px outline with a 2px offset, deep purple on light backgrounds and warm white on purple. Over glass, images, or video, use a double outline, one light and one dark.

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

**Decision (2026-12-31), for interfaces**

- Do let warm white and deep purple cover most of the layout, with medium purple in support.
- Do keep text contrast at 4.5:1 or higher.
- Don't put text or a logo in one purple on top of the other.
- Do use mango on one visible element at a time.
- Don't use glass in cells over flat color, and never put it over other glass.
- Don't tilt, bounce, or spin interface elements, and don't animate blur.
- Don't hide essential information behind hover or a closed cell.
- Don't write in mango on light backgrounds, and don't color the logo with it.
- Don't add other accent colors to Yimall. Products have one each. Status colors are only for status messages.
- Don't fill a layout with brand shapes. One large one is usually enough.
- Don't use the blurred black shapes or blurred numerals of the manual's first edition. They reduce legibility and are not part of the symbol.
- Don't use shopping bags, boxes, carts, or marketplace screens to present the company.

## Brand Decisions

Made by the brand owner on 2026-12-31:

| Topic | Decision |
| --- | --- |
| Themes | The website has a light and a dark theme for every section, following the system by default. See [Colors](#colors). |
| Page intensity | The page is dynamic and interactive, with one leading moment per section, and the hero is the most intense. Replaces "everything else on the page stays quiet" of 2026-12-30. |
| Motion | Convergence stays, and the interface also responds to the cursor, the finger, and the scroll, without bouncing. Extends the decision of 2026-12-30. |
| Materials | Flat color, mesh, grain, and glass, with the limits in [Elevation & Depth](#elevation--depth). |
| Bento Grid | Services and products, with one leading cell per grid, starting at three cells. Selected work stays outside. |
| Layout and sections | Columns, margins, section spacing, and the job of each website section approved. Sections without real content stay hidden. |
| Gradient mesh | Purple family only, in a dark and a light version. |
| Logo and typography | Gradient details, type scale, and website type rules approved. The website navigation uses the distinctive element at 36px, as an exception to the small-size rule of 2026-12-30. |
| Components | Component rules, five button levels, touch sizes, Lucide icons, and focus styles approved. The hero frames real work and is no longer decorative. |
| Mango | One accent element visible at a time. Clarifies the decision of 2026-12-30. |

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
| Main reference | This file. The brand manual follows it. Replaces the decision of 2026-12-02 that made the first PDF final. |
| Voice | "Tú", plain verbs, and concrete deliverables. Opening line: "Construimos tu producto. Contamos su historia. Te ayudamos a venderlo." |
| Website hero | The symbol as a window onto real work. |
| Website | A landing page that is the starting point for sales and also a portfolio. |

Made by the brand owner on 2026-12-02:

| Topic | Decision |
| --- | --- |
| Marketplace | It is one of Yimall's products, and its copy is used only there. |
| Logo gradient | Allowed within the purple range. |
| Domain | `yimall.co`. |

## Pending Work

Needs production:

- **Hero material:** at least three strong pieces, one each for software, video, and marketing.
- **Logo files:** straighten the edges of the symbol against its grid. Afterwards, export again the logos, the web package, the manual, and the mockups.
- **Animated logo:** the convergence sequence, for video and for the website.
- **Mango in print:** test and define its CMYK values, then add them here, to the color sheet, and to the manual.
- **Phone mockup:** `mockups/home-phone-2.jpg` is a retouched photo with no source. It still shows the symbol in the navigation, a flat hero, and earlier copy. Replace its screens to match the current rules.
- **Real content for mockups:** the website, video, and campaign pieces are samples made from the brand itself. Replace them with real work as it becomes available.
