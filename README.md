# evid-skill v2.1.0 — Super-Master Antigravity Skill, Tools & MCP Suite

> **One command to install, one call (`/evidskill`) to orchestrate everything: turns any machine running Google Antigravity (or Claude Code / Cursor / Codex) into a zero-slop, 100% free (Rp 0) Super-Master engineering, UI design, security, 3D/animation, and talking-head video production powerhouse.**

[![Repositories](https://img.shields.io/badge/Verified_Repos-105+-0984e3?style=for-the-badge)](catalog/repos-master.json)
[![Bundled Skills](https://img.shields.io/badge/Bundled_Skills-28-00b894?style=for-the-badge)](skills/)
[![One-Call Superpower](https://img.shields.io/badge/Slash_Command-%2Fevidskill-e04f26?style=for-the-badge)](SKILL.md)
[![Cost Policy](https://img.shields.io/badge/Default_Cost-Rp_0_(100%25_Free)-6c5ce7?style=for-the-badge)](mcp-configs/)
[![License](https://img.shields.io/badge/License-MIT-f39c12?style=for-the-badge)](LICENSE)

---

## One-Call Superpower: `/evidskill`

Type **`/evidskill <your request>`** (or `/evid-skill <your request>`) once, and the orchestrator automatically:
1. **Detects context** across Video/Motion/Effects, UI/Anti-Slop, Autonomous SWE, Security Docs, Browser Research, n8n Nod, and Cloud Deploy.
2. **Self-heals & auto-connects local engines** silently (`claude-video-effects`, `motlab`, `ffmpeg-skill`, `unslop-anything`) — never asks you to manually debug setup commands.
3. **Prompts an Interactive Video Style Picker on every video task** so you pick your visual style & effects preset upfront before any scene or render runs.
4. **Chains complementary skills end-to-end** (e.g., `claude-video-effects` + `motlab` + `ffmpeg-skill` + `remotion-skills` for video; `ui-skills` + `impeccable` + `unslop-anything` for frontend).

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
1. Installs all **28 bundled skills** (including `evid-skill` and `claude-video-effects`) into `~/.agents/skills/`, `~/.gemini/antigravity/skills/`, `~/.gemini/config/skills/`, `~/.claude/skills/`, and `~/.cursor/skills/`.
2. Installs one-call **`/evidskill`**, **`/evid-skill`**, and **`/effects`** slash commands into `~/.claude/commands/`, `~/.gemini/antigravity/commands/`, and `~/.gemini/config/commands/`.
3. Copies **6 lean MCP profiles** (`free-forever`, `minimal-swe`, `browser-qa`, `video-motion`, `security-guardrails`, `cloud-vercel-gcp`) + master `evid-mcp.json` into `~/.gemini/antigravity/mcp-profiles/` without ever overwriting existing user secrets.
4. Installs the **4 Vibe Coder Security Document templates** into `~/.antigravity-templates/security/`.
5. **Auto-connects** the official upstream [`Vibha-Ramprakash/claude-video-effects`](https://github.com/Vibha-Ramprakash/claude-video-effects) engine into `~/.evid-skill/engines/claude-video-effects` (respecting its PolyForm Shield 1.0.0 license — fetched directly from upstream, never resold/repackaged).
6. Runs **`scripts/doctor.py`** to verify zero duplicates, valid skill frontmatters, valid MCP JSON, slash commands, and working local `unslop-anything` 33-pattern UI detector.

---

## What's Inside (105+ Verified Repos & 28 Ready Skills)

### 1. AI Video Effects, Animation, 3D & Production Studio (18-Tool Stack + Mandatory Style Picker)
- **`claude-video-effects`** ([`Vibha-Ramprakash/claude-video-effects`](https://github.com/Vibha-Ramprakash/claude-video-effects)) — Auto-active Antigravity bridge for **56 face-tracked behind-the-head talking-head effects + 4 named looks** (`glitter-spotlight`, `orbit`, `liquid-glass-graph` bento, `glass-widgets`, `cover-star` editorial, `backdrop-word`, `apple-toggles`, `messages`, `confetti-slam`, `speed-ramp`) with word-timed `words.py`, mandatory Interactive Style Picker, and zero-friction `ensure-setup.sh`/`.ps1`.
- **`motlab` / `motlab-assets` / `motlab-styles`** (`staryone/motlab`) — Video-as-code engine rendering canvas scenes with WebCodecs in headless Chrome, frame-by-frame review viewer, reusable code asset kits, and ready-made motion styles.
- **`animation-motion-skills`** — Bundles `reanimate` (frame-by-frame reverse engineering), `LottieFiles/motion-design-skill` (timing/easing/choreography), `anidoodle` (code illustration & loops), `cinetic` (SaaS launch films), and `motionmaxxing` (anti-slop video QA).
- **`blender-skills`** (`EL4CTEO/blender-skills`) — 28 professional Blender 5.3 workflows (modeling, PBR, Geometry Nodes, rigging, lighting, animation, Cycles/EEVEE render, glTF export).
- **`remotion-skills`** (`remotion-dev/skills`) — 14 official Remotion Agent Skills.
- **`ffmpeg-skill`** (`kajisho5/ffmpeg-skill`) — 41+ local FFmpeg Python tools + MCP server (`npx -y ffmpeg-skill mcp`).
- **`video-editor-studio`** — Orchestrates the full 18-tool video stack with the Mandatory Interactive Style Picker, `Manim`, `three.quarks`, `react-postprocessing`, `Tweakpane`, `EffectCraft`, `Openverse`, `librosa`, `WhisperX`, `yt-dlp`, and `FFmpeg`.

### 2. UI Design Taste & Deterministic Anti-Slop Suite
- **`unslop-anything`** (`erkamyaman/unslop-anything`) — Local zero-network detector checking **33 AI-slop UI/UX patterns** across mobile & web (`node ~/.agents/skills/unslop-anything/scripts/detect.js <path>`).
- **`impeccable`** (`pbakaus/impeccable`) — Design vocabulary, critique, polish, and pre-ship UI audit.
- **`interface-design`** (`Dammyjay93/interface-design`) — Design engineering craft & system consistency.
- **`ui-skills`** (`ibelick/ui-skills`) — Curated Design Engineer rules + real-world `DESIGN.md` benchmarks (Vercel, Clerk, Mintlify, Nuxt, Oxide, etc.).
- **`uizze`** (`uizze/uizze`, free MIT local skills) — `anti-ui-slop`, `image-to-ui`, `ui-design`, `ui-radar`, `uizze-ui`.
- **`stitch-skills`** (`google-labs-code/stitch-skills`) — 16 official Google Stitch Agent Skills (`stitch-design`, `stitch-build`, `stitch-utilities`).
- **`web-design-inspiration`** & **`motionsites-web-builder`** — Reference-first workflow using `motionsites.ai`, `studio.motionsites.ai`, `godly.website`, `land-book.com`, and `fontinlogo.com`.
- **`anti-slop-guardrails`** — Unified UI, prose, static linting (`Ruff`, `Biome`), and security (`Semgrep`) quality gates.

### 3. Pre-Launch Security Kit (4 Vibe Coder Security Docs)
- **`vibe-security-docs`** + [`templates/security/`](templates/security/):
  1. `SECURITY-REQUIREMENTS.md`
  2. `THREAT-MODEL.md`
  3. `SECURITY-ARCHITECTURE.md`
  4. `SECURITY-CHECKLIST.md`

### 4. Autonomous SWE, Personal Agents, Browser Research & Cloud Deploy
- **`evid-skill`** — Root & bundled `/evidskill` one-call Super-Master orchestrator.
- **`autonomous-swe-architect`** — Spec-driven development, AST knowledge graphs (`codegraph`, `serena`), context-window economy, and TDD.
- **`n8n-nod`** (`n8n-io/nod`) — Open-source personal agent setup, self-hosting, and `create-nod-app` custom connector builder.
- **`browser-research-agent`** — Playwright MCP, Chrome DevTools MCP, Context7, structured scraping & live DOM debugging.
- **`deploy-vercel-gcp`** — Playwright/Vitest verification + zero-downtime Vercel & GCP (Cloud Run, GKE, Firebase) deployment.

---

## Repository Layout

```text
evid-skill/
├── catalog/
│   ├── repos-master.json          # 105 verified, deduplicated GitHub repositories
│   ├── repos-master.csv           # Spreadsheet-ready catalog
│   └── design-inspiration.json    # Curated 3D/scroll & typography reference directories
├── commands/
│   ├── evidskill.json / .md       # One-call /evidskill Super-Master command
│   ├── evid-skill.json            # Alias command manifest
│   └── effects.json / .md         # Auto-active /effects talking-head video command
├── skills/                        # 28 ready-to-install Agent Skills (incl. evid-skill & claude-video-effects)
├── templates/security/            # 4 Vibe Coder Security Document templates
├── mcp-configs/
│   ├── evid-mcp.json              # Master 100% Free (Rp 0) MCP configuration
│   └── profiles/                  # 6 lean domain-specific MCP profiles
├── scripts/
│   ├── install.sh                 # One-command Linux / macOS / WSL auto-connect installer
│   ├── install.ps1                # One-command Windows PowerShell auto-connect installer
│   └── doctor.py                  # Deterministic zero-slop verification suite
├── SKILL.md                       # Root /evidskill Super-Master orchestrator skill
└── README.md
```

## Verify Installation Anytime
```bash
python3 scripts/doctor.py
```
