# Hero: the stack assembles itself

## Intent
The headline says "I build full-stack apps and ship them". The hero should prove it instead of claiming it: three layers of one real app (database, server, interface) float apart and lock together into the working Flowdo dashboard. A visitor who reads code can check every line against Flowdo's source.

## Goals
- Show full-stack work at a glance, built from Flowdo's real code and screenshot
- Still read in three seconds: headline, intro and the two buttons stay first and unchanged
- Feel bold on desktop, stay light and clear on phones

## Non-goals
- No new copy in the headline, intro, buttons or status line
- No pinned or scroll-locked hero (the Work section already pins)
- No 3D library (three.js etc.); CSS 3D transforms plus GSAP, already installed

## Anti-goals (a failure even if it works)
- Any route, field or claim that is not in Flowdo's code
- An intro animation that delays reading the headline or the buttons
- Motion that fights the cursor water ripple or makes text jitter

## The three layers (top to bottom), all from github.com/avi7yt/Flowdo
1. **Interface** — the existing `src/assets/flowdo.webp` dashboard screenshot, labelled "React · Vite"
2. **Server** — labelled "Express · JWT", four real routes from `backend/src/routes`:
   - `POST  /api/auth/login`
   - `GET   /api/tasks`
   - `PATCH /api/tasks/complete/:id`
   - `GET   /api/tasks/stats/analytics`
3. **Database** — labelled "MongoDB · Mongoose", a Task record in the shape of `backend/src/models/Task.js`: `title`, `priority: 'high'` (enum low/medium/high/urgent), `dueDate`, `repeat: 'weekly'` (enum none/daily/weekly/monthly), `completed: false`. Sample values are clearly illustrative, the field names and enums are real.

A small caption under the stack: "Flowdo, end to end" linking to `#work`.

## Behaviour
- **Load:** layers start spread apart in 3D (isometric tilt), then settle into one stack in about 1.5s, ease-out, starting with the headline reveal. Headline and buttons are readable from the first frame.
- **Assembled state:** the layers sit stacked with small gaps, the interface on top, edges lit with the signal-green hairline.
- **Pointer (fine pointers only):** the stack tilts a few degrees toward the cursor, eased with `quickTo`.
- **Scroll out:** as the hero leaves the viewport, the layers drift apart again (scrubbed, no pin).
- **Reduced motion:** the assembled stack, static. No tilt, no scroll effect.
- **Phones (< 56rem):** stack sits below the buttons at a smaller size, assembled with a short fade, no tilt.

## Layout
Desktop: two columns, text left (as today), stack right taking about half the width. Phones: one column, text first, stack after the buttons.

## Approaches considered
- **CSS 3D + GSAP (chosen):** real DOM text (crisp, selectable, theme-aware in light/dark), no new dependency, small cost.
- three.js / WebGL: more depth and lighting, but a large dependency, text rendered as textures, and harder to theme.
- Pre-rendered video or image sequence: smooth but heavy, not theme-aware, not interactive.
- Scroll-pinned assembly: dropped, it would stack two pinned sections and delay reaching the work.

## Constraints
- Astro static site, GSAP 3.15 already in use, ScrollSmoother active on desktop fine pointers
- Light and dark themes via existing tokens (`--success`, `--signal-ink`, glass tokens)
- Must not break: smooth scroll, the Work pin, the water ripple, print styles (hide the stack in print)

## Left to the builder
Exact layer sizes, gaps and tilt angles; the code typography inside the server and database layers (Geist Mono, existing muted/ink tokens); sample values in the Task record.
