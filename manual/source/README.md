# Brand manual source

The manual and three of the mockups are web pages exported with a Chromium-based browser. The rules come from [`DESIGN.md`](../../DESIGN.md): change that file first, then update the manual.

| File | Contents |
| --- | --- |
| `manual.html` | The 29 pages of the manual, at 1920 x 1080 |
| `mockups.html` | `#website`, `#social-video`, and `#campaign-poster`, at 3000 x 2000 |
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
