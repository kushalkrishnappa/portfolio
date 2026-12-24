# DESIGN.md: the blueprint system

A recruiter-first engineering drawing: paper, ink, ruled boxes, one red. Spec and
decisions: `docs/superpowers/specs/2026-12-24-blueprint-focus-design.md`. When this
file and the code disagree, the code wins; fix this file.

## Foundation

Plain CSS in `src/app/globals.css` (blog rules in `src/app/blogs/blogs.css`). One
light theme.

| Var | Value | Use |
|---|---|---|
| `--paper` | `#f6f1e6` | page and box backgrounds |
| `--ink` | `#14213d` | text, borders, shadows |
| `--soft` | `#4a5470` | labels, metadata, tags |
| `--red` | `#b8321a` | the one accent: role line, key figures, primary button, focus ring |
| `--grid` | `rgba(20,62,130,.09)` | 24px blueprint grid behind the page |

- **Type**: IBM Plex Serif for headings and body (17px, line height 1.6; falls back to
  Georgia, which also supplies `→`). IBM Plex Mono for labels, nav, buttons, tags and
  forms. Both load through next/font.
- **Borders**: ink rules, mostly 2px, square corners. The headline metric gets a 3px
  double red border, slightly tilted.
- **Buttons** (`.btn`): 2px ink border with a 4px offset solid shadow; hover moves the
  button into the shadow. `.btn.red` is the primary action.

## Components (`src/app/components/site/`)

- `Header`: sticky nav, résumé, email, Pause motion.
- `Hero`: framed name, role, lede, buttons, the `FleetGame` plate and a drawing
  title block of facts.
- `Impact`: headline figures, each with context and a case link.
- `Work`: cover-flow case carousel with canvas plates (`src/lib/plates.ts`) and a
  detail panel.
- `Experience`, `Skills`, `Education`, `AlsoBuilt`, `Contact` (`ContactForm`,
  `CopyEmail`), `Footer`.
- `motion.tsx`: shared pause and reduced-motion state.

## Motion

- One **Pause motion** control in the header stops the site's motion. The carousel
  also has its own slideshow play/pause.
- `prefers-reduced-motion` is respected: motion starts paused and there is no
  auto-advance. A game round the visitor starts still runs.
- Only the centred case animates.
- The hero game (`src/lib/fleetGame.ts`, rules in `fleetSim.ts`) is labelled a
  simulation, on screen and to screen readers.

## OG card and embed

`opengraph-image.tsx` draws the card on gridded paper with an ink frame (IBM Plex
Mono subsets in `src/assets/og`). `/embed` is a single bordered card for iframe
signatures, where the name must dominate. The favicon is an ink "kk" on paper.
