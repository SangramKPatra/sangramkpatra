# UI.md — Single-page portfolio (modeled on tim-gesemann.dev)

Look, feel and motion. Structure, data and the contact form backend are in [BUILD.md](./BUILD.md).

> **Honest note on the reference.** I could read the reference page's text and structure (sections, anchors, copy patterns, form behaviour) but not its colors, fonts or spacing. The structure and interaction patterns below follow the reference closely. The visual values (palette, type, spacing) are my proposal in the same spirit: a calm, one-page, design-system-minded portfolio. If you send a screenshot, I'll match the exact look.

---

## 1. What the reference does (and we copy)

| Pattern in the reference | Our version |
|---|---|
| One scrolling page, sticky header with a small logo mark and four links: Skills, My Work, Experience, Contact | Same four anchors: `#skills`, `#work`, `#experience`, `#contact-me`; logo mark is your initials in lowercase ("sk") |
| Social icons in the header (GitHub, LinkedIn, Twitter, Instagram) | Same row, using your links |
| Intro: a short greeting, "my name is", the name as the H1, a one-line tagline, one sentence about you, a **Get in touch** button, and a photo beside it | Same order and rhythm, with your name, role and a cut-out portrait |
| Section titles in capitals: "I'M GOOD AT THIS", "THINGS, I WORKED ON", "CONTACT ME" | Same: capitalised section titles (this follows the reference, so it is deliberate) |
| Skills shown as a row of technology logos that link to each technology's site | Same, with grayscale-to-color hover |
| Work shown as entries: title, one-paragraph description, list of technologies, one external-link icon | Same, as cards with one or more link icons |
| Experience shown by year with role, company and period | Same, as a year-based timeline |
| Contact form with live character counters ("0/50", "0/500"), a clear (X) button in each field, a consent checkbox, a Send button, and a spam-protection notice | Same, fully specified in §8 |
| Footer with Imprint, Privacy Policy and Cookie Policy separated by vertical bars, and a copyright line | Same |

---

## 2. Design plan

**Mood:** a tidy workbench. Calm, legible, a little warm, with one memorable thing: your cut-out portrait beside a big name.

**Why not the usual:** no gradient-wash cards, no glowing blobs everywhere, no decorative numbering. The reference is quiet and structured, so the page earns attention through type and one portrait moment, with motion saved for things the visitor does.

### 2.1 Color (named tokens)

| Token | Hex | Role |
|---|---|---|
| `--ink-900` | `#0B1020` | Page background (deep midnight blue, not neutral black) |
| `--ink-800` | `#121935` | Raised bands and cards |
| `--line` | `#26305A` | Borders and dividers |
| `--paper` | `#EEF1FF` | Primary text |
| `--paper-dim` | `#A9B1D6` | Body text, descriptions |
| `--signal` | `#8B7CFF` | Links, active state, primary button, focus |
| `--warm` | `#FFB86B` | Single warm highlight: the portrait glow, the "now" marker, success states |
| `--danger` | `#FF7A90` | Form errors only |

Rules: text on `--ink-900` and `--ink-800` is AA or better; `--warm` is rationed to three uses (portrait glow, current-role marker, form success) so it stays meaningful.

### 2.2 Type

| Role | Font | Use |
|---|---|---|
| Display | **Space Grotesk**, 600–700 | Name, section titles, project titles |
| Body | **Source Sans 3**, 400–600 | Everything else |

| Style | Size / line-height | Notes |
|---|---|---|
| Name (H1) | `clamp(3rem, 9vw, 6rem)` / 1.0, tracking `-0.03em` | Plain `--paper`, no gradient; the size does the work |
| Greeting lines ("Hi!", "my name is") | 20px / 1.3, `--paper-dim` | Sit directly above the name |
| Tagline | `clamp(1.25rem, 2.6vw, 1.75rem)` | One line |
| Section title | 28px, 700, uppercase, tracking `0.08em` | Uppercase follows the reference |
| Card title | 22px, 600 | |
| Body | 17px / 1.65, max 62ch | |
| Small (tags, dates, counters) | 13–14px | Never below 12px |

### 2.3 Layout concept

