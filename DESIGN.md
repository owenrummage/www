---
name: rummage.cc
description: A yellow field book on a grey desk that opens to projects, resume, and contact.
colors:
  purple-heart: "#5f22d9"
  purple-heart-deep: "#4e1cb2"
  gillando-yellow: "#d7ad0d"
  persian-red: "#c92b28"
  on-accent: "#ffffff"
  desk: "#e6e6e3"
  desk-ink: "#1a1a1a"
  desk-soft: "#555553"
  paper: "#ffffff"
  ink: "#161616"
  ink-soft: "#55555a"
  hair: "#dcdcdf"
  slip: "#f3f3f4"
  cover-ink: "#141414"
  selection: "#edda92"
  night-desk: "#111112"
  night-desk-ink: "#f2f2f2"
  night-desk-soft: "#a3a3a6"
  night-paper: "#1e1e20"
  night-ink: "#f1f1f1"
  night-ink-soft: "#b1b1b6"
  night-hair: "#343438"
  night-slip: "#27272a"
  night-link: "#b79cee"
  night-selection: "#341377"
typography:
  display:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 2rem + 4.5vw, 5.75rem)"
    fontWeight: 900
    lineHeight: 0.92
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 66"
  headline:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.4rem + 1.6vw, 2.75rem)"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 68"
  feature:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 900
    lineHeight: 1.1
    fontVariation: "'wdth' 70"
  title:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.2
    fontVariation: "'wdth' 75"
  item:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.35
  lede:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 650
    fontVariation: "'wdth' 80"
  mono:
    fontFamily: "Geist Mono Variable, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "'tnum' 1"
rounded:
  tag: "2px"
  control: "3px"
  page: "4px"
  cover: "6px"
spacing:
  xs: "0.375rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.25rem"
  xl: "2rem"
  section: "2.25rem"
  page-gutter: "clamp(1.5rem, 3.5vw, 2.75rem)"
components:
  button-primary:
    backgroundColor: "{colors.purple-heart}"
    textColor: "{colors.on-accent}"
    typography: "{typography.item}"
    rounded: "{rounded.control}"
    padding: "0 1.25rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "{colors.purple-heart-deep}"
  button-copy:
    backgroundColor: "{colors.purple-heart}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    padding: "0 1rem"
    height: "2.25rem"
  button-copy-hover:
    backgroundColor: "{colors.purple-heart-deep}"
  button-copy-done:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  tag-now:
    backgroundColor: "{colors.persian-red}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.tag}"
    padding: "0.05rem 0.375rem"
  slip:
    backgroundColor: "{colors.slip}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.page}"
    padding: "0.75rem 0.875rem"
  feature-card:
    backgroundColor: "{colors.slip}"
    rounded: "{rounded.page}"
    padding: "1.25rem 1.25rem 1.375rem"
  nav-link:
    textColor: "{colors.desk-soft}"
    padding: "0 0.625rem"
    height: "2rem"
  nav-link-current:
    textColor: "{colors.desk-ink}"
  page:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.page}"
    width: "min(35rem, calc((100vw - 4rem) / 2))"
  cover:
    backgroundColor: "{colors.gillando-yellow}"
    textColor: "{colors.cover-ink}"
    rounded: "{rounded.cover}"
---

# Design System: rummage.cc

## Overview

**Creative North Star: "The Field Book"**

A small hardbound field book lying on a grey desk. It starts closed, yellow cover up, in the middle of the desk. Arrow keys, a click, or a swipe open it, and each leaf turns over on a real spine in 3D. There are four stops: the title cover, Projects, Resume, and Contact with Keys. On a wide screen each stop is a two-page spread. Below 56rem the book shows one page at a time, and the top page swings away on its binding.

The paper is plain white, never ruled, and set for reading: a generous sans at body size, hairlines between entries, and a running head and folio on every page. Colour is spent the way a field book spends it: a yellow cloth cover, a purple binding, and red ink only for the thing that is current. Everything else is black, white, and grey. Depth comes from paper resting on a desk and from light crossing a page as it turns, never from decorative effects.

