# SECURITY-REQUIREMENTS.md — Evid Studio GitHub Pages

> **Project:** `Eugenewijaya/evid-skill` (GitHub Pages & Universal Installer)
> **Version:** `2.0.0`
> **Last Updated:** `2026-11-30`

## 1. Security Objectives
- Deliver a 100% static GitHub Pages documentation and catalog explorer with zero backend attack surface, zero tracking pixels, and zero secrets.
- Guarantee cross-platform installer scripts (`scripts/install.sh`, `scripts/install.ps1`) never overwrite user credentials or execute unverified remote code.

## 2. Tailored Requirements
- **Strict Content Security Policy (CSP):** Restrict scripts to `'self'`, disallow `eval()` and inline event handlers, and limit network fetches strictly to `'self'` (`data/catalog.json`).
- **XSS-Safe DOM Rendering:** Render all 103 repository entries, descriptions, and install commands using `document.createElement` and `textContent` — never `innerHTML` with JSON strings.
- **External Link Safety:** Every external repository link uses `rel="noopener noreferrer"` and validates the `https://github.com/` URL prefix before rendering.
- **Installer Credential Safety:** Preserve existing `~/.gemini/antigravity/mcp_config.json` whenever present; ship placeholder-only or zero-secret MCP profiles (`free-forever`).
- **Deterministic Verification:** Run `scripts/doctor.py` and `unslop-anything/scripts/detect.js` prior to commit/deploy.

## 3. Requirement Matrix

| ID | Requirement | Priority | Verification Method | Status |
|---|---|---|---|---|
| SEC-01 | Strict CSP (`script-src 'self'`, no inline JS) | Critical | HTML meta audit + browser console check | Verified |
| SEC-02 | Zero `innerHTML` on dynamic catalog JSON | Critical | Code inspection + DOM audit | Verified |
| SEC-03 | Zero hardcoded API keys/tokens in repo or JS | Critical | Secret scan (`git log` & `docs/`) | Verified |
| SEC-04 | Preserve user `mcp_config.json` in installers | High | `install.sh` / `install.ps1` inspection | Verified |
| SEC-05 | Valid `https://github.com/` URL allowlist | High | `scripts/doctor.py` assertion | Verified |
