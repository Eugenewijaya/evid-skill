---
name: evid-skill
description: "Super-Master Zero-Shot Skill Orchestrator (/evidskill & /evid-skill) unifying 105+ Verified Repos & 28 Bundled Agent Skills for Google Antigravity IDE. Single-call superpower: automatically detects context, self-heals & auto-connects local engines (claude-video-effects, motlab, ffmpeg-skill, unslop-anything), ALWAYS prompts an interactive Video Style Picker before any video creation/editing task, and chains specialized skills end-to-end across Video/Animation/3D (claude-video-effects 56 face-tracked FX, motlab, motlab-assets, motlab-styles, animation-motion-skills, video-editor-studio, Blender 5.3, Remotion, FFmpeg), UI Design & Anti-Slop (unslop-anything, impeccable, ui-skills, interface-design, uizze, stitch-skills, motionsites), Autonomous SWE, 4 Vibe Security Docs, n8n Nod, Browser Research, and Vercel/GCP Deploy — 100% Free (Rp 0) by default. Use immediately whenever the user types /evidskill, /evid-skill, or asks for multi-skill orchestration."
---

# `/evidskill` — evid-skill v2.1.0 Super-Master Auto-Connect Orchestrator

One-call Super-Master orchestrator uniting **105+ verified open-source repositories**, **28 bundled Agent Skills**, **7 free MCP configs/profiles**, **4 pre-launch security document templates**, a **local 33-pattern AI-slop UI detector**, and **auto-connected video engines (`claude-video-effects` + `motlab` + `ffmpeg-skill`)**.

---

## One-Call `/evidskill` Superpower Execution Flow

Whenever the user calls `/evidskill <task>` (or `/evid-skill <task>`), execute these 5 stages automatically:

### 1. Context Detection & Domain Routing
Analyze the user's request, active files, and media inputs, then select ALL complementary skills from the Domain Routing Matrix below (call `lookup_skill` or read `SKILL.md` for each selected skill).

### 2. Auto-Connect & Self-Healing System Gate
Silently verify and connect any required local engine for the active domain — **never ask the user to run manual setup commands**:
- **Talking-Head Video Effects (`claude-video-effects`)**: Run `bash ~/.agents/skills/claude-video-effects/scripts/ensure-setup.sh` (Windows: `ensure-setup.ps1`). Automatically clones official upstream `Vibha-Ramprakash/claude-video-effects` if missing, builds `.venv`, and returns `ENGINE_DIR`, `PYTHON_BIN`, `FX_SCRIPT`, `WORDS_SCRIPT`.
- **Code-Driven Video (`motlab`)**: Check `motlab doctor` (auto-connects `motlab`, `motlab-assets`, `motlab-styles`).
- **Audio/FFmpeg (`ffmpeg-skill`)**: Verify `ffmpeg` & `ffprobe` on `PATH`.
- **UI Anti-Slop (`unslop-anything`)**: Run `node ~/.agents/skills/unslop-anything/scripts/detect.js <target> --platform web --fail-on critical`.

### 3. MANDATORY Interactive Video Style Picker (Video Tasks ONLY)
**CRITICAL RULE:** Whenever the detected context involves **creating a video, editing footage, Reels/TikTok/Shorts, talking-head effects, motion promos, explainers, or animations** — **ALWAYS pause and ask the user to choose their style FIRST** using the `ask_question` tool (or clean numbered choices) before writing scenes, plans, or rendering (unless the user already confirmed their exact style + effects in the same message):

1. **Choose Production Style:**
   - **(Recommended) Viral Talking-Head Effects** (`claude-video-effects` + `ffmpeg-skill`) — 56 face-tracked behind-head overlays, glass widgets, spotlight, kinetic hooks, auto word-timing (`words.py`), silence cut & `-14 LUFS` master.
   - **Code-Driven Motion Ad / Promo** (`motlab` + `motlab-styles` + `motlab-assets`) — WebCodecs headless Chrome canvas video (`ad-morph`, `kinetic-reel`, `pixel-art`, or reference-driven) + frame-by-frame viewer.
   - **Cinematic SaaS Launch / Explainer** (`cinetic` + `remotion-skills` + `animation-motion-skills`) — React/Remotion multi-scene kinetic typography, product UI showcases & spring physics.
   - **Hand-Drawn / Doodle / Cartoon Loop** (`anidoodle` + `motlab-assets`) — Deterministic cel/doodle/editorial loops & reusable vector/2D character kits.
   - **3D Product / VFX / Math Film** (`blender-skills` + `Three.js` + `Manim`) — Blender 5.3 PBR/Cycles renders, `three.quarks` particle VFX, or technical math explainers.
   - **Hybrid Super-Master Pipeline** — Auto-chain `motlab`/`Remotion` intro & B-roll + `claude-video-effects` talking-head FX + `ffmpeg-skill` captions & `-14 LUFS` delivery.
