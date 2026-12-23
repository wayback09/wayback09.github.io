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

## Affiliate links

- The Contact section includes a NamesLink affiliate card linking to
  <https://tolt.link/wayback> (`rel="sponsored noopener noreferrer"`, disclosed
  on-page). Styled with NamesLink's brand palette in `css/styles.css`.

This site replaces the previous Next.js portfolio that lived in this repo
(`wayback09.github.io`); that version is preserved in git history and can
be restored from the commit before "Replace site with static portfolio".
