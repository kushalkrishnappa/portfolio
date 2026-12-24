# kushalkrishnappa.com

Portfolio of Kushal Krishnappa, backend & platform engineer. Live at **[kushalkrishnappa.com](https://kushalkrishnappa.com)**.

A single page styled like a terminal UI: panes with titles cut into their borders, a tmux-style status bar, `systemctl status` for a bio, ASCII diagrams for the case studies. It is built for a recruiter skimming for a minute: nothing needs typing, and every section reads without JavaScript.

## Stack

- **Next.js 15** (App Router, mostly static) · **React 19** · **TypeScript**
- **[WebTUI](https://webtui.ironclad.sh)** CSS for the terminal look, plus **Tailwind CSS v4** for layout
- **7 colour themes** (Osmium by default, one light theme), switched with `t` and remembered per browser
- **Netlify** hosting; a serverless route (`/api/contact`) sends the contact form through Gmail with **Nodemailer**
- **Vitest** for the data, parsing and link checks

## Things worth a look

- **Keyboard:** `1`–`7` jump between sections, `t` cycles the theme, `↑` `↓` move through the case studies. The single-key shortcuts can be switched off from the footer (`keys: on`), so speech input can't fire them by accident.
- **Motion that respects people:** section titles and diagrams draw in on scroll via CSS scroll timelines; nothing animates under `prefers-reduced-motion`, and browsers without scroll timelines get static content.
- **Accessibility:** decorative terminal glyphs are hidden from screen readers, touch targets are at least 44px on phones, and high-contrast (forced colours) mode keeps every control and chart visible.
- **Print:** a print stylesheet turns the page into a clean document, with contact details and headline numbers on page 1.
- **Writing:** posts live on a separate blog, which publishes a `posts.json` manifest; this site reads it at build time (`src/lib/blog.ts`) and is rebuilt through a Netlify build hook when a post goes out.
- **`/embed`:** a small signature card made for iframes in emails and messages.

## Run it

```sh
npm install
cp .env.example .env.local   # Gmail address + App Password for the contact form
npm run dev                  # http://localhost:3000
npm test                     # vitest
npm run build                # production build
```

The contact form needs `EMAIL_USER` and `EMAIL_PASS` (a Gmail App Password). `BLOG_MANIFEST_URL` is optional and defaults to the public blog manifest.

## Layout

```
src/app/                  routes: / · /blogs · /embed · /api/contact · 404, OG image, sitemap, robots
src/app/components/tui/   status bar, panes, themes, and one component per section
src/data/                 the content: experience, case studies, education, skills
src/lib/                  contact-form parsing, blog manifest fetch
```
