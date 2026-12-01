# evid-skill v2.0.0 — Super-Master Antigravity Skill, Tools & MCP Suite

> **One command to turn any machine running Google Antigravity (or Claude Code / Cursor / Codex) into a zero-slop, 100% free (Rp 0) Super-Master engineering, UI design, security, 3D/animation, and video production powerhouse.**

[![Repositories](https://img.shields.io/badge/Verified_Repos-104+-0984e3?style=for-the-badge)](catalog/repos-master.json)
[![Bundled Skills](https://img.shields.io/badge/Bundled_Skills-26-00b894?style=for-the-badge)](skills/)
[![Cost Policy](https://img.shields.io/badge/Default_Cost-Rp_0_(100%25_Free)-6c5ce7?style=for-the-badge)](mcp-configs/)
[![License](https://img.shields.io/badge/License-MIT-f39c12?style=for-the-badge)](LICENSE)

---

## One-Command Cross-Platform Setup

### macOS / Linux / WSL
```bash
git clone https://github.com/Eugenewijaya/evid-skill.git && bash evid-skill/scripts/install.sh
```

### Windows (PowerShell)
```powershell
git clone https://github.com/Eugenewijaya/evid-skill.git; .\evid-skill\scripts\install.ps1
```

**What the installer sets up automatically on every device:**
1. Installs all **26 bundled skills** into `~/.agents/skills/`, `~/.gemini/antigravity/skills/`, `~/.claude/skills/`, and `~/.cursor/skills/`.
2. Copies **6 lean MCP profiles** (`free-forever`, `minimal-swe`, `browser-qa`, `video-motion`, `security-guardrails`, `cloud-vercel-gcp`) + master `evid-mcp.json` into `~/.gemini/antigravity/mcp-profiles/` without ever overwriting existing user secrets.
3. Installs the **4 Vibe Coder Security Document templates** into `~/.antigravity-templates/security/`.
4. Runs **`scripts/doctor.py`** to verify zero duplicates, valid skill frontmatters, valid MCP JSON, and working local `unslop-anything` 33-pattern UI detector.

---

## What's Inside (104+ Verified Repos & 26 Ready Skills)

### 1. UI Design Taste & Deterministic Anti-Slop Suite
- **`unslop-anything`** (`erkamyaman/unslop-anything`) — Local zero-network detector checking **33 AI-slop UI/UX patterns** across mobile & web (`node ~/.agents/skills/unslop-anything/scripts/detect.js <path>`).
- **`impeccable`** (`pbakaus/impeccable`) — Design vocabulary, critique, polish, and pre-ship UI audit.
- **`interface-design`** (`Dammyjay93/interface-design`) — Design engineering craft & system consistency.
- **`ui-skills`** (`ibelick/ui-skills`) — Curated Design Engineer rules + real-world `DESIGN.md` benchmarks (Vercel, Clerk, Mintlify, Nuxt, Oxide, etc.).
- **`uizze`** (`uizze/uizze`, free MIT local skills) — `anti-ui-slop`, `image-to-ui`, `ui-design`, `ui-radar`, `uizze-ui`.
- **`stitch-skills`** (`google-labs-code/stitch-skills`) — 16 official Google Stitch Agent Skills (`stitch-design`, `stitch-build`, `stitch-utilities`).
- **`web-design-inspiration`** — Reference-first workflow using `motionsites.ai`, `studio.motionsites.ai`, `godly.website`, `land-book.com`, and `fontinlogo.com`.
- **`anti-slop-guardrails`** — Unified UI, prose, static linting (`Ruff`, `Biome`), and security (`Semgrep`) quality gates.

### 2. AI Animation, 3D & Video Production Studio (17-Tool Stack)
- **`motlab` / `motlab-assets` / `motlab-styles`** (`staryone/motlab`) — Video-as-code engine rendering canvas scenes with WebCodecs in headless Chrome, frame-by-frame review viewer, reusable code asset kits, and ready-made motion styles.
- **`animation-motion-skills`** — Bundles `reanimate` (frame-by-frame reverse engineering), `LottieFiles/motion-design-skill` (timing/easing/choreography), `anidoodle` (code illustration & loops), `cinetic` (SaaS launch films), and `motionmaxxing` (anti-slop video QA).
- **`blender-skills`** (`EL4CTEO/blender-skills`) — 28 professional Blender 5.3 workflows (modeling, PBR, Geometry Nodes, rigging, lighting, animation, Cycles/EEVEE render, glTF export).
- **`remotion-skills`** (`remotion-dev/skills`) — 14 official Remotion Agent Skills.
- **`ffmpeg-skill`** (`kajisho5/ffmpeg-skill`) — 41+ local FFmpeg Python tools + MCP server (`npx -y ffmpeg-skill mcp`).
- **`video-editor-studio`** — Orchestrates the full stack including `Manim`, `three.quarks`, `react-postprocessing`, `Tweakpane`, `EffectCraft`, `Openverse`, `librosa`, `WhisperX`, `yt-dlp`, and `FFmpeg`.

### 3. Pre-Launch Security Kit (4 Vibe Coder Security Docs)
- **`vibe-security-docs`** + [`templates/security/`](templates/security/):
  1. `SECURITY-REQUIREMENTS.md`
  2. `THREAT-MODEL.md`
  3. `SECURITY-ARCHITECTURE.md`
  4. `SECURITY-CHECKLIST.md`

### 4. Autonomous SWE, Personal Agents, Browser Research & Cloud Deploy
- **`autonomous-swe-architect`** — Spec-driven development, AST knowledge graphs (`codegraph`, `serena`), context-window economy, and TDD.
- **`n8n-nod`** (`n8n-io/nod`) — Open-source personal agent setup, self-hosting, and `create-nod-app` custom connector builder.
- **`browser-research-agent`** — Playwright MCP, Chrome DevTools MCP, Context7, structured scraping & live DOM debugging.
- **`deploy-vercel-gcp`** — Playwright/Vitest verification + zero-downtime Vercel & GCP (Cloud Run, GKE, Firebase) deployment.

---

## Repository Layout

```text
evid-skill/
├── catalog/
│   ├── repos-master.json          # 104 verified, deduplicated GitHub repositories
│   ├── repos-master.csv           # Spreadsheet-ready catalog
│   └── design-inspiration.json    # Curated 3D/scroll & typography reference directories
├── skills/                        # 26 ready-to-install Agent Skills
├── templates/security/            # 4 Vibe Coder Security Document templates
├── mcp-configs/
│   ├── evid-mcp.json              # Master 100% Free (Rp 0) MCP configuration
│   └── profiles/                  # 6 lean domain-specific MCP profiles
├── scripts/
│   ├── install.sh                 # One-command Linux / macOS / WSL installer
│   ├── install.ps1                # One-command Windows PowerShell installer
│   └── doctor.py                  # Deterministic zero-slop verification suite
├── SKILL.md                       # Root orchestrator skill
└── README.md
```

## Verify Installation Anytime
```bash
python3 scripts/doctor.py
```
