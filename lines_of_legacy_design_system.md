---
name: "Lines of Legacy"
description: "An intimate, raw, modern Gen Z editorial design system for a story-driven tattoo studio."
---

## Overview

Lines of Legacy is a dark-themed, story-first tattoo studio experience built for Gen Z and young adults—especially nervous first-timers. Rather than feeling like a sterile service catalogue, the interface feels like an intimate late-night studio sketchbook and editorial zine.

The aesthetic blends **high-contrast editorial typography**, **tactile dark-room film grain**, and **raw polaroid/stencil framing** with a **single continuous blood-red hairline** that threads through the page like a life timeline.

## Colors

The palette is anchored in **Ink Black** (`#0E0E0E`) as the primary dark-mode canvas, paired with **Warm Paper** (`#F2EDE4`) typography, **Blood Red** (`#D7261E`) primary actions, and a sharp **Acid Lime** (`#C8FF3D`) accent used sparingly for active states, verified hygiene badges, and subtle highlights.

- **Ink Black (`#0E0E0E`) & Deep Charcoal Tiers**: Provides an intimate, moody, low-glare studio atmosphere.
- **Warm Paper (`#F2EDE4`)**: High-contrast editorial text, borders, and polaroid-style photo frames.
- **Blood Red (`#D7261E`)**: Primary action and emotional emphasis color, paired with Warm Paper or white text.
- **Acid Lime (`#C8FF3D`)**: High-energy Gen Z accent used sparingly for active filter pills, live availability indicators, and healed-toggle highlights—always paired with Ink Black text for crisp legibility.

```yaml
colors:
  ink-black: "#0E0E0E"
  warm-paper: "#F2EDE4"
  blood-red: "#D7261E"
  acid-lime: "#C8FF3D"
  primary: "#D7261E"
  on-primary: "#FFFBFB"
  primary-container: "#410001"
  on-primary-container: "#FFDAD5"
  accent: "#C8FF3D"
  on-accent: "#0E0E0E"
  surface: "#0E0E0E"
  on-surface: "#F2EDE4"
  surface-container-low: "#1C1B1B"
  surface-container: "#262524"
  surface-container-high: "#313030"
  on-surface-variant: "#C9C6C5"
  dark-surface: "#0E0E0E"
  on-dark-surface: "#F2EDE4"
  dark-surface-container: "#1C1B1B"
  on-dark-surface-container: "#E5E2E1"
  dark-surface-variant: "#313030"
  on-dark-surface-variant: "#C9C6C5"
  outline: "#929090"
  outline-variant: "#494740"
  error: "#FF5449"
  on-error: "#0E0E0E"
```

## Typography

A three-voice editorial hierarchy:
1. **Crimson Pro** (`headline`): Oversized, expressive Old Style serif for emotional headlines and section titles.
2. **Recursive** (`body`): Clean, warm humanist sans-serif for approachable body copy, comfort guides, pricing, and UI controls.
3. **Caveat** (`handwritten`): Personal handwritten notes for artist quotes, polaroid captions, and margin annotations.

```yaml
typography:
  display-lg:
    fontFamily: "Crimson Pro"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 60px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.75px
  headline-lg:
    fontFamily: "Crimson Pro"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Crimson Pro"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: -0.25px
  title-md:
    fontFamily: "Recursive"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Recursive"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Recursive"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Recursive"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Recursive"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
  handwritten-lg:
    fontFamily: "Caveat"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  handwritten-md:
    fontFamily: "Caveat"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 0px
```

## Layout & Spacing

Mobile-first (`390px` primary frame) with generous breathing room around each story moment. Uses a fluid single-column layout on mobile that scales cleanly to multi-column editorial grids on wider viewports, anchored by a `20px` page margin and a continuous vertical ink-line track along the left gutter.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 20px
  gutter-xl: 24px
  section: 48px
  section-lg: 64px
```

## Elevation & Depth

Tactile flat layering rather than drop-shadow bloat. Depth comes from alternating **Warm Paper** (`#F2EDE4`) and **Ink Black** (`#0E0E0E`) surfaces, crisp `1px` hairline borders (`outline-variant` or `ink-black`), subtle polaroid photo frames with slight organic rotation, and a fine paper/film grain overlay.

## Shapes

Sharp-meets-tactile editorial geometry: polaroid frames and stencil cards use crisp `4px` corners (`sm`), interactive cards and booking containers use `12px` (`md`), and pills/tappable filter chips use full pill rounding (`full`).

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Gentle, organic, and respectful of `prefers-reduced-motion` (with an explicit user toggle). The signature scroll-drawn ink line tracks scroll progress smoothly. Interactive buttons feature a subtle ink-bleed fill transition, and section reveals fade and settle without jarring bounce.

```yaml
motion:
  ink-bleed:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  reveal:
    duration: 400ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  tap-feedback:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
```

## Voice & Content Strategy

- **Tone**: Warm, honest, short, like a trusted friend. Never salesy, never intimidating, never clinical.
- **Capitalisation**: Sentence case for headings, buttons, and labels so the voice feels personal and human.
- **Terminology**: Use "story" and "line" rather than "service" or "SKU"; "consultation" or "chat" rather than "checkout".
- **Placeholders**: Clearly mark placeholder artist names, studio address, reviews, and starting prices so the studio owner can swap them in easily.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
