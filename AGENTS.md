# AGENTS.md

Rules for AI coding agents working on this portfolio site (a data-driven, single-page personal portfolio with a Present feature, a timeline and a contact form). Keep this file short; details live in the docs it points to.

> **[TODO] Canonical docs.** Two doc sets exist: `BUILD.md` + `UI.md` (six-section site: About Me, Experience, Projects, Achievements, Timeline, Let's Connect) and `single-page/BUILD.md` + `single-page/UI.md` (four-section site modeled on tim-gesemann.dev, with a contact form). They describe different page structures. Until the owner picks one, **ask before building or changing page structure**. Paths below assume the chosen set is the one at the repo root.

---

## 1. Actions

### Allowed without asking
- Read any file in the repo.
- Edit source, styles and docs within the directories you own (§2) to complete the task you were given.
- Create small new files that the task clearly needs (a component, a hook, a test).
- Run the project's lint, type-check, content-check and build scripts (see `package.json`), and the local dev server.
- Run read-only git commands (`status`, `diff`, `log`).

### Needs explicit approval first
- **Installs:** adding, removing or upgrading any dependency, or changing lockfiles or the package manager.
- **Deletions:** deleting or renaming files or folders, or discarding user changes (`reset --hard`, `clean`, `checkout .`).
- **Broad refactors:** changes touching more than a handful of files, renaming shared components, hooks or schema fields, or restructuring folders. **[TODO] set a numeric threshold (for example, more than 5 files).**
- **Git:** `commit`, `push`, branch creation or deletion, rebases, merges, tags. Never force-push. Never push to `main`. **[TODO] commit message and branch conventions; whether the agent may commit locally without approval.**
- **Sensitive areas:** `api/` (contact form function), environment variables or secrets, CI and deploy config, legal page text.
- **Data you do not own:** changing real personal details in `content.json` (names, emails, links, dates, achievements), or overwriting images and the CV in `public/`.
- **Scripts that rewrite data:** the `add:*` scripts. **[TODO] whether `sync:timeline` (derived data) may be run without approval.**
- **External calls:** any request to third-party services (email provider, spam-protection provider, hosting).

### Never
- Commit, print or log secrets or `.env` values.
- Invent personal facts, links, testimonials or dates. Leave placeholder values as they are and ask.
- Remove an accessibility behavior (focus rings, keyboard control, reduced-motion handling) to make something easier.

---

## 2. Stack and directory ownership

**Stack (see BUILD.md "Stack" for versions and rationale):** Vite, React, TypeScript, React Router, Tailwind CSS with CSS-variable tokens, Zod for content validation, Framer Motion for select animations, `pptxgenjs` and `qrcode` for Present exports, a serverless function for the contact form. Content lives in `content.json`. **[TODO] confirm hosting (Vercel assumed), email provider (Resend or Formspree), spam protection (Turnstile or reCAPTCHA) and package manager (npm assumed).**

| Path | Owner | Agent may |
|---|---|---|
| `src/components/`, `src/pages/`, `src/hooks/`, `src/lib/` | Agent | Edit and add freely within the task |
| `src/styles/` (tokens, print) | Shared | Edit for the task; token renames need approval and a UI.md update |
| `src/content/schema.ts` | Shared | Edit only together with `content.json`, BUILD.md and the check script |
| `content.json` | Human (data) | Edit only when asked to add or change content; then run the content check |
| `public/images/`, `public/cv.pdf` | Human | Reference only; never overwrite or delete |
| `scripts/` | Shared | Edit with care; behavior changes need a BUILD.md update |
| `api/` | Human-reviewed | Propose changes; get approval before editing |
| CI config, deploy config, `.env*` | Human | Do not edit without approval; never read secret values |
| `BUILD.md`, `UI.md`, `AGENTS.md` | Shared | Edit per §3; changes to `AGENTS.md` itself need approval |
| Legal text (privacy, cookie, imprint) | Human | Do not rewrite; **[TODO] who reviews legal copy** |

---

## 3. Routing: which doc to read

Read **only the sections you need**, using the doc headings.

| If the task involves | Read first |
|---|---|
| Routes, page sections and their content, data model, `content.json`, schemas | `BUILD.md` |
| Contact form behavior, validation, backend, legal pages | `BUILD.md` |
| Present feature (slideshow, PPTX, PDF, share link) and its slide model | `BUILD.md` (behavior) and `UI.md` (slide look) |
| Adding content, add or sync scripts, CI, performance, SEO | `BUILD.md` |
| Colors, type, spacing, layout, component appearance | `UI.md` |
| Hover effects, animation, scroll behavior, reduced-motion and touch rules | `UI.md` |
| Portrait and image handling | `UI.md` (look and file spec), `BUILD.md` (image check rules) |
| A new section or component | Both: structure in `BUILD.md`, styling in `UI.md` |
| A bug fix with no behavior or visual change | Neither, unless the affected area is documented there |

If a doc and the code disagree, or two docs disagree, **stop and ask**. Do not pick one silently.

### Keep docs in sync (same change as the code)
- **Behavior changes** (routes, sections, data shape, form rules, Present options, scripts): update the matching section of `BUILD.md`, and the schema, `content.json` and check script if the data shape changed.
- **UI or motion changes** (tokens, components, hover or scroll behavior, timings, reduced-motion handling): update `UI.md`, including its motion table and acceptance checklist.
- **Acceptance checklists:** add or adjust items when you add or remove a behavior.
- Do not copy full build commands or full animation specs into this file; point to the doc instead.
- End every task with a short list of the doc sections you changed, or "no doc changes needed".

---

## 4. Open policy questions

**[TODO]** Canonical doc set (top of file) · numeric threshold for "broad refactor" · commit and branch conventions · whether the agent may commit locally · whether `sync:timeline` needs approval · test framework and required checks before finishing · hosting, email and spam-protection choices · package manager · who reviews legal copy.
