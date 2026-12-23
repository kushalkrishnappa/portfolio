# DESIGN.md: the TUI system

A terminal-UI portfolio after ironclad.sh and WebTUI. Spec and decisions:
`docs/superpowers/specs/2026-12-23-tui-redesign-design.md`. When this file and the
code disagree, the code wins; fix this file.

## Foundation

- **WebTUI** (`@webtui/css`, MIT) supplies the base, the `box-` utility and the
  components (typography, button, badge, table, input, textarea, pre, separator),
  imported in `src/app/globals.css`. Layer order is
  `theme, base, utils, components, site, utilities`, so Tailwind utilities still win.
- **Type**: JetBrains Mono everywhere (`--font-mono` via next/font), 15px, line
  height 1.5. Size and space in `ch` and `lh` so everything sits on the character grid.
- **Prose wraps on words**: WebTUI's `word-break: break-all` is overridden.

## Themes

`data-webtui-theme` on `<html>`. Osmium is the default; the picker (status bar, key `t`)
offers catppuccin-mocha, gruvbox, nord, everforest, vitesse-black and catppuccin-latte
(light). An inline head script applies the saved theme before paint.

Use only theme variables, never hex values:

| Var | Use |
|---|---|
| `--background0..3` | page, status bar / surfaces, raised, pane borders |
| `--foreground0` / `.hi` | headings, key phrases, numbers |
| `--foreground1` | body copy |
| `--foreground2` / `.dim` | metadata, chrome, de-emphasised text |
| `--accent` / `.accent` | the ONE accent: prompts, jump keys, the critical path |
| `--ok`, `--info`, `--warn` | sparing state colours (status dots, diagram arrows) |

Every text token above is ≥4.5:1 on `--background0` and `--background1` in all seven
themes (measured in the browser, 2026-12-23). Where a theme fell short, `globals.css`
overrides it per theme: nord's accent, vitesse's green, gruvbox's info (aqua),
everforest's and latte's `--foreground1`, latte's `--background1` (mantle), and
`--dim` (`.dim`, and any secondary text in component CSS) with `--dim-mix` (how much `--foreground2` goes into `.dim`; default 50%).

## Furniture

- **Pane** (`components/tui/Pane.tsx`): rounded WebTUI box, its `<h2>` title cut into
  the top border as `[n] name`; the border brightens on hover/focus-within.
- **Status bar** (`StatusBar.tsx`): sticky, `kushal@krishnappa`, numbered section
  links (keys 1–8), theme select, résumé download.
- **Hero**: name as `<h1>`, role and availability under it, the résumé/email/github/linkedin
  buttons; to its right a `systemctl status kushal.service` block (roles as the CGroup
  tree, real milestones as journal lines), aria-hidden with an sr-only caption.
- **Footer**: vim-style statusline.
- **ASCII diagrams**: `<pre>`, aria-hidden with a caption; bright = key path,
  dim = context, accent = the critical component.

## Motion

Terminal-native and once only: the blinking `.cursor`, typing/boot reveals and bars
filling on enter. Server HTML is always the final state; `prefers-reduced-motion`
turns all of it off.

## OG card and embed

`opengraph-image.tsx` draws an Osmium terminal window (JetBrains Mono subsets in
`src/assets/og`). `/embed` is a single `$ whoami` box for iframe signatures, where
the name must dominate.
