# Thunder Techverse acceptance report

Reviewed 25 December 2026 on the [local preview](http://127.0.0.1:4173/). The site is ready for company review. Public release is blocked pending the items below.

## Build guide checklist

| Check | Result | Evidence |
| --- | --- | --- |
| All ten service descriptions match the approved copy | Pass | Compared the rendered service names, group names and descriptions with the guide, including order. All four groups and all ten services matched. |
| Group and studio experience attributed accurately | Pass | The opening credits the group. The strip attributes the films to Thunder Studios. The legacy paragraph names Thunder Studios as the group company with the film credits. |
| Palette and effects | Pass | The page uses the six specified colours and white button text. No neon, glow, bright gradients or shadows. Olive and dark terracotta text appear on pale sand. |
| Image provenance | Pass | The plant, terrain and building drawings use hand-coded SVG. The share image is a browser capture of the site's typography and plant drawing. No stock assets, generated artwork or film stills were used. |
| No invented clients, claims or awards | Pass | Checked the visible copy against the guide, including eight industries, four steps, the address and the legal footer. |
| No placeholder text | **Partial** | The required preview phone placeholder has been replaced with `+91 99499 90545`; the email placeholder may remain only if not yet supplied. The canonical URL, Open Graph URLs and sitemap use the local preview origin. |
| No sideways scrolling at 360px | Pass | Document width was 360 CSS pixels in all four browsers. No overflow was measured at the other three target widths. |
| All links and mobile menu work with touch and keyboard | **Partial** | The menu, skip link, home link, section links, both calls to action and repeated footer navigation passed. The contact links use `mailto:` and `tel:`. Delivery and calling cannot be tested until verified contact details replace the stand-ins. |
| Lighthouse mobile scores of 90 or higher | Pass | Every category scored 100. See the [Lighthouse results](lighthouse.json). |
| Company approved the preview | **Pending** | Approval has not been supplied. The preview is local to this computer. |

## Browser and visual checks

Tested with Playwright on Windows in Chrome 159.0.8154.113, Edge 159.0.4402.78, Firefox 162.0.1 and WebKit 27.2. Each cell below covers layout, local font loading, navigation, reduced motion and browser errors. [Browser measurements](browser-results.json) include actual scroll widths and text lengths.

| Viewport in CSS pixels | Chrome | Edge | Firefox | WebKit | Chrome screenshots |
| --- | --- | --- | --- | --- | --- |
| 360 × 800 | Pass | Pass | Pass | Pass | [Opening](screenshots/360.png) · [Full page](screenshots/360-full.png) · [Menu](screenshots/menu.png) |
| 768 × 1024 | Pass | Pass | Pass | Pass | [Opening](screenshots/768.png) · [Full page](screenshots/768-full.png) |
| 1024 × 850 | Pass | Pass | Pass | Pass | [Opening](screenshots/1024.png) · [Full page](screenshots/1024-full.png) |
| 1440 × 900 | Pass | Pass | Pass | Pass | [Opening](screenshots/1440.png) · [Full page](screenshots/1440-full.png) |

- Reviewed the rendered page and adjusted the opening line breaks, illustration spacing, tablet strip and service notes. The longest measured body line at these widths was 66 characters.
- Exercised touch input at 360px and 768px, desktop pointer interaction at 1024px and 1440px, and keyboard navigation at every target width. Tested Enter, Space, Escape, tabbing out, outside taps and focus recovery. A WebKit issue with Tab skipping links was resolved with explicit zero tabindex values.
- Confirmed the sticky header stayed visible and the section targets were clear of it. Additional Chrome checks included menu state across the mobile breakpoint, sequential focus outlines and the expanded navigation fallback with JavaScript disabled.
- Ran axe-core 4.14.1 in Chrome with WCAG 2.1 A and AA rules at all four sizes, including the open mobile menu at 360px. No violations were reported. Checked for overflow in Chrome with enlarged text at 200% and the WCAG text spacing overrides at nine widths from 320px to 1440px.
- All fragment targets exist. The page uses a single H1 and semantic landmarks. No uncaught browser errors, console errors, failed site requests, external requests or trackers were observed in the final test. Both font files loaded locally. The favicon, SVGs and sitemap parsed as XML. The robots file and [Open Graph image](../images/share.png) returned HTTP 200.

## Lighthouse 13.9.1

| Profile | Performance | Accessibility | Best practices | SEO | Agentic browsing | LCP | CLS | Blocking time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 100 | 100 | 100 | 100 | 100 | 1.1 s | 0 | 0 ms |
| Desktop | 100 | 100 | 100 | 100 | 100 | 0.3 s | 0 | 0 ms |

These are local lab measurements with the preview artwork. The mobile run transferred 74 KiB. The host can reduce transfer and repeat-load costs with compression and cache headers. Repeat the audit on the approved host after the final assets are added.

## Launch blockers and verification limits

- Obtain the company email, phone number, SVG logo, rights-cleared images, domain and hosting access.
- Confirm whether the AI wording is approved. The preview retains “Spatial AI” and the development note as directed.
- Replace all preview values and obtain company approval. The [deployment instructions](../README.md#before-launch) identify every file to update.
- WebKit and emulated touch cover browser behavior on this test machine. Native Safari, physical iPhones and Android phones, screen readers, live calls, email delivery, social platform previews and production hosting remain unverified. Automated accessibility checks alone cannot certify WCAG conformance.
