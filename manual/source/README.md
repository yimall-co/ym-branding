# Brand manual source

The manual, three of the mockups, the color sheet, and the social image are web pages exported with a Chromium-based browser. The rules come from [`DESIGN.md`](../../DESIGN.md): change that file first, then update the manual.

| File | Contents |
| --- | --- |
| `manual.html` | The 31 pages of the manual, at 1920 x 1080 |
| `mockups.html` | `#website`, `#social-video`, and `#campaign-poster`, at 3000 x 2000 |
| `color-sheet.html` | [`colors/yimall-colors.png`](../../colors/yimall-colors.png), at 2160 x 2160 |
| `social-image.html` | [`web/social-image.png`](../../web/social-image.png), at 1200 x 630 |
| `kit.css`, `kit.js` | Shared colors, fonts, symbol pieces, and sample screens |

Run these from this folder, with the path to Edge or Chrome in `$BROWSER`:

```bash
"$BROWSER" --headless --allow-file-access-from-files --no-pdf-header-footer --virtual-time-budget=8000 \
  --print-to-pdf="$PWD/../yimall-essential-brand-manual.pdf" "file://$PWD/manual.html"

"$BROWSER" --headless --allow-file-access-from-files --virtual-time-budget=8000 --window-size=3000,2000 \
  --screenshot="$PWD/website.png" "file://$PWD/mockups.html#website"
```

With a Windows browser from WSL, convert the paths with `wslpath -w`. Convert screenshots to JPG before saving them in `mockups/`.

The other mockups are photographs. The business cards, stationery, and phones were retouched over the original images, so they have no source here.
