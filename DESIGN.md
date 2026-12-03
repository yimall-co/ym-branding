---
version: alpha
name: Yimall
description: Visual identity for Yimall, a software factory and SaaS company. Deep purple, warm white, Montserrat, and rounded modular shapes.
omitted:
  - section: Motion & Micro-interaction
    reason: The brand manual defines no motion guidance.
colors:
  primary: "#1C0832"
  secondary: "#402D63"
  neutral: "#F5F1EB"
  surface: "#F5F1EB"
  surface-raised: "#FFFFFF"
  on-primary: "#F5F1EB"
  on-secondary: "#F5F1EB"
  on-surface: "#1C0832"
  on-surface-muted: "#402D63"
  success: "#1B6B3A"
  warning: "#8A4B00"
  error: "#B3261E"
  info: "#1F5FA8"
  mono-black: "#000000"
  mono-white: "#FFFFFF"
typography:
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
  logo-mono:
    backgroundColor: "{colors.mono-white}"
    textColor: "{colors.mono-black}"
---

# Yimall Design System

Where each rule comes from:

- **Decision**: made by the brand owner on 2026-12-02. Binding, and listed under [Brand Decisions](#brand-decisions).
- **Manual**: stated in the [2026 brand manual](brand-manual/yimall-essential-brand-manual.pdf) or [color sheet](colors/yimall-colors.png). Binding.
- **Observed**: seen in the manual's layouts or the [mockups](mockups/), but not written as a rule.
- **Proposed**: added here so the system can be used in interfaces. Open to change.

If rules conflict, a Decision wins over the Manual, and the Manual wins over everything else.

## Overview

**Decision.** Yimall is a technology company that works as a software factory and SaaS provider. The marketplace described in the manual is one of its products.

**Manual.** The symbol comes from convergence and grouping: many businesses in one digital space. Its enclosing, modular form conveys structure, connection, and unity. The inner blocks stand for the stores, products, and services inside the ecosystem. The brand is made to live in digital environments and should feel modern, technological, accessible, and trustworthy.

**Observed.** Layouts use large calm areas of warm white or deep purple, a few oversized shapes cropped from the symbol, and small, well-spaced text.

The visual rules apply to the company and to all its products. The marketplace copy applies only to the marketplace.

## Logo

**Manual.** The symbol reads "Yi" and the wordmark completes it with "mall". The wordmark is a customized drawing based on Qurova, so always use the supplied files and never typeset it.

| Version | Use | Minimum, digital | Minimum, print | Files |
| --- | --- | --- | --- | --- |
| Vertical | Primary logo | 140px wide | 30 mm wide | [`primary-logo/`](primary-logo/) |
| Horizontal | Alternative lockup | 180px wide | 40 mm wide | [`logo-versions/`](logo-versions/) |
| Symbol | Icon | 64px wide | 15 mm wide | [`isotype/`](isotype/) (`isotype-*`) |
| Distinctive element | Secondary identifier when the full logo is not needed, and the mark below 64px | 16px wide (Decision) | Not defined | [`isotype/`](isotype/) (`element-*`) |

- **Clear space (Manual):** the margin is set by the base module, the distinctive element. Nothing may enter it. The diagram shows one module on each side, at the size it has inside the symbol.
- **Construction (Manual):** the symbol is built on a modular grid with rounded ends. Do not redraw it.

| Background | Logo files |
| --- | --- |
| Warm white or white | `*-purple`, `*-light-purple` |
| Deep or medium purple | `*-warm-white`, `negative/*-white` |
| One-color printing | `negative/*-black`, `negative/*-white` |

- **Small sizes (Decision):** below 64px, use the distinctive element instead of the symbol. This covers favicons and navigation bars.
- **Gradient (Decision):** the logo may use a gradient within the purple range. This replaces the manual's ban on effects for gradients only. Shadows and other effects are still forbidden.
- **Gradient details (Proposed):** on light backgrounds, go from medium purple to deep purple. On purple backgrounds, start from warm white and keep every part of the mark at 3:1 or higher against the background. Use solid colors for small sizes and one-color printing. No official gradient files exist yet.

Prefer SVG. The exceptions are `isotype-black.svg` and `isotype-white.svg`, which contain embedded bitmaps. For a vector symbol, use `isotype-purple.svg` or `isotype-warm-white.svg`.

## Colors

**Manual.** The palette has three colors:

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

**Proposed.** Status colors, for interfaces only. Never use them in the logo or as brand accents:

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

**Proposed.** The manual sets no sizes, so the type scale above is a starting point for interfaces. Use 400 or heavier for small text, and `sans-serif` as the fallback.

## Layout

**Observed.** Wide margins, left-aligned text in narrow columns, and one main idea per layout. Large shapes often run off the edge.

**Proposed.** Use the `spacing` tokens, based on multiples of 4px. Keep body text under about 70 characters per line. The manual defines no columns or breakpoints.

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

## Voice & Content Strategy

**Manual.** The manual has no voice section. Its brand attributes are modern, technological, accessible, and trustworthy.

**Observed.** Spanish copy, informal "tú", and short, direct sentences. Examples from the mockups:

- "Un solo lugar. Todo lo que buscas."
- "Más opciones, un solo destino."
- "Lo que quieres, directo a tu puerta."

**Decision.** These lines belong to the marketplace product. Do not use them for the company or its other software and SaaS products, where they only serve as a tone reference.

**Decision.** The official domain is `yimall.co`.

**Proposed.** Write "Yimall" in running text. The manual uses "YIMALL", which also works in titles.

## Components

The tokens above are normative for this file. All component values are **Proposed**, based on the mockups where noted.

- **Primary button:** deep purple pill with warm white text. The mockups use pills in banners. Hover changes to medium purple.
- **Button on dark:** warm white pill with deep purple text, for purple backgrounds.
- **Banner:** medium purple panel with a short title and one action, as in the e-commerce mockup.
- **Card:** white, rounded, with an optional soft shadow.
- **Chip:** white by default and deep purple when selected, as in the category filters.
- **Outlined tag:** pill with a 1px deep purple border and a short label, such as "SOBRE NOSOTROS".
- **Status message:** status color for the text and icon on a light surface.
- **Hero:** deep purple area with a large cropped symbol in medium purple as decoration, and warm white text.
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
- Don't add accent colors. Status colors are only for status messages.
- Don't fill a layout with brand shapes. One large one is usually enough.

## Brand Decisions

Made by the brand owner on 2026-12-02:

| Topic | Decision |
| --- | --- |
| Positioning | Yimall is the software and SaaS company. The marketplace is one of its products, and its copy is used only there. |
| Logo gradient | Allowed within the purple range. |
| Status colors | Added for interfaces. The values are Proposed until approved. |
| Domain | `yimall.co`. |
| Below 64px | Use the distinctive element. |
| Brand manual | The PDF in this repository is the final version. |

## Pending Work

- **Manual, next edition:** include the gradient rule and the company positioning, and fix the title typo "CONTRUCCIÓN".
- **Mockups:** replace `yimall.com` on the business card and `yimall.com.co` on the stationery with `yimall.co`. The mockups also show `contacto@yimall.com`, so confirm the official email address.
- **Logo files:** produce official gradient versions.
- **Status colors:** approve or adjust the proposed values.