```
 ┌ sticky header ─────────────────────────────────────────────────────┐
 │ sk     Skills  My Work  Experience  Contact        ◯ ◯ ◯ ◯   ▶ Present │
 ├────────────────────────────────────────────────────────────────────┤
 │  Hi! ✌                                          ┌──────────────┐    │
 │  my name is                                      │  portrait    │    │
 │  SANGRAM KPATRA   (big)                          │  (cut-out)   │    │
 │  Developer & Designer                            │  warm glow   │    │
 │  one-sentence bio                                └──────────────┘    │
 │  [ Get in touch ]                                                    │
 ├────────────────────────────────────────────────────────────────────┤
 │  I'M GOOD AT THIS                                                    │
 │  [React] [TypeScript] [Python] [Django] [PostgreSQL] [Node] …        │
 ├────────────────────────────────────────────────────────────────────┤
 │  THINGS I'VE WORKED ON                                               │
 │  ┌ card ┐ ┌ card ┐ ┌ card ┐                                          │
 ├────────────────────────────────────────────────────────────────────┤
 │  EXPERIENCE         2021 ── 2022 ── 2024 ── 2025 ── 2026             │
 │  [role cards on a horizontal, snap-scrolling year track]             │
 ├────────────────────────────────────────────────────────────────────┤
 │  CONTACT ME                                                          │
 │  short invitation            [ Name 0/50 ✕ ]                         │
 │  Email · WhatsApp            [ Email 0/50 ✕ ] [ Subject 0/50 ✕ ]     │
 │                              [ Message 0/500 ✕ ]  ☐ consent  [Send]  │
 ├────────────────────────────────────────────────────────────────────┤
 │  Imprint | Privacy Policy | Cookie Policy        © 2026 Sangram Kpatra │
 └────────────────────────────────────────────────────────────────────┘
```

- Alignment: left-aligned content on a 12-column grid, container `max-width: 1100px`, side padding 24px (16px mobile). The intro is two columns (text left, portrait right); on mobile the portrait goes first.
- Section spacing: 112px on desktop, 64px on mobile. Sections alternate `--ink-900` and `--ink-800` bands, separated only by the band change (no extra dividers).
- Radius by role: tags `999px`, buttons `10px`, cards `16px`, form fields `10px`, portrait frame none (it is a cut-out).

### 2.4 Principles

1. The name is the loudest thing on the page.
2. The portrait is the one place with glow and depth. Everything else is flat and quiet.
3. Structure shows information: borders group related items (a project's tags, a form's fields); nothing is decorative.
4. Motion answers the visitor's action. Nothing moves on its own except a slow portrait float.
5. Words are plain and specific: buttons say what they do ("Send message", "Get in touch").

---

## 3. Header

- Sticky, 64px, `--ink-900` at 80% with a blur once the page scrolls; 1px `--line` bottom border appears after scrolling.
- Left: logo mark, your initials in lowercase in Space Grotesk 700 inside a 36px rounded square (`--ink-800`, `--line` border).
- Center/right: the four links (Skills, My Work, Experience, Contact), then social icons (GitHub, LinkedIn, Twitter, Instagram), then a small **Present** button (play icon).
- Active link follows scroll position (scroll-spy): `--signal` text and a 2px underline.
- Mobile (< 768px): logo and a menu button; the menu opens a full-width sheet with large links and the social icons in a row. Present sits at the bottom of the sheet.

**Hover and focus**

| Element | Effect |
|---|---|
| Nav links | Underline draws left to right in 200ms |
| Social icons | Rise 2px, color changes to `--signal` |
| Logo mark | Border turns `--signal` |
| Present button | Outline button; play icon nudges right 2px |
| All | Focus ring: 2px `--signal`, 3px offset |

---

## 4. Intro (top of page)

- Stack on the left, in this order: greeting line ("Hi!" with a wave emoji), "my name is", **name** (H1), tagline (role words), one-sentence bio, **Get in touch** button (scrolls to `#contact-me`).
- Optional status chip above the greeting: small pill with a green pulsing dot and your availability text.
- Role line: shows "Developer & Designer"; optional word-swap between "Developer", "Designer" and "Problem solver" every 3s (stops under reduced motion).
- Portrait on the right: transparent-background cut-out (see §9), standing on a soft `--warm` radial glow (about 70% of the portrait width, 60px blur, 35% opacity). A slow 6s up-and-down float of 6px. On pointer devices the portrait shifts up to 8px opposite the cursor.
- **Get in touch** button: `--signal` fill, `--ink-900` text, 10px radius. Hover: light sweep across the face and 2px lift. Press: 1px down.

---

## 5. Skills — "I'M GOOD AT THIS"

