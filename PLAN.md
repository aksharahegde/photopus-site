# Photopus landing page: plan

A one-page site for Photopus, styled on the look of the 1999 Apple home page (reference: the "iMac. Re-birth announcement." screenshot). We copy the **design language**: the layout grid, type, colours and tone. We don't copy Apple's marks. No Apple logo, no "Apple" wordmark, no Apple product photos. Every image and word is Photopus.

## 1. Goal

Someone lands from GitHub, X or a blog post. Within one screen they know what Photopus is, that it's free and Mac-only, and where the Download button is.

Success means:
- **Speed first.** The page paints instantly when the domain opens. This beats every other goal below.
- Download DMG is above the fold on a 1280×800 laptop and near the top on a phone.
- It reads like 1999 and still works like 2027: responsive, accessible, real text.

### Speed budget

| Measure | Budget |
|---|---|
| HTML + inlined CSS, compressed | **≤ 14 KB**, so the first paint fits in the first network round trip |
| JavaScript shipped to the browser | **0 KB** |
| Requests before first paint | 1 (the HTML). Font and hero preloaded alongside. |
| Everything above the fold | ≤ 150 KB |
| LCP on simulated 4G (Lighthouse mobile) | < 1.0 s |
| CLS | 0 |
| TTFB | served from Cloudflare's edge cache, no server code runs |

## 2. Stack

