# Bruce Log — Design Specification (v4 · Night Gallery / Editorial Cosmos)

> **One painting, then quiet paper.**

This document defines the visual language, typography, color system, layout grammar, and motion choreography for Bruce Log.

---

## 1. Philosophy & Direction

- **Atmospheric opening, editorial body**: The home page (and 404) opens with a full-bleed warm-terracotta and ivory spiral galaxy painting (`SkyHero.astro` backed by optimized responsive WebP plates `claude-galaxy-860.webp` / `claude-galaxy-1376.webp` and a restrained HTML5 Canvas starlight & rare shooting-star layer). Below the fold, the site transitions into a calm, card-free editorial reading space inspired by print monographs and gallery catalogs.
- **No boxed cards, no dashboard noise**: Information is organized by hairline rules (`1px solid var(--line)`), generous whitespace, sticky margin indices (`3fr / 9fr`), programmatic stippled galaxy art (`CelestialBackdrop.astro`, `GalaxyEmblem.astro`, `OrbitGlyph.astro`), and flat monograph plates (`OrbitalPlate.astro`).
- **System-first dual theme**: Defaults to `prefers-color-scheme`, while allowing manual override via `localStorage` (`bruce-theme`).
  - **Dark Mode**: Deep obsidian night (`#0a0b0f`) with warm ivory ink (`#ebe8e2`); the galaxy hero dissolves seamlessly into the page background.
  - **Light Mode**: Warm archival cotton paper (`#f4f1ea`) with charcoal-sepia ink (`#1a1916`); the galaxy painting sits inside a framed gallery print (`margin: 12px; border-radius: 20px`) with an archival plaque below.

---

## 2. Color System (WCAG AA Verified)

All surface, text, border, and accent tokens are defined in `src/styles/global.css`.

| Token           | Dark (`#0a0b0f` ground)     | Light (`#f4f1ea` paper)     | Role                                         |
| --------------- | --------------------------- | --------------------------- | -------------------------------------------- |
| `--bg`          | `#0a0b0f`                   | `#f4f1ea`                   | Primary canvas                               |
| `--bg-raised`   | `#111319`                   | `#fbf9f5`                   | Subtle elevated surface                      |
| `--bg-sunken`   | `#07080c`                   | `#ebe6dc`                   | Inline code chips, table headers             |
| `--bg-band`     | `#0e1017`                   | `#eae4d8`                   | Full-bleed gallery band                      |
| `--ink`         | `#ebe8e2`                   | `#1a1916`                   | Primary headings & prose                     |
| `--ink-2`       | `#b4b0a8`                   | `#4f4b44`                   | Subtitles, leads, secondary copy             |
| `--ink-3`       | `#8f8b83`                   | `#656158`                   | Eyebrows, metadata, captions, inactive TOC   |
| `--line`        | `rgba(235, 232, 226, 0.09)` | `rgba(26, 25, 22, 0.11)`    | Structural 1px hairline rules                |
| `--line-strong` | `rgba(235, 232, 226, 0.18)` | `rgba(26, 25, 22, 0.22)`    | Search rule, focus border, floating controls |
| `--accent`      | `#ee7c5f`                   | `#b5462b`                   | Restrained terracotta-vermilion accent       |
| `--accent-soft` | `rgba(238, 124, 95, 0.12)`  | `rgba(181, 70, 43, 0.09)`   | Hover washes                                 |
| `--atlas-ink`   | `rgba(235, 232, 226, 0.08)` | `rgba(26, 25, 22, 0.085)`   | Subtle celestial star-atlas lines            |
| `--glass`       | `rgba(10, 11, 15, 0.68)`    | `rgba(244, 241, 234, 0.80)` | Scrolled header & back-to-top frosting       |
| `--code-bg`     | `#0e1015`                   | `#efebe3`                   | Code block canvas                            |

---

## 3. Typography & Bilingual Rhythm

