# TUI redesign — design spec (2026-12-23)

Replaces the Field Manual home with a terminal-UI portfolio after ironclad.sh /
WebTUI. Decisions were made by Kushal before going AFK (brainstorm Q&A, 2026-12-23):

| Question | Decision |
|---|---|
| Base | Fresh branch `feat/tui-redesign` off origin/main |
| TUI-ness | TUI-styled, **recruiter-first**: role, impact, contact readable in 10 s with no typing |
| Palette | **Multi-theme switcher**, Osmium default (+ Catppuccin, Gruvbox, Nord, Everforest, Vitesse) |
| Shipping | Commit often, push branch, draft PR, **never merge** |
| Approval | No mock gate; build directly, iterate with Impeccable critiques |
| Content | Marketing-first rewrite allowed (goldmine); floor: no false authorship, no confidential internals |
| CSS | `@webtui/css` + `@webtui/theme-*` (all MIT) on top of Tailwind v4 |
| Motion | Terminal-native and subtle (boot/typing once, cursor, bars fill on enter); none under reduced-motion |

## Page (one scroll, tmux-like panes)

1. **Status bar** (sticky): `kushal@kushalkrishnappa.com` · `[1 about] [2 impact] [3 work] [4 projects] [5 stack] [6 writing] [7 contact]` · theme picker · `[résumé]`. Number keys jump; `t` cycles theme (hints in the nav and footer; no `?` overlay — it would repeat them).
2. **Hero pane**: `$ whoami` → name (dominant, legible in an iframe embed), role, "MS CS @ Northeastern · open to full-time May 2027", one hero metric (MTTR 5 h → 10 min across 9,000+ VMs), action buttons (Résumé, Email, GitHub, LinkedIn).
3. **Impact**: headline numbers, each with one ≤45-char context line (no bare numbers).
4. **Experience**: one pane per employer, title on the border (lazygit-style), period/role, 3–5 bullets.
5. **Case studies**: the strongest stories from `src/data/manual.ts` (alert bell, AI Identity, fleet reconciliation, rollout safety, release gate, tenant isolation, harness, data platform), each with an **ASCII box diagram** in `<pre>` (Oxide-style: bright/dim lines, one accent) + problem / what I built / result.
6. **Side projects**: `ls -l`-style list (Beacon, temporal-onprem-stack, codeflow, ebpf-http-scan).
7. **Stack**: `tree`-style skill groups.
8. **Education / publications / certifications**: compact table.
9. **Writing**: latest posts as a log; `/blogs` restyled to match.
10. **Contact**: TUI form (existing `/api/contact`), links.
11. **Footer**: vim-style statusline.

`/embed` (iframe signature) and `/blogs` move to the same TUI shell. Field Manual
components, GSAP and Lenis are deleted once nothing imports them.

## Rules

- Theme = `data-webtui-theme` on `<html>`, set by an inline head script from
  localStorage before paint (no flash); picker writes it back.
- WebTUI's base sets `word-break: break-all`; prose overrides it to `normal`.
- Layer order: `@layer theme, base, utils, components, utilities;` so Tailwind
  utilities still win.
- Accessibility: real headings/landmarks, ASCII art `aria-hidden` with a text
  equivalent, visible focus, keyboard shortcuts never hijack inputs, contrast
  checked per theme.
- Mobile: panes stack, no horizontal scroll; ASCII diagrams scroll inside their
  own box or swap to a compact version.
- Tests: vitest data tests kept green; lint + build pass before every push.
