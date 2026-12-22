# marcotulio.dev — Design Document

## Overview & Art Direction

**Twilight Instrument** is the visual and interaction system for **marcotulio.dev**. It combines the restraint of a Swiss technical publication with subtle **sci-fi and vaporwave** cues drawn from cassette-futurism, analog oscilloscopes, and twilight horizon light.

- **Atmospheric framing, quiet prose**: Dusk horizon gradients, receding hairline grids, and optical phosphor accents frame the opening and power interactive proofs of concept (PoCs). Long-form writing remains high-contrast and free of visual noise.
- **No nostalgic clichés**: No neon blur or outer glow, no scanlines over text, no glitch animations, no decorative pill spam, and no invented logo marks.

---

## Core Principles

1. **Clarity in 3 seconds**: The opening carries one dominant 2-line typographic statement, one short paragraph stating who Marco is and what the site does, and one primary action. Interactive controls and telemetry live immediately below the fold rather than crowding the hero.
2. **Space over chrome**: Separate sections and entries with generous spacing, scale shifts, and crisp structural hairlines instead of repetitive borders, rounded card stacks, eyebrows, or pill badges.
3. **Architectural precision**: Interactive lab instruments use sharp `2px` corners, crisp `1px` borders, and tabular figures (`tabular-nums`). Primary actions use a crisp `2px`/`3px` chromatic offset on hover (`--dusk`) rather than blurred shadows.
4. **Zero-JS by default**: Static layouts, typography, theme styling, and editorial lists require no client framework JavaScript. Interactive PoCs hydrate lazily (`client:visible`) behind `src/components/ui/` wrappers.
5. **Bilingual & accessible parity**: Full `pt-BR` diacritic support (`ã`, `ç`, `é`, `ê`, `ô`), WCAG AA+ contrast (`>= 4.5:1` for all text including metadata), `44px` minimum touch targets on interactive controls, `200%` text-zoom reflow safety down to `320px`, and full `prefers-reduced-motion` support.

---

## Color System & Tokens

Both themes belong to the same visual world—**Twilight Indigo-Slate** (dark default) and **Sun-Bleached Alabaster** (light mode)—with vaporwave dusk hues serving as functional telemetry signals.

| Token | Dark Mode (Default) | Light Mode | Role |
| --- | --- | --- | --- |
| `--bg` | `#0c0f18` | `#f6f4ef` | Primary page canvas |
| `--surface` | `#131826` | `#ece9e1` | Alternating bands & instrument chassis |
| `--surface-elevated` | `#181f31` | `#ffffff` | Elevated panels & menus |
| `--ink` | `#eeebe4` | `#141826` | Primary text & headings |
| `--ink-muted` | `#a6aec9` | `#454c64` | Secondary prose & descriptions |
| `--ink-faint` | `#959db9` | `#515870` | Dates, tags, and quiet captions (`>= 4.5:1` contrast) |
| `--border` | `#242d44` | `#d7d2c6` | Structural dividers |
| `--border-strong` | `#394668` | `#b9b3a3` | Interactive boundaries & instrument edges |
| `--signal` | `#3cdac8` | `#0a6b64` | Primary accent, active focus, links, `HTTP 200` |
| `--signal-ink` | `#071918` | `#ffffff` | Foreground ink on `--signal` fills |
| `--signal-soft` | `rgba(60, 218, 200, 0.12)` | `rgba(10, 107, 100, 0.10)` | Active toggle & hover tint |
| `--dusk` | `#f274a3` | `#b42a5f` | Secondary vaporwave accent, `HTTP 429` spikes, hover offset |
| `--dusk-soft` | `rgba(242, 116, 163, 0.14)` | `rgba(180, 42, 95, 0.10)` | Empty-capacity / rejection flash |
| `--amber` | `#f3b762` | `#8f5200` | Refill cadence, caution states, roadmap accent |

### Atmospheric & Spectral Accents

