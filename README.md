# Wayback09 — Portfolio

Personal portfolio site for Wayback09 (full-stack and systems developer):
Minecraft launcher/plugins/mods, a Discord bot, and desktop editors built
with Go, Java, Rust, and JavaScript.

## Run locally

No build step — it's a plain static site. Either open `index.html` directly,
or serve it locally:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy (GitHub Pages)

Pushing to `main` publishes it via GitHub Pages:
<https://wayback09.xyz/>

## Structure

- `index.html` — the page (static markup, no JavaScript required)
- `css/styles.css` — all site styles
- `favicon.svg` — site icon
- `wayback.jpeg` — source artwork for the hero portrait (converted to colored
  half-block text inside `index.html`; the JPEG itself is not loaded by the page)

## Affiliate links

The Contact section includes two disclosed affiliate cards, both using
`rel="sponsored noopener noreferrer"`:

- **NamesLink** — <https://tolt.link/wayback>, styled with NamesLink's brand palette.
- **Enzonic** — <https://enzonic.com/r/CQ3WBGRL>, styled with Enzonic's lime-on-dark palette.

This site replaces the previous Next.js portfolio that lived in this repo
(`wayback09.github.io`); that version is preserved in git history and can
be restored from the commit before "Replace site with static portfolio".
