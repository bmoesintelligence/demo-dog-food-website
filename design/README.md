# design/

Source art for this site. **Nothing in here is part of the build, and nothing in
`src/` may reference it.**

## Why it is not in `src/assets/`

`src/assets/favicons`, `fonts` and `svgs` are passthrough-copied to `public/`
verbatim. Anything dropped into `src/assets/` therefore risks deploying at full
resolution to every visitor, whether or not a page links to it. Full-size comps,
layered exports and original photography are exactly the files that hurt there.
On one earlier site ~1MB of unused wordmark revisions was shipping on every deploy
before this was caught.

Images the site actually renders go in `src/assets/images/` and are pulled through
the sharp plugin with `{% getUrl %}`, which is what resizes and re-encodes them.

## What goes where

| Folder | Contents |
|---|---|
| `logo/` | Figma exports of the wordmark and icon. The source for anything rasterised (favicons, share card), because those have no stylesheet to inherit colour from |
| `comps/` | Layout comps and design explorations |
| `photography/` | Originals, before any resizing. Record the licence for every one |

## ⚠ Licensing

If any photography is stock, **write down the licence and whether attribution is
required, before using it.** A free licence that requires credit puts the site out
of compliance the moment the credit is dropped, and that is easy to do by accident
during a redesign. Record it in the site's `CLAUDE.md`, not just here.

## Tracking

`.gitignore` ignores `design/*` but keeps this README, so the folder is documented
in the repo without the heavy files riding along in git history.
