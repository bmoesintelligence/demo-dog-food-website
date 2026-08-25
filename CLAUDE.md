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

## Design system — NOT YET DECIDED

**Nothing here is chosen. Do not invent it and do not copy Example Teriyaki's.**

What has to be settled before any section gets built:

- Overall feeling, in a phrase, plus what it is NOT.
- **Colour tokens** (`root.less` `:root`): token, value, role. Alias the kit's
  semantic vars (`--primary`, `--headerColor`, `--bodyTextColor`) rather than putting
  raw hex in components.
  ⚠ The kit ships `--primary: #ff6a3e`, which is **2.84:1 on white**. `.cs-topper` is
  `color: var(--primary)` globally, so **every topper on an unmodified kit site fails
  AA.** Whatever accent gets picked will probably need a darkened twin token for small
  text, with the accent itself reserved for fills.
- **Fonts** (self-hosted woff2 in `src/assets/fonts/`): families and roles.
  ⚠ If a single-weight display face is chosen (Anton, Bebas), asking it for `700`
  gives a browser-synthesised bold with no error. If a variable face is chosen,
  declare its full range (`font-weight: 300 900`) in the `@font-face` or the browser
  smears the rest itself.
- **Recurring component idioms**, written down once they exist, so later sections copy
  rather than reinvent.

**The one hard constraint: it must not read as Example Teriyaki.** Two demos in one
portfolio that share a look are worth less than one.

## Architecture gotchas — NONE YET

Highest-value section in this file once the build starts. Write things down the moment
they are found: stacking contexts, where the page background lives, decorative layers,
animation knobs, anything that broke silently.

Anything that turns out to be true of EVERY site belongs in
`~/BMoes_Intelligence/CLAUDE.md` instead, not here.

## Page structure — NOT YET BUILT

`src/index.html` exists as the stripped kit shell. Nothing has been designed.

Decide and record here: single page or multi-page, section order, and which stylesheet
each section lives in. Example Teriyaki is a single page; that is a reasonable default
for a demo, but it is not automatic.

⚠ **Use `npm run create-page -- "Name"` for any interior page, not hand-rolled files.**
It builds the title as `Page Name | Client | City, State` from `_data/client.js`, which
is already filled in, so titles will come out correct.

## Image sources — NONE YET

⚠ **Record every image here as it is added**, with its licence and whether attribution
is required. Example Teriyaki's photography is Vecteezy free-licence, attribution
required, and the credit shipping in the footer is a licence condition rather than
decoration — dropping it during a redesign puts the site out of compliance.

| File | Source | Licence |
|---|---|---|
| _(none yet)_ | | |

## Status / open questions

- **Design direction undecided.** Blocks everything below it.
- **No Netlify site yet.** `client.js` falls back to
  `https://demo-dog-food-website.netlify.app`, which is a **guess** matching the
  teriyaki naming pattern. Netlify's `URL` env var overrides it on real builds, so the
  guess only affects local builds — but confirm the subdomain when the site is created.
- **No `og:image` card.** The url is absolute and points at
  `/assets/images/og-card.jpg`, which does not exist yet. Ship a real 1200×630 there
  and passthrough-copy it (**never** `getUrl` — scrapers cache by url and a content
  hash breaks that).
- **No favicons.** The kit's defaults are still in place.
- **Fonts are still the kit's Roboto** (`src/assets/fonts/`, and preloaded in
  `base.html`). Whatever gets chosen has to replace both the files and those
  preload tags — a preload pointing at a font that no longer exists 404s on every
  page and nothing errors.
- **Not on `shorelinewebdesign.com/work/` yet.** When it goes up it is a
  **"Demo build"** chip, not "Live site", the same as Example Teriyaki in row 03 —
  and the copy has to say the business is fictional.
- **Not pushed anywhere.** No GitHub remote, no Netlify project.

## Deployment / launch

- **Netlify** (`netlify.toml`: publish `public/`, `npm run build`). `public/` is
  gitignored so Netlify builds fresh; stale local artifacts never ship.
- The `X-Robots-Tag` header in `netlify.toml` is load-bearing — see the noindex rule
  above. Do not remove it when editing that file.
- ⚠ **NEVER `git push` without Bryan explicitly asking.** Every push is a billed
  Netlify production deploy.