- A single wrapping row of logo tiles. Each tile is 64×64, `--ink-800` surface, `--line` border, the technology's logo at 32px, **grayscale and 70% opacity** at rest.
- Each tile links to the technology's official site (opens in a new tab with `rel="noopener noreferrer"`).
- Hover/focus: logo becomes full color, tile lifts 3px and the border turns `--signal`; a small label with the technology's name fades in below (also visible on focus, so it works for keyboard and touch long-press).
- Mobile: tiles wrap into rows of four.
- The set of logos comes from the `skills` array in `content.json` (BUILD.md §5). Show at most 12.

---

## 6. Work — "THINGS I'VE WORKED ON"

One entry per project, in a grid: 3 columns on desktop, 2 on tablet, 1 on mobile (the reference stacks them; a grid suits three to six projects).

**Card anatomy**
1. Optional 16:10 screenshot at the top (zooms 1.04 on hover). If there is no image, the card has no empty box; the text starts at the top.
2. Title (display font).
3. Description (2–4 lines, `--paper-dim`).
4. Technology tags (pills, 13px, `--ink-900` fill, `--line` border).
5. Link icons in the bottom-right corner: an external-link icon for the live site, a GitHub icon for the source. One or more links per project.

**Card hover/focus:** border turns `--signal`, card lifts 4px, link icons nudge up and right 2px. The whole card is **not** one big link, so each icon stays individually clickable and focusable.

**Tag hover:** background tints to 14% `--signal`. Tags are not links.

If an image is missing or fails to load, the card renders without it (no broken icon, no alt text visible).

---

## 7. Experience (year-based timeline)

Mirrors the reference's year-based layout, using the horizontal snap-scroll timeline from the earlier design so you can keep adding entries.

- **Year row** above the track: one button per year that has entries (for example 2021, 2022, 2024, 2025, 2026). The active year has a `--signal` underline that slides between buttons (200ms). Clicking a year scrolls the track so that year's first card snaps to the left edge.
- **Track:** one horizontal row of cards, oldest on the left. `scroll-snap-type: x mandatory`, each card `scroll-snap-align: start`, `scroll-behavior: smooth`, scrollbar hidden on all browsers. Arrow keys move one card; swipe and trackpad scroll work natively; small edge arrow buttons appear on desktop hover.
- **Card:** period (for example "2024 to Present"), role in display font, company in `--signal`, 2–3 line description, tags. Cards are about 320px wide and never clip text.
- **Entry kinds** (all in the same track, told apart by a small marker beside the period):
  - Job: rounded square, `--signal`
  - Project: circle, `--paper-dim`
  - Highlight (award, talk, recognition): star, `--warm`
- Current role: the marker is `--warm` and the period reads "Present".
- Card hover: border turns `--signal`, lift 3px.
- Without JavaScript the track is a plain horizontally scrollable row.

---

## 8. Contact — "CONTACT ME"

Two columns on desktop: invitation copy on the left, form on the right. One column on mobile (copy first).

**Left column**
- A warm, short invitation (2–3 sentences, your own words).
- Below it, two direct-contact buttons: **Email** (`mailto:`) and **WhatsApp** (`wa.me`), for people who prefer not to use the form.

**Form fields**

| Field | Limit | Notes |
|---|---|---|
| Name | 50 | Required |
| Email | 50 | Required, validated |
| Subject | 50 | Required |
| Message | 500 | Required, textarea with 5 rows |

- Floating labels: the label sits inside the field and moves up on focus or when filled.
- **Live counter** at the bottom-right of each field: `0/50`, `0/500`. The counter turns `--warm` at 90% of the limit and `--danger` at the limit (typing stops there).
- **Clear (✕) button** inside each field, visible only when the field has text; click clears the field and returns focus to it. It is a real button with an accessible name ("Clear name").
- Focus: border turns `--signal` with a soft 3px `--signal` glow at 25% opacity.
- Errors appear under the field in `--danger`, in plain words ("Enter an email address like name@example.com"), and are tied to the field with `aria-describedby`.
- **Consent checkbox** (required): "I agree to the use of cookies and the processing of my entered data as described in the Cookie Policy and Privacy Policy." The two policy names are links.
- **Send message** button: primary style, full width on mobile. While sending: label becomes "Sending…", the button is disabled and shows a small spinner.
- **Spam-protection notice** in small text under the button, for example "This site is protected by Cloudflare Turnstile" (or reCAPTCHA, whichever you choose in BUILD.md).
- **Success:** the form is replaced by a confirmation panel with a `--warm` check mark: "Message sent. I'll reply within two days." plus a "Send another message" button. A toast confirms as well.
- **Failure:** an inline banner above the form: "The message wasn't sent. Check your connection and try again, or email me directly." The user's text is kept.

