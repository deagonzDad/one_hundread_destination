# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Travelers seeking inspiration:** People browsing for their next travel destination who want a fast, uncluttered, visually engaging way to explore curated places across the globe.
- **Design & engineering visitors:** People evaluating the site as a faithful, high-performance web translation of Anell Velazquez's "100 Dream Destinations" design in static Astro.

## Product Purpose

One Hundred Destination ("100 Dream Destinations") is a static web application for discovering a curated collection of 100 travel destinations across 6 continents (North America, South America, Europe, Africa, Asia, Australia). Success means delivering an engaging, fast-loading, and accessible browsing experience (90+ Lighthouse performance, strong organic discoverability) while staying faithful to the original design vision.

## Positioning

Unlike cluttered, ad-heavy, or slow JavaScript-heavy travel inspiration sites, One Hundred Destination pairs a curated 100-place editorial scope with static Astro site generation—delivering instant page loads, clean map-driven exploration, and full static route/SEO coverage for every continent and city.

## Operating Context

- **Primary flow:** Home (`/`) -> Continent Selection (`/continents`) via interactive world map -> Continent Detail (`/continents/[continent]`) with continent map and scrollable destination list -> Destination Detail (`/continents/[continent]/[city]`) with imagery, map pointer, summary, and expandable highlights.
- **Data feeds:** Pre-rendered static JSON endpoints (`/json/[continent].json`) derived from a single source of truth (`src/data/destinations/`).
- **Devices:** Accessed across desktop, tablet, and mobile browsers.

## Capabilities and Constraints

- **Curated 100-destination scope:** Preserve the exact 100-destination collection across 6 continents, backed by `src/data/destinations/index.ts` (merging `original.ts` and `extras-ai.ts`).
- **Performance target:** Maintain 90+ Lighthouse performance scores using static site generation, optimized imagery (WebP, lazy loading), and lean client-side code.
- **SEO & discoverability:** Maintain static routes per destination, canonical/Open Graph/Twitter metadata (`Seo.astro`), semantic HTML, and sitemap generation (`@astrojs/sitemap`).
- **Open / undecided future enhancements:** Search, filtering/sorting, user contributions, structured data/schema markup, and privacy-compliant analytics are noted in `docs/product_ideas_and_roadmap.md` as future ideas, not yet committed.

## Brand Commitments

- **Product name:** One Hundred Destination (display title: "100 Dream Destinations").
- **Design attribution & visual identity:** Visual design by **Anell Velazquez** (LinkedIn: `https://www.linkedin.com/in/anellvelazquez/`, Instagram: `https://www.instagram.com/anell.design/`). Preserving Anell Velazquez's design credit and original visual identity is a binding commitment.

## Evidence on Hand

- **Destination dataset:** 100 destinations across 6 continents in `src/data/destinations/original.ts`, `src/data/destinations/extras-ai.ts`, and `src/data/destinations/index.ts`.
- **Product & UX docs:** `docs/product_feature_design_brief.md`, `docs/product_ideas_and_roadmap.md`, `docs/ui_ux_review_summary.md`, and `wireframes/`.
- **Social/attribution assets:** `src/assets/svg/ig-icon.svg`, `src/assets/svg/linkedIn-icon.svg`.
- **Absences (do not fabricate):** No user testimonials, press quotes, traffic/user counts, or travel booking/pricing claims exist.

## Product Principles

1. **Curated over exhaustive:** Keep the 100-destination scope intentional and browsable rather than turning into an unbounded travel directory.
2. **Faithful to the original craft:** Preserve Anell Velazquez's visual identity and attribution across all refinements and additions.
3. **Speed as a feature:** Favor static generation, lean assets, and 90+ Lighthouse performance over heavy client-side complexity.
4. **Discoverable by default:** Every continent and destination is a first-class, crawlable, accessible static page.

## Accessibility & Inclusion

- Target **WCAG AA** compliance across all pages and interactive flows (map navigation, destination lists, and expandable detail sections), including semantic HTML, appropriate ARIA attributes, and full keyboard navigation.
