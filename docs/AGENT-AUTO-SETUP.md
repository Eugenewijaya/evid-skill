# Agent Auto-Setup & Incremental Update Playbook (`evid-skill` v2.2.0)

Copy-paste one prompt below into **Google Antigravity**, **Claude Code**, **OpenAI Codex**, or **Cursor** on any new or existing machine.

## Prompt 1 — First-Time Full Auto-Setup (Copy-Paste to Your AI Agent)
> Clone `https://github.com/Eugenewijaya/evid-skill`, read `AGENTS.md`, run the automatic setup for my OS (`scripts/sync-update.py` + `--with-vision` if I need PC Vision/Desktop control), merge MCP servers into `~/.gemini/antigravity/mcp_config.json` without deleting existing servers, and run the automatic post-install audit (`scripts/doctor.py --audit-installed`).

## Prompt 2 — Incremental Update (Only New / Modified Modules + Auto-Audit)
> Update my local `evid-skill` repo (`git pull --ff-only`) and run `python3 scripts/sync-update.py`. Do NOT reinstall packages or engines that are already healthy — only install/update new or modified modules, preserve my existing MCP config, and show me the post-install auto-audit report.

## How Incremental Sync Works
- **State Manifest:** `~/.evid-skill/install-state.json` tracks SHA-256 content hashes for every bundled skill, slash command, and security template.
- **Zero Redundant Reinstalls:**
  - Skills with matching hashes across all target directories → **`[SKIP]`**
  - `claude-video-effects` `.venv` passing `import mediapipe, cv2, PIL, numpy` → **`[SKIP]`**
  - `remotion-cinematic-skill` `starter/node_modules/remotion` present → **`[SKIP]`**
  - `higgsfield-creative-agency` unpacked `SKILL.md` present → **`[SKIP]`**
  - `vision-control` cloned repos, `.venv` packages, and Chromium binary present → **`[SKIP]`**
  - Existing MCP servers in `mcp_config.json` → **preserved 100%**; only missing servers (`playwright`, `desktop-commander`, `mcp-playwright-extra`) are merged.
- **Automatic Audit:** Runs `scripts/doctor.py --audit-installed` automatically after every sync and exits non-zero if any required module is broken.
