---
name: Akash Vishwakarma — Portfolio
description: A portfolio that reads like a well-kept README, set in code type on cool paper with one signal green.
colors:
  paper: "oklch(0.985 0.003 255)"
  graphite-ink: "oklch(0.21 0.012 260)"
  surface: "oklch(1 0 0)"
  surface-secondary: "oklch(0.965 0.004 255)"
  surface-tertiary: "oklch(0.945 0.005 255)"
  quiet-ink: "oklch(0.5 0.014 260)"
  default-fill: "oklch(0.955 0.004 255)"
  hairline: "oklch(0.915 0.005 260)"
  separator: "oklch(0.93 0.005 260)"
  signal-green: "oklch(0.63 0.16 152)"
  signal-ink: "oklch(0.47 0.12 152)"
  focus-green: "oklch(0.6 0.16 152)"
  night-paper: "oklch(0.165 0.006 260)"
  night-ink: "oklch(0.94 0.004 260)"
  night-signal-green: "oklch(0.72 0.17 152)"
typography:
  display:
    fontFamily: "Geist Mono Variable, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "clamp(2.125rem, 1.15rem + 4.2vw, 3.375rem)"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist Mono Variable, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "clamp(1.625rem, 1.1rem + 2.2vw, 2.5rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Geist Mono Variable, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "clamp(1.25rem, 1.05rem + 0.8vw, 1.5rem)"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.03em"
  project:
    fontFamily: "Geist Mono Variable, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "1.125rem"
    fontWeight: 500
    letterSpacing: "-0.03em"
  section:
    fontFamily: "Geist Mono Variable, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "1.125rem"
    fontWeight: 600
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    fontFeature: "\"ss01\""
  body-compact:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.65
  caption:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
  label:
    fontFamily: "Geist Mono Variable, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
  micro:
    fontFamily: "Geist Mono Variable, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
  marker:
    fontFamily: "Geist Mono Variable, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
rounded:
  caret: "1px"
  focus: "4px"
  sm: "0.5rem"
  base: "0.625rem"
  frame: "0.875rem"
  pill: "1.875rem"
spacing:
  gutter: "clamp(1.25rem, 5vw, 2.5rem)"
  column: "46rem"
  section: "clamp(4rem, 10vh, 6rem)"
  head-gap: "2rem"
  row: "0.7rem"
  inline: "1rem"
components:
  button-primary:
    backgroundColor: "{colors.graphite-ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.default-fill}"
    textColor: "{colors.graphite-ink}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "44px"
  button-icon-ghost:
    textColor: "{colors.graphite-ink}"
    rounded: "{rounded.pill}"
    size: "32px"
  nav-link:
    textColor: "{colors.quiet-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.375rem 0.625rem"
  nav-link-hover:
    textColor: "{colors.graphite-ink}"
  fact-row:
    typography: "{typography.body-compact}"
    padding: "0.7rem 0"
  index-row:
    typography: "{typography.body-compact}"
    padding: "0.95rem 0.75rem"
  screenshot-frame:
    backgroundColor: "{colors.surface-secondary}"
    rounded: "{rounded.frame}"
---

# Design System: Akash Vishwakarma — Portfolio

## Overview

**Creative North Star: "The Well-Kept README"**

The page is a single centered column of code-set type on cool near-white paper, read top to bottom like a repository's README: a heading, a line of intent, the shipped work, an honest index, and how to reach the author. Geist Mono carries every heading, label, and piece of data; Geist sans carries the sentences. Nothing is decorated for its own sake. Hairlines divide, screenshots sit in quiet framed windows, and the only color with a job is one signal green that means "live" or "you are here."

The system rejects the full-bleed, giant-headline agency portfolio the site used to be: no hero imagery, no gradients, no section kickers, no card grids. Proof is carried by links and screenshots, never by ornament. A dark theme mirrors the light one on graphite with a brighter green, keeping every relationship intact.

**Key Characteristics:**
- One 46rem column, centered, with fluid gutters.
- Monospace for structure (headings, nav, labels, data), sans for prose.
- Graphite ink on cool paper; signal green reserved for live status, the caret, and focus.
- Hairline separators and definition-list rows instead of cards.
- Pill-shaped controls from HeroUI, an ink-filled primary button.
- One authored motion moment: the hero settles into focus line by line.

## Colors

A near-monochrome graphite-on-paper palette with a faint cool cast (hue 255 to 260) and a single green signal.

### Primary
- **Graphite Ink** (oklch(0.21 0.012 260)): all body text and headings; also the fill of the primary button (HeroUI `--accent` resolves to it), so the call to action is ink, not color.

### Secondary
- **Signal Green** (oklch(0.63 0.16 152)): the blinking block caret, Live status dots and soft chips, and text selection tint. **Signal Ink** (oklch(0.47 0.12 152)) is its text-safe deep form, used for the copied checkmark. **Focus Green** (oklch(0.6 0.16 152)) draws every focus ring.

### Neutral
- **Cool Paper** (oklch(0.985 0.003 255)): page background; the nav floats over it at 86% with a 10px blur.
- **Quiet Ink** (oklch(0.5 0.014 260)): secondary text: intros, captions, fact labels, counts, nav links at rest.
- **Surface Secondary** (oklch(0.965 0.004 255)): the screenshot frame's backing while images load.
- **Default Fill** (oklch(0.955 0.004 255)): secondary button fill.
- **Hairline** (oklch(0.915 0.005 260)) and **Separator** (oklch(0.93 0.005 260)): screenshot outlines, the nav's scroll edge, and the rules between fact and index rows.
- **Night Paper / Night Ink** (oklch(0.165 0.006 260) / oklch(0.94 0.004 260)): the dark theme pair; Night Signal Green (oklch(0.72 0.17 152)) replaces the green.

### Named Rules
**The One Signal Rule.** Green means live, shipped, or focused. If an element is green and does not mean one of those, it is wrong.

**The Ink Button Rule.** The primary action is filled with the same graphite as the text, never with the signal color.

Status chips use HeroUI semantic soft colors: success for Live, warning for In progress, default for Practice and Delivered. Status is the only place a second hue appears.

## Typography

**Display / Label Font:** Geist Mono Variable (ui-monospace, SF Mono, Menlo fallback), weight 500 for headings, tight negative tracking that grows with size.
**Body Font:** Geist Variable (ui-sans-serif, system-ui fallback) with stylistic set `ss01`, 1.65 line-height, `text-wrap: pretty`.

### Hierarchy
- **Display** (500, clamp 2.125 to 3.375rem, 1.06, -0.04em): hero H1 only, set as two broken lines ending in the caret.
- **Headline** (500, clamp 1.625 to 2.5rem, 1.1, -0.04em, max 32rem): the contact question.
- **Title** (500, clamp 1.25 to 1.5rem, 1.25, -0.03em, balanced): the About statement, a lead paragraph set in mono under the "About" section head.
- **Project** (500, 1.125rem, -0.03em): featured project names, sitting beside their Live chip. Same size as Section but lighter, so the section head always outranks the project name.
- **Section** (600, 1.125rem, -0.01em): section heads such as "Selected work" and "About", paired with a right-aligned tabular count where there is one. The heaviest weight in the system, so short labels hold their rank against larger 500-weight text.
- **Lead** (400, 1.0625rem, Quiet Ink, max 36rem): hero intro.
- **Body** (400, 1rem, 1.65): paragraphs and project ledes; measure held at 38 to 40rem.
- **Body Compact** (400, 0.9375rem, 1.65): values inside fact rows and index descriptions, one step down so tabular rows read as data. Mono at the same size sets index project names and the nav wordmark (600).
- **Caption** (400, 0.875rem, Quiet Ink, max 28rem): screenshot figcaptions; mono at this size sets the project and social links.
- **Label** (mono 400, 0.8125rem, Quiet Ink): nav links, fact terms, counts, status line, links styled `mono text-sm`.
- **Micro** (mono 400, 0.75rem): tech stack lines in the index, footer, tooltips, Page/Detail toggle.
- **Marker** (mono 400, 0.6875rem, Quiet Ink): the "no public link" note under unlinked index names. The floor of the ramp; reserved for that marker and never used for sentences.

**The Code-Set Structure Rule.** Anything that names, labels, or counts is mono; anything that explains is sans.

## Layout

One centered column: `width: min(100% - 2 * gutter, 46rem)` with a fluid gutter (clamp 1.25rem to 2.5rem). Screenshots fill the column width. The hero opens with clamp(4.5rem, 12vh, 8rem) of top space; sections are separated by clamp(4rem, 10vh, 6rem); featured projects by clamp(4rem, 9vh, 5.5rem). Section heads sit 2rem above content.

Tabular data uses a grid with a 9.5rem term column and 1rem gap (facts, project index), collapsing to one column below 34rem. In the index the name cell spans both rows (description and stack) on desktop, with the status chip centered in a third column. The nav is 3.5rem tall and sticky; "About" hides below 30rem. Anchor scroll is offset by 5rem.

## Elevation & Depth

Flat by default. Depth comes from tonal layering and hairlines. The single shadow belongs to the screenshot frame, which reads as a window set onto the paper.

**Shadow Vocabulary**
- `shot-shadow` light: `0 1px 2px oklch(0.2 0.02 260 / 0.05), 0 12px 32px -12px oklch(0.2 0.02 260 / 0.14)`, combined with a `0 0 0 1px` hairline ring; screenshot frames only.
- `shot-shadow` dark: `0 1px 2px oklch(0 0 0 / 0.3), 0 16px 40px -16px oklch(0 0 0 / 0.6)`.

The sticky nav uses translucency (86% paper, saturate 1.4, blur 10px) and gains its bottom hairline over the first 80px of scroll.

**The One Window Rule.** Only screenshots cast a shadow. Text blocks, rows, and controls stay flat.

## Shapes

Derived from a 0.625rem base radius. Controls (buttons, chips, toggle groups) are pills via HeroUI's 3xl/2xl scale. Screenshot frames use 0.875rem with clipped content. Nav links use 0.5rem. Index rows are square-edged so the hover wash meets the rules above and below cleanly. Focus outlines take a 4px radius at 3px offset. The caret is a near-square block (1px radius). Dividers are 1px Separator rules running edge to edge of the column; no element carries a full border except the screenshot ring.

## Components

**Buttons (HeroUI Button / buttonVariants).** Plain and solid. Primary: ink fill, paper text, pill, size lg (44px, 40px from md). Secondary: Default Fill, ink text. Icon-only ghost buttons (32px from md) carry the theme toggle and copy action, each with a tooltip and a cross-fading icon swap (160ms, scale 0.6 and 2px blur on the outgoing icon). Links rendered as buttons drop underlines.

**Status Chips (HeroUI Chip, soft, sm).** Pill, xs text. Live chips include a 6px solid green dot before the label. Colors map to status, never to emphasis.

**Navigation.** Mono wordmark "avi" with a static green caret on the left; mono 0.8125rem links in Quiet Ink, turning ink with a `--fill` wash on hover (150ms).

**Fact List (signature).** A `dl` of hairline-ruled rows: mono Quiet Ink term (0.8125rem) in a 9.5rem column, Body Compact sans value beside it. Used for project facts, education, and tools.

**Project Index (signature).** Square-edged, hairline-ruled rows: the name (mono 500, 0.9375rem, with a 13px up-right arrow when linked, or a Marker-sized "no public link" note when not) spans two rows beside the description and mono micro stack, with a status chip at the end. Whole row is clickable via a stretched link; on fine-pointer hover the row takes the `--fill` wash and the arrow nudges 2px up-right.

**Screenshot Frame (signature).** Column-width figure at 2000:1254, ringed and shadowed, with a caption and a mono Page/Detail toggle group beneath. Views cross-fade over 260ms with a 1.02 scale and 6px blur on the outgoing image.

**Email Line.** The address in mono at clamp(1rem to 1.375rem), underlined with a Hairline-colored 1px rule offset 0.3em that turns ink on hover, followed by the copy button.

**Caret.** A 0.55em by 0.92em green block that blinks in 1.1s steps; static in the nav; disabled under reduced motion.

## Do's and Don'ts

### Do:
- **Do** keep every section inside the single 46rem column with the shared gutter.
- **Do** set headings, labels, counts, and data in Geist Mono (600 for section heads, 500 for display, titles and names, 400 for labels); set paragraphs in Geist sans at 1.65 line-height.
- **Do** use Signal Green (oklch(0.63 0.16 152)) only for live status, the caret, selection, and focus.
- **Do** present structured information as hairline-ruled fact rows with a 9.5rem mono term column.
- **Do** give the primary action the graphite ink fill and pill shape.
- **Do** honor `prefers-reduced-motion`: fades only, no blur or translate, caret static.

### Don't:
- **Don't** add section kickers, eyebrows, or uppercase tracked labels; section heads are plain mono 1.125rem titles with an optional count.
- **Don't** put content in cards or card grids; rows and rules carry structure.
- **Don't** cast shadows on anything but screenshot frames.
- **Don't** introduce a second accent hue; status chips are the only other color.
- **Don't** add hero imagery, gradients, or full-bleed sections.
- **Don't** add motion beyond the hero reveal (720ms, 70ms stagger) and small state transitions (150 to 260ms on `cubic-bezier(0.23, 1, 0.32, 1)`).
