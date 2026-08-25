# CLAUDE.md — Example Dog Food (demo brand site)

> Kit conventions, commands, image rules and the silent-failure gotchas live in
> `~/BMoes_Intelligence/CLAUDE.md` and load automatically. This file is only what is
> true of THIS site.
>
> ⚠ **This repo is intended to be PUBLIC.** Nothing sensitive goes in this file or
> anywhere else in it. Assume a prospect reads it.
>
> Launch steps, if this ever gets a real host: `~/.claude/playbooks/website-launch.md`.

## What this is

A **demo build**: a dog food brand site for a business that does not exist. Its only
purpose is to be shown on `shorelinewebdesign.com/work/` as evidence of range, and to
be a sales asset when pitching a real pet business.

- **Business:** Example Dog Food — entirely fictional.
- **Hosting:** free `*.netlify.app` subdomain. No custom domain, ever.
- **Scaffolded:** 2026-08-24, from CodeStitch Intermediate Website Kit (LESS) v2.0.1.

**This is the second demo, after `demo-restaurant-website` (Example Teriyaki).** The
two exist to show range, so **they must not look like the same site twice.** Example
Teriyaki is photo-led, Anton all-caps display type, bone/ink/orange. Whatever this one
becomes, it has to read as a different designer's hand, or it defeats its own purpose.

## The rules this site exists under

Carried over from Example Teriyaki, and they are not negotiable per-site.

- ⚠ **Every identifying detail is deliberately, obviously fake**, using the reserved
  conventions, and must stay that way. See the header comment in `_data/client.js`:
  - `(999) 999-9999` — 999 is not an assigned NANP area code, so it cannot be dialled
  - `123 Example Street, Anytown, WA 98000` — "Example" is the reserved placeholder
    namespace (RFC 2606); "Anytown" is not a real place
  - `hello@example.com` — reserved domain, cannot receive mail
  **Never swap any of these for a real address, number or brand.** A demo site
  carrying a real business's contact details is a duplicate-NAP problem, and people
  do actually phone the numbers they find.
- ⚠ **Do not "improve" the name into something that sounds real.** The Example
  namespace is the safety mechanism. An invented-but-plausible pet brand can collide
  with a company that actually exists, and this site would then be an unlicensed copy
  of their identity sitting on a public URL. Pet food is a crowded category; the odds
  of collision are high.
- ⚠ **`noindex` on every page.** Set twice on purpose: `<meta name="robots">` in
  `layouts/base.html`, and an `X-Robots-Tag` header in `netlify.toml`. `robots.txt`
  deliberately ALLOWS crawling so the noindex can be read — a `Disallow: /` would
  block the crawl and leave the URL indexable from external links.
- ⚠ **No invented results.** No sales figures, no subscriber counts, no awards, no
  review counts, no star ratings.
- ⚠ **No testimonials.** If a pull-quote band gets built it stays a labelled
  placeholder. A quote with a name under it reads as real to anyone skimming, which
  is everyone.
- ⚠ **Structured data stays off** until there is a reason for it. `LocalBusiness` or
  `Product` markup would assert this page represents a real business selling a real
  product.
- ⚠ **No photography lifted from real brands**, and no real product packaging.
  Licensed stock or original photography only, recorded below.
- ⚠ **No health, nutrition or safety claims presented as fact.** This is the one rule
  this site needs that the restaurant demo did not. Pet food sits next to regulated
  claims (AAFCO statements, "complete and balanced", ingredient sourcing, vet
  recommendations). Invented copy in that space is not harmless filler even for a
  fictional brand — it is the kind of text people screenshot out of context. Keep the
  copy about the *brand*, not about what the food does.
- Flavours, prices and pack sizes are invented freely — they describe a fictional
  business and endorse nothing.

## Kit decisions made for this site

All three cleanup scripts were run on 2026-08-24, straight after the clone:

- **Dark mode: REMOVED** (`npm run remove-dark-mode`). `assets/js/dark.js` is gone,
  the site is light-only, and **no section needs a `body.dark-mode` block.**
- **Decap CMS: REMOVED** (`npm run remove-decap`), along with all blog content. There
  is no blog and no CMS.
- **Demo content: REMOVED** (`npm run remove-demo`).

⚠ **The scripts MOVE rather than delete** — everything is in `scripts/deleted/`, which
is gitignored. Restore from there rather than re-cloning the kit.

