# codeforfire.github.io

The CodeForFire website, home of three apps:
[Lagebuch](https://github.com/CodeForFire/lagebuch) (offline incident
documentation for the command vehicle, at `/lagebuch/`),
[FwAssist](https://github.com/CodeForFire/FwAssist) (small offline helpers for
the phone, at `/fwassist/`) and
[Freizeichen](https://github.com/CodeForFire/freizeichen) (dials `tel:` links on a
Bluetooth phone, at `/freizeichen/`). The landing page at `/` presents them equally.
Built with
[Astro Starlight](https://starlight.astro.build/), deployed to GitHub Pages at
**<https://codeforfire.github.io/>**.

The site content is German, because its readers are German fire brigades. This
README and the code comments are English, matching the split used in the app
repository.

## Where the content comes from

Most pages are written here, in `src/content/docs/`. Some content is owned by
the app repositories and copied in at build time by `scripts/sync-docs.mjs`:

| On this site | Source |
|---|---|
| `lagebuch/datenschutz` | `CodeForFire/lagebuch` `docs/datenschutz-und-sicherheit.md` |
| demo animation | `CodeForFire/lagebuch` `docs/demo/einsatz-flow.gif` |
| screenshots on `lagebuch/rundgang` | `CodeForFire/lagebuch` `docs/screenshots/` |
| FwAssist icon | `CodeForFire/FwAssist` `docs/play/icon-512.png` |
| screenshots on `fwassist` | `CodeForFire/FwAssist` `docs/screenshots/` |
| screenshots on `freizeichen` | `CodeForFire/freizeichen` `docs/screenshots/` |

The text of `/freizeichen/` is written here, from that app's README.

Lagebuch used to live at the root; `astro.config.mjs` redirects the old
addresses (`/download/`, `/rundgang/`, …) to `/lagebuch/…`.

The hotspot positions on `rundgang` (`src/data/rundgang.ts`) are percentages
of the 1920×1032 frame `make screenshots` renders. The build fails if a
screenshot is missing or changes size, and warns about a new screenshot that is
not part of the tour yet. After a visual change in the app, re-check the
positions with `npm run dev`.

Everything the script writes is gitignored — never edit those files here, edit
them in the app repositories. The script fails the build if a source file has
moved, rather than quietly dropping a page.

Fonts, colours, the helmet, the favicon and the icons of Lagebuch and Freizeichen come from
[CodeForFire/brand](https://github.com/CodeForFire/brand). Unlike the content
above they are committed here: `brand.json` names the release and the files, and
CI fails if one was edited in this repository. To update, change `version` and
`commit` in `brand.json`, run `python3 scripts/brand-sync.py`, and open a pull
request with pictures from before and after. `src/styles/custom.css` only
assigns the brand's colours to Starlight's variables.

Because an automatic cross-repo trigger would need a token with write access to
this repository, the site rebuilds **nightly** (and on demand via *Actions →
Pages → Run workflow*). A change to the Datenschutz page or a fresh
`make screenshots` in any of the apps therefore appears here within a day.

## Developing

Needs Node 22.19 or newer (see `.nvmrc`) and checkouts of
`CodeForFire/lagebuch`, `CodeForFire/FwAssist` and `CodeForFire/freizeichen`. The
sync script looks for each in `$LAGEBUCH_PATH` / `$FWASSIST_PATH` /
`$FREIZEICHEN_PATH`, then `.<name>/`, `../<name>` and `../../<name>`.

```bash
npm install
npm run dev       # syncs, then serves on http://localhost:4321/
npm run build     # syncs, then builds into dist/
npm run preview   # serve the built site
npm test          # checks the built site in dist/
```

`npm run sync` on its own refreshes the imported content. It prints the commit
it read from, so a stale checkout is visible rather than silently shipped.

### Link preview

`public/preview.png` is the picture shown when somebody shares a link. It is a
screenshot of `social/preview.html`. After a change there, run `npm run sync` and
render it again with Chromium or Chrome:

```bash
chromium --headless --allow-file-access-from-files --hide-scrollbars \
  --window-size=1280,640 --screenshot=public/preview.png social/preview.html
```

## Contributing

Issues and pull requests are welcome. Community guidelines, the code of conduct
and the security policy live in the
[CodeForFire org defaults](https://github.com/CodeForFire/.github).

Commits must be [DCO signed off](https://developercertificate.org/)
(`git commit -s`) and cryptographically signed (`git commit -S`); `main`
rejects anything else.