| Choice | Why |
|---|---|
| **Nuxt 4**, fully prerendered (`nuxt generate`) | Components and build tooling while writing it. The output is plain static HTML. |
| **No client JS**: turn off hydration for the page (Nuxt's `noScripts` route rule, check the exact name in the current Nuxt docs) | The page has nothing interactive, so the Vue runtime (~50 KB) is pure cost. The build check fails if any `<script src>` appears in the output. |
| Inline all CSS (Nuxt `features.inlineStyles`, one small stylesheet) | No render-blocking CSS request. |
| **@nuxt/fonts**, self-hosted, subset to Latin | No Google Fonts request. Generates a metric-matched fallback so the swap causes no layout shift. Only the display serif is a webfont; Verdana is a system font. |
| **@nuxt/image**, resized at build time to AVIF + WebP | Smallest images, correct `width`/`height`, `srcset` for 1× and 2×. |
| **Cloudflare Workers static assets** (`wrangler.jsonc`, no Worker code) | Static files served from the edge, Brotli, HTTP/3 with no extra setup. |
| `public/_headers` | `immutable`, one-year cache on hashed `/_nuxt/*`, fonts and images; short cache with revalidation on `/index.html`. |

Files:

```text
photopus-site/
  app/
    app.vue           the one page
    components/       Tile.vue, NavBar.vue, OsButton.vue
    assets/main.css   tokens + base, inlined at build
  public/
    _headers          Cloudflare cache rules
    img/              source images
    favicon.svg
  nuxt.config.ts
  README.md
  LICENSE             MIT, same as the app
```

## 3. Design system (taken from the reference)

### Page
- White background (`#fff`), no dark mode. The 1999 page was white; a dark version would break the look. **[Choice]**
- One centred column, **640px** wide (the reference is ~610px, a 640×480 screen). It shrinks to the viewport on phones with a 16px gutter.
- Thin grey rules and cell borders (`#999`, 1px) divide sections. No shadows, rounded corners or gradients, except the buttons (below).

### Type
| Role | Reference | Ours |
|---|---|---|
| Wordmark, headlines, tile captions | Apple Garamond, condensed, tight | **EB Garamond** (OFL), `letter-spacing: -0.03em` to narrow it. Test Cormorant Garamond next to it and keep whichever looks closer. |
| Nav, links, small print | Geneva / Verdana, bold, 10–11px | `Verdana, Geneva, sans-serif`, 11px bold in the nav, 11px regular elsewhere. Floor of 11px for legibility. |
| Dateline | grey Verdana, right-aligned | same, `#888` |

### Colour
| Token | Value | Used for |
|---|---|---|
| `--ink` | `#000` | body text, second half of a caption, nav bar |
| `--grey` | `#888` | first half of a caption ("Your Internet co-pilot."), dateline |
| `--link` | `#00c` | underlined text links, as browsers drew them |
| `--link-visited` | `#551a8b` | visited links |
| `--rule` | `#999` | borders and dividers |
| `--paper` | `#fff` | background, nav text |

The photo in each image is the only colour on the page. That matches the app's own rule ("the photo is the only colourful thing").

### The two-tone caption
The signature move: a grey phrase, then a black phrase, in the serif.
`<span class="grey">iBook.</span> iMac unplugged.` → ours: `<span class="grey">Auto.</span> One click, done.`

## 4. Page, top to bottom

Mirrors the reference section for section.

1. **Wordmark.** "Photopus" in the serif, ~110px, top-left. Real text, not an image.
2. **Hero.** A large Photopus window (the fox from `docs/screenshot.png`), cut out on white and overlapping the wordmark's right side like the iMac does. Two-line caption lower-left:
   - grey: *Photopus.*
   - black: *The Snapseed alternative for the Mac.*
3. **Small link**: "► What's new in 1.1" (points to the changelog). No video.
4. **Dateline**, right-aligned grey: *Version 1.1 · Free · Apple Silicon · macOS 27*. This replaces the timestamp.
5. **News bar.** The bordered box (a broken banner image in the reference) becomes a single line of text: *New in 1.1: Auto learns from how you change its edits.* Links to the changelog.
6. **Three tiles** with 1px grey dividers between them, each an image over a two-tone caption:
   - *Auto.* One click, done.
   - *Local edits.* Just the face.
   - *Lens Blur.* Background gone.
7. **Black nav bar.** Three parts, as in the reference:
   - Left cell, serif in white, two lines: *Download / Photopus* (links to the latest release).
   - Middle: a 4×2 grid of bold white links separated by 1px white lines: Features · Install Help · Build It · Changelog / Source Code · Privacy · Keys · Support. Each goes to the matching README section on GitHub or an `#anchor` below.
   - Right cell: the Photopus octopus icon in white (from `AppIcon.icon/Assets/body.svg`), in place of the Apple logo.
8. **Buttons row.** Where the reference has a search box: two Mac OS 9 style push buttons, **Download DMG** and **View on GitHub**. Light grey fill, 1px dark border, a white top-left edge for the bevel. Below them, small underlined blue links: *Release notes | Requirements  Source  License*.
9. **Below the fold**, in the same style (the reference has none, so this is ours): one section per feature from the README table (Fix the light, Shape the colour, Bring out detail, Black & White, Crop, Vignette, HDR). Each is a screenshot beside a two-tone serif heading and one or two sentences, alternating left and right, an Install section (the three "Open Anyway" steps), and a "Nothing leaves your Mac" privacy line.
10. **Footer.** Tiny grey: *Copyright © 2027 Akshara Hegde. MIT licensed. Not affiliated with Apple or Google.*

## 5. Assets

| Asset | Source | Work |
|---|---|---|
| Hero | `photopus/docs/screenshot.png` (1392×912) | Cut out the window on white. Export at 2× as WebP + PNG fallback. |
| Tile: Auto | screenshot of the app | Auto applied, its edits listed in the inspector. Cropped to 360×280 @2x |
| Tile: Local edits | screenshot | A face brushed brighter, with the mask showing |
| Tile: Lens Blur | screenshot | A blurred background, focus on the subject |
| Feature sections (×7) | screenshots, one per section | Crop to the part of the window that shows the feature (the inspector crops in `docs/design/` are a start). ~300px wide @2x, lazy-loaded |
| Nav logo | `AppIcon.icon/Assets/body.svg` | Recolour white, ~40px |
| Favicon | same SVG | SVG favicon plus 180px PNG |
| Social card | hero + wordmark | 1200×630 PNG for `og:image` |

Only screenshots, no video. All captured on the same Mac at the same window size, so they match. Photos: public domain only, credited in the footer, the same as the README fox. No Apple product imagery.

## 6. Modern must-haves (invisible in the look)

- Responsive: under 640px the tiles stack, the nav grid becomes 2 columns, the wordmark scales with `clamp()`.
- Accessibility: real text for every headline, `alt` on every image, nav and links reachable by keyboard with a visible focus ring, contrast ≥ 4.5:1 (the grey `#888` on white fails at small sizes, so use it only for the large serif, and `#666` for the dateline).
- `<meta>` description, Open Graph and Twitter card, canonical URL.
- Lazy-load everything below the fold. Set width/height on all images.

### Speed details
- Hero: `fetchpriority="high"`, no lazy-load, preloaded in `<head>`, AVIF under 60 KB. It's the LCP element.
- Tiles: lazy-loaded if below the fold on a phone, eager on desktop if above it. Measure, don't guess.
- One font file: the display serif at one weight, woff2, Latin subset (~20 KB), `font-display: swap` with the generated fallback.
- The nav icon and favicon are inline SVG, so no request.
- No third-party anything: no analytics, embeds or font CDNs.

## 7. Build steps

1. **Scaffold**: `npm create nuxt@latest` (minimal), add `@nuxt/fonts` and `@nuxt/image`, set `ssr: true`, prerender `/`, no-scripts route rule, README, MIT LICENSE. Commit.
2. **Speed harness first**: a `check` script that runs `nuxt generate`, then fails if `.output/public/index.html` has any `<script src>` or is over 14 KB after Brotli. Every later step has to keep it green.
3. **Type and tokens**: fonts, `:root` tokens, base type. Compare EB Garamond vs Cormorant against the reference.
4. **Skeleton**: all ten sections as components with placeholder images. Check the grid at 640px against the reference screenshot.
5. **Assets**: capture the three tiles, cut out the hero, make the icon, favicon and social card.
6. **Nav bar and buttons**: the fiddliest CSS, done on their own.
7. **Below the fold**: features, install, privacy, footer.
8. **Responsive + a11y pass** at 375, 768 and 1280.
9. **Deploy**: push to `aksharahegde/photopus-site`, `npm run deploy` (Workers static assets from `.output/public`). The custom domain **photopus.akshara.dev** is declared in `wrangler.jsonc`, and Cloudflare creates its DNS record, check the `_headers` cache rules took effect with `curl -I`. Link the site from the Photopus README.

## 8. How we check it

- `npm run check` passes: no scripts, HTML under 14 KB compressed.
- Lighthouse mobile on the live Cloudflare URL: Performance 100, LCP < 1.0 s, CLS 0. Accessibility and SEO ≥ 95.
- WebPageTest from two regions far apart (e.g. Mumbai and Virginia): first paint from the edge cache, one round trip.
- `curl -I` shows `cf-cache-status: HIT` and the cache headers from `_headers`.
- Screenshot the page at 640px wide next to the reference and compare by eye.
- W3C HTML validator, no errors. Every link works, and Download goes to the latest release. Tab through the page start to finish.

## 9. Left out

- Client-side Vue: nothing to hydrate. If something interactive is ever needed, add one small inline script before turning hydration back on.
- Dark mode: breaks the look. Add it if people ask.
- Analytics: nothing to decide with it yet. GitHub release download counts cover it.
- Extra pages: the nav links to README sections. Add pages if the README stops being enough.
- Animated GIFs, marquees, "best viewed in" badges: tempting, but they'd make it a joke. The 1999 page itself was restrained.

## 10. Decisions

1. **Domain**: `photopus.akshara.dev`, a subdomain. It's the canonical URL and the `og:url`.
2. **Media**: screenshots only, for the hero and every section. No screen recording.