⚠ **These are one-way and were run at scaffold time. Never run them on this site
again.**

Also done in the same pass:

- **Passthrough is explicit, not `./src/assets` wholesale.** The blanket copy also
  ships the raw `.less` sources and every image ORIGINAL into `public/`. Only
  `favicons`, `fonts` and `svgs` are copied; CSS and JS come from the processors and
  images from the sharp plugin.
- **`src/_data/codec.js` added.** Encoder quality per call site, `| avif(codec.avif)`.
  A bare `| avif` silently takes the plugin's q75 default, which is *larger* than the
  webp beside it, and since `<source type="image/avif">` is listed first every modern
  browser then downloads the bigger file.
- **The kit's broken `og:image` was half-fixed.** It shipped RELATIVE and pointing at
  `/assets/images/logo-small.png`, a file the kit does not include, so every shared
  link previewed blank with nothing in the build log. The url is absolute now.
  ⚠ **The card itself does not exist yet** — see Status.
- **`design/` created and gitignored** (except its README), so comps and original
  photography cannot ride along in `src/assets/`.

## Design system

Settled 2026-08-25 from `design/moe-balls-v5-full-page.png`. Colour values were
sampled off that PNG rather than eyeballed; every ratio quoted below was measured
against the built page in Chromium, not estimated.

**The feeling:** a hand-lettered treat counter. Flat vector shapes, fat rounded
display type, one script for warmth, generous colour blocking. It is **not**
photo-led and **not** minimal, which is what keeps it clear of Example Teriyaki.

### Colour

| Token | Value | Role |
|---|---|---|
| `--navy` | `#1b2c6b` | ground, headings, buttons. Passes on every other token here |
| `--cream` | `#fbf3de` | page ground, header |
| `--card` | `#f1ead7` | inner card / photo-slot ground |
| `--sky` | `#b7cfe4` | hero ground, card 1 |
| `--yellow` | `#e9c556` | CTA band, card 3, headings on navy |
| `--salmon` | `#f4a79a` | reviews band, footer wordmark |
| `--coral` | `#e8705c` | ⚠ decoration only, never behind text |
| `--coralFill` | `#ea7e6c` | coral fills that DO carry navy text (4.76:1) |
| `--coralMark` | `#da6956` | the wordmark, large text on cream (3.09:1) |
| `--coralInk` | `#a24e40` | small text + script accents on light grounds (5.13:1 on cream) |

⚠ **Three coral tokens, and the split is forced, not fussy.** Navy text needs the
accent *lighter* (relative luminance ≥ 0.336); coral text on cream needs it
*darker* (≤ 0.263). No single value satisfies both, so a site with light bands
**and** coral fills needs one of each, with the raw accent reserved for shapes
that carry no text. The kit's default `--primary` is aliased to `--coral`, so
anything new that puts text on `var(--primary)` will fail — use `--coralFill`.

Components reference the semantic aliases (`--primary`, `--headerColor`,
`--bodyTextColor`), never raw hex.

### Type

Self-hosted latin-subset woff2 in `src/assets/fonts/`, ~82KB for all four.

| Family | Role | Notes |
|---|---|---|
| **Lilita One** | display: headlines, wordmark, product names | ⚠ **single weight.** Pinned to 400 everywhere. Asking it for 700/900 gets a browser-synthesised smear with no error |
| **Yellowtail** | script accent: taglines, sign-offs, marquee | rotated −3° via `.cs-script` |
| **Josefin Sans** | labels, buttons, toppers, seals | ⚠ **variable**, declared `font-weight: 300 600`. Used at 600, tracking 0.24em–0.34em |
| **Karla** | body copy | ⚠ **variable**, declared `font-weight: 400 700`. Paragraphs 17px/1.6, card copy 14.5px |

Sizes live as tokens in `root.less` (`--heroFontSize`, `--headerFontSize`,
`--wordmarkFontSize`, `--footerMarkFontSize`, `--scriptFontSize`, `--topperFontSize`).

⚠ Only **Lilita One and Karla are preloaded** in `base.html` — the two faces that
paint above the fold. Preloading all four just makes them compete for the same
early bandwidth. **Those preload paths must track the font filenames**; one
pointing at a file that no longer exists 404s on every page and nothing errors.

### Recurring component idioms

All defined in `root.less` so sections copy rather than reinvent:

- `.cs-script` / `.cs-script-light` — the Yellowtail accent, pre-rotated
- `.cs-label` — wide-tracked Josefin utility label (prices, meta, seals)
- `.cs-marquee` + `.cs-marquee-track` / `-list` / `-item` — the scrolling bands
- `.cs-photo-slot` — CSS dropzone standing in for unchosen photography
- `.cs-button-solid` with `.cs-button-navy` / `.cs-button-yellow` modifiers
- `.cs-band-navy` — marks a dark section; also swaps the focus ring to yellow

## Architecture gotchas

Found during the 2026-08-25 build. All four failed **silently** — no build error,
no console warning.

- ⚠ **The kit's base `li { color: var(--bodyTextColor) }` beats an inherited
  colour.** Setting `color` on a band and expecting `<li>` children to inherit it
  does nothing: a rule that matches the element directly wins over inheritance no
  matter how specific the ancestor's rule is. This rendered the navy marquee
  navy-on-navy — present in the DOM, correct in the accessibility tree, invisible
  on screen. Any list-based component on a dark band needs `color: inherit`.
- ⚠ **A CSS marquee whose track is narrower than the viewport tears.** The track
  is two copies of the list and the keyframe translates it exactly −50%, i.e. one
  list width. If a copy is narrower than the viewport, part of every cycle shows
  bare background.
  ⚠ **Fix it by repeating the items, NOT by stretching the list.** The first
  attempt used `min-width: 100vw` + `justify-content: space-around`, which did
  guarantee the fill but distributed the leftover space as half-gaps around
  every item — so each word carried a visible slab of dead space on its left and
  the rhythm was visibly uneven. The item sequence is now repeated in the markup
  (`{% for repeat in [1,2,3,4] %}` in `index.html`) until the list is naturally
  wider than any viewport, which lets every gap stay one identical `gap` value.
  Verified filling at 3440px. Add repeats, never `space-around`.
- ⚠ **Marquee duration is coupled to the repeat count, and nothing warns you.**
  The keyframe translates by −50%, i.e. one whole list copy, so the distance
  travelled scales with how many times the items repeat. Raising the repeats
  from 2 to 4 while leaving the duration at `38s` silently took the scroll from
  38px/s to 118px/s and the bands read as frantic. Each band now sets its own
  `--marqueeDuration` (navy 117s, cream 140s) so both land at ~32px/s.
  **Change the repeat count and you must re-tune those two numbers.**
- ⚠ **The kit leaves `.cs-nav` as `display: block` at desktop.** Anything added as
  a sibling of `.cs-ul-wrapper` (here, the header CTA pill) drops onto its own row
  under the links. It needs `display: flex` at the 64rem breakpoint.
- ⚠ **A Nunjucks comment cannot contain the literal close token.** Writing the
  `{#`/`#}` sequence inside a `{# … #}` block ends the comment early and the build
  dies with "unexpected end of comment", pointing at the file but not the line.
- ⚠ **A percentage height on a centred grid item resolves against nothing.**
  The hero bag was `height: 112%` inside a `display: grid; place-items: center`
  box; the container height is indefinite for that purpose, and the used value
  came out **855px against an expected 585px** — 46% too big, spilling the bag
  through the wave and into the band below, with no error. Size the BOX with
  definite insets and let `object-fit` fill it.
- ⚠ **The hero wave has to sit BEHIND the hero content** (`z-index: 0` on
  `.cs-wave`, `z-index: 1` + `position: relative` on `.cs-container`). On mobile
  and tablet the image group is last in a stacked layout, so its bottom edge is
  always nearer the section bottom than the wave is — no amount of padding
  separates them without spending fold budget.
- ⚠ **`aspect-ratio` on a `<picture>` silently does nothing.** The `<img>` inside
  sized `height: 100%` resolves against an indefinite height, falls back to auto,
  takes its own natural ratio, and the picture then grows to fit its content
  instead of to its aspect-ratio. The box came out 623px tall instead of 464 with
  no error. Put the `aspect-ratio` on the **img** (with `height: auto`).
- **Auditing contrast by reading `getComputedStyle().color` misses SVG.** SVG text
  is coloured by `fill`, so a `color`-based sweep reports a false failure on the
  hero seal. Check `fill` for anything inside an `<svg>`.

