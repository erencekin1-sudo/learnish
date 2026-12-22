---
name: Learnish
description: "Sophisticated Playful: a warm paper study desk for learning English vocabulary, by day and by night"
colors:
  charcoal: "#1b2747"
  red: "#ca0013"
  red-hover: "#b00010"
  red-deep: "#8f000d"
  red-light: "#fbe6e6"
  sage: "#b3c3e3"
  sage-bg: "#e4ebf9"
  sand: "#d3d7e1"
  ground: "#f1eee7"
  surface: "#ffffff"
  surface-1: "#f8f6f1"
  surface-2: "#e6e6e8"
  surface-3: "#d3d7e1"
  track: "#dcdfe7"
  ink: "#1b2747"
  ink-muted: "#48526e"
  ink-subtle: "#566079"
  accent-ink: "#b80012"
  ink-green: "#1c6b4c"
  green-bg: "#dcefe5"
  green-mid: "#6fa58c"
  ink-blue: "#2450a4"
  blue-bg: "#dde7fb"
  ink-amber: "#80470a"
  amber-bg: "#fbe7c6"
  night-ground: "#10182c"
  night-surface: "#18223c"
  night-surface-1: "#1c2744"
  night-surface-2: "#212d4c"
  night-surface-3: "#2e3c61"
  night-ink: "#eef0f6"
  night-ink-muted: "#bcc5da"
  night-ink-subtle: "#a5b0c9"
  night-ink-blue: "#a3c0ff"
  night-blue-bg: "#22356a"
  night-accent-ink: "#ff9a9f"
  night-ink-green: "#86d3ab"
  notebook-red: "#9c2731"
  notebook-yellow: "#dda63a"
  notebook-green: "#2b6148"
  shelf-shadow: "rgba(0, 0, 0, 0.4)"
  shelf-deep: "rgba(23, 18, 10, 0.6)"
  shelf-light: "rgba(255, 236, 200, 0.3)"
  book-scrim: "rgba(26, 18, 8, 0.52)"
  print-ink: "#334155"
  print-ink-muted: "#475569"
  print-ink-soft: "#5f6b7a"
  print-ink-subtle: "#64748b"
  print-line-strong: "#94a3b8"
  print-line: "#cbd5e1"
  print-line-light: "#e2e8f0"
  print-fill: "#f8fafc"
  print-curriculum: "#f59e0b"
  print-quiz: "#3b82f6"
  print-flashcards: "#10b981"
  print-pos: "#0284c7"
  print-pos-fill: "#f0f9ff"
  print-pos-line: "#bae6fd"
  print-badge-fill: "#fef2f2"
  print-badge-line: "#fecaca"
  print-level: "#b45309"
  print-level-fill: "#fef3c7"
  print-level-line: "#fde68a"
typography:
  display:
    fontFamily: "Nunito, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(26px, 5.4vw, 38px)"
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  flashcard-word:
    fontFamily: "Nunito, sans-serif"
    fontSize: "clamp(34px, 9vw, 60px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Nunito, sans-serif"
    fontSize: "23px"
    fontWeight: 900
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  section:
    fontFamily: "Nunito, sans-serif"
    fontSize: "17px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Nunito, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.55
  small:
    fontFamily: "Nunito, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.4
  score:
    fontSize: "72px"
  notebook-count:
    fontSize: "44px"
  deck-word:
    fontSize: "30px"
  page-title:
    fontSize: "28px"
  card-meaning:
    fontSize: "clamp(25px, 6vw, 36px)"
  entry-word:
    fontSize: "24px"
  bar-title:
    fontSize: "21px"
  sheet-title:
    fontSize: "20px"
  subtitle:
    fontSize: "19px"
  reading:
    fontSize: "18px"
  control-large:
    fontSize: "16px"
  control-small:
    fontSize: "14px"
  badge:
    fontSize: "12px"
  micro:
    fontSize: "11px"
  print-title:
    fontSize: "18px"
  print-word:
    fontSize: "14px"
  print-body:
    fontSize: "12px"
  print-small:
    fontSize: "11px"
  print-hint:
    fontSize: "10.5px"
  print-example:
    fontSize: "10px"
  print-label:
    fontSize: "9.5px"
  print-foot:
    fontSize: "9px"
  print-answer-key:
    fontFamily: "ui-monospace, SF Mono, Menlo, monospace"
    fontWeight: 700
