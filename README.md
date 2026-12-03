# evid-skill v2.2.0 — Super-Master Antigravity Skill, Vision & MCP Suite

> **One command to install, smart incremental updates (never reinstalls healthy packages), mandatory post-install auto-audit, and one call (`/evidskill`) to orchestrate 118+ verified repos across Video/Creative Agency, Vision/Browser/Desktop OS Control, UI Anti-Slop, Autonomous SWE, Security Docs, and Cloud Deploy — 100% Free (Rp 0) by default.**

[![Repositories](https://img.shields.io/badge/Verified_Repos-118+-0984e3?style=for-the-badge)](catalog/repos-master.json)
[![Bundled Skills](https://img.shields.io/badge/Bundled_Skills-30-00b894?style=for-the-badge)](skills/)
[![One-Call Superpower](https://img.shields.io/badge/Slash_Command-%2Fevidskill-e04f26?style=for-the-badge)](SKILL.md)
[![AI Agent Auto-Setup](https://img.shields.io/badge/AI_Agents-AGENTS.md-2d3436?style=for-the-badge)](AGENTS.md)
[![Cost Policy](https://img.shields.io/badge/Default_Cost-Rp_0_(100%25_Free)-6c5ce7?style=for-the-badge)](mcp-configs/)
[![License](https://img.shields.io/badge/License-MIT-f39c12?style=for-the-badge)](LICENSE)

---

## AI Agent Auto-Setup & Incremental Update (Antigravity, Claude Code, Codex, Cursor)

> Full machine-readable instructions for AI agents live in **[`AGENTS.md`](AGENTS.md)** and **[`docs/AGENT-AUTO-SETUP.md`](docs/AGENT-AUTO-SETUP.md)**.

### Copy-Paste Prompt for Any AI Agent (First-Time Setup)
```text
Clone https://github.com/Eugenewijaya/evid-skill, read AGENTS.md, run automatic setup for my OS (scripts/install.sh or scripts/install.ps1, adding --with-vision if I need PC Vision/Desktop control), merge MCP servers into ~/.gemini/antigravity/mcp_config.json without overwriting existing servers, and run the automatic post-install audit (scripts/doctor.py --audit-installed).
```

### Copy-Paste Prompt for Incremental Update (Only New / Modified Modules + Auto-Audit)
```text
Update my local evid-skill repo (git pull --ff-only) and run python3 scripts/sync-update.py. Skip any package or engine that is already healthy — only install/update new or modified modules, keep my existing MCP config intact, and print the post-install auto-audit report.
```

### Direct Terminal Commands

#### macOS / Linux / WSL
```bash
# First-time setup OR smart incremental update + auto-audit:
git clone https://github.com/Eugenewijaya/evid-skill.git ~/evid-skill && bash ~/evid-skill/scripts/install.sh

# Include full 14-repo Vision, Browser & Desktop Control environment (.venv + Chromium + OmniParser CPU/ONNX):
bash ~/evid-skill/scripts/install.sh --with-vision

# Incremental update later (skips healthy unchanged skills/engines, updates only diffs + auto-audits):
cd ~/evid-skill && git pull --ff-only && python3 scripts/sync-update.py
```

#### Windows (PowerShell)
```powershell
# First-time setup OR smart incremental update + auto-audit:
git clone https://github.com/Eugenewijaya/evid-skill.git "$HOME\evid-skill"; & "$HOME\evid-skill\scripts\install.ps1"

# Include full 14-repo Vision, Browser & Desktop Control environment:
& "$HOME\evid-skill\scripts\install.ps1" -WithVision

# Incremental update later:
cd "$HOME\evid-skill"; git pull --ff-only; python scripts\sync-update.py
```

**How Smart Incremental Sync + Auto-Audit (`scripts/sync-update.py`) works:**
1. **Hash-Tracked State (`~/.evid-skill/install-state.json`):** Computes SHA-256 content hashes for all **30 bundled skills**, slash commands (`/evidskill`, `/evid-skill`, `/effects`), and 4 security doc templates across `~/.agents/skills/`, `~/.gemini/antigravity/skills/`, `~/.gemini/config/skills/`, `~/.claude/skills/`, and `~/.cursor/skills/`.
2. **Skips Healthy Packages Automatically:** Unchanged skills and already-healthy engines (`.venv` imports passing, `node_modules` present, Chromium installed) are **skipped (`[SKIP]`)** — only new, modified, or broken modules are installed/repaired.
3. **Non-Destructive MCP Merge:** Preserves every existing server and credential in `~/.gemini/antigravity/mcp_config.json`, merging only missing required servers (`playwright`, `desktop-commander`, `mcp-playwright-extra`).
4. **Mandatory Auto-Audit:** Automatically runs `python3 scripts/doctor.py --audit-installed` at the end of every install/update to verify catalog integrity, frontmatters, MCP JSON, installed engines, and `unslop-anything`.

---

## One-Call Superpower: `/evidskill`

Type **`/evidskill <your request>`** (or `/evid-skill <your request>`) once:
1. **Context Detection** across Video/Creative Agency, Vision/Browser/Desktop OS Control, UI Anti-Slop, Autonomous SWE, Security Docs, n8n Nod, and Cloud Deploy.
2. **Self-Healing Auto-Connect** for local engines (`claude-video-effects`, `remotion-cinematic-skill`, `higgsfield-creative-agency`, `motlab`, `ffmpeg-skill`, `vision-control`, `unslop-anything`).
3. **Mandatory Interactive Video Style Picker** on every video creation/editing task so you pick your style & effects preset upfront before coding or rendering.
4. **Vision, Browser & Desktop OS Control (`Observe -> Parse -> Act -> Verify`):** Uses `playwright` & `mcp-playwright-extra` MCP for web/DOM/console, `desktop-commander` MCP + `open-interpreter --os` / `self-operating-computer` / `cua` / `UI-TARS-desktop` for Windows desktop apps, and `OmniParser` (CPU/ONNX) for exact `[x, y]` screen coordinate parsing.

---

## What's Inside (118+ Verified Repos & 30 Ready Skills)

### 1. AI Video Effects, Cinematic Remotion, Creative Agency & 3D Studio (20-Tool Stack + Style Picker)
- **`claude-video-effects`** ([`Vibha-Ramprakash/claude-video-effects`](https://github.com/Vibha-Ramprakash/claude-video-effects)) — Auto-active bridge for **56 face-tracked behind-the-head talking-head effects + 4 named looks** with word-timed `words.py`, mandatory Style Picker, and `ensure-setup.sh`/`.ps1` (PolyForm Shield 1.0.0 — fetched directly from upstream).
- **`remotion-cinematic-skill`** ([`Vibha-Ramprakash/remotion-cinematic-skill`](https://github.com/Vibha-Ramprakash/remotion-cinematic-skill)) — Auto-active bridge for **kinetic Remotion product videos** (8 scene templates, 10 motion primitives, BPM music sync, 16:9 + 9:16 + thumbnail PNGs; PolyForm Shield 1.0.0 — fetched directly from upstream).
- **`higgsfield-creative-agency`** ([`Vibha-Ramprakash/Higgsfield-Creative-Agency-Skill`](https://github.com/Vibha-Ramprakash/Higgsfield-Creative-Agency-Skill)) — Auto-active bridge for **8 creative agency sub-skills** (`product-videos`, `ugc-videos`, `marketing-copy`, `static-visuals`, `brand-voice-builder`, `content-calendar`, `performance-analyzer`, `trend-scout`), brand memory & virality predictor (PolyForm Shield 1.0.0 — fetched directly from upstream).
- **`motlab` / `motlab-assets` / `motlab-styles`** (`staryone/motlab`) — WebCodecs headless Chrome canvas video engine, review viewer, code asset kits, and ready-made motion styles.
- **`animation-motion-skills`** — Bundles `reanimate`, `LottieFiles/motion-design-skill`, `anidoodle`, `cinetic`, and `motionmaxxing`.
- **`blender-skills`** (`EL4CTEO/blender-skills`) — 28 Blender 5.3 workflows.
- **`remotion-skills`** (`remotion-dev/skills`) — 14 official Remotion Agent Skills.
- **`ffmpeg-skill`** (`kajisho5/ffmpeg-skill`) — 41+ local FFmpeg Python tools + MCP server.
- **`video-editor-studio`** — Orchestrates the full studio with Mandatory Style Picker, `Manim`, `three.quarks`, `react-postprocessing`, `Tweakpane`, `EffectCraft`, `Openverse`, `librosa`, `WhisperX`, `yt-dlp`, and `FFmpeg`.

### 2. Vision, Browser Automation & Desktop OS Control (14 Repos + 3 MCP Servers)
- **MCP Servers (`mcp-configs/profiles/vision-desktop.json`):** `playwright` (`@playwright/mcp@latest`), `desktop-commander` (`@wonderwhy-er/desktop-commander@latest`), `mcp-playwright-extra` (`@executeautomation/playwright-mcp-server`).
- **Browser & Web Agents:** `microsoft/playwright-mcp`, `browser-use/browser-use`, `browserbase/stagehand`, `skyvern-ai/skyvern`, `executeautomation/mcp-playwright`, `steel-dev/steel-browser`.
- **Desktop UI & OS Control:** `microsoft/OmniParser` (CPU/ONNX mode), `bytedance/UI-TARS-desktop`, `trycua/cua`, `OthersideAI/self-operating-computer`, `OpenInterpreter/open-interpreter`, `anthropics/anthropic-quickstarts`, `wonderwhy-er/DesktopCommanderMCP`, `cline/cline`.

### 3. UI Design Taste & Deterministic Anti-Slop Suite
- **`unslop-anything`** (33-pattern local detector), **`impeccable`**, **`interface-design`**, **`ui-skills`** (curated `DESIGN.md` benchmarks), **`uizze`** (5 free MIT local skills), **`stitch-skills`** (16 Google Stitch skills), **`web-design-inspiration`**, **`motionsites-web-builder`**, and **`anti-slop-guardrails`**.

### 4. Pre-Launch Security Kit, Autonomous SWE, Personal Agents & Cloud Deploy
- **`vibe-security-docs`** + 4 templates (`SECURITY-REQUIREMENTS.md`, `THREAT-MODEL.md`, `SECURITY-ARCHITECTURE.md`, `SECURITY-CHECKLIST.md`).
- **`evid-skill`**, **`autonomous-swe-architect`**, **`n8n-nod`**, **`browser-research-agent`**, **`deploy-vercel-gcp`**.

---

## Repository Layout

```text
evid-skill/
├── AGENTS.md                      # Zero-shot auto-setup, incremental update & auto-audit rules for AI agents
├── SKILL.md                       # Root /evidskill Super-Master orchestrator + Vision/Desktop Control module
├── catalog/
│   ├── repos-master.json          # 118 verified, deduplicated GitHub repositories
│   ├── repos-master.csv           # Spreadsheet-ready catalog
│   └── design-inspiration.json    # Curated 3D/scroll & typography reference directories
├── commands/
│   ├── evidskill.json / .md       # One-call /evidskill Super-Master command
│   ├── evid-skill.json            # Alias command manifest
│   └── effects.json / .md         # Auto-active /effects talking-head video command
├── docs/
│   ├── AGENT-AUTO-SETUP.md        # Copy-paste AI agent prompts for setup, incremental update & audit
│   └── index.html / app.js        # Live GitHub Pages showcase & 118-repo explorer
├── skills/                        # 30 ready-to-install Agent Skills
├── templates/security/            # 4 Vibe Coder Security Document templates
├── mcp-configs/
│   ├── evid-mcp.json              # Master 100% Free (Rp 0) MCP configuration
│   └── profiles/                  # 7 lean domain-specific MCP profiles (incl. vision-desktop.json)
└── scripts/
    ├── sync-update.py             # Smart SHA-256 incremental sync, non-destructive MCP merge & auto-audit
    ├── install.sh                 # One-command Linux / macOS / WSL wrapper
    ├── install.ps1                # One-command Windows PowerShell wrapper
    └── doctor.py                  # Deterministic repo + installed-machine auto-audit suite
```

## Verify & Auto-Audit Anytime
```bash
python3 scripts/doctor.py --audit-installed
```