- **Hero horizon wash**: Soft radial twilight glow combining `--signal`, `--dusk`, and deep twilight indigo (`rgba(74, 88, 178, 0.18)` in dark mode), layered behind a subtle geometric dusk disc and receding perspective horizon SVG grid masked to fade cleanly upward.
- **Spectral horizon rule**: A single `2px` horizontal divider (`linear-gradient(90deg, transparent 0%, var(--signal) 26%, var(--dusk) 74%, transparent 100%)`) transitions between the hero atmosphere (or article header) and pure editorial content.
- **Theme toggle**: Respect `prefers-color-scheme` when no preference is stored, defaulting to dark when unset, with an inline pre-paint script in `BaseHead.astro` to prevent a flash of wrong theme and an accessible toggle in `Header.astro`.

---

## Typography

Self-host variable WOFF2 fonts (under `public/fonts/` or `@fontsource`) for zero third-party network latency on Cloudflare Workers and guaranteed `pt-BR` diacritic coverage.

| Role | Font Family | Characteristics |
| --- | --- | --- |
| **Display / Headings** | `Space Grotesk` | Tight tracking (`-0.03em` to `-0.035em`), geometric retro-futuristic character |
| **Body Prose** | `IBM Plex Sans` | Neutral engineering clarity, `16px` base, `1.75–1.78` article line-height |
| **Code & Telemetry** | `JetBrains Mono` (or `IBM Plex Mono`) | `font-variant-numeric: tabular-nums` on dates, counters, HTTP statuses, and logs |

### Type Scale & Rules

- **Hero headline (`h1`)**: `clamp(1.85rem, 5.2vw, 4.15rem)`, `line-height: 1.06`, authored to stay within **2 lines** across `320px–1440px`.
- **Section headings (`h2`)**: `1.5rem–1.875rem`, capped at 2 lines on mobile.
- **Simulator labels & readouts**: Minimum `14px` (`0.875rem`) for primary controls, labels, and logs; `1.5rem–1.875rem` tabular numerals for live counters; `12px` absolute floor anywhere on the site.
- **No uppercase mono labels**: Keep captions, metadata, and footer links in natural sentence case.

---

## Layout & Container Architecture

Use a **three-width container system** instead of a single narrow column:

| Container | Max Width | Used For |
| --- | --- | --- |
| **Wide frame** | `74rem` | Header, hero, homepage bands, `/projects`, `/about`, footer |
| **Breakout lab** | `64rem` | Embedded MDX interactive PoCs inside articles |
| **Reading measure** | `42rem` (`~65ch`) | Blog article prose, headings, blockquotes, and code snippets |

### Navigation & Chrome

- **Wordmark**: Pure typographic `marcotulio.dev` with `.dev` tinted in `--signal` (wraps cleanly at `320px` under `200%` text zoom; no icon mark).
- **Desktop nav (`>= 768px`)**: `16px` links (`Home`, `Writing`, `Projects`, `About`) with a `2px` `--signal` → `--dusk` gradient underline on `aria-current="page"`.
- **Utilities**: Inline `EN / PT` language switcher + lightweight `Dark / Light` toggle (no boxed pill chrome).
- **Mobile (`< 768px`)**: Fold navigation links behind a single `Menu` button (`aria-expanded`, `aria-controls`) with full-width `40px+` tap rows.
- **Footer**: Plain body-sans links (`GitHub`, `RSS feed`, `Edge API`) and concise stack attribution.

---

## Page Blueprints

### Home (`/`, `/pt/`) — 8-Section Narrative Arc

