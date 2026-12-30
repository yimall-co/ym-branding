# Yimall Branding

Yimall is a technology suite of digital services and products. It offers custom software, content and video, and marketing, and it owns products with their own brands that always remain linked to Yimall. This repository holds its brand assets and documentation.

## Start here

| I need to... | Go to |
| --- | --- |
| Apply the brand in a product, website, or AI-generated interface | [`DESIGN.md`](DESIGN.md) |
| Share the brand rules with a client or supplier | [Brand manual (PDF, in Spanish)](manual/yimall-essential-brand-manual.pdf) |
| Download a logo | [`primary-logo/`](primary-logo/), [`logo-versions/`](logo-versions/), or [`isotype/`](isotype/) |

`DESIGN.md` is the main reference, and the brand manual follows it. If they differ, `DESIGN.md` wins. It also lists the pending work.

Official domain: `yimall.co`. Official email: `hola@yimall.co`

## Contents

| Path | Description |
| --- | --- |
| [`DESIGN.md`](DESIGN.md) | Design system: tokens and usage rules for people and AI agents |
| [`manual/`](manual/) | Essential brand manual, second edition, and its editable [source](manual/source/) |
| [`primary-logo/`](primary-logo/) | Primary (vertical) logo |
| [`logo-versions/`](logo-versions/) | Horizontal logo version |
| [`isotype/`](isotype/) | Symbol (`isotype-*`) and distinctive element (`element-*`) |
| [`colors/`](colors/) | Color palette with HEX, RGB, and CMYK values |
| [`typography/`](typography/) | Montserrat font family |
| [`mockups/`](mockups/) | Brand application mockups. The ones in `marketplace/` are only for that product, and must not be published until it has its own name |

## Brand at a glance

| Color | Hex | Role |
| --- | --- | --- |
| Deep purple | `#1C0832` | Primary |
| Medium purple | `#402D63` | Support and hierarchy |
| Warm white | `#F5F1EB` | Clarity and balance |
| Mango | `#FFB23E` | Accent, one element per screen |

The typeface is **Montserrat**. The "mall" wordmark is a custom drawing, so always use the logo files instead of typing it.

## Choosing a logo file

Logo and isotype folders provide `png/` and `svg/` files, each with a `negative/` subfolder for the black and white variants.

| Background | Use |
| --- | --- |
| Light | `*-purple` or `*-light-purple` |
| Purple | `*-warm-white` or `negative/*-white` |
| One-color printing | `negative/*-black` or `negative/*-white` |

- Prefer SVG. Use PNG where SVG is not supported.
- `light-purple` in file names is the color the manual calls "Morado medio" (medium purple).
- Files have no margin around the artwork, so add the clear space in your layout.
- Below 24px tall, use the distinctive element (`element-*`) instead of the symbol.
- Keep the original proportions and colors, and never add shadows. Gradients are allowed only as described in `DESIGN.md`. See [`DESIGN.md`](DESIGN.md#logo) for minimum sizes and clear space.

## Repository conventions

- Name asset files and folders in English, using `kebab-case`: `logo-horizontal-warm-white.svg`. `README.md`, `DESIGN.md`, and `CLAUDE.md` keep their standard names.
- Every change requires human review and approval before it is committed.

## Licenses

Montserrat is distributed under the [SIL Open Font License](typography/montserrat/ofl.txt). No license is defined yet for the Yimall brand assets.