Night keeps the same book under a lamp: a near-black desk, charcoal paper, the cover still yellow, and links lifted to a lighter purple so they stay readable on dark paper. Day is the default unless the visitor's system prefers dark.

**Key Characteristics:**
- Three pinned inks, each with one job: yellow cover, purple binding and actions, red for "current".
- Hierarchy carried by Archivo's width axis: condensed and heavy for display, normal width for reading.
- Plain, unruled paper with hairline separators only.
- One page shadow; pages lift off the desk, chrome stays flat.
- A real page turn as the only navigation transition, with an instant or crossfade fallback under reduced motion.

## Colors

A neutral desk-and-paper world with three saturated inks pinned by the owner, each used for one role and never for decoration.

### Primary
- **Purple Heart** (`purple-heart`): the binding and every action. It is the spine between spread pages, the cloth strip down the cover's left edge, the narrow-screen binding on each page, link text, primary and copy buttons, and the Day focus ring. Hover darkens it to **Purple Heart Deep** (`purple-heart-deep`, an 82% mix with black).

### Secondary
- **Gillando Yellow** (`gillando-yellow`): the cover. It fills the title page in both themes and is the Night focus ring. A 45% mix with white is the Day text selection (`selection`).

### Tertiary
- **Persian Red** (`persian-red`): the current-item mark. The short rule under each page title, the "Now" tag on a current role, the underline on the current nav link, the `$` prompt before a shell command, and the disclosure marker on the armored key.

### Neutral
- **Desk** (`desk`) / **Night Desk** (`night-desk`): the surface the book lies on. Top and bottom bars sit directly on it in **Desk Ink** and **Desk Soft**.
- **Paper** (`paper`) / **Night Paper** (`night-paper`): every inside page.
- **Ink** (`ink`) and **Ink Soft** (`ink-soft`): body text, and the running heads, folios, year measures and metadata.
- **Hair** (`hair`): one-pixel separators between list entries and key/value rows; also the page scrollbar thumb.
- **Slip** (`slip`): tinted inset panels (the lead project, key blocks) and the endpaper behind the last leaf.
- **Cover Ink** (`cover-ink`): all type and rules on the yellow cover.
- **On Accent** (`on-accent`): white text on purple buttons and the red tag, in both themes.
- **Night Link** (`night-link`): Purple Heart mixed 45% with white, the link and feature-name colour on Night paper.

### Named Rules
**The Three Inks Rule.** Yellow is the cover, purple is binding and action, red is "now". No ink takes another's job, and no fourth accent is added.

**The Current-Only Red Rule.** Red marks the current page, the current role, or a live prompt. If nothing on screen is current, nothing is red.

**The Lifted Link Rule.** Night lifts only the link tint. Buttons, the spine and the cover keep their true pinned values in both themes.

## Typography

**Display Font:** Archivo Variable, condensed widths (with ui-sans-serif, system-ui)
**Body Font:** Archivo Variable, normal width
**Label/Mono Font:** Geist Mono Variable (with ui-monospace, SFMono-Regular, Menlo)

**Character:** One grotesque family stretched across its width axis does all the talking: tall, condensed black for titles, slightly condensed bold for labels and controls, full width for reading. Mono appears only where a machine reads the text too.

