---
name: One Hundred Destination
description: High-contrast nocturnal cartography, poster-bold display typography, and sculptural destination cards for 100 dream travel destinations.
colors:
  royal-plum: "#732d91"
  royal-plum-deep: "#5b2273"
  horizon-mist: "#add8e6"
  cobalt-edge: "#0000cd"
  signal-beacon: "#ff0000"
  obsidian-canvas: "#000000"
  chalk-white: "#ffffff"
  card-ink: "#1a1a1a"
  scrollbar-thumb: "#252525"
typography:
  display:
    fontFamily: '"Bebas Neue", Impact, "Arial Narrow", sans-serif'
    fontSize: "clamp(3.33rem, 5vw, 10rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "0em"
  headline:
    fontFamily: '"Bebas Neue", Impact, "Arial Narrow", sans-serif'
    fontSize: "clamp(2.2rem, 2.5vw, 3.2rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "0.04em"
  title:
    fontFamily: '"Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, sans-serif'
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0em"
  body:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "1.4rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: '"Bebas Neue", Impact, "Arial Narrow", sans-serif'
    fontSize: "1.8rem"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "0.04em"
rounded:
  xs: "5px"
  sm: "6px"
  md: "8px"
  lg: "10px"
  xl: "20px"
  card: "60px"
  pill: "10rem"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "1.5rem"
  lg: "2rem"
  xl: "3rem"
components:
  button-continent:
    backgroundColor: "transparent"
    textColor: "{colors.chalk-white}"
    typography: "{typography.display}"
    rounded: "{rounded.pill}"
    padding: "0.2rem 3rem"
  button-continent-hover:
    backgroundColor: "{colors.horizon-mist}"
    textColor: "{colors.obsidian-canvas}"
  button-nav:
    backgroundColor: "{colors.chalk-white}"
    textColor: "{colors.obsidian-canvas}"
    rounded: "{rounded.xs}"
    padding: "0.5rem 1rem"
  button-nav-hover:
    backgroundColor: "{colors.obsidian-canvas}"
    textColor: "{colors.chalk-white}"
  button-scroller-toggle:
    backgroundColor: "{colors.royal-plum}"
    textColor: "{colors.chalk-white}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 1.4rem"
  button-scroller-toggle-hover:
    backgroundColor: "{colors.royal-plum-deep}"
    textColor: "{colors.chalk-white}"
  card-destination:
    backgroundColor: "{colors.chalk-white}"
    textColor: "{colors.card-ink}"
    rounded: "{rounded.card}"
    padding: "3rem"
  card-highlight:
    backgroundColor: "{colors.royal-plum}"
    textColor: "{colors.chalk-white}"
    rounded: "{rounded.md}"
    padding: "1.4rem 1.6rem"
---

# Design System: One Hundred Destination

## Overview

**Creative North Star: "The Nocturnal Atlas"**

One Hundred Destination treats the browser viewport like a backlit cartography table in a darkroom. A pure black canvas recedes completely so that continent silhouettes, destination photography, and bold condensed typography command the room. The visual identity honors Anell Velazquez's original design: stark monochrome structure punctuated by deliberate bursts of color—Royal Plum for destination highlights, Horizon Mist for interactive continent pills, and a pulsing Signal Beacon on the map.

Interactions are tactile and poster-bold. Controls respond with crisp color inversions, subtle upward lifts, and immediate high-contrast focus rings, while respecting `prefers-reduced-motion` across every transition and marquee.

**Key Characteristics:**
- Pure black canvas (`#000000`) with stark white typography and structural contrast
- Condensed all-caps display typography (`Bebas Neue`) paired with clean system sans-serif reading copy
- Ambient inset white glow on dark list containers paired with sculptural, deeply rounded white destination cards
- Tactile, poster-bold controls with 44px minimum touch targets and crisp hover/active feedback
- Zero-framework static CSS with graceful reduced-motion fallbacks

## Colors

A stark obsidian-and-chalk monochrome foundation punctuated by three purposeful accents: plum for destination highlights, mist-blue for continent navigation, and crimson for map beacons.

### Primary
- **Royal Plum** (`#732d91`): Used for destination highlight accordion cards and the scroller Play/Pause control inside white destination cards. Provides high-contrast focal color against Chalk White surfaces.
- **Royal Plum Deep** (`#5b2273`): Hover state for Royal Plum interactive controls.

### Secondary
- **Horizon Mist** (`#add8e6`): Hover fill for pill-shaped continent and primary CTA buttons (`BtnContinent`).
- **Cobalt Edge** (`#0000cd`): Hover border paired with Horizon Mist on `BtnContinent` to sharpen the pill edge on dark maps.

### Tertiary
- **Signal Beacon** (`#ff0000`): Reserved exclusively for the pulsing map pin (`PointerContinent`) marking a destination's coordinates on its continent map.

