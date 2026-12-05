# Bruce Log — Design Specification (v3 · Night Gallery)

> **One painting, then quiet paper.**

This document replaces the previous Bento/Observatory specification. It defines the visual language, typography, color system, layout grammar, and motion choreography for Bruce Log.

---

## 1. Philosophy & Direction

- **Atmospheric opening, editorial body**: The home page (and 404) opens with a full-bleed photographic night sky (`SkyHero.astro` using NASA's Artemis II Milky Way photograph layered with a restrained HTML5 Canvas starfield and occasional shooting stars). Below the fold, the site transitions into a calm, card-free editorial reading space inspired by print monographs and gallery catalogs.
- **No boxed cards, no dashboard noise**: Information is organized by hairline rules (`1px solid var(--line)`), generous whitespace, sticky margin indices (`3fr / 9fr`), and disciplined typographic scale—never nested bento boxes, neon borders, or glowing telemetry badges.
- **System-first dual theme**: Defaults to `prefers-color-scheme`, while allowing manual override via `localStorage` (`bruce-theme`).
  - **Dark Mode**: Deep obsidian night (`#0a0b0f`) with warm off-white ink (`#ebe8e2`); the hero painting dissolves seamlessly into the page background.
  - **Light Mode**: Warm archival paper (`#f4f1ea`) with charcoal-sepia ink (`#1a1916`); the night-sky hero sits inside a framed print (`margin: 10px; border-radius: 22px`) like a gallery photograph mounted on mat board.

---

## 2. Color System

All surface, text, border, and accent tokens are defined in `src/styles/global.css`.

| Token           | Dark (`#0a0b0f` ground)     | Light (`#f4f1ea` paper)     | Role                                         |
| --------------- | --------------------------- | --------------------------- | -------------------------------------------- |
| `--bg`          | `#0a0b0f`                   | `#f4f1ea`                   | Primary canvas                               |
| `--bg-raised`   | `#111318`                   | `#fbf9f5`                   | Subtle elevated surface                      |
| `--bg-sunken`   | `#07080b`                   | `#ebe7de`                   | Inline code chips, table headers             |
| `--ink`         | `#ebe8e2`                   | `#1a1916`                   | Primary headings & prose                     |
| `--ink-2`       | `#a8a59e`                   | `#57544d`                   | Subtitles, leads, secondary copy             |
| `--ink-3`       | `#6e6c67`                   | `#8b877e`                   | Eyebrows, metadata, captions, inactive TOC   |
| `--line`        | `rgba(235, 232, 226, 0.09)` | `rgba(26, 25, 22, 0.10)`    | Structural 1px hairline rules                |
| `--line-strong` | `rgba(235, 232, 226, 0.18)` | `rgba(26, 25, 22, 0.20)`    | Search rule, focus border, floating controls |
| `--accent`      | `#ee7c5f`                   | `#b5462b`                   | Restrained terracotta-vermilion accent       |
| `--accent-soft` | `rgba(238, 124, 95, 0.12)`  | `rgba(181, 70, 43, 0.10)`   | Hover washes                                 |
| `--glass`       | `rgba(10, 11, 15, 0.60)`    | `rgba(244, 241, 234, 0.72)` | Scrolled header & back-to-top frosting       |
| `--code-bg`     | `#0e1015`                   | `#efebe3`                   | Code block canvas                            |

---

## 3. Typography & Bilingual Rhythm

- **Display / Numerals (`--font-display`)**: Self-hosted `@fontsource/instrument-serif` (Latin regular + italic, ~30 KB) used exclusively for the brand wordmark (`Bruce Log`), English hero/page display titles, lab project names, and large editorial numerals (`01`, `02`, `07.11`, `2026`).
- **CJK Safe Fallback (`--font-cjk`)**: `"PingFang SC", "Hiragino Sans GB", "MiSans Subset", "Microsoft YaHei", "Noto Sans CJK SC", "Source Han Sans SC", sans-serif`. Chinese headings and body text never fall back to Windows SimSun.
- **UI & Body (`--font-ui`, `--font-body`)**: System sans + `MiSans Subset` (subset woff2 in `src/assets/fonts/misans-ui-subset.woff2`) for crisp zero-jank rendering.
- **Monospace (`--font-mono`)**: `ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, monospace` for code, keyboard shortcuts, and telemetry.
- **Prose Measure & Rhythm**:
  - `.prose` is locked to `max-width: 68ch` at `17px`.
  - Chinese prose: `line-height: 1.85`, `letter-spacing: 0.01em`.
  - English prose (`html[data-lang="en"]` / `.lang-en`): `line-height: 1.72`, `letter-spacing: 0`.
- **Bilingual Visibility**: Controlled exclusively by `html[data-lang]` rules (`.zh-only`, `.en-only`, `.lang-zh`, `.lang-en`).

---

## 4. Layout Grammar

- **Container**: `width: min(100% - var(--gutter) * 2, 1120px)` with responsive horizontal gutter `clamp(20px, 5vw, 48px)`.
- **Navigation (`Nav.astro`)**: `60px` single-row bar. Floats transparently in light ink over `SkyHero` pages (`html[data-hero]`), and transitions smoothly to frosted glass (`blur(20px) saturate(170%)`) once `window.scrollY > 24`. On `< 761px`, links collapse into a full-viewport opaque `.nav-sheet` while language and theme toggles remain immediately accessible.
- **Editorial Index Sections (`.section`)**: `3fr / 9fr` asymmetric grid with sticky left label column (`numeral` + heading + link) and hairline-divided rows on the right. Stacks cleanly to 1 column below `860px`.
- **Three Orbits (`.orbits`)**: 3-column hairline-divided showcase featuring bespoke geometric SVG line glyphs (`OrbitGlyph.astro`) that rotate slowly on hover.
- **Article Skeleton (`src/pages/posts/[...slug].astro`)**:
  - `>= 1120px`: CSS Grid named areas (`"head head" / "body toc"`), pairing `68ch` prose with a `220px` sticky right-hand Scroll-Spy TOC and animated `1px --accent` active indicator.
  - `< 1120px`: Stacks `"head" / "toc" / "body"` with a collapsible `<details class="toc">` positioned below the title/tags and above the prose.
  - Code blocks get a fixed `34px` header (`data-language` + `Copy` / `Copied ✓`) decoupled from horizontal code scroll, with dual-theme Shiki (`github-dark-default` / `github-light-default`) synchronized manually to `html[data-theme]`.
  - Tables auto-wrap in `.table-wrap` for horizontal scroll; blockquotes use a `2px --accent` left rule.

---

## 5. Motion Choreography

Motion should feel like optics, glass, and planetary inertia—never bouncy SaaS widgets.

1. **Sky Hero (`SkyHero.astro`)**:
   - Photograph settles smoothly from `scale(1.1)` over `3200ms` (`--ease-out`).
   - Lightweight Canvas starfield (~100–180 twinkling stars with depth parallax) + rare shooting stars (every 7–16s); pauses automatically via `IntersectionObserver` when scrolled out of view and on `visibilitychange`.
   - Subtle fine-pointer parallax and scroll-depth drift (`translate3d` only).
2. **Masked Display Rise (`.rise`)**: Hero and page title lines rise cleanly from `translateY(105%)` inside an overflow mask over `1100ms` (`--ease-out`).
3. **Scroll Reveal (`[data-reveal]`)**: Gentle `18px` vertical reveal (`900ms`) via `IntersectionObserver` with a 4-second load fallback so no element can ever remain stuck invisible.
4. **Native MPA View Transitions**: Uses pure `@view-transition { navigation: auto; }` without `<ClientRouter/>`. `view-transition-name: post-<slug>` is guaranteed unique per page. Theme toggle uses `document.startViewTransition` crossfade (`420ms`).
5. **Micro-interactions**: Hairline link underlines drawing left-to-right, subtle arrow nudges (`2px`), orbital SVG rotation on hover (`1.4s`), and sliding TOC indicator.
6. **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` collapses all animations/transitions, stops the canvas animation loop (rendering a single static starframe), and disables view transitions.

---

## 6. Guardrails

- Never add `transition: all`.
- Never reintroduce card grids, glow borders, 3D card tilt, or text-scramble gimmicks.
- Keep all original bilingual copy, RSS, search index, Giscus theme sync, OG image generation, and strict frontmatter schema intact.