### Hierarchy
- **Display** (900, width 66%, clamp 3.25–5.75rem, line-height 0.92): the name on the cover. Used once.
- **Headline** (900, width 68%, clamp 2–2.75rem, line-height 1.05): page titles, each followed by a red 2.5rem × 3px rule.
- **Feature** (900, width 70%, 1.75rem): the lead project name, set in the link colour.
- **Title** (800, width 75%, 1.25rem, line-height 1.2): section heads within a page (Experience, Skills, SSH, GPG).
- **Item** (700, 1.0625rem, line-height 1.35): entry titles in lists; also the cover subtitle and primary button at 600–750 weight.
- **Lede** (400, 1.125rem, line-height 1.5, max 34rem): the one-sentence introduction under a page title.
- **Body** (400, 1rem, line-height 1.6): running text.
- **Label** (650, width 80%, 0.8125rem): running heads and folios in Ink Soft. Key/value terms and nav links use the same voice at 0.875–1rem and width 82%. Sentence case throughout; no tracking, no uppercase.
- **Mono** (Geist Mono, 0.8125–0.875rem, tabular figures): fingerprints, key bodies, shell commands, file names, and keyboard keys.

### Named Rules
**The Width Is the Voice Rule.** Hierarchy comes from Archivo's width axis plus weight, not from colour or case. Display sits at 66–70% width, labels and controls at 80–85%, reading text at 100%.

**The Mono for Machines Rule.** Geist Mono is reserved for strings someone will paste, verify, or type: keys, fingerprints, commands, file names, key caps. Prose and headings never use it.

## Layout

The page is a desk: a three-row grid of top bar, book, and bottom bar, filling the viewport height with padding of clamp(0.75rem, 2vw, 1.5rem) by clamp(0.75rem, 3vw, 2rem). Bars cap at 74rem and centre.

The book is two pages wide. Each page is min(35rem, (100vw − 4rem) / 2), and the book height is clamp(32rem, 100dvh − 9rem, 52rem), so a spread always fits the window. Closed, the book slides left by a quarter of its width so the single cover sits in the centre of the desk. Each page is a grid of running head, scrolling body, and footer with a turn link and folio; overflow scrolls inside the page body, never the window. Page gutters are clamp(1.5rem, 3.5vw, 2.75rem).

Below 56rem the book becomes one page at a time, at most 34rem wide and clamp(30rem, 100dvh − 8.5rem, 48rem) tall. The brand and the arrow-key hint drop out of the bars, and every page shows a 0.5rem purple binding on its left edge. Below 30rem the key/value term column narrows from 7.5rem to 5.75rem and title/measure lines wrap.

Vertical rhythm inside a page: 1rem between title and lede, 2–2.25rem before a new section, 1rem padding between list entries, 0.625rem between paragraphs.

### Named Rules
**The Spread Rule.** Content is authored as pages, two per stop. A new stop adds a leaf; it never adds a scrolling section to the desk.

## Elevation & Depth

Depth is physical and limited to the book. Pages carry one soft shadow that settles them on the desk; a light gradient shades the gutter side of every inner page; and while a leaf turns, a darkening gradient sweeps across it and peaks mid-turn. The spine is a solid purple bar standing just proud of the pages (0.5rem above and below). Bars, buttons, and panels are flat.

### Shadow Vocabulary
- **Page on desk, Day** (`box-shadow: 0 24px 40px -28px rgb(0 0 0 / 0.5), 0 2px 4px -2px rgb(0 0 0 / 0.18)`): every page face.
- **Page on desk, Night** (`box-shadow: 0 24px 44px -26px rgb(0 0 0 / 0.9), 0 0 0 1px #2a2a2d`): the same, with a hairline edge so dark paper separates from the dark desk.
- **Gutter shade** (`linear-gradient(to right, rgb(0 0 0 / 0.09), transparent)`, 2.25rem wide): the binding side of every inner page.
- **Turn shade** (`linear-gradient(to left, rgb(0 0 0 / 0.28), rgb(0 0 0 / 0.04) 70%)`, opacity 0 → 1 → 0 over the turn): light falling across a turning leaf.

### Named Rules
**The Paper on a Desk Rule.** Only paper lifts. A shadow appears on a page face and nowhere else; controls, panels and bars stay flat.

## Shapes

