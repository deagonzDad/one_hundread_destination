# One Hundred Destination

"One Hundred Destination" is a static Astro web application for exploring a curated collection of **100 dream travel destinations** across 6 continents.

## Features

- **Home Page (`/`)**: Displays the "100 Dream Destinations" title over the world map background with a "Start Exploring" action.
- **Continent Selection (`/continents`)**: Interactive world map (`FullMapComponent`) for choosing a continent.
- **Continent Detail (`/continents/[continent]`)**: Continent map alongside a scrollable, interactive list of destinations in that region.
- **Destination Detail (`/continents/[continent]/[city]`)**: Dedicated static route for each of the 100 destinations with imagery, map pointer, summary, and expandable highlights.
- **Static JSON Endpoints (`/json/[continent].json`)**: Pre-rendered continent destination data feeds.

## Data Architecture (Single Source of Truth)

All destination and continent data is derived from a single source of truth under `src/data/destinations/`:

- `src/data/destinations/original.ts` — Core destination dataset.
- `src/data/destinations/extras-ai.ts` — Extended destination entries completing the 100 destinations.
- `src/data/destinations/index.ts` — Merges `original.ts` and `extras-ai.ts`, providing the unified dataset used across static routes, JSON endpoints, and UI components.

## Technology Stack

- **Framework:** [Astro](https://astro.build/) (Static Site Generation)
- **Language:** TypeScript
- **Tooling:** ESLint, Prettier, `@astrojs/check`, `@astrojs/sitemap`

## Key Components

- `TitleComponent.astro` — Main display title.
- `FullMapComponent.astro` — Interactive world map for continent navigation.
- `BtnContinent.astro` — Styled navigation button for continents and primary actions.
- `PointerContinent.astro` — Continent map pin/pointer indicator.
- `Seo.astro` — Canonical, Open Graph, and Twitter meta tags.

## Getting Started

Install dependencies and run the development server:

```bash
pnpm install
pnpm dev
```

Build and type-check the static site:

```bash
pnpm build
```

Preview the production build or run linting:

```bash
pnpm preview
pnpm lint
```

## Project Structure

```text
src/
├── assets/svg/          # Social icons (ig-icon.svg, linkedIn-icon.svg)
├── components/          # Astro UI and SEO components
├── constants/           # World map constants
├── data/destinations/   # Single source of truth (original.ts, extras-ai.ts, index.ts)
├── layouts/             # Layout.astro & MainLayout.astro
├── pages/               # Astro static routes & JSON endpoints
├── styles/              # Global, module, and transition stylesheets
├── types/               # TypeScript definitions
└── utils/               # Web components, parsers, and view transition helpers
```

## Design Credit

Visual design by **Anell Velazquez** ([LinkedIn](https://www.linkedin.com/in/anellvelazquez/) · [Instagram](https://www.instagram.com/anell.design/)).
