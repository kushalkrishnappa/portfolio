---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

## Direction contract

THESIS (user-decided 2026-12-23, supersedes Monumental Nameplate / Field Manual / v3
Signal): a terminal-UI portfolio after ironclad.sh and WebTUI. TUI-styled but
recruiter-first: role, impact and contact readable in 10 seconds with no typing.

OWN-WORLD: WebTUI (@webtui/css) panes with titles cut into rounded borders, JetBrains
Mono on a character grid (ch/lh), a multi-theme picker (Osmium default; catppuccin,
gruvbox, nord, everforest, vitesse, latte light), one accent per theme, dim/bright
hierarchy, ASCII diagrams, neofetch hero, vim statusline footer.

STORY: status bar with numbered jumps → neofetch hero (name, pitch, hero metric,
résumé/email/github/linkedin) → impact numbers → experience timeline → case studies
with ASCII architecture → stack tree → education/certs → writing log → contact form.

FIRST VIEWPORT: the name as h1, dominant and legible (also the /embed signature);
neofetch facts to its right; impact bar visible below on desktop.

MOTION: terminal-native, once: boot reveal, blinking cursor, bars fill on enter;
none under reduced motion. SSR is the final state.

Spec: docs/superpowers/specs/2026-12-23-tui-redesign-design.md. DESIGN.md documents
the built system.