2. **Choose Effects Aesthetic Preset** (whenever Talking-Head Effects or Hybrid is selected):
   - **(Recommended) Viral Creator Glass & UI** (`glass-widgets`, `liquid-glass-graph` bento, `apple-toggles`, `messages`, `checklist`, `over-the-shoulder-zoom`)
   - **Editorial Magazine & Cinematic** (`cover-star` editorial, `glitter-spotlight`, `spotlight`, `slow-push`, `moody`, `huge-strike`, `timeline`)
   - **High-Energy Hook & Kinetic Text** (`backdrop-word`, `fire-word`, `knockout-text`, `confetti-slam`, `crayon-write`, `red-collage`, `speed-ramp`, `lean-in`)
   - **Reels & Portfolio Showcase** (`orbit`, `phone-fan`, `carousel-spin`, `place-in-grid`, `fan-build`, `logo-pop`, `profile-wall`)
   - **Auto-Curate from Spoken Audio (`words.py`)** — Transcribe speech first and auto-map 3–5 effects to spoken hooks.

*For non-video contexts (SWE, UI, Security, Research, Deploy), auto-resolve and execute directly without unnecessary prompts.*

### 4. Full Cross-Skill Superpower Chaining

| Domain | Bundled Skills | Auto-Connected Integration & Guardrails |
|---|---|---|
| **Video, Effects, Motion & 3D Studio** | `claude-video-effects`, `motlab`, `motlab-assets`, `motlab-styles`, `video-editor-studio`, `animation-motion-skills`, `blender-skills`, `remotion-skills`, `ffmpeg-skill` | Mandatory Style Picker → auto-setup `claude-video-effects` (56 face-tracked FX + `words.py`) + `motlab` WebCodecs canvas engine + `reanimate`/`motion-design`/`anidoodle`/`cinetic`/`motionmaxxing` + 28 Blender 5.3 workflows + 14 Remotion skills + 41+ FFmpeg tools (`-14 LUFS`, captions, safe-zone QA) |
| **UI Design Taste & Anti-Slop** | `anti-slop-guardrails`, `unslop-anything`, `impeccable`, `interface-design`, `ui-skills`, `uizze-*`, `stitch-skills`, `web-design-inspiration`, `motionsites-web-builder` | 33-pattern local `detect.js`, Google Stitch 16 skills, curated `DESIGN.md` benchmarks, MotionSites/Godly/Land-book/FontInLogo references |
| **Security & Pre-Launch Audit** | `vibe-security-docs` | `SECURITY-REQUIREMENTS.md`, `THREAT-MODEL.md`, `SECURITY-ARCHITECTURE.md`, `SECURITY-CHECKLIST.md` + Semgrep/audit gates |
| **Autonomous SWE & Personal Agents** | `autonomous-swe-architect`, `n8n-nod` | Spec-driven dev, AST codegraph, TDD, `n8n-io/nod` personal agent & `create-nod-app` connectors |
| **Browser Research & Cloud Deploy** | `browser-research-agent`, `deploy-vercel-gcp` | Playwright MCP, Chrome DevTools MCP, Context7, Vercel CLI, GCP/Cloud Run/Firebase |

### 5. Verification Gate & Concise Report
- **Video QA:** Always inspect still check-frames (`fx.py --still` or `ffmpeg` contact sheet) before final handoff — verify no text covers faces, no clipped captions, and audio meets `-14 LUFS` / `-1.5 dBTP`.
- **UI/Repo QA:** Run `unslop-anything/scripts/detect.js` on web UI and `scripts/doctor.py` on skill/catalog changes.
- **Rp 0 Default:** Never require paid MCPs or paid APIs when free local open-source tools exist.
- **Security Before Launch:** Scaffold & verify all 4 security docs from `templates/security/` before any production deployment.
- **Final Handoff:** Conclude with a concise list of the exact skills chained and output file paths.
