# Hero Stack Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a three-layer Flowdo stack (interface, server, database) beside the hero text that assembles on load, tilts toward the cursor and drifts apart on scroll out.

**Architecture:** One Astro component renders the layers as real DOM (image + mono code) in a CSS 3D scene; a small GSAP script inside it drives the load assembly, pointer tilt (`quickTo`) and scroll-out (ScrollTrigger scrub). The hero becomes a two-column grid on desktop.

**Tech Stack:** Astro 7, GSAP 3.15 (core, ScrollTrigger), CSS 3D transforms, existing tokens in `src/styles/global.css`.

**Spec:** `docs/superpowers/specs/2026-12-27-hero-stack-design.md`

## Global Constraints

- Hero copy (headline, intro, buttons, status line) unchanged
- No new dependency; no three.js
- No pin on the hero
- Every route/field shown exists in github.com/avi7yt/Flowdo: routes `POST /api/auth/login`, `GET /api/tasks`, `PATCH /api/tasks/complete/:id`, `GET /api/tasks/stats/analytics`; Task fields `title`, `priority` (low/medium/high/urgent), `dueDate`, `repeat` (none/daily/weekly/monthly), `completed`
- Layer labels exactly: "React · Vite", "Express · JWT", "MongoDB · Mongoose"; caption "Flowdo, end to end" linking to `#work`
- Desktop breakpoint 56rem (matches Work); tilt only on `(hover: hover) and (pointer: fine)`
- Reduced motion: static assembled stack, no tilt, no scroll effect
- Print: stack hidden
- Do not commit; Akash commits himself

## Review Focus

- Headline must be readable from the first frame: at 100ms after load, `h1` is visible and the stack never overlaps it (test in Task 1 and 2)
- Narrow desktop widths (56–64rem): the stack must not push the hero past one screen or overlap text (Task 1 test at 900×700)
- Dark theme: code text in server/database layers keeps ≥4.5:1 contrast on its layer background (Task 1 test)
- ScrollSmoother: scroll-out must read the smoothed position so drift tracks what is seen, and not fight the Work pin below (Task 2 test plus full suite in Task 3)
- Theme toggle or resize mid-animation must not leave layers stuck spread apart (Task 2 test: resize after 300ms, assembled by 2.5s)

---

### Task 1: Stack markup, static assembled look, layout

**Files:**
- Create: `src/components/HeroStack.astro`
- Modify: `src/components/Hero.astro` (wrap existing `.reveal` block and `<HeroStack />` in `.hero__grid`)
- Modify: `src/styles/global.css` (hero grid, `.stack*` styles, print hide)
- Test: `/private/tmp/claude-501/s/878469025907/scratchpad/t/stack.mjs`

**Interfaces:**
- Produces: DOM `figure.stack` > `.stack__scene` > three `.stack__layer` with `data-layer="ui|api|db"` (ui first in DOM, visually on top), each with `.stack__label`; `figcaption.stack__caption > a[href="#work"]`. CSS var `--spread` (0 = assembled, 1 = fully apart) on `.stack__scene` controls layer `translateZ`/`translateY` gaps; `--tilt-x`, `--tilt-y` (deg) control scene rotation. Task 2 only writes these three vars.

- [ ] **Step 1: Write failing test `stack.mjs`** (1440×900, 390×844, 900×700, dark theme):
  - `.stack__layer` count === 3, order ui, api, db
  - api layer text contains all four routes; db layer contains `priority`, `'high'`, `repeat`, `'weekly'`, `dueDate`, `completed`
  - labels match Global Constraints exactly; caption link href `#work`
  - desktop: stack box right of `h1` box, no overlap; hero bottom ≤ innerHeight + 1 at 1440×900 and 900×700
  - mobile: stack top ≥ `.hero__actions` bottom; `scrollWidth <= innerWidth`
  - dark: computed contrast of `.stack__code` color vs layer bg ≥ 4.5
  - print emulation (`Emulation.setEmulatedMedia {media:'print'}`): stack `display` is `none`
- [ ] **Step 2: Run** `npm run build`, serve `dist` on 4399, `node stack.mjs` — expect FAIL (no `.stack`)
- [ ] **Step 3: Implement `HeroStack.astro`** — `<Image>` of `src/assets/flowdo.webp` (`alt="Flowdo dashboard"`, `loading="eager"`, sizes `(max-width: 56rem) 88vw, 36rem`); api/db as `<pre class="stack__code">` using Geist Mono and existing ink/muted tokens; scene uses `perspective` and `transform-style: preserve-3d`, isometric base rotation (about `rotateX(52deg) rotateZ(-38deg)` adjusted to taste), assembled at `--spread: 0`, signal-green hairline edge via `--success`. Hero: `.hero__grid` two columns ≥56rem (`1fr 1fr`, align center), one column below.
- [ ] **Step 4: Run** build + `node stack.mjs` — expect all PASS; screenshot desktop light/dark and mobile and look at them

### Task 2: Motion — load assembly, pointer tilt, scroll-out

**Files:**
- Modify: `src/components/HeroStack.astro` (add `<script>`)
- Test: extend `stack.mjs` with a motion block

**Interfaces:**
- Consumes: `.stack__scene` and vars `--spread`, `--tilt-x`, `--tilt-y` from Task 1
- Produces: nothing for later tasks

- [ ] **Step 1: Add failing motion tests:**
  - at ~100ms after navigation `--spread` > 0.6 and `h1` opacity > 0; by 2.5s `--spread` < 0.02
  - moving the mouse from (900,300) to (1300,600) changes `--tilt-y` by ≥ 2 within 600ms; tilt magnitude ≤ 8deg
  - scrolling 400px down raises `--spread` above 0.3; scrolling back to 0 returns below 0.02
  - resize to 1200×800 at 300ms: still assembled by 2.5s
  - reduced motion (`Emulation.setEmulatedMedia` features `prefers-reduced-motion: reduce`): `--spread` is 0 at 100ms, tilt unchanged after mouse move
  - mobile 390×844: no tilt change on touch-emulated moves
- [ ] **Step 2: Run** — expect FAIL
- [ ] **Step 3: Implement** with `gsap.matchMedia()`:
  - `(prefers-reduced-motion: no-preference)`: `gsap.fromTo(scene, {'--spread': 1}, {'--spread': 0, duration: 1.5, ease: 'power3.out', delay: 0.15})`; then a ScrollTrigger on `.hero` (`start: 'top top'`, `end: 'bottom top'`, `scrub: true`) tweening `--spread` 0→1 — create it in the assembly's `onComplete` so the two never fight
  - add `(hover: hover) and (pointer: fine)` inside: `gsap.quickTo(scene, '--tilt-x'|'--tilt-y', {duration: 0.6, ease: 'power3'})` from pointer position over the hero, clamped to ±8deg, reset to 0 on `pointerleave`
  - phones: the load tween uses `duration: 0.6` and opacity fade only (`--spread` from 0.3)
- [ ] **Step 4: Run** build + `node stack.mjs` — expect all PASS

### Task 3: Regression pass

**Files:** none changed unless a regression is found

- [ ] **Step 1: Run** every suite against a fresh build: `stack slow glass dm3 smooth strip tab focus hover hero`, plus résumé print page count (expect 1)
- [ ] **Step 2:** fix any failure in the owning file, rerun, `git checkout .impeccable/hook.cache.json`
