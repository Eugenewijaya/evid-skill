# SPEC-GITHUB-PAGES.md — Evid Studio Interactive GitHub Pages

> **Phase 1 Spec (`autonomous-swe-architect`):** Written prior to implementation.

## 1. Goal
Build and deploy a live interactive GitHub Pages website inside `docs/` (`https://eugenewijaya.github.io/evid-skill/`) showcasing the `evid-skill` v2.0.0 Super-Master stack with an **animated cartoon studio theme** ("Evid Studio"), interactive cartoon mascot choreography, live 103-repo catalog search/filter, 1-command OS installer switcher, and deterministic zero-slop + security verification.

## 2. Non-Goals
- No backend database or paid SaaS APIs (100% static + Rp 0).
- No generic AI UI slop (no purple/indigo gradients, no `transition-all`, no `hover-scale`, no decorative pulsing dots, no fake customer stats or testimonials, no kickers/eyebrows).

## 3. Architecture & Skills Applied
- **Spec & Architecture (`autonomous-swe-architect`)**: Static build under `docs/` driven directly from verified JSON (`docs/data/catalog.json` synced from `catalog/repos-master.json`) + `.github/workflows/deploy-pages.yml` for zero-config GitHub Pages deployment.
- **Visual World & Layout (`impeccable`, `interface-design`, `ui-skills`, `motionsites-web-builder`)**: Warm cel-paper palette (`#F5EFE6`, `#EFE7DA`), espresso ink (`#171412`), single vermilion cel-marker accent (`#E04F26`), `Bricolage Grotesque` + `Albert Sans` + `JetBrains Mono` typography.
- **Cartoon Characters & Animation (`anidoodle`, `motion-design-skill`, `cinetic`, `motionmaxxing`)**:
  - Custom transparent WebP cel-shaded cartoon mascots (`mascot-director.webp`, `mascot-buddy.webp`).
  - Pointer-tracking 3D depth stage, spring `ease-out-back` (`cubic-bezier(0.34, 1.56, 0.64, 1)`) character reactions when switching production acts, and GPU-composited (`transform`/`opacity`) Canvas storyboard keyframes.
  - Full `prefers-reduced-motion: reduce` support.
- **Security Gate (`vibe-security-docs`)**: 4 security docs generated in `docs/security/`; safe DOM rendering (`textContent` / `createElement`, zero untrusted `innerHTML`); strict `<meta http-equiv="Content-Security-Policy">`.
- **Verification Gate (`unslop-anything`, `impeccable detect`, `playwright`)**:
  - Run `node skills/unslop-anything/scripts/detect.js docs/ --platform web`
  - Run `.agents/skills/impeccable/scripts/impeccable detect docs/`
  - Render & screenshot in headless Google Chrome at `1440x900`, `1280x800`, and `375x812` + inspect visually.
