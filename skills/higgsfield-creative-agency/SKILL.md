---
name: higgsfield-creative-agency
description: Auto-active in-house AI Creative Agency skill integrated with /evidskill (/creative-agency). Connects to Vibha-Ramprakash/Higgsfield-Creative-Agency-Skill covering 8 creative agency sub-skills (product-videos, ugc-videos, marketing-copy, static-visuals, brand-voice-builder, content-calendar, performance-analyzer, trend-scout), brand memory learning, credit-protected creative briefs, and Virality Predictor scoring. ALWAYS prompts the Interactive Video Style Picker for video requests and works both with Higgsfield MCP (if HIGGSFIELD_API_KEY is configured) or zero-cost local video engines (claude-video-effects, motlab, remotion-cinematic-skill). Use whenever the user asks for a product ad, UGC video, hypermotion reel, marketing copy, brand voice, content calendar, trend scouting, or video virality analysis.
---

# Higgsfield Creative Agency — Antigravity Auto-Active Bridge

Connects Google Antigravity and `/evidskill` to [`Vibha-Ramprakash/Higgsfield-Creative-Agency-Skill`](https://github.com/Vibha-Ramprakash/Higgsfield-Creative-Agency-Skill) (by `@vibha.in.progress`), acting as a full in-house creative agency with **8 sub-skills**, **brand memory**, **approval-gated creative briefs**, and **virality scoring**.

> **Upstream License & Attribution:** Skill package, playbooks, sub-skills, and intake templates are fetched directly from [`Vibha-Ramprakash/Higgsfield-Creative-Agency-Skill`](https://github.com/Vibha-Ramprakash/Higgsfield-Creative-Agency-Skill) under the **PolyForm Shield License 1.0.0** (free for personal, client, and brand work; never repackaged or resold).

## Step 0 — Auto-Connect & Unpack Upstream Playbooks

```bash
# macOS / Linux / WSL
bash ~/.agents/skills/higgsfield-creative-agency/scripts/ensure-setup.sh
```

```powershell
# Windows PowerShell
& "$HOME\.agents\skills\higgsfield-creative-agency\scripts\ensure-setup.ps1"
```

Resolved local paths (`UNPACKED_SKILL_DIR = ~/.evid-skill/engines/higgsfield-creative-agency/unpacked/creative-agency-skill`):
- **Core Orchestrator:** `$UNPACKED_SKILL_DIR/SKILL.md`
- **8 Sub-Skills (`$UNPACKED_SKILL_DIR/sub-skills/`):** `product-videos`, `ugc-videos`, `marketing-copy`, `static-visuals`, `brand-voice-builder`, `content-calendar`, `performance-analyzer`, `trend-scout`
- **References (`$UNPACKED_SKILL_DIR/references/`):** `category-playbooks.md`, `algorithm-cheatsheet.md`, `video-formats.md`, `visual-styles.md`, `playbook.md`, `hooks-deep.md`, `higgsfield-cheatsheet.md`
- **Intake & Brand Memory:** `$UNPACKED_SKILL_DIR/intake/` & `$UNPACKED_SKILL_DIR/memory/signed-off/brand-voice.md`

## Step 1 — Mandatory Video Style Picker + Brand Intake + Credit Protection

1. For any video request, run the **Mandatory Interactive Video Style Picker** first (confirming whether to render via Higgsfield AI MCP if configured, or 100% free local `remotion-cinematic-skill` / `motlab` / `claude-video-effects`).
2. Read `$UNPACKED_SKILL_DIR/SKILL.md` and check brand memory (`memory/signed-off/brand-voice.md`). Run the matching intake (`brand-book-intake.md` or `no-brand-book-intake.md`) and route to the exact sub-skill under `sub-skills/`.
3. **Strict Credit Protection:** ALWAYS write the Creative Brief and get explicit user approval before triggering any paid Higgsfield MCP generation job.
4. **Optional Higgsfield MCP Setup (only when user has `HIGGSFIELD_API_KEY`):**
   ```json
   "higgsfield": {
     "command": "npx",
     "args": ["-y", "higgsfield-mcp"],
     "env": { "HIGGSFIELD_API_KEY": "${HIGGSFIELD_API_KEY}" }
   }
   ```
   *(Skipped automatically in default Rp 0 free-forever mode unless the user provides their API key — playbooks, briefs, hooks, calendars, brand voice, and local rendering via `remotion-cinematic-skill` / `motlab` / `claude-video-effects` work 100% free!)*
