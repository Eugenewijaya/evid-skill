# THREAT-MODEL.md — Evid Studio GitHub Pages & Installer

> **Project:** `Eugenewijaya/evid-skill`
> **Version:** `2.0.0`
> **Last Updated:** `2026-11-30`

## 1. System Data Flow

```mermaid
flowchart LR
    U[Visitor Browser] -->|HTTPS GET| GHP[GitHub Pages Static CDN]
    GHP -->|HTML / CSS / JS / WebP| U
    U -->|Same-Origin Fetch| JSON[docs/data/catalog.json]
    CLI[Developer Terminal] -->|git clone + local script| INST[install.sh / install.ps1]
    INST -->|Verify| DOC[scripts/doctor.py]
```

## 2. Trust Boundaries & Threats

| Threat | Vector | Impact | Risk | Mitigation |
|---|---|---|---|---|
| **DOM XSS via Catalog JSON** | Unescaped HTML characters inside upstream GitHub repo descriptions rendered via `innerHTML` | High | **HIGH** | Strict DOM API (`createElement` + `textContent`); zero `innerHTML` anywhere in `docs/app.js` |
| **Unsafe URL Injection** | Crafted `javascript:` or non-HTTPS URI in catalog links | High | **HIGH** | `doctor.py` + JS runtime allowlist enforcing `https://github.com/` prefix + `rel="noopener noreferrer"` |
| **Config Clobbering on User Machine** | Running `install.sh` overwrites user's existing `mcp_config.json` holding private API keys | Medium | **MEDIUM** | Guard `if [[ ! -f "$ANTIGRAVITY_DIR/mcp_config.json" ]]` preserves existing file |
| **Supply-Chain Drift** | Stale or broken third-party CDN JS scripts | Medium | **MEDIUM** | Zero third-party JS libraries needed in `docs/`; pure self-hosted vanilla ES6 + Canvas + CSS |
