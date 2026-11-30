---
name: anti-slop-guardrails
description: Deterministic anti-slop quality gates for frontend UI/UX craft, natural human prose, static linting, and security vulnerability scanning using ui-ux-pro-max-skill, impeccable, unslop, humanizer, Gesso-Build, Ruff, Biome, Semgrep, and Claude-Red.
---

# Anti-Slop Guardrails & Craft Gate

Run this skill before finishing any UI, documentation, copywriting, or production code deliverable to eliminate generic "AI slop", dead code, and security flaws.

## 1. Visual & UI Anti-Slop Gate (`unslop` + `impeccable` + `ui-ux-pro-max-skill` + `Gesso-Build`)

Reject and refactor any interface exhibiting these default AI clichés:
- Generic purple/indigo neon gradients on pure `#000000` dark cards without brand hierarchy.
- Identical 3-column icon-box feature grids repeated down the entire page.
- Default `Inter` / system-sans everywhere with flat contrast and arbitrary border-radius bloat.
- Decorative badges/pills with meaningless buzzwords ("AI-Powered", "Next-Gen", "Seamless") instead of concrete metrics or actions.

**Required Craft Upgrades:**
- Establish an intentional typography pairing (display + editorial/body + monospace for data).
- Use disciplined color tokens (60% neutral surface, 30% structural contrast, 10% high-signal accent) with WCAG AA (>= 4.5:1) contrast.
- Audit responsive layout across `375px` (mobile), `768px` (tablet), and `1440px` (desktop) using headless browser screenshots.

## 2. Prose & Documentation Anti-Slop Gate (`blader/humanizer` + `ehmo/slopkit`)

Strip these AI writing tells from READMEs, UI microcopy, PR descriptions, and reports:
- Overused filler words: *delve, tapestry, seamlessly, elevate, landscape, foster, leverage, embark, game-changer, testament, robust, comprehensive*.
- Hollow triads ("fast, reliable, and scalable") and fake hype ("In today's fast-paced digital world...").
- Replace abstract claims with concrete numbers, commands, file paths, and observed outcomes.

## 3. Automated Code & Security Guardrails (`ruff` + `biome` + `semgrep`)

Run fast local checks before committing or deploying:

```bash
# JS/TS/CSS/JSON formatting & lint
npx @biomejs/biome check --write .

# Python lint & formatting
ruff check --fix . && ruff format .

# SAST security scan (secrets, injection, auth flaws)
semgrep scan --config auto --error
```

When auditing auth, APIs, or cloud IAM policies, apply threat-modeling checklists from **`SnailSploit/Claude-Red`** and **`semgrep/mcp`** (verify SSRF, IDOR, SQLi, XSS, hardcoded secrets, and overly broad CORS/IAM permissions).
