# Libo Dev — portfolio

Personal site for Libo Dev with two personalities, switched by the big
toggle on the home page:

| Mode | Theme | Pages |
| --- | --- | --- |
| **AI** | ASCII terminal — black bg, white text, purple links, UI drawn in characters | Home · Projects · Experience · Dev Diary |
| **Games** (Libo Dev) | dark pixel art — black bg, Pico-8 palette; the chrome is pixel art (chunky borders, hard shadows), the type is a normal sans | Home · Games · Jams · Videos |

Built with [Astro](https://astro.build). No client framework — just vanilla
JS for the toggle and the canvas effects:

- **Mode sweep** (`src/components/ModeSweep.astro`): flipping the toggle runs
  a conversion wave made of the destination mode's matter — purple ASCII
  static when switching to AI, dark cold pixels when switching to games —
  sweeping horizontally toward the side that was toggled, then peeling away
  to reveal the new theme. The leading edge is near-flat; the wake trails
  with jittered cells.
- **Triangle** (`src/components/AsciiTriangle.astro`): a 3D triangle on the
  home hero, rasterized to text at ~20fps — ASCII shading ramp in AI mode,
  block "pixels" in games mode.

Client-side navigations in AI mode type the page title out with a solid
cursor that starts blinking when done; pages otherwise cut in with no fade.
On a full load of the home page the dancer pops up from its ground line
(`HeroAnimation.astro`). Everything else is there from the first paint. All
effects respect `prefers-reduced-motion` (the sweep falls back to a cross-fade;
typing is skipped).

## Editing the themes

Every color, font, radius, and shadow lives in **`src/styles/theme.css`** as
CSS custom properties, defined once per mode:

- `html[data-mode="ai"]` — the black & white ASCII terminal palette
- `html[data-mode="games"]` — the dark Pico-8 pixel-art palette

Change a token there and it applies everywhere; components never hard-code
values.

## Editing content

Projects, games, experience, and diary entries live in Markdown collections under
`src/content/`. Each Markdown file is one expandable detail page: frontmatter
holds the preview metadata and links, while the body holds the full entry.

Smaller sections stay in `src/data/content.json`: videos, education, honors,
and the skills chips. Jams are Markdown entries in `src/content/jams/`
(`title` is the game's name; `jam` and `theme` show at the bottom of the card). To add
one of the JSON sections, append an object to its
matching array (order doesn't matter):

- `date` — sortable, `"YYYY-MM"` (or just `"YYYY"` if you don't know the
  month). Pages auto-sort newest-first on this.
- `period` — the date text actually displayed ("July 2026", "2024 - Present").
- `featured: true` — on a project or game Markdown entry, shows it on the home page.
- `image` (optional) — on a project or game, a screenshot shown in the card:
  drop the file in `public/images/` and set `"image": "/images/foo.png"`
  (full `https://` URLs work too). Every visitor downloads every entry image, so
  save it as WebP, at most 1000×720, ideally under 50 KB.

Everything else:

| What | Where |
| --- | --- |
| Name, socials, nav | `src/data/site.ts` |
| Dev diary posts | drop a `.md` file in `src/content/diary/` |

## How the mode toggle works

- `<html data-mode="ai|games">` drives everything: theme tokens, which nav
  set renders, and which home panel shows.
- An inline script in `src/layouts/Layout.astro` resolves the mode before
  first paint (no flash): pages pass `mode="ai"` or `mode="games"` to force
  it, while the home page (`mode="auto"`) restores the visitor's last choice
  from `localStorage`.
- The big switch on home (`src/components/ModeToggle.astro`) is the
  full-size two-sided toggle, stylized per mode (terminal box with a
  bracketed inverse-video thumb / pixel-art slab). It dispatches a
  `libo:modeswap` event; `ModeSweep.astro` runs the conversion wave and
  flips the attribute under it. Visiting any games page switches you into
  games mode and vice versa.

## Commands

```sh
npm install
npm run dev      # localhost:4321/
npm run build    # output in dist/
npm run preview
```

## Deploying

Cloudflare Workers Builds is connected to this repository with `main` as the
production branch. The existing Worker is named `portfolio` and serves Astro's
static build through `wrangler.jsonc`.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Static assets directory: `dist`
- Node.js version: `22` (from `.nvmrc`)

Cloudflare installs dependencies with `npm ci`, so keep `package.json` and
`package-lock.json` in sync. Every push to `main` triggers a production
deployment.
