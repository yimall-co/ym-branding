# Web package

Files ready to copy into any Yimall website or application. The usage rules are in [`DESIGN.md`](../DESIGN.md).

| File | Use |
| --- | --- |
| `favicon.svg` | Browser tab. Deep purple on light themes and warm white on dark ones |
| `favicon.ico` | Browser tab where SVG is not supported: 16, 32, and 48px |
| `apple-touch-icon.png` | iPhone and iPad home screen, 180px. The system rounds the corners |
| `icon-192.png`, `icon-512.png` | Android and installed web apps |
| `icon-maskable-512.png` | Android, when the system crops the icon to its own shape |
| `app-icon-1024.png` | App stores. No transparency, square corners |
| `app-icon.svg` | Editable source of the app icon |
| `social-image.png` | Preview when a link is shared, 1200 x 630. [Source](../manual/source/social-image.html) |
| `site.webmanifest` | Name, colors, and icons for installed web apps |

The favicon uses the distinctive element because the full symbol is not legible below 24px. The app icons use the symbol.

These files are for Yimall and its internal platforms. Each product has its own icon.

## Install

Copy the files to the root of the site, and add this to the `<head>`. Social networks need the full address of the image.

```html
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#1C0832">

<meta property="og:image" content="https://yimall.co/social-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Yimall. Construimos tu producto. Contamos su historia. Te ayudamos a venderlo.">
<meta name="twitter:card" content="summary_large_image">
```

## Font

[`typography/montserrat/web/`](../typography/montserrat/web/) has Montserrat in WOFF2 with Latin characters only. Each file covers every weight from 100 to 900. Load the italic only if the page uses it, and keep [`ofl.txt`](../typography/montserrat/ofl.txt) with the fonts.

```css
@font-face {
  font-family: Montserrat;
  src: url("/fonts/montserrat-latin-wght.woff2") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: Montserrat;
  src: url("/fonts/montserrat-latin-italic-wght.woff2") format("woff2");
  font-weight: 100 900;
  font-style: italic;
  font-display: swap;
}
```
