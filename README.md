# Thunder Techverse

A one-page, static website built with HTML, CSS and vanilla JavaScript. It needs no package installation, build step or backend. All website assets are local.

**Private preview only.** The company contact details, production URL, final assets and approval are pending. See the [acceptance report](qa/acceptance.md).

## Local preview

From the repository root, run the following command with Node.js installed.

```powershell
node qa/preview.mjs
```

Open [http://127.0.0.1:4173/](http://127.0.0.1:4173/) on this computer. If that port is occupied, the server prints the next available address. Press Ctrl+C in the running terminal to stop it. The preview binds only to the local loopback interface.

## Project files

| Path | Purpose |
| --- | --- |
| `index.html` | Approved content, landmarks, page title, search description, Open Graph metadata and links |
| `css/styles.css` | Palette, local typefaces, mobile-first layout, focus and reduced motion styles |
| `js/main.js` | Mobile menu state, keyboard dismissal and focus handling |
| `fonts/` | Latin WOFF2 files for Archivo 600 and Source Sans 3 400, with the Fontsource package licenses |
| `images/` | Hand-coded plant, terrain and architectural SVGs, the supplied Thunder Techverse logo in WebP format, plus a 1200 × 630 PNG for Open Graph made from the heading and plant drawing |
| `favicon.svg`, `robots.txt`, `sitemap.xml` | Browser icon and crawl configuration |
| `qa/` | Local preview helper, test results and screenshots |

## Before launch

1. Get the verified company email. In `index.html`, replace the visible placeholder and the value after `mailto:`. The phone number is set to `+91 99499 90545`.
2. Rights-cleared company photographs, scan captures or stills may be added later. The supplied Thunder Techverse logo is used in the header and footer and is optimised as WebP.
3. Confirm permission for the AI references. If the company declines, change “Spatial AI” to “3D scan analysis” and remove the entire `p.development` paragraph.
4. Get the approved domain and hosting access. Replace every `http://127.0.0.1:4173/` in `index.html`, `robots.txt` and `sitemap.xml` with the final HTTPS root URL including the trailing slash. This updates the canonical link, Open Graph URL and image, and sitemap references. Keep hosting credentials outside the repository.
5. Check that the command below returns no matches. Retest the final assets and links on a private preview, including real mobile devices. Obtain company approval before making the site public.

```powershell
Select-String -Path index.html,robots.txt,sitemap.xml -Pattern '\[EMAIL\]|\[PHONE\]|127\.0\.0\.1|localhost'
```

## Deployment after approval

1. Use a static HTTPS host with `index.html` as the root document. Upload only `index.html`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `css/`, `js/`, `fonts/` and `images/`. Preserve the directory layout and font licenses.
2. Enable Brotli or gzip for text assets, serve SVG as `image/svg+xml` and WOFF2 as `font/woff2`. Configure caching for static assets and revalidation for HTML. Refresh cached files when releasing updates.
3. Verify the live page, all menu and footer anchors, the contact links, Open Graph image, canonical URL, sitemap and robots file. Rerun mobile Lighthouse on the live host. No analytics or external font service is required.
