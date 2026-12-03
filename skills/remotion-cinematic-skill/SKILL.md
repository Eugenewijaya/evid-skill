---
name: remotion-cinematic-skill
description: Auto-active cinematic kinetic product & brand video builder in Remotion integrated with /evidskill (Teamble, zelios, Linear, Notion aesthetic). Connects to Vibha-Ramprakash/remotion-cinematic-skill (8 scene templates, 10 motion primitives, 7 pattern docs, problem-to-solution-to-payoff arc, BPM music sync, 16:9 + 9:16 + 1:1 MP4 renders and matching thumbnail PNGs). ALWAYS prompts the Interactive Video Style Picker before creating a video and auto-connects the starter project cleanly. Use whenever the user asks for a brand video, product launch video, SaaS explainer, cinematic Remotion video, or kinetic motion-graphics promo.
---

# Remotion Cinematic Product Video — Antigravity Auto-Active Bridge

Connects Google Antigravity and `/evidskill` directly to [`Vibha-Ramprakash/remotion-cinematic-skill`](https://github.com/Vibha-Ramprakash/remotion-cinematic-skill) (by `@vibha.in.progress`) for studio-grade kinetic product videos (Teamble / zelios / Linear aesthetic) with **8 scene templates**, **10 motion primitives**, **BPM-synced cuts**, and **16:9 + 9:16 + thumbnail PNG** exports.

> **Upstream License & Attribution:** Starter project, scene templates, motion primitives, and pattern docs are fetched directly from [`Vibha-Ramprakash/remotion-cinematic-skill`](https://github.com/Vibha-Ramprakash/remotion-cinematic-skill) under the **PolyForm Shield License 1.0.0** (free for personal, client, and brand videos; never repackaged or resold).

## Step 0 — Mandatory Video Style Picker & Brand Intake

Before scaffolding or rendering, confirm the user's chosen **Video Style** (via `evid-skill` / `ask_question` if not already confirmed) and run the quick brand intake from `$ENGINE_DIR/prompts/intake-template.md` (brand name, tagline, colors, font, target duration, aspect ratios `16:9` / `9:16` / `1:1`, hook painpoint, payoff, and BPM).

## Step 1 — Auto-Connect Upstream Engine (Incremental, Skips Healthy Deps)

```bash
# macOS / Linux / WSL
bash ~/.agents/skills/remotion-cinematic-skill/scripts/ensure-setup.sh
```

```powershell
# Windows PowerShell
& "$HOME\.agents\skills\remotion-cinematic-skill\scripts\ensure-setup.ps1"
```

Resolved local paths (`ENGINE_DIR = ~/.evid-skill/engines/remotion-cinematic-skill`):
- **Upstream Playbook:** `$ENGINE_DIR/SKILL.md`
- **Starter Template:** `$ENGINE_DIR/starter/` (`Main.tsx`, `MainMobile.tsx`, `Root.tsx`, `primitives/tokens.ts`, `FluidGradientBg`, `SlidingSentence`, `GradientWord`, `TypingText`, `GlassCard`, `ScatteredTiles`, `ThumbnailCard`, `Watermark`)
- **8 Scene Templates:** `$ENGINE_DIR/scene-templates/` (`HookScene`, `BrandRevealScene`, `InputSourcesScene`, `AnywhereCyclerScene`, `ProductDashboardScene`, `SolutionScene`, `StatementScene`, `OutroScene`)
- **7 Pattern Docs:** `$ENGINE_DIR/references/` (`motion-language.md`, `scene-arc-structure.md`, `music-sync.md`, `9-16-adaptation.md`, `thumbnail-design.md`, `brand-tokens-quickstart.md`, `dashboard-ui-recipes.md`)

## Step 2 — Production Workflow & Cross-Skill Chaining

1. Read `$ENGINE_DIR/SKILL.md` and `$ENGINE_DIR/references/scene-arc-structure.md`.
2. Present a storyboard table (`$ENGINE_DIR/prompts/storyboard-template.md`) for sign-off.
3. Copy `$ENGINE_DIR/starter/` into the project directory (reusing cached `node_modules` where possible), customize `src/primitives/tokens.ts`, compose scenes from `$ENGINE_DIR/scene-templates/`, and preserve motion DNA:
   - Springs: `damping: 14–16`, `stiffness: 130–150`
   - Cinematic easing: `Easing.bezier(0.65, 0, 0.35, 1)`
   - Always clamp `interpolate()` with `extrapolateRight: "clamp"`
   - Reserve brand gradient strictly for payoff words; keep frame 0 visible for thumbnails.
4. Render all deliverables with `npm run all` (`video-16x9.mp4`, `video-9x16.mp4`, `thumb-16x9.png`, `thumb-9x16.png`).
5. **Super-Master Chaining:** Pair seamlessly with `claude-video-effects` (talking-head segments), `motlab` (fast WebCodecs B-roll), `ffmpeg-skill` (`-14 LUFS` audio master & platform QA), and `higgsfield-creative-agency` (creative briefs & virality scoring).