### Neutral
- **Obsidian Canvas** (`#000000`): Global page background, inverted button hover fills, and photo frame backdrop.
- **Chalk White** (`#ffffff`): Primary text on dark surfaces, borders, focus outlines, inverted navigation buttons, and the sculptural destination detail card surface.
- **Card Ink** (`#1a1a1a`): Primary text and focus outline color inside Chalk White destination detail cards.
- **Scrollbar Thumb** (`#252525`): Subtle dark-mode scrollbar thumb for continent destination lists.

### Named Rules
**The Nocturnal Canvas Rule.** Every page lives on Obsidian Canvas (`#000000`). Chalk White (`#ffffff`) is reserved for typography, borders, inverted navigation chrome, and the single focal destination card—never for full-bleed page backgrounds.

**The Single-Beacon Rule.** Signal Beacon (`#ff0000`) belongs only to the pulsing map pointer. Never reuse it for errors, badges, or buttons.

## Typography

**Display Font:** `"Bebas Neue", Impact, "Arial Narrow", sans-serif`
**Body Font:** `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`

**Character:** Poster-bold condensed capitals (`Bebas Neue`) give titles, buttons, and card headings immediate travel-poster authority, while native system sans-serif keeps multi-line attraction descriptions and continent headers effortless to scan. The root `html` uses `font-size: 62.5%` so `1rem` equals `10px`.

### Hierarchy
- **Display** (400, `clamp(3.33rem, 5vw, 10rem)` on home / `3rem` in header, line-height `1.1`): "100 DREAM DESTINATIONS" masthead (`TitleComponent`) and primary pill CTAs (`3rem`).
- **Headline** (400, `clamp(2.2rem, 2.5vw, 3.2rem)`, line-height `1.15`, tracking `0.04em`): Destination city headings inside detail cards.
- **Title** (400, `3rem` desktop / `2rem` mobile, line-height `1.2`, system sans-serif): Continent detail headers and `Places to visit` subheadings (`clamp(1.8rem, 2vw, 2.4rem)`).
- **Body** (400, `1.4rem` / 14px, line-height `1.5`, system sans-serif): Attraction descriptions inside expandable highlight cards.
- **Label** (400, `1.8rem`–`2rem`, line-height `1.25`, tracking `0.04em`): City selector rows (`2rem` city / `1.5rem` country) and highlight card summaries (`1.8rem`).

### Named Rules
**The Poster-and-Caption Rule.** Use `Bebas Neue` for display titles, navigation chrome, and short labels; switch to system sans-serif for any descriptive paragraph longer than one line.

## Layout

The application uses a full-viewport (`100vh`) framed shell (`.page-wrapper` with `1.5rem` outer padding) with a fixed header and scrollable main stage.

- **Desktop (>1000px):** Two-column 50/50 split on Continent Detail (`grid-template-columns: 1fr 1fr`) and Destination Detail (`display: flex; flex-direction: row` with `50%` columns), pairing the map on one side with interactive destination cards on the other.
- **Mobile & Tablet (`max-width: 1000px`):** Header stacks vertically (`flex-direction: column; gap: 1rem`), and two-column splits collapse to a single stacked column (`height: auto`) so maps and cards remain legible without cramping.
- **Spacing Rhythm:** Built on a `0.5rem` (5px) base increment (`0.5rem`, `1rem`, `1.5rem`, `2rem`, `3rem`).

## Elevation & Depth

Depth is conveyed through **ambient inset glow on dark surfaces** paired with **crisp high-contrast card layering**. Rather than heavy drop shadows on a black canvas, dark containers glow softly from within using translucent white inset shadows (`rgba(255, 255, 255, 0.1)`), and interactive rows lift slightly on hover (`translateY(-2px)`). On Chalk White destination cards, Royal Plum highlight cards sit above the surface with a subtle grounded drop shadow.

### Shadow Vocabulary
- **Dark Container Inset Glow** (`box-shadow: 0 0 2rem 1rem rgba(255, 255, 255, 0.1) inset`): Frames the scrollable continent destination list container.
- **List Row Inset Glow** (`box-shadow: 0 0 1rem 0.5rem rgba(255, 255, 255, 0.1) inset`): Defines resting `selector-city` rows on the dark canvas.
- **List Row Hover Lift** (`box-shadow: 0 0 1rem 0.5rem rgba(255, 255, 255, 0.16) inset, 0 6px 16px rgba(0, 0, 0, 0.35)`): Paired with `translateY(-2px)` and `rgba(255, 255, 255, 0.08)` background fill on hover.
- **Highlight Card Shadow** (`box-shadow: 0 4px 8px rgba(0, 0, 0, 0.14)`): Grounds Royal Plum accordion cards against the Chalk White destination card.

### Named Rules
**The Ambient Glow Rule.** Dark-surface containers use translucent white inset glow to establish boundaries instead of opaque gray borders.

## Shapes

Form language contrasts **pill and sculptural curves** for primary travel artifacts against **compact rounded corners** for utility controls:

