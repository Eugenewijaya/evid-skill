---
name: stitch-skills
description: Official Google Labs Stitch Design Skills suite (google-labs-code/stitch-skills) covering 16 Agent Skills across stitch-design, stitch-build, and stitch-utilities for Google Stitch MCP UI design generation, DESIGN.md/SITE.md synthesis, code-to-design migration, static HTML extraction, React/Vite/React Native/shadcn/ui/Remotion builds, taste-design, and autonomous Stitch build loops.
---

# Stitch Design Skills (`google-labs-code/stitch-skills`)

Official 16-skill suite for [Google Stitch](https://stitch.withgoogle.com):

## 1. `stitch-design`
- `generate-design` — Generate/edit screens and variants via Stitch MCP.
- `code-to-design` — Migrate existing React/Vite/Vue/Angular UI into Stitch (`extract-static-html` → `extract-design-md` → `upload-to-stitch`).
- `extract-design-md` — Reverse-engineer `DESIGN.md` from existing codebase tokens/Tailwind/CSS.
- `extract-static-html` — Extract self-contained static HTML with inlined CSS & images.
- `manage-design-system` — Create, update, and apply Stitch design systems via MCP.
- `upload-to-stitch` — Upload local images/HTML/docs without hitting base64 limits.

## 2. `stitch-build`
- `react-components` — Convert Stitch screens into modular React components.
- `react-native` — Convert Stitch screens into React Native / Expo UI.
- `react-vite-dashboard` — Build production React + Vite dashboards with TanStack Query & `DESIGN.md`.
- `shadcn-ui` — Discover, install, customize, and compose `shadcn/ui` components.
- `remotion` — Generate smooth Stitch product walkthrough videos in Remotion.

## 3. `stitch-utilities`
- `design-md` — Synthesize semantic `DESIGN.md` from Stitch projects.
- `taste-design` — Enforce anti-generic UI standards (strict typography, calibrated color, asymmetric layouts, micro-motion).
- `enhance-prompt` — Upgrade vague UI ideas into Stitch-optimized UI/UX prompts.
- `site-md` — Synthesize project constitution `SITE.md` for multi-page builds.
- `stitch-loop` — Autonomous baton-passing multi-page Stitch build loop.

## Quick Install Upstream
```bash
npx skills add google-labs-code/stitch-skills
```
