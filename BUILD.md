# BUILD.md — Single-page portfolio (modeled on tim-gesemann.dev)

How to build the site: stack, folders, routes, sections, data, the contact form and its backend, legal pages, the Present feature, and the build order. Look and motion are in [UI.md](./UI.md).

This builds on your existing `content.json` (profile, experience, projects, achievements, timeline). It adds a `skills` list and a small `contactForm` config; everything else is reused.

---

## 1. What the reference site is

A one-page personal site for a developer. Reading its content, the page has:

| Part | Content |
|---|---|
| Header | Logo mark, four anchor links (Skills, My Work, Experience, Contact), four social icons |
| Intro | Greeting, "my name is", name, tagline, one-sentence bio, **Get in touch** button, profile photo |
| Skills | "I'M GOOD AT THIS": a row of technology logos, each linking to the technology's site |
| Work | "THINGS, I WORKED ON": six projects, each with title, description, technology list and an external-link icon |
| Experience | Years with role, company and period for each job |
| Contact | "CONTACT ME": form with Name (50), Email (50), Subject (50), Message (500), live counters, clear buttons, consent checkbox, Send, spam-protection notice, and a friendly invitation |
| Footer | Imprint, Privacy Policy, Cookie Policy, copyright |
| Extra pages | Imprint, Privacy Policy, Cookie Policy |
| Tech | Built with SvelteKit, TypeScript and SCSS, hosted on Vercel, with GitHub Actions for CI/CD |

**Our version:** the same page and flow with your content, plus three things carried over from earlier: a data-driven `content.json` you can extend, a **Present** button, and a horizontal year-based timeline for Experience.

---

## 2. Stack