- **Full Pill (`10rem`):** Continent selection buttons and the Home "Start Exploring" CTA (`BtnContinent`).
- **Sculptural Card (`60px`):** Destination detail `.main-card` and its nested `.place-image` frame—an unmistakable signature of Anell Velazquez's design.
- **Container (`20px`):** Scrollable continent list shell (`.card-body`).
- **List Row (`10px` / `1rem`):** Individual city selector items (`selector-city`).
- **Compact Controls (`5px`–`8px`):** Header back button (`5px`), social link frames (`5px`), scroller toggle (`6px`), continent prev/next arrows (`8px`), and highlight accordion cards (`8px`).

## Components

### Buttons
Poster-bold, high-contrast interactive targets with a strict `44px × 44px` minimum hit area.
- **Continent / Primary Pill (`BtnContinent`):** Full pill (`10rem`), transparent fill, `0.1rem solid #ffffff` border, `0.2rem 3rem` padding, `3rem` `Bebas Neue` text. Hover fills with Horizon Mist (`#add8e6`), borders with Cobalt Edge (`#0000cd`), and lifts `translateY(-2px)`. Active scales to `0.98`. Focus adds `0.3rem solid #ffffff` outline with `0.3rem` offset.
- **Header Back Button (`.nav-button`):** Compact rounded (`5px`), Chalk White fill with Obsidian Canvas icon and `1px solid #ffffff` border. Hover inverts to Obsidian Canvas fill with Chalk White icon; active scales `0.96`.
- **Scroller Toggle (`.scroller-toggle-btn`):** Compact rounded (`6px`), Royal Plum (`#732d91`) fill, Chalk White text, `0.5rem 1.4rem` padding. Hover deepens to Royal Plum Deep (`#5b2273`). Focus uses `3px solid #1a1a1a` outline on light cards.

### Cards / Containers
- **Destination Detail Card (`.main-card`):** Sculptural `60px` radius, Chalk White (`#ffffff`) background, Card Ink (`#1a1a1a`) text, `3rem` padding. Houses the city heading, `60px`-rounded photo frame, and horizontal highlight marquee.
- **Highlight Accordion Card (`.accordion-item`):** `8px` radius, Royal Plum (`#732d91`) fill, Chalk White text, `1.4rem 1.6rem` padding, `0 4px 8px rgba(0, 0, 0, 0.14)` shadow. Uses native `<details>/<summary>` for expandable attraction descriptions; pauses marquee on hover or Play/Pause toggle, and switches to a static wrapped grid under `prefers-reduced-motion: reduce`.
- **City Selector Row (`selector-city`):** `1rem` (`10px`) radius, ambient inset glow, `1rem 2rem` padding, `translateY(-2px)` hover lift, and staggered entrance animation (`35ms` per item).

### Navigation
- **Top Bar (`MainLayout` header):** Horizontal flex bar (`1rem` padding) placing `TitleComponent` on the left (`20%` width on desktop), Anell Velazquez's social links (LinkedIn, Instagram, `24px` inverted icons in `44px` transparent-bordered targets that reveal a white border on hover) in the middle, and the inverted Back button on the right. Stacks vertically below `1000px`.
- **Continent Pager (`.btn-change`):** `44px` minimum target with `5rem` Material arrow icons, `0.8rem` radius, subtle `rgba(255, 255, 255, 0.1)` hover fill, and `translateY(-2px)` lift.

### Signature Component: Pulsing Map Pointer (`PointerContinent`)
An SVG overlay positioned over each continent map that marks the active destination with two concentric Signal Beacon (`#ff0000`) circles—an outer blurred halo pulsing (`scale(1)` to `scale(1.22)`, `2.4s ease-in-out infinite`) and an inner core that scales subtly on hover. Respects `prefers-reduced-motion: reduce` by disabling the pulse and coordinate transitions.

## Do's and Don'ts

### Do:
- **Do** keep `html { font-size: 62.5% }` (`1rem = 10px`) and `Bebas Neue` for display headings and navigation chrome, switching to system sans-serif for multi-line body copy.
- **Do** preserve the `60px` sculptural radius on destination detail cards and photo frames, and `10rem` pills on continent/CTA buttons.
- **Do** enforce `min-width: 44px; min-height: 44px` and visible `:focus-visible` outlines (`2px`–`3px` solid `#ffffff` on dark, `#1a1a1a` on light) on every interactive control.
- **Do** provide a `prefers-reduced-motion: reduce` fallback for every transform, marquee, and pulse animation.
- **Do** keep Anell Velazquez's design attribution links accessible in the header navigation.

### Don't:
- **Don't** replace Obsidian Canvas (`#000000`) with a light page background or generic dark-gray SaaS cards.
- **Don't** set long paragraphs of attraction copy in `Bebas Neue`; condensed all-caps hurts readability at body sizes.
- **Don't** reuse Signal Beacon (`#ff0000`) outside the `PointerContinent` map pin.
- **Don't** introduce heavy third-party UI component libraries that dilute the lightweight static Astro architecture or Anell Velazquez's visual identity.