1. **Opening (Twilight Horizon)**: 2-line display heading (`Systems design, from the browser.`), one grouped intro paragraph naming Marco Tulio and role, primary CTA (`Try the live lab` → `#live-lab`) + quiet secondary text link (`Read latest writing`).
2. **Featured Live Lab (`#live-lab`)**: Full-width interactive **Token Bucket Rate Limiter** instrument with `14px+` telemetry, preset switcher, discrete optical token cells, live pulse trace, counters, and link to the full article.
3. **Systems × Frontend Comparison**: Concise 2-column contrast (*Without systems context* vs. *Studying from first principles*) with `--dusk` and `--signal` top rules—avoiding generic 3-card trios.
4. **Recent Writing**: Asymmetric 4/8-column editorial index. Tabular dates, bold titles, 1-line summaries, plain dot-separated lowercase tags, and subtle `PT-BR` / `EN` text cue only when a post's language differs from the active locale.
5. **Edge Runtime Study**: Different visual scale—unboxed 6/6 split showcasing **Edge Health Endpoint (`/api.json`)** with a clearly labeled JSON payload preview.
6. **Next in the Lab**: 4/8-column roadmap queue (`Cache Eviction`, `Consistent Hashing Ring`, `Circuit Breaker States`, `Retry & Jittered Backoff`) anchored with `2px` left accent bars (`--signal`, `--dusk`, `--amber`, `--border-strong`).
7. **Site Architecture**: Compact 4-item definition list (`Static first`, `Lazy islands`, `Edge runtime`, `Bilingual publishing`) surfacing engineering rigor for peers and recruiters.
8. **Background & Links**: Concise bio and direct actions to `/about` and `/projects`.

### Writing Index (`/blog`, `/pt/blog`) & Articles (`/blog/[...slug]`)

- **Index**: Open vertical list with generous whitespace, optional tag filtering (on roadmap), tabular dates, and inline language cue for cross-locale discovery.
- **Article**: `42rem` prose header + spectral rule + calm prose flow. Embedded MDX PoCs break out to `64rem` so controls, live visualization, and event logs sit side by side on desktop.

### Projects (`/projects`, `/pt/projects`)

- Unboxed architectural rows separated by `1px` hairlines (`4/8` column split: status + monospace stack on left, title + summary + actions on right) instead of boxed cards with pill tags.

### About (`/about`, `/pt/about`)

- Asymmetric `7/5` column layout: biographical narrative on left, focused engineering areas and external links (`GitHub`, `RSS feed`) anchored under a `2px` `--signal` top rule on right.

---

## Interactive PoC Instrument Spec

All interactive simulations (starting with `src/components/pocs/RateLimiterDemo.tsx`) follow a unified hardware-instrument language:

- **Chassis**: `--surface` background, `1px solid var(--border-strong)`, `2px` border radius. Flush `12px × 12px` reticle corner ticks (`--signal` top-left, `--dusk` bottom-right) are reserved **exclusively** for live interactive instruments—never static cards.
- **Honest labeling**: Include a calm sentence-case status indicator (`Live client-side simulation` with a `--signal` dot) so readers immediately distinguish client simulations from live backend calls.
- **Controls beside output**: Keep preset toggles (`@ui-sdk/react` `SegmentedControl`) and action buttons (`UiButton`) directly adjacent to the visual model.
- **Visual encoding**:
  - Discrete optical cells for capacity/slots (`--signal` filled, `--bg` empty, brief `--dusk-soft` flash on rejection).
  - Compact pulse/timeline bars (`--signal` for `HTTP 200`, `--dusk` for `HTTP 429`).
  - Tabular counters (`aria-live="polite"`) and capped monospace event logs (latest 6 events).
- **Motion**: Crisp `140ms–180ms` state transitions; disabled automatically under `@media (prefers-reduced-motion: reduce)`.

---

## Implementation & Verification Checklist

When implementing or updating UI changes in the Astro repository:

1. **Self-hosted fonts**: Add WOFF2 files and `@font-face` declarations with `font-display: swap` in `src/styles/global.css`.
2. **Design tokens**: Replace the legacy `--max-w: 48rem` tokens in `src/styles/global.css` with the Twilight Instrument token set and `[data-theme="dark" | "light"]` selectors.
3. **Interactive wrappers**: Keep `@ui-sdk/react` isolated behind `src/components/ui/` and hydrate PoCs with `client:visible`.
4. **Code quality**: Run `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm test`, and `pnpm build`.
5. **Visual & responsive audit**: Run `design-taste-frontend`'s `look.mjs --full` against the built output across `1440px`, `1024px`, `768px`, `390px`, `320px`, and `200%` text zoom, verifying zero overflow, `>= 4.5:1` contrast, `44px` touch targets, and keyboard navigation.