| Layer | Choice | Note |
|---|---|---|
| Framework | Vite + React + TypeScript | Keeps your current project. SvelteKit (the reference's choice) works equally well |
| Styling | Tailwind CSS + CSS variables | Tokens in UI.md §2 |
| Motion | CSS transitions + a little `motion` (Framer Motion) for the sliding year underline | |
| Content | `content.json` validated by Zod | |
| Icons | `lucide-react` (UI), `react-icons/si` (technology and brand logos) | |
| Form backend | One serverless function (`api/contact.ts`) on Vercel or Netlify | §7 |
| Email delivery | Resend (or Formspree if you want no backend code) | §7 |
| Spam protection | Cloudflare Turnstile (or Google reCAPTCHA v3, as the reference uses) | §7 |
| Present exports | `pptxgenjs`, `qrcode`, print stylesheet | §9 |
| Hosting and CI | Vercel + GitHub Actions (lint, type-check, content check, build) | |

```bash
npm i react-router-dom zod motion lucide-react react-icons pptxgenjs qrcode
npm i -D tailwindcss postcss autoprefixer
```

---

## 3. Folder structure

```
portfolio/
├─ BUILD.md  UI.md  content.json
├─ api/
│  └─ contact.ts                  # serverless function for the form
├─ public/
│  ├─ cv.pdf
│  └─ images/ { portrait.webp, portrait.png, projects/ }
├─ scripts/
│  ├─ add-experience.mjs  add-project.mjs  add-achievement.mjs
│  ├─ sync-timeline.mjs           # regenerates the timeline array
│  └─ check-content.mjs           # validates content.json and image paths
├─ src/
│  ├─ content/schema.ts           # Zod schemas (content and contact form)
│  ├─ lib/ { timeline.ts, deck.ts, export/ }
│  ├─ components/
│  │  ├─ Header, Footer, Button, Tag, SafeImage
│  │  ├─ Intro, SkillsRow, SkillTile
│  │  ├─ ProjectCard, ProjectGrid
│  │  ├─ YearNav, ExperienceTrack, TimelineCard
│  │  ├─ ContactSection, ContactForm, Field, CharCounter, ClearButton, ConsentCheckbox
│  │  └─ PresentMenu, SlideView
│  ├─ pages/ { Home, Present, Imprint, PrivacyPolicy, CookiePolicy, NotFound }.tsx
│  ├─ hooks/ { useScrollSpy, useYearScrollspy, useMagnetic }.ts
│  ├─ styles/ { tokens.css, print.css }
│  └─ main.tsx
└─ package.json
```

Principle: your text lives in `content.json`, not in components.

---

## 4. Routes

| Path | Page |
|---|---|
| `/` | Home, one page with anchors `#skills`, `#work`, `#experience`, `#contact-me` (the Intro has no anchor; it is the top) |
| `/present` | Slideshow (`?mode=presenter`, `kiosk`, `handout`) |
| `/imprint` | Imprint (optional; required by German law, usually not needed elsewhere) |
| `/privacy-policy` | Privacy Policy (needed because the form collects personal data) |
| `/cookie-policy` | Cookie Policy (needed if you use analytics or spam protection that sets cookies) |
| `*` | Not found, with a link home |

> The policy pages are standard for a site with a contact form. This is not legal advice; check the rules that apply to you and use a generator or a lawyer for the final text.

---

## 5. Content (`content.json`)

Existing keys stay as they are: `profile`, `experience`, `projects`, `achievements`, `timeline`. Add:

```json
"skills": [
  { "name": "React",       "icon": "SiReact",       "url": "https://react.dev" },
  { "name": "TypeScript",  "icon": "SiTypescript",  "url": "https://www.typescriptlang.org" },
  { "name": "Tailwind CSS","icon": "SiTailwindcss", "url": "https://tailwindcss.com" },
  { "name": "Node.js",     "icon": "SiNodedotjs",   "url": "https://nodejs.org" },
  { "name": "Python",      "icon": "SiPython",      "url": "https://www.python.org" },
  { "name": "Django",      "icon": "SiDjango",      "url": "https://www.djangoproject.com" },
  { "name": "PostgreSQL",  "icon": "SiPostgresql",  "url": "https://www.postgresql.org" },
  { "name": "Firebase",    "icon": "SiFirebase",    "url": "https://firebase.google.com" },
  { "name": "Git",         "icon": "SiGit",         "url": "https://git-scm.com" }
],
"contactForm": {
  "invitation": "Questions, ideas, or a project in mind? Send a message and I'll get back to you within two days.",
  "limits": { "name": 50, "email": 50, "subject": 50, "message": 500 },
  "successMessage": "Message sent. I'll reply within two days."
}
```

Schema additions:

```ts
export const Skill = z.object({ name: z.string(), icon: z.string(), url: z.string().url() });
export const ContactForm = z.object({
  invitation: z.string(), successMessage: z.string(),
  limits: z.object({ name: z.number(), email: z.number(), subject: z.number(), message: z.number() }),
});
```

### Which section reads what

| Section | Anchor | Reads |
|---|---|---|
| Header | n/a | `profile.initials`, `profile.socials` |
| Intro | top | `profile.name`, `role`, `roleWords`, `bio`, `status`, `avatar` |
| Skills | `#skills` | `skills` (max 12 shown) |
| My Work | `#work` | `projects` (featured first, newest first); each project needs at least one link |
| Experience | `#experience` | `timeline` (jobs, projects and highlights, oldest to newest) |
| Contact | `#contact-me` | `contactForm`, `profile.contact` (email, WhatsApp) |
| Footer | n/a | `profile.name` and the current year |

Achievements appear as **highlights** (star markers) inside the Experience track, so awards sit next to the jobs and projects they came from. There is no separate Achievements section, matching the reference's four-section layout.

### Experience data flow
`timeline` in `content.json` is generated from `experience`, `projects` and `achievements` by `scripts/sync-timeline.mjs` (same logic as `lib/timeline.ts`). Run `npm run sync:timeline` after hand-editing; the `prebuild` script runs it for you.

### Images
All images live in `public/images/`. `npm run check` fails the build if a referenced file is missing, and `SafeImage` hides missing images gracefully at runtime (UI.md §6).

---

## 6. Sections: behaviour

**Header.** Scroll-spy highlights the link of the section in view (IntersectionObserver). Clicking a link smooth-scrolls to its anchor, offset by the 64px header (`scroll-margin-top: 80px` on each section). Social icons open in a new tab with `rel="noopener noreferrer"`.

**Intro.** **Get in touch** scrolls to `#contact-me` and focuses the Name field. If `profile.status` is set, show the status chip.

**Skills.** Tiles render the icon named in `skills[].icon` from `react-icons/si`; unknown names fall back to a generic code icon and log a warning in development.

**My Work.** Cards from `projects`. A project can have several links; icons choose by label: "Live demo" gets the external-link icon, "Source" gets the GitHub icon, anything else gets a generic link icon.

**Experience.** Year buttons are derived from the distinct `year` values in `timeline`; gaps are skipped. Clicking a year calls `scrollIntoView({ behavior: "smooth", inline: "start" })` on that year's first card; scroll-spy keeps the underline on the year currently at the left edge. Keyboard: `←` and `→` move one card, `Home` and `End` jump to the ends.

**Contact.** See §7.

---

## 7. Contact form

### 7.1 Client behaviour

| Behaviour | Detail |
|---|---|
| Fields | Name (50), Email (50), Subject (50), Message (500), limits from `contactForm.limits` |
| Counters | Show `used/limit` live; color change at 90% and 100% (UI.md §8); `maxLength` stops typing at the limit |
| Clear button | Appears when a field has text; clears it, refocuses the field |
| Validation | Zod schema shared with the server; validate on blur and on submit; show errors in plain words |
| Consent | Required checkbox with links to Cookie Policy and Privacy Policy; Send is disabled until checked |
| Spam check | Cloudflare Turnstile widget (invisible mode) or reCAPTCHA v3; the token is sent with the form |
| Honeypot | A hidden "website" field; if filled, the server silently accepts and discards |
| States | `idle`, `sending`, `success`, `error`; text for each in UI.md §8 |
| Keep data on error | Never clear the user's text when sending fails |

```ts
// src/content/schema.ts
export const ContactMessage = z.object({
  name:    z.string().trim().min(1, "Enter your name").max(50),
  email:   z.string().trim().email("Enter an email address like name@example.com").max(50),
  subject: z.string().trim().min(1, "Enter a subject").max(50),
  message: z.string().trim().min(1, "Write a message").max(500),
  consent: z.literal(true, { errorMap: () => ({ message: "Agree to the policies to send your message" }) }),
  token:   z.string().min(1),            // Turnstile / reCAPTCHA token
  website: z.string().max(0).optional(), // honeypot
});
```

### 7.2 Server function

```ts
// api/contact.ts  (Vercel serverless function; Netlify is similar)
import { ContactMessage } from "../src/content/schema";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const parsed = ContactMessage.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid input", issues: parsed.error.issues });
  const m = parsed.data;
  if (m.website) return res.status(200).json({ ok: true });           // honeypot hit: pretend success

  // 1. verify the spam-protection token
  const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret: process.env.TURNSTILE_SECRET!, response: m.token }),
  }).then(r => r.json());
  if (!check.success) return res.status(400).json({ error: "Spam check failed" });

  // 2. send the email
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Portfolio <contact@yourdomain.com>",
      to: [process.env.CONTACT_TO_EMAIL],
      reply_to: m.email,
      subject: `[Portfolio] ${m.subject}`,
      text: `From: ${m.name} <${m.email}>\n\n${m.message}`,
    }),
  });
  if (!r.ok) return res.status(502).json({ error: "Email provider error" });
  return res.status(200).json({ ok: true });
}
```

**Environment variables** (set in the host dashboard, never in the repo): `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `TURNSTILE_SECRET`; public: `VITE_TURNSTILE_SITE_KEY`.

**Server rules:** validate again on the server, limit to a few requests per IP per hour, never echo user input back unescaped, don't store messages unless you need to (and say so in the Privacy Policy).

**No-backend alternative:** point the form to Formspree or Web3Forms and drop `api/contact.ts`. You keep the same UI; counters, clear buttons and consent still work on the client.

---

## 8. Legal pages

- **Footer** links to Imprint (optional), Privacy Policy and Cookie Policy; they open as normal pages with the shared reading layout (UI.md §10).
- **Privacy Policy** should explain: what the form collects (name, email, subject, message), why, where it is processed (email provider, spam-protection provider, hosting provider), how long it is kept, and how to ask for deletion.
- **Cookie Policy** lists any cookies from spam protection or analytics. If you use none, say so; you may then not need a cookie banner (the consent checkbox on the form covers data processing).
- Keep the policy text in Markdown files (`src/content/legal/*.md`) so you can edit without touching components.

---

## 9. Present feature (carried over)

**Button:** header, right side, labelled **Present** (shortcut `P`).

**One source, many outputs.** `buildDeck(content)` creates a slide list from the content: Title → Skills → Projects (one each) → Experience (one each, with highlights) → Contact. All outputs render from that list.

| Option | What it does | How |
|---|---|---|
| Start slideshow | Full-screen deck in the browser | `/present`, Fullscreen API |
| Presenter view | Slides, notes, next preview, timer in a second window | `?mode=presenter` + `BroadcastChannel` |
| Download PowerPoint (.pptx) | Editable deck | `pptxgenjs`, uses `portrait.png` |
| Download PDF | One slide per page | `print.css` with `@page { size: 16in 9in; margin: 0 }`, `window.print()` |
| Kiosk mode | Auto-advance, loops | `?mode=kiosk&interval=8` |
| Copy share link | Link and QR code | Clipboard API + `qrcode` |
| Download Markdown | Plain-text outline | `lib/export/markdown.ts` |
| Print handout | One-page summary | `?mode=handout` |

Slideshow keys: `→`/`Space` next, `←` previous, `Home`/`End`, `F` fullscreen, `G` + number go to slide, `O` overview, `S` presenter view, `Esc` exit; swipe on touch. Slide look is in UI.md §11. Load `pptxgenjs` and `qrcode` only when chosen.

---

## 10. Adding new content later

**Option A: edit `content.json`.** Copy a record in `experience`, `projects`, `achievements` or `skills`, change values, add any image to `public/images/`, save, then run `npm run sync:timeline`. It appears in its section, in the Experience track and in every Present export.

**Option B: guided scripts.**

```bash
npm run add:experience
npm run add:project         # asks for at least one link
npm run add:achievement
npm run sync:timeline
npm run check               # validates data and image paths
```

```json
"scripts": {
  "add:experience": "node scripts/add-experience.mjs",
  "add:project": "node scripts/add-project.mjs",
  "add:achievement": "node scripts/add-achievement.mjs",
  "sync:timeline": "node scripts/sync-timeline.mjs",
  "check": "node scripts/check-content.mjs",
  "prebuild": "npm run sync:timeline && npm run check"
}
```

**Per-entry checklist:** specific title, dates as `YYYY-MM` or `YYYY-MM-DD`, at least one working link for projects, image file exists (under 300 KB, 16:10), tags reuse existing ones.

---

## 11. Performance, SEO, CI

- WebP images with explicit width and height; the portrait loads eagerly, everything else lazily.
- Self-hosted or preloaded fonts, `font-display: swap`.
- `<title>`, meta description, canonical URL and Open Graph image; `sitemap.xml`, `robots.txt`. The reference page's description states author, location and purpose in one sentence; do the same.
- Add structured data (`Person` JSON-LD) with your name, role and social profiles.
- GitHub Actions on every push: install, lint, type-check, `npm run check`, build; Vercel deploys from `main`.
- Lighthouse targets: Performance 90+, Accessibility 100, SEO 100.

---

## 12. Build order

| Step | Work | Done when |
|---|---|---|
| 1 | Scaffold, tokens, fonts (UI §2) | Page shows the palette and type |
| 2 | `content.json` additions, schemas, `check-content` | `npm run check` passes |
| 3 | Header with scroll-spy, social icons, mobile menu | Anchors scroll and highlight correctly |
| 4 | Intro with portrait and fallback | Cut-out portrait shows; fallback avatar works |
| 5 | Skills row | Logos gray → color, link out |
| 6 | My Work cards with multiple links | Missing image never shows a broken icon |
| 7 | Experience: year nav + snap track | Year buttons snap the track; scrollbar hidden |
| 8 | Contact form UI: counters, clear buttons, consent, states | All fields behave per §7.1 |
| 9 | `api/contact.ts`, Turnstile, email delivery | A real test message arrives |
| 10 | Footer and legal pages | Links work; year updates automatically |
| 11 | Present: slideshow first, then PPTX, PDF, others | `.pptx` opens with every project and role |
| 12 | Add-entry scripts and `sync:timeline` | One command adds an entry everywhere |
| 13 | Accessibility, reduced motion, performance, SEO | Lighthouse targets met |
| 14 | CI and deploy | Live site; form works in production |

---

## 13. What you need to provide

| Item | Notes |
|---|---|
| Portrait | Transparent-background `portrait.webp` and `portrait.png` (UI.md §9) |
| Project screenshots | 1600×1000 WebP, optional per project |
| Contact details and links | Replace the `TODO` values in `content.json → profile` |
| Email and spam-protection accounts | Resend (or Formspree) and Cloudflare Turnstile keys |
| Legal text | Privacy and Cookie Policy wording that fits your situation |
| CV | `public/cv.pdf` (optional, used for a Download CV link in the Present menu or footer) |

---

## 14. Final acceptance checklist

- [ ] One page with four anchored sections plus Intro and Footer, in the reference's order
- [ ] All content from `content.json`; nothing hard-coded in components
- [ ] Contact form validates on client and server, shows counters and clear buttons, requires consent, and delivers a real email
- [ ] Honeypot and spam check active; no secrets in the repo
- [ ] Experience year buttons snap the track; achievements appear as highlights
- [ ] Present menu offers every option; the `.pptx` is complete
- [ ] Imprint (optional), Privacy and Cookie pages exist and are linked from the footer and the form
- [ ] Keyboard-only use works; reduced-motion respected; works from 360px to 1920px
- [ ] No `TODO`, placeholder text or broken links remain
