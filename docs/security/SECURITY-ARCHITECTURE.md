# SECURITY-ARCHITECTURE.md — Evid Studio GitHub Pages

> **Project:** `Eugenewijaya/evid-skill`
> **Version:** `2.0.0`
> **Last Updated:** `2026-11-30`

## 1. Architecture Summary

- **Zero-Backend Static Hosting:** Deployed via GitHub Actions (`actions/deploy-pages@v4`) directly from `docs/` onto GitHub Pages CDN over enforced HTTPS.
- **Zero External JS Runtime:** Interactive cartoon choreography, pointer parallax, easing-curve visualizer, Canvas storyboard trail, and catalog filtering are written in vanilla ES modules (`docs/app.js`) with zero external JS CDN dependencies, removing third-party script supply-chain risk.
- **Same-Origin Data Contract:** `docs/data/catalog.json` is synchronized directly from `catalog/repos-master.json` and validated by `scripts/doctor.py`.
- **Content Security Policy:**
  - `default-src 'self'`
  - `script-src 'self'`
  - `style-src 'self' https://fonts.googleapis.com`
  - `font-src 'self' https://fonts.gstatic.com`
  - `img-src 'self' data:`
  - `connect-src 'self'`
  - `object-src 'none'; base-uri 'self'`