Corners are small and bookish. Pages round only their outer edge (4px, square at the gutter); the cover rounds 3px at the spine and 6px on the fore-edge. Buttons, key caps, the theme toggle and the spine use 3px; the "Now" tag and focus ring use 2px; inset panels use 4px. Rules are solid: 2px Cover Ink rules above and below the cover's title block, a 3px red rule under page titles, and 1px hairlines between entries. Interface icons are inline stroked SVG arrows at 1rem, 1.75 stroke, round caps.

## Components

### Buttons
Solid, compact, unmistakably the thing to press.
- **Shape:** gently squared (3px).
- **Primary (Open the book):** Purple Heart fill, white text at 750 weight and 85% width, 2.75rem tall, a trailing arrow.
- **Copy key:** the same fill at 2.25rem tall and 700 weight. After a copy it inverts to Ink on Paper and reads "Copied" for 1.8s.
- **Hover / Focus:** fill darkens to Purple Heart Deep over 160ms; the arrow nudges 3px in its direction of travel. Focus is a 2px ring offset 2px, purple in Day, yellow in Night, Cover Ink on the cover.

### Chips
- **"Now" tag:** a red 2px-radius tag with white 0.75rem bold text, appended to the title of the current role. It is the only chip.

### Cards / Containers
- **Feature panel:** Slip background, 4px corners, no border, no shadow, 1.25rem padding. Holds the lead project with its name in the Feature style.
- **Slip:** the same tint holding a key body in mono at 0.8125rem, pre-wrapped and breaking anywhere.
- **Lists:** entries separated by a 1px Hair rule, 1rem above and below; a title line with a right-aligned tabular year measure.

### Navigation
- **Top bar nav:** four text links in Desk Soft, 650 weight, 82% width, 2rem tall. Hover moves to Desk Ink. The current stop gets Desk Ink plus a 2px red underline drawn as an inset shadow.
- **Turn links:** "next" and "previous" in each page footer, bold Ink with a stroked arrow; hover takes the link colour and nudges the arrow.
- **Theme toggle:** a segmented Day / Night control with a 1.5px Desk Ink border and 3px corners; the pressed side fills Desk Ink with Desk-coloured text.
- **Key caps:** 1.5rem square, 1px current-colour border, 3px corners, used for the ← → hint in the bottom bar.

### The Book (signature)
A closed cover, then leaves hinged on a centre spine. Desktop turns are a rotateY(−180deg) on the leaf over 900ms with `cubic-bezier(0.45, 0.05, 0.25, 1)`; multi-stop jumps turn each leaf in sequence, 140ms apart. Narrow screens swing the top page to −95deg while dimming it to 82% brightness over 620ms with `cubic-bezier(0.55, 0.05, 0.45, 1)`. Each stop has its own URL (/, /projects, /resume, /contact, with /keys opening the keys page) and history entry. Under reduced motion, spread turns are instant and single-page changes crossfade over 160ms.

## Do's and Don'ts

### Do:
- **Do** keep each pinned ink in its role: yellow for the cover, purple for binding, links and buttons, red only for the current item.
- **Do** build hierarchy with Archivo's width axis and weight (display 66–70%, labels 80–85%) before reaching for size or colour.
- **Do** put new content on a page with a running head, a folio and turn links, inside the existing spread structure.
- **Do** keep reading text on plain paper at 1rem / 1.6, with ledes capped at 34rem.
- **Do** use Geist Mono with tabular figures for anything a visitor will copy or verify.
- **Do** give every turn a reduced-motion path: instant for spreads, a 160ms crossfade for single pages.
- **Do** lift the link tint in Night (`night-link`) and keep everything else at its pinned value.

### Don't:
- **Don't** rule the paper with writing lines; the owner rejected lined paper as hard to read. Hairlines separate entries only.
- **Don't** put an owner name card or profile block inside the book; the cover carries the name.
- **Don't** introduce a fourth accent or tint the greys toward any hue.
- **Don't** use red as decoration; red means "current".
- **Don't** add shadows to anything that is not a page.
- **Don't** set headings or prose in mono, or labels in tracked uppercase.
