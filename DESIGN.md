---
name: Jinhua Deng Robotics Portfolio
description: A Topographic Field Survey & Point-Cloud Atlas bilingual portfolio for SLAM localization, LiDAR perception, and motion control.
colors:
  light:
    canvas: "#F2F4F0"
    surface: "#FAFBF9"
    band: "#E6ECE4"
    plate: "#E9EFE7"
    ink: "#141D19"
    ink-muted: "#485850"
    line: "rgba(20, 42, 33, 0.13)"
    line-strong: "rgba(20, 42, 33, 0.24)"
    accent: "#1B5E4A"
    accent-hover: "#134637"
    accent-soft: "#DBEAE3"
    on-accent: "#FAFBF9"
    signal: "#B8621B"
    signal-soft: "#F5E6D8"
    signal-ink: "#8A430B"
  dark:
    canvas: "#0F1412"
    surface: "#161E1B"
    band: "#1B2521"
    plate: "#121A17"
    ink: "#ECF1EE"
    ink-muted: "#9AB0A5"
    line: "rgba(214, 234, 224, 0.13)"
    line-strong: "rgba(214, 234, 224, 0.24)"
    accent: "#4CC39B"
    accent-hover: "#70D6B3"
    accent-soft: "#17342B"
    on-accent: "#09130F"
    signal: "#E5954E"
    signal-soft: "rgba(229, 149, 78, 0.16)"
    signal-ink: "#F2B47C"
typography:
  display: '"Archivo", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif'
  sans: '"Public Sans", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
  mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Consolas, monospace'
  h1: "clamp(2.5rem, 4.8vw, 3.75rem) / 700 / 1.06 / -0.03em"
  h2: "clamp(1.5rem, 2.8vw, 1.9rem) / 700 / 1.22 / -0.025em"
  body: "1rem / 400 / 1.72 / 0em"
  mono-tag: "0.72rem / 500 / 1.4 / 0em"
layout:
  frame: "1120px"
  gutter: "32px (desktop) / 18px (mobile)"
  measure: "65ch"
radii:
  surface: "14px"
  card: "12px"
  control: "8px"
  chip: "6px"
---

# Design System: Jinhua Deng Robotics Portfolio

## Overview

**Visual Direction: Topographic Field Survey Atlas**

A distinctive, artifact-first bilingual robotics portfolio grounded in LiDAR mapping, cartographic survey sheets, and engineering plates. Instead of generic sky-blue floating pills or dark neon clichés, the site pairs mineral limestone and deep spruce green in light mode with forest-obsidian and calibrated LiDAR emerald in dark mode, accented sparingly with surveyor copper.

## Visual World & Surface Hierarchy

- **Surveyor Palette:** Matte mineral stone (`#F2F4F0`) and elevated paper plates (`#FAFBF9`) in light mode; deep forest-obsidian (`#0F1412`) and matte slate plates (`#161E1B`) in dark mode. Deep spruce (`#1B5E4A` / `#4CC39B`) drives primary actions and active navigation; surveyor copper (`#B8621B` / `#E5954E`) marks registration crosshairs (`+`), geometric diagram highlights, and pending/copy feedback.
- **Single Elevation Declaration:** Surfaces and plates are defined by crisp `1px solid var(--line-strong)` architectural borders rather than stacked drop shadows.
- **Two-Module Top Header:** Full-width sticky surveyor bar with compact brand avatar on the left (`28px`), two centered segmented primary module buttons (`关于 / About` and `项目 / Projects`), and right-aligned language switcher (`中 / EN`), light/dark toggle, and GitHub link.
- **Light & Dark Themes:** First-class dual themes initialized before first paint in `static/js/theme-init.js` and persisted via `localStorage`, synced with `<meta name="theme-color">` and `color-scheme`.

## Typography

- **Display (`Archivo`):** Self-hosted variable neo-grotesque (`static/fonts/archivo-latin-variable.woff2`) paired with CJK sans-serif for authoritative headings.
- **Body (`Public Sans`):** Self-hosted variable grotesque (`static/fonts/public-sans-latin.woff2` + `latin-ext`) for high-clarity bilingual prose.
- **Technical Identifiers (`JetBrains Mono`):** Self-hosted variable monospace (`static/fonts/jetbrains-mono-latin.woff2` + `latin-ext`) reserved strictly for code identifiers, tags, and coordinate/diagram labels.

## Information Architecture

1. **Home (`/` & `/en/`):**
   - Asymmetric topographic contour hero placing identity, focus statement, and primary `Projects` / `About` entry actions beside an untinted framed `PCL Registration Visualizer` point-cloud plate with corner registration ticks (`+`).
   - Three-column visual plate grid highlighting verified open-source projects with domain-specific geometric SVG technical diagrams (`Linefit Ground Segmentation Notes`, `PCD to OctoMap`, `Gradient Cost Plugin`).
   - Hairline-divided three-column Engineering Overview (`Technical Stack`, `Focus Areas`, `Open Source & Contact`) with one-click email copy and link to `/about/`.
2. **About Module (`/about/` & `/en/about/`):**
   - Compact `124px` portrait plate beside bio and engineering approach.
   - Structured three-column capability matrix (`Technical Stack`, `Engineering Focus`, `Open Source & Principles`) grounded strictly in verified evidence from `PRODUCT.md`.
   - Direct contact band (`2540488682@qq.com` + one-click copy button).
3. **Projects Module (`/projects/` & `/en/projects/`):**
   - Domain filter bar (`All public`, `Point Cloud & Perception`, `Mapping & Navigation`) synced to URL `?group=` query parameters.
   - Full-width featured plate spotlight for `PCL Registration Visualizer`.
   - Auto-balanced visual plate grid (`plate-grid--auto`) for open-source repositories with bespoke geometric diagrams.
   - Quiet dashed-border `In Preparation` section for pending entries (`agx-retargeting`, `SLAM Localization Project`).
4. **Project Detail Pages (`/projects/<slug>/` & `/en/projects/<slug>/`):**
   - `780px` editorial column with `Back to Projects` link, real media or technical schematic plate, clean Markdown prose, and GitHub CTA.

## Accessibility & Browser Craft

- Semantic landmarks (`header`, `nav`, `main`, `article`, `footer`), skip-to-content link, zero eyebrow/kicker labels above headings, visible `:focus-visible` outline (`2px solid var(--accent)`, `3px` offset), `aria-live="polite"` copy confirmation, and full `prefers-reduced-motion: reduce` handling.
- Explicit `width` and `height` on all raster images, `fetchpriority="high"` on above-the-fold media, and `<link rel="preload">` for `Archivo` and `Public Sans`.