**The above-the-fold budget.** The hero is sized so the cream marquee below it
lands exactly on the fold: `navy marquee + nav + hero + cream marquee = 100dvh`.
Three pinned tokens in `root.less` carry the fixed parts — `--marqueeHeightNavy`
(3rem), `--marqueeHeightCream` (5.25rem mobile / 7rem desktop) and `--navHeight`
(3.5rem mobile / 4.5rem desktop) — and the hero takes
`min-height: calc(100dvh - var(--marqueeHeightNavy) - var(--marqueeHeightCream) - var(--navHeight))`.
Change any token and the hero follows on its own.

⚠ **The two marquees are NOT the same height**, and giving them one shared token
was the original mistake. In the comp the navy strip is ~43px carrying small
uppercase labels; the cream strip is ~112px carrying 32px display and 34px
script. One token forced the cream band into a size its own typography could not
live in. (The cream band was later tightened to 5.25rem desktop / 4.25rem mobile
— the comp's ~112px left ~40px of dead space above and below the type.)

- ⚠ **`dvh`, not `vh`.** On mobile Safari and Chrome `100vh` is the *largest*
  viewport (browser chrome retracted), so a vh-based hero is taller than what is
  actually visible and the band sits below the fold anyway.
- ⚠ **`min-height`, not `height`** — a viewport shorter than the content must be
  allowed to grow and scroll rather than clip the button and overlap the wave.
- ⚠ **min-height stops binding the moment the hero's own content is taller than
  it**, and then the fold maths quietly fails. That is why `--heroFontSize` and
  the hero circle are both capped against `vh` as well as width
  (`min(clamp(...), 15vh)`). Sized on width alone, a short-but-wide laptop
  (1280×720) overflowed by 24px with nothing visibly wrong.
- ⚠ **`.cs-marquee` is `overflow: clip` at a fixed height.** Raising the marquee
  font sizes without raising `--marqueeHeight` clips the type silently.
- Verified on the fold at 1440×900, 1440×800, 1512×850, 1280×720, 834×1112,
  768×1024 and 390×844. At 390×667 the content genuinely does not fit and the
  page scrolls, which is the intended failure.

**Where the page background lives:** `body` in `root.less` (`--cream`). Sections
paint their own band colour over it. `html, body` use `overflow-x: clip`, **not
`hidden`** — `hidden` forces a scroll container and silently kills any `view()`
scroll-driven timeline on the page.

## Page structure

**Single page.** `src/index.html`, ten bands top to bottom. Six are restyled
CodeStitch stitches; the section `id`s are kept as the stitch names so the origin
stays traceable. The markup skeleton and `cs-` class naming are the stitches';
the CSS was written fresh against the comp rather than kept from them.

| # | Band | Stitch / origin | Stylesheet |
|---|---|---|---|
| 1 | Marquee, navy | custom | `root.less` |
| 2 | Hero | `hero-1115` | `critical.less` |
| 3 | Marquee, cream | custom | `root.less` |
| 4 | Story, navy | `sbsr-2526` | `local.less` |
| 5 | Flavours grid | `services-1975` | `local.less` |
| 6 | Reviews **placeholder** | `reviews-2248` | `local.less` |
| 7 | Ingredients circles | `stats-1306` | `local.less` |
| 8 | Bake-list CTA | `cta-1394` | `local.less` |
| 9 | Header | kit `sections/header.html` | `root.less` |
| 10 | Footer | kit `sections/footer.html` | `root.less` |

Both marquees live in `root.less` rather than `local.less` because one sits above
the fold and one below: base rules in `local.css` would let the second flash
unstyled on a production load.

### Copy decisions the rules forced

- ⚠ **The reviews band is a labelled placeholder and must stay one.** The comp had
  "64 five-star reviews", star glyphs and three named testimonials. That is a
  review count, a rating and testimonials — all three barred. The band ships with
  visible "Review slot" tags and a sentence saying the brand is fictional.
  **Do not fill it in.** "Reviews" was also dropped from the header nav.
- ⚠ **Every health, nutrition and safety claim from the comp is gone.** No
  "gluten free", "certified GF", "no xylitol", "easy digestion", "omega-3",
  "gentle on stomachs", "no grain". The ingredient circles carry shop notes
  ("the base", "the body") rather than function. Copy describes the *brand*, not
  what the food does.
- **No invented figures.** The `stats-1306` stitch shipped "15 Offices / 10 Years
  / 65 People / 98 Projects"; it was repurposed as the ingredient circles, which
  assert nothing.
- **The newsletter form is inert** — no `action`, no `method`, submit prevented. A
  demo site must not look like it is collecting addresses.

## Image sources

| File | Source | Licence | Notes |
|---|---|---|---|
| `src/assets/images/bag-peanut-butter.webp` | AI-generated (GitHub Copilot), supplied by Bryan 2026-08-25 | n/a, generated for this demo | product mockup, transparent |
| `src/assets/images/bag-pumpkin-spice.webp` | same | same | same |
| `src/assets/images/bag-sweet-potato.webp` | same | same | same |

No stock photography is used, so **no attribution is currently owed**. ⚠ That
changes the moment a licensed image is added — record it here with its licence
and whether credit is required, before using it. A free licence that requires
credit puts the site out of compliance the moment the credit is dropped, which
is easy to do by accident in a redesign.

### How the bags were prepared

The supplied PNGs had a **checkerboard painted into the RGB pixels** rather than
a real alpha channel (`channels=3, hasAlpha=false`). They were keyed out by
flood-filling from the image borders on a neutral-grey test, not by keying
globally — the bag itself contains white text and a near-white cream band, and a
global key punches holes straight through them. Edges are feathered by
neighbour-count so the cut is not a 1px stair.

Two steps in that script are **load-bearing and were both learned the hard way:**

- ⚠ **Keep only the largest connected non-background blob.** A handful of faint
  pixels above the pumpkin bag survived the key, and because the crop is taken
  from the alpha bounding box they dragged that canvas top upward — so its solid
  artwork started 65px lower than the other two while every measurement of the
  file still said the canvases matched. Crop on **solid** alpha (>128), not on
  any alpha, for the same reason.
- ⚠ **Normalise by locking HEIGHT, never `fit: "inside"`.** The bags have
  slightly different ratios (0.626 / 0.610 / 0.608), so `fit: "inside"` makes the
  widest one hit the width limit first and come out shorter — tops and bottoms
  then stop lining up across the cards.

All three masters now carry identical 968px ink at an identical 31px top offset,
and render aligned within 1px.

Masters are stored as **WebP q95 / alphaQuality 100** (≈145KB each) rather than
PNG (≈1MB each) — 8× smaller for visually identical output, and the delivery
pipeline re-encodes anyway. ⚠ The lossless originals are only in `design/`,
which is **gitignored**, so a fresh clone has the lossy masters only.

Masters are **930x1545** (raised from 620x1030 when the peanut butter bag went
into the hero, which draws it far larger than a card does). ⚠ The aspect ratio is
identical by construction — change one master's proportions and the three cards
stop lining up.

The **hero** uses a responsive `srcset` (420w / 620w / 900w) with `sizes` set to
the `<img>` BOX widths, not the drawn bag: the browser picks from layout width
and `object-fit` shrinks the bag afterwards. The **cards** take a flat
`width: 460`. Both go out as avif → webp → **png fallback, never jpeg**, because
these carry transparency. The card image box is
square, so a ~0.6-ratio bag is height-constrained and draws ~223px wide at the
largest breakpoint — 460 is that ×2 for retina. Only the avif is actually
fetched. Hero LCP candidate is 64KB at desktop @2x, 44KB on mobile @2x, 27KB @1x.

⚠ **Never audit this with `naturalWidth`.** For a `w`-descriptor srcset the
browser reports it density-corrected, which made a correctly-sized hero look 12%
UNDER-resolution when it was actually 1.33x over. Check `currentSrc` plus that
file's real dimensions on disk.

⚠ **Card colours are deliberately rotated away from the bag artwork**
(peanut butter → salmon card, pumpkin → yellow, sweet potato → sky). Each bag is
predominantly its own flavour colour, so the obvious pairing made every bag
dissolve into its own card: the pumpkin one measured a colour delta of **21**
against its background, against 80 and 140 for the others. Rotating one card
along took the worst case to 89 without adding outlines or panels, and navy card
text passes on all three grounds (6.70:1 salmon, 7.77:1 yellow, 8.07:1 sky).

⚠ **There is no fourth image for the wide "mixed bag" card**, which still shows
a labelled placeholder slot.

## Status / open questions

**Home page is built and passes AA at 1440px and 390px** — zero contrast failures
and zero tap targets under 24×24, measured against the rendered page in Chromium
rather than estimated. Production payload: 31KB CSS, 82KB fonts, 4KB JS, 13KB HTML.

- ⚠ **The brand name is the one open decision.** `client.name` is `"Moe Balls"`,
  from the comp, and it sits **outside the Example namespace** that the rest of
  this site's identity uses. Checked 2026-08-25: no dog treat brand trades under
  that name, though a real **Moe's Healthy Pets** sells dog supplements, which is
  adjacent. It is deliberately confined to two fields in `_data/client.js`
  (`name`, `wordmarkScript`) so reverting to `"Example Dog Food"` is a two-line
  edit. Every contact detail stays reserved-placeholder regardless.
- **Photography undecided.** Four CSS dropzones are in place — see Image sources.
- **Share card and favicons are done** (2026-08-25), both built from the hero
  seal. See "Brand marks" below.
- **Repo is on GitHub**, public, at `bmoesintelligence/demo-dog-food-website`,
  pushed 2026-08-25. `main` tracks `origin/main`.
- **No Netlify site yet**, so pushing costs nothing *for now*. `client.js` falls
  back to `https://demo-dog-food-website.netlify.app`, a **guess** matching the
  teriyaki naming pattern; Netlify's `URL` env var overrides it on real builds.
  Confirm the subdomain when the site is created.
- **Leftovers from the kit that nothing references:**
  `src/assets/images/cabinets.jpg` (the `remove-demo` script was supposed to strip
  it) and `src/assets/svgs/moon.svg` / `sun.svg` (dark mode was removed).
  Harmless, just dead weight in a public repo.
- **Not on `shorelinewebdesign.com/work/` yet.** When it goes up it is a
  **"Demo build"** chip, not "Live site", the same as Example Teriyaki in row 03 —
  and the copy has to say the business is fictional.

## Brand marks

Both generated from the hero seal, by script, on 2026-08-25.

### Favicons — `src/assets/favicons/`

The seal **minus its circular microtype**. That text is ~11px at a 120px viewBox
and turns to mud below roughly 64px, which is where a favicon spends its life.

- ⚠ **Small variants drop the ring entirely and enlarge the sun**
  (`favicon.svg`, `favicon.ico` @16/32/48, `favicon-96x96.png`). At 16px a thin
  ring 2px inside a 16px disc muddies the silhouette that makes the icon
  findable in a tab strip.
- ⚠ **`apple-touch-icon.png` is full-bleed square.** iOS composites anything
  transparent onto black and rounds the corners itself.
- ⚠ **The manifest icons are `purpose: "maskable"`**, so the mark sits inside
  the inner 80% safe zone — a circular mask crops the rays off otherwise.
- `favicon.ico` is written by hand as an ICONDIR plus raw PNG payloads, because
  **sharp can neither write nor read `.ico`**. Don't try to verify it with sharp.

### Share card — `src/assets/images/og-card.jpg`

1200×630, rendered at 2× in Chromium and resized down. Carries the wordmark,
the script accent, the peanut butter bag on its disc, and a visible
**"Demo build · a fictional brand"** chip.

- ⚠ **Rendered in a browser with the fonts inlined as base64 data URIs.** The
  site's fonts are self-hosted woff2 and are NOT installed on this machine —
  sharp/librsvg would silently substitute a system font and the card would ship
  in the wrong typeface with nothing in the log.
- ⚠ **Passthrough-copied via an explicit single-file rule in `.eleventy.js`,
  never `{% getUrl %}`.** Scrapers cache previews by url; a content hash would
  mint a new filename on every rebuild and invalidate every preview already
  scraped. `src/assets/images` is deliberately not copied wholesale, hence the
  single-file form.
- `og:image:width` / `height` / `alt` and `twitter:card=summary_large_image` are
  set in `base.html`. Without the twitter one, X renders a small square
  thumbnail instead of the full-width card.

## Deployment / launch

- **Netlify** (`netlify.toml`: publish `public/`, `npm run build`). `public/` is
  gitignored so Netlify builds fresh; stale local artifacts never ship.
- The `X-Robots-Tag` header in `netlify.toml` is load-bearing — see the noindex rule
  above. Do not remove it when editing that file.
- ⚠ **NEVER `git push` without Bryan explicitly asking.** Every push is a billed
  Netlify production deploy.
