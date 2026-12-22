# marcotulio.dev — Product Document

## Overview

**marcotulio.dev** is a personal portfolio, engineering notebook, and interactive lab built by **Marco Tulio** (Senior Frontend Engineer). Its primary goal is to document a first-principles study of **systems design** from a frontend engineering perspective—pairing concise technical writing with live, interactive proofs of concept (PoCs).

---

## Goals

1. **Portfolio**: Present engineering background, stack, and selected work clearly without template clutter.
2. **Writing**: Publish focused notes on frontend architecture, distributed systems, and engineering tradeoffs.
3. **Interactive PoCs**: Embed runnable simulations and small experiments directly inside articles and a dedicated projects index.
4. **Low Publishing Friction**: Support English and Portuguese (`en` / `pt`) without forcing every post to be translated before it can go live.

---

## Target Audience

- Software and frontend engineers interested in systems design and browser-side implications of backend architecture.
- Engineering leaders, peers, and recruiters reviewing technical writing, code quality, and hands-on prototypes.

---

## Core Information Architecture

| Section | Routes | Purpose |
| --- | --- | --- |
| **Home** | `/`, `/pt/` | Clear positioning, recent writing, and featured PoCs |
| **Writing** | `/blog`, `/pt/blog` | MDX/Markdown articles tagged by topic (`systems-design`, `frontend`, `poc`) |
| **Projects & PoCs** | `/projects`, `/pt/projects` | Curated portfolio items, learning projects, and standalone demos |
| **About** | `/about`, `/pt/about` | Background, current focus areas, and external links |
| **Feeds & Endpoints** | `/rss.xml`, `/api.json` | RSS feed and on-demand SSR API routes |

---

## Bilingual Strategy (EN / PT-BR)

- **Default locale**: English (`/`) with `prefixDefaultLocale: false`.
- **Secondary locale**: Portuguese (`/pt/`).
- **UI chrome**: Navigation, headings, dates, and labels are localized via `src/i18n/ui.ts`.
- **Content**: Posts declare `lang: "en" | "pt"`. Single-language posts remain discoverable across the site with a subtle language indicator so translation never blocks publishing.

---

## Technical Architecture

- **Framework**: Astro 7.5 (`output: "static"` with per-route `prerender = false` for on-demand SSR).
- **Hosting & Runtime**: Cloudflare Workers with Static Assets via `@astrojs/cloudflare`.
- **Interactive Islands**: React 19 + `@ui-sdk/react` / `@ui-sdk/core`, wrapped behind `src/components/ui/` to isolate beta API changes from MDX content.
- **Content Layer**: Astro Content Layer (`src/content.config.ts`) with typed Zod schemas for `blog` and `projects`.
- **Tooling**: `pnpm`, `vite-plus`, `oxlint`, `oxfmt`, `vitest`, and `astro check`.

---

## Design & Copy Principles

- **Clarity in 3 seconds**: Lead with who, what, and the next action.
- **Zero-JS by default**: Prose and static pages ship no client JavaScript; interactive PoCs hydrate lazily (`client:visible`).
- **Editorial restraint**: High-contrast light/dark tokens, readable measure, and no decorative filler.
- **Accurate claims**: Label samples and simulations clearly; avoid invented metrics or placeholder text.

---

## Near-Term Roadmap

- [ ] Expand Systems Design PoCs (e.g., cache eviction, consistent hashing, circuit breaker, retry/backoff).
- [ ] Populate full personal bio, career highlights, and external contact links on `/about`.
- [ ] Add Cloudflare Workers deployment workflow in CI (check, lint, format, test, build, deploy).
- [ ] Add tag filtering on `/blog` and interactive island tests in Vitest.