rounded:
  control: "12px"
  nested: "14px"
  card: "20px"
  sheet: "24px"
  pill: "999px"
  page-edge: "1px"
  board: "2px"
  book: "3px"
  plate: "4px"
  key: "6px"
  level: "7px"
  thumb: "8px"
  rail-toggle: "9px"
  small-tile: "10px"
  tile: "11px"
  spotlight: "16px"
  nav-action: "18px"
  mic: "28px"
  listen: "30px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "20px"
  button-primary:
    backgroundColor: "{colors.red}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.red-hover}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.control}"
    height: "46px"
  button-soft:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "46px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.control}"
    height: "46px"
  badge:
    backgroundColor: "{colors.sage-bg}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.pill}"
    padding: "3px 9px"
  answer-option:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.nested}"
    padding: "8px 14px 8px 10px"
    height: "58px"
  bottom-nav:
    backgroundColor: "{colors.surface}"
    height: "68px"
---

# Learnish Design System: Sophisticated Playful

## Overview

Learnish is a study desk, not a brochure. Each screen answers "what do I do now?" with one red action, and everything else stays quiet around it. The desk is warm paper with white working sheets on top. Character comes from a few physical objects: a card deck, three bound notebooks and a wooden bookshelf.

Three audiences share it: a 10-11 year old in the MEB curriculum, a YDS/YÖKDİL candidate working at night, and a general learner. It has to be playful enough for the first and serious enough for the second.

The source of truth is `app.css`. Its tokens use the `--dp-*` prefix and flip under `[data-theme="dark"]`. If this file and `app.css` disagree, `app.css` is right.

## Colors

- **Navy ink (`#1b2747`, token `charcoal`)** carries text, secondary solid buttons and selected outlines. Pure black is never used for text, borders or surfaces; the wooden shelf's shadows use transparent black.
- **Red (`#ca0013`)** is reserved for the primary action and for critical signals: due counts, mistakes, wrong answers. Aim for one red action per view. Red text uses `--dp-color-accent-ink`.
- **Pale blue** (the `sage` tokens; the name predates the navy palette) marks selection and hover (`--dp-color-sage-bg`), never status.
- **Module groups** each own one hue on their icons, in the same order in the rail, the home stations and "Tüm Modüller": blue for `Bugün ve Pratik`, honey for `Dil ve Kaynaklar`, green for `Tekrar ve Analiz`. Blue (`--dp-color-blue-bg`) also fills the "today" panel and the active rail item. Do not add a fourth hue or colour other panels.
- **Green** means learned or correct. **Amber** means the middle notebook grade.
- **Surfaces** step up from the ground: `ground`, then `surface-1` (rail, quiet panels), then `surface` (working sheets). `surface-2` and `surface-3` are recessed or tonal areas such as bands, tracks and segmented controls.
- **Night** is a built theme, not an inversion: `#10182c`, `#18223c`, `#212d4c`. Primary red stays the same, while red, green and amber text move to lighter values.
- **Fixed objects:** the bookshelf, the CEFR spine colours and the notebook covers keep their colours at night. Only the notebooks' paper edge is dimmed.

- **Print** has its own slate palette (`print-*`). It belongs to the worksheets only and never appears on screen.

All text and badges meet WCAG AA (4.5:1).

## Typography

Nunito is the only interface family. Weights do the work: 900 for titles and figures, 800 for labels and buttons, 500-700 for reading.

- A heading stands on its own. Context such as "5. Sınıf, Tema 3" goes below it as a meta line.
- The scale is stepped by role, not by ratio. Reuse a step from the header of this file before adding one.
- Labels use sentence case.
- The smallest functional text is 11px. Print worksheets have their own scale, and their answer key is the one place that uses a monospace face, so the answers line up.
- Numbers are tabular everywhere (`font-variant-numeric: tabular-nums` on `body`).
- Long reading, such as grammar lessons, is 18px at 1.65 with a 65ch measure.

## Layout

Spacing follows a 4/8px rhythm. Page padding is 16px on phones, 24px on tablets and 32px on desktop. The stage is at most 1180px wide.