---

## 9. Portrait file

| Property | Requirement |
|---|---|
| File | `public/images/portrait.webp` (+ `portrait.png` for the PPTX export) |
| Background | **Transparent** |
| Framing | Head to waist, subject centered, a little space above the head |
| Size | 1200 × 1500 px, under 250 KB as WebP |
| Edges | 1px feather, no white halo (check on a dark background) |
| Alt text | "Portrait of Sangram Kpatra" |

Make the cut-out with `rembg i photo.jpg portrait.png`, remove.bg, Canva's background remover, or Photopea. If the file is missing, the intro shows a rounded avatar with your initials instead of a broken image.

---

## 10. Footer

- Centered on mobile, split on desktop: legal links on the left, copyright on the right.
- Links: **Imprint** (optional), **Privacy Policy**, **Cookie Policy**, separated by thin vertical bars (`|` drawn with a 1px `--line` rule, not text characters, so screen readers don't read them).
- Copyright line uses the current year automatically: "© 2026 Sangram Kpatra. All rights reserved."
- Link hover: underline draws in.
- The legal pages share one simple reading layout: 680px column, 17px body, headings in display font.

---

## 11. Present button and menu (carried over)

Kept from the earlier design: a small **Present** button in the header opens a menu (Start slideshow, Download PowerPoint, Download PDF, and the other options in BUILD.md §9). Panel style: `--ink-800` surface, `--line` border, 14px radius, soft shadow, rows with icon, label and one-line description. Slides use the same tokens: `--ink-900` background, Space Grotesk titles, `--signal` accents, and the portrait on the title slide.

---

## 12. Motion

| Where | What | Trigger |
|---|---|---|
| Nav links, footer links | Underline draw (200ms) | Hover / focus |
| Buttons | Light sweep and lift | Hover; press moves down 1px |
| Skill tiles | Grayscale → color, lift 3px, name label fades in | Hover / focus |
| Project cards | Border color, lift 4px, link icons nudge | Hover / focus |
| Year row | Underline slides to the chosen year | Click, or scroll position change |
| Experience track | Smooth snap to the chosen year | Click, arrow keys, swipe |
| Form fields | Label floats up, focus glow | Focus |
| Counters | Color change at 90% and 100% | Typing |
| Form states | Button spinner; panel cross-fade to success | Send |
| Portrait | Slow 6px float; small cursor parallax | Always on (float); pointer move (parallax) |
| Page sections | None. No scroll-in animations | |

Easing: `cubic-bezier(0.22, 1, 0.36, 1)`. Durations: 150ms (small), 250ms (cards), 400ms (panels). Animate `transform` and `opacity` only.

**Reduced motion:** no float, no parallax, no word-swap, instant scrolling; color changes remain. **Touch devices:** no parallax or lift-on-hover; tap states use a brief color change.

---

## 13. Accessibility and quality floor

- Contrast AA or better; focus ring visible on every interactive element.
- Skip link ("Skip to content") as the first focusable element.
- Landmarks: `header`, `nav`, `main` (sections with `aria-labelledby`), `footer`.
- Form: every field has a label, errors are announced (`aria-live="polite"`), required fields are marked in text as well as by `required`.
- Logo tiles and icon-only buttons have accessible names ("GitHub", "Open Task Commander live demo").
- Touch targets at least 44px; responsive from 360px to 2560px.
- Experience track focusable with arrow-key control; year buttons are real `button` elements.

---

## 14. UI acceptance checklist

- [ ] One page with sticky header, sections in order: Intro, Skills, Work, Experience, Contact, Footer
- [ ] Anchors `#skills`, `#work`, `#experience`, `#contact-me` work and scroll-spy highlights the right link
- [ ] Capitalised section titles; name is the largest text
- [ ] Cut-out portrait with warm glow; fallback avatar works
- [ ] Skill logos go from gray to color on hover and link out
- [ ] Project cards show one or more link icons; missing images never show a broken icon
- [ ] Experience year buttons snap the track to that year; scrollbar hidden
- [ ] Contact form: counters, clear buttons, consent, loading, success and error states
- [ ] Footer legal links and automatic copyright year
- [ ] Reduced-motion and touch modes checked; Lighthouse Accessibility 100
