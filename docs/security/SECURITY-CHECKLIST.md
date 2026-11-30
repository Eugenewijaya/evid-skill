# SECURITY-CHECKLIST.md — Pre-Deploy Verification Gate

> **Project:** `Eugenewijaya/evid-skill` (`docs/` GitHub Pages)
> **Release Date:** `2026-11-30`

## 1. Static Web & XSS Controls
- [x] Strict `<meta http-equiv="Content-Security-Policy">` present in `docs/index.html` (`script-src 'self'`, `object-src 'none'`)
- [x] Zero inline `<script>` tags and zero inline `on*` event attributes
- [x] Zero `innerHTML` / `outerHTML` / `document.write` used on JSON catalog data
- [x] External links verified `https://github.com/` with `rel="noopener noreferrer"`

## 2. Secrets & Local Machine Safety
- [x] Zero API keys, tokens, or `.env` files in repository or `docs/`
- [x] Installers preserve existing `~/.gemini/antigravity/mcp_config.json` without clobbering user credentials
- [x] All bundled skills & MCP profiles adhere to 100% Free (`Rp 0`) defaults

## 3. Accessibility & Anti-Slop Quality
- [x] `@media (prefers-reduced-motion: reduce)` preserves full visibility and stops automatic motion
- [x] Real `<button>`, `<a href>`, `<input>`, `<label>`, and visible `:focus-visible` states
- [x] `node skills/unslop-anything/scripts/detect.js docs/ --platform web` clean
- [x] `python3 scripts/doctor.py` all assertions green
- [x] Visual inspection passed at desktop (`1440x900`, `1280x800`) and mobile (`375x812`)

---
**Launch Gate:** `[x] APPROVED (static zero-secret release)`