| Width | Shell |
|---|---|
| Under 768px | Top bar (60px), bottom navigation (68px) with a red centre button, "Tüm Modüller" bottom sheet |
| 768-1023px | 92px icon rail with labels, top bar (68px) with daily goal and route |
| 1024px and up | 244px rail in three groups, collapsible to 92px, plus the search field in the top bar |

The rail groups are `Bugün ve Pratik`, `Dil ve Kaynaklar` and `Tekrar ve Analiz`.

**Focus stage.** During a quiz, a question bank session, grammar practice or flashcard focus, `body.is-focus` removes the rail, bottom navigation, goal, route and search. An exit button, the progress row and the work remain, at most 880px wide. The progress row sticks below the top bar, except when it also holds a select menu.

Touch targets are 44px (`--tap`), and 40px from 1024px. Nothing fixed may cover a card, a figure or a button.

## Elevation & Depth

Depth comes from a thin border, an inner top light (`--dp-edge`) and a soft offset shadow.

- `--dp-shadow-1`: controls
- `--dp-shadow-2`: panels
- `--dp-shadow-3`: the flashcard, sheets and popovers

Pressable objects have a thicker bottom edge or an inset lower shade, and move down 1-2px when pressed. Shadows are always offset; there are no glows. Red buttons are the only controls with a tinted shadow (`--dp-color-red-shadow`, offset 8px, light theme only, never on the dark toast).

Motion uses `--dp-ease` (`cubic-bezier(0.16, 1, 0.3, 1)`) and lasts roughly 0.16-0.4s. It shows a state change, never decoration, and respects `prefers-reduced-motion`.

## Shapes

Controls are 12px, options and nested blocks 14px, panels 20px, the flashcard and sheets 24px. Small parts inside them step down (tiles 10-11px, keys and steps 4-6px); large round actions step up (18-30px). Pills are for badges and library filters only. Notebook covers are square at the spine and rounded at the open edge.

Icons are 24-unit outline SVGs with a 2.2px stroke, always from `UI_ICONS` through `renderIcon()`.

## Components

- **Panel (`.panel`)**: the standard white sheet. Use `.band` for a quieter tonal strip.
- **Buttons (`.btn`)**: `primary` red, `ink` for the strongest non-primary action, `soft` outlined, `ghost` for the rest, `danger` for destructive actions. Sizes are `lg` 54px, default 46px and `sm` at tap height.
- **Picks and segments**: `.pick` for choosing one of several cards; `.segmented` for 2-3 short options. Selected picks have an ink outline and a sage fill.
- **Progress**: `.steps` when the parts can be counted, such as today's words; native `progress` otherwise.
- **Question card**: shared by Quiz, Soru Bankası and Gramer. A 36px A/B/C/D badge starts each option. Right is green with a check. Wrong is red, dashed, with a cross, so colour is never the only signal. The explanation opens below in a calm `.explain` drawer.
- **Flashcard**: a card with two more beneath it, large centred word, three rating buttons and visible key hints.
- **Notebooks**: red for new and hard, yellow for developing, green for comfortable. "Kalıcı" is reserved for the long-term stage in statistics.
- **Bookshelf**: spine colour shows the CEFR level. The list view shows the same words without the shelf.
- **Sheet (`.sheet`)**: the shared modal. It is a bottom sheet under 640px and a centred dialog above. The header has a title and a close button; Escape and the backdrop close it, and focus moves in and back. The open book and the library filter keep their own shelf styling.
- **Mentor**: an avatar in the top bar. `/` opens it as word and command search. Messages take a row inside the bar and never float over content.
- **Print**: `.ws-*` worksheet styles are independent of the theme and always print on white.

## Do's and Don'ts

**Do**

- Reuse tokens and the shared components before adding a class.
- Keep one clear next action in the first viewport.
- Pair colour with an icon, text or line style.
- Use plain words in the Maarif module: no `CEFR`, no `%`, no heavy grammar terms.

**Don't**

- Put a small label or kicker above a heading.
- Add a coloured stripe to one edge of a card.
- Use neon gradients, glow halos, striped gradients or gradient text.
- Use emoji or raw symbols such as arrows and ticks as icons.
- Add inline `style` attributes to screens. The exceptions are data-driven sizes, such as book spines, and print templates.
- Add a framework, bundler or CDN script.