- **Display / Numerals (`--font-display`)**: Self-hosted `@fontsource/instrument-serif` (Latin regular + italic) used exclusively for the brand wordmark (`Bruce Log`), English hero/page display titles, Lab project names, and large editorial numerals (`01`, `02`, `07.11`, `2026`).
- **Editorial & Prose Serif (`--font-editorial`, `--font-body`)**: `"Iowan Old Style", "Charter", "Source Serif 4", Georgia, var(--font-serif-cjk)` — balanced Latin and CJK serif pairing without narrow condensed Latin clashing against CJK characters, falling back cleanly without bitmap SimSun.
- **UI Sans (`--font-ui`)**: Native system sans stack (`-apple-system`, `BlinkMacSystemFont`, `Inter`, `Segoe UI`, `PingFang SC`, `Microsoft YaHei`, `Noto Sans CJK SC`) for zero extra webfont latency and consistent glyph metrics.
- **Monospace (`--font-mono`)**: `ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, monospace`.
- **Prose Measure & Rhythm**:
  - `.prose` is locked to `max-width: 68ch` at `17px`.
  - Chinese prose: `line-height: 1.85`, `letter-spacing: 0.01em`.
  - English prose (`html[data-lang="en"]` / `.lang-en`): `line-height: 1.72`, `letter-spacing: 0`.
- **Bilingual & Dual-Theme Visibility**: Controlled exclusively by `html[data-lang]` (`.zh-only`, `.en-only`, `.lang-zh`, `.lang-en`) and `html[data-theme]` (`.theme-dark-only`, `.theme-light-only`).

---

## 4. Layout Grammar

- **Container**: `width: min(100% - var(--gutter) * 2, 1120px)` with responsive horizontal gutter `clamp(20px, 5vw, 48px)`.
- **Navigation (`Nav.astro`)**: `60px` single-row bar with `44px` mobile touch targets. Floats transparently over `SkyHero` pages (`html[data-hero]`) and transitions to frosted glass once `window.scrollY > 24`.
- **Editorial Index Sections (`.section`)**: `3fr / 9fr` asymmetric grid with sticky left label column (`numeral` + heading + link) and hairline-divided rows on the right. Stacks cleanly to 1 column below `860px`.
- **Three Orbits (`.orbits`)**: 3-column hairline-divided showcase featuring geometric SVG line glyphs (`OrbitGlyph.astro`) with quiet resting surfaces and gentle hover washes.
- **Article Skeleton (`src/pages/posts/[...slug].astro`)**:
  - `>= 1120px`: CSS Grid named areas (`"head head" / "body toc"`), pairing `68ch` prose with a `236px` sticky right-hand Scroll-Spy TOC and animated `1px --accent` active indicator.
  - `< 1120px`: Stacks `"head" / "toc" / "body"` with a collapsible `<details class="toc">`.
  - Embedded diagrams provide paired Dark obsidian and Light archival-paper SVGs matching the terracotta/ink system.

---

## 5. Motion Choreography

Motion should feel like optics, glass, and planetary inertia—never bouncy SaaS widgets.

1. **Sky Hero (`SkyHero.astro`)**:
   - Galaxy painting settles smoothly from `scale(1.05)` over `2200ms` (`--ease-out`).
   - Lightweight Canvas starlight (~18–34 breathing stars) + rare shooting stars; pauses strictly whenever `!inView || !pageVisible`.
2. **Celestial Atlas (`CelestialBackdrop.astro`)**:
   - Scroll rotation updates `--atlas-scroll` scoped strictly to `.celestial-backdrop` (never mutating `<html>`).
3. **Static Grain**: `.paper-grain` tiles a tiny 4 KB pre-baked grayscale PNG with zero live SVG filter or `mix-blend-mode` overhead.
4. **Native MPA View Transitions**: Uses pure `@view-transition { navigation: auto; }` without `<ClientRouter/>`. Theme and language toggles crossfade via `document.startViewTransition`.
5. **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` collapses all animations/transitions, freezes Canvas to a single static starframe, and disables view transitions.

---

## 6. Guardrails

- Never add `transition: all`.
- Never reintroduce card grids, neon borders, 3D card tilt, or text-scramble gimmicks.
- Keep all bilingual copy, RSS, search index, Giscus theme/language sync, OG image generation, and strict frontmatter schemas intact.
