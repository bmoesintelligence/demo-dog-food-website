# Example Dog Food — demo brand website

A dog food brand website built as a portfolio piece. **The business does not exist.**
Every name, address and phone number on it is deliberately fictional, and the site
carries `noindex` so it can never turn up in search.

## What this is

Shoreline Web Design builds marketing sites for small businesses. Prospects want to
see range before they commit, and a real client's site is not always the right thing
to show. This is a complete build of a brand site that exists purely to be looked at.

It is **not** a template, and not a starting point for another project. It is one
finished thing.

It is also the second of these, after [Example Teriyaki](https://demo-teriyaki-website.netlify.app/).
The two are deliberately unalike: two demos that share a look are worth less than one.

## Why the details are obviously fake

The contact details use the namespaces reserved for exactly this purpose, so none of
them can be dialled, visited or emailed by accident:

- `(999) 999-9999` — 999 is not an assigned NANP area code
- `123 Example Street, Anytown, WA` — RFC 2606's reserved placeholder namespace
- `hello@example.com` — reserved domain, cannot receive mail

The brand name sits in the same namespace on purpose. Pet food is a crowded category,
and an invented-but-plausible name risks colliding with a company that actually exists.

## Running it

```bash
npm install
npm start          # dev server with hot reload
npm run build      # production build into public/
npm run preview    # production build, then serve it
```

## Stack

[CodeStitch Intermediate Website Kit (LESS)](https://github.com/CodeStitchOfficial/Intermediate-Website-Kit-LESS)
v2.0.1, on [Eleventy](https://www.11ty.dev/) with LESS and the sharp images plugin,
deployed to Netlify. No CMS, no blog, no dark mode: all three were stripped at
scaffold time.

## Layout

| Path | What |
|---|---|
| `src/` | Everything you edit |
| `src/_data/client.js` | The fictional business details, and the reasoning behind each |
| `src/assets/less/` | Styles. `root.less` tokens and globals, `critical.less` above the fold, `local.less` below it |
| `design/` | Source art. Gitignored, never referenced by the build |
| `public/` | Generated. Gitignored, never edit |

---

Built by [Shoreline Web Design](https://www.shorelinewebdesign.com).
