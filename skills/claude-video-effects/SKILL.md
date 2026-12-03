---
name: claude-video-effects
description: Auto-active talking-head & viral short-form video effects studio integrated with evid-skill (/evidskill & /effects). Connects to Vibha-Ramprakash/claude-video-effects (56 face-tracked behind-the-head effects + 4 named looks like orbit, spotlight, glitter-spotlight, glass-widgets, liquid-glass-graph bento, cover-star editorial, backdrop-word, apple-toggles, messages, confetti-slam, speed-ramp, fire-word, knockout-text, logo-pop). ALWAYS prompts the user with an interactive style picker before creating or editing any video, auto-sets up dependencies, and chains seamlessly with motlab, ffmpeg-skill, remotion-skills, and video-editor-studio. Use automatically whenever the user mentions /effects, /evidskill with video, talking-head edits, Reels/TikTok/Shorts effects, zooms, color grades, stickers, behind-head text, or any video creation/editing task.
---

# Claude Video Effects — Antigravity Auto-Active Bridge & Style-Guided Studio

Seamless Antigravity integration for **56 face-tracked video effects + 4 named looks** (powered by upstream [`Vibha-Ramprakash/claude-video-effects`](https://github.com/Vibha-Ramprakash/claude-video-effects) by `@vibha.in.progress`), enhanced with **automatic self-healing setup**, a **mandatory Interactive Style Picker**, and **full cross-skill chaining** inside `/evidskill`.

> **Upstream License & Attribution:** The underlying effects engine (`fx.py`, `words.py`, OpenCV YuNet face tracking, MediaPipe Selfie Segmenter, and fonts) is fetched directly from [`Vibha-Ramprakash/claude-video-effects`](https://github.com/Vibha-Ramprakash/claude-video-effects) under the **PolyForm Shield License 1.0.0** (free for personal, client, and brand video edits; never repackaged or resold).

---

## Step 0 — MANDATORY Interactive Video Style Picker (ALWAYS ASK FIRST!)

Whenever the user asks to create a video, edit footage, make a Reel/TikTok/Short, or add effects — **ALWAYS pause and present an interactive style selection question BEFORE writing a plan, writing code, or rendering**, unless the user has already explicitly confirmed both the style and exact effects in the current turn.

Use the `ask_question` tool (or clean numbered choices if `ask_question` is unavailable) with these two concise questions:

### Question 1 — Video Production Mode / Visual Style
1. **(Recommended) Viral Talking-Head Effects (`claude-video-effects` + `ffmpeg-skill`)** — Face-tracked behind-head overlays, glass widgets, spotlight, kinetic headlines, auto word-timing + `-14 LUFS` audio master.
2. **Code-Driven Motion Ad / Promo (`motlab` + `motlab-styles`)** — Canvas WebCodecs scenes (`ad-morph`, `kinetic-reel`, `pixel-art`, or reference-driven) + frame-by-frame review viewer.
3. **Cinematic SaaS Launch / Explainer (`cinetic` + `remotion-skills`)** — React/Remotion multi-scene kinetic typography, product UI showcases, and spring-physics choreography.
4. **Hand-Drawn Doodle / Illustration Loop (`anidoodle` + `motlab-assets`)** — Deterministic code-drawn cel/doodle/editorial illustration animations & mascot kits.
5. **Hybrid Super-Master Mix (`claude-video-effects` + `motlab` + `ffmpeg-skill`)** — Combine talking-head effects with motion-graphics intro/outro, B-roll cuts, captions, and platform-ready export.

### Question 2 — Effects Aesthetic Preset (when Talking-Head Effects or Hybrid is chosen)
1. **(Recommended) Viral Creator Glass & UI** — `glass-widgets`, `liquid-glass-graph` (`look=bento`), `apple-toggles`, `messages`, `checklist`, `over-the-shoulder-zoom`.
2. **Editorial Magazine & Cinematic** — `cover-star` (`look=editorial`), `glitter-spotlight`, `spotlight`, `slow-push`, `moody`, `huge-strike`, `timeline`.
3. **High-Energy Hook & Kinetic Text** — `backdrop-word`, `fire-word`, `knockout-text`, `confetti-slam`, `crayon-write`, `red-collage`, `speed-ramp`, `lean-in`.
4. **Portfolio & Reels Showcase** — `orbit`, `phone-fan`, `carousel-spin`, `place-in-grid`, `fan-build`, `logo-pop`, `profile-wall`.
5. **Auto-Curate from My Voice (`words.py`)** — Transcribe speech word-by-word and auto-propose a timed 3–5 effect timeline matched to key spoken hooks.

Keep replies friendly and do all technical work silently — never ask the user to run terminal commands manually.

---

## Step 1 — Auto-Connect & Self-Healing Engine Setup (Zero Friction)

Before running any effect, automatically ensure the upstream engine is connected and ready:

```bash
# macOS / Linux / WSL
bash ~/.agents/skills/claude-video-effects/scripts/ensure-setup.sh
```

```powershell
# Windows PowerShell
& "$HOME\.agents\skills\claude-video-effects\scripts\ensure-setup.ps1"
```

What this script does automatically:
1. Detects any existing engine at `$EVID_VIDEO_FX_DIR`, `~/.evid-skill/engines/claude-video-effects`, `~/claude-video-effects`, or `~/.claude/skills/effects`.
2. If not installed yet, clones `https://github.com/Vibha-Ramprakash/claude-video-effects.git` into `~/.evid-skill/engines/claude-video-effects`.
3. Verifies `ffmpeg`, `ffprobe`, and `.venv` (`mediapipe`, `opencv-python`, `pillow`, `numpy`), installing anything missing automatically, and prints `READY` + exact `PYTHON_BIN`, `FX_SCRIPT`, and `WORDS_SCRIPT` paths.
4. Pass `--with-whisper` whenever word-level speech timing (`words.py`) is needed.

---

## Step 2 — Full Production Pipeline (Draft -> Visual QA -> Render -> Chain)

Use `$ENGINE_DIR = ~/.evid-skill/engines/claude-video-effects` (or the `ENGINE_DIR` printed by `ensure-setup.sh`):

1. **Optional Pre-Clean via `ffmpeg-skill`**:
   - If the raw talking-head footage has awkward silences or needs vertical `9:16` framing, chain `ffmpeg-skill` first (silence trim / reframe / probe).
2. **Word-Level Timing (when syncing to speech)**:
   ```bash
   "$ENGINE_DIR/.venv/bin/python" "$ENGINE_DIR/scripts/words.py" "<video.mp4>"
   ```
   Use the saved `<video>.words.json` to lock effect `start`/`end` windows cleanly (1.5s–4.0s per effect looks sharpest).
3. **Write Multi-Effect Plan (`<video-name>_effects.json`)**:
   ```json
   {
     "effects": [
       {"fx": "locked-on", "start": 0.0, "end": 3.0, "zoom": 1.3},
       {"fx": "glitter-spotlight", "start": 3.2, "end": 6.0, "text": "LAUNCH"},
       {"fx": "liquid-glass-graph", "start": 7.0, "end": 10.5, "look": "bento", "text": "Growth", "from": "12K", "to": "197K"}
     ]
   }
   ```
   *Rule:* Put camera effects (`locked-on`, `lean-in`, `spotlight`, `slow-push`, `speed-ramp`) FIRST when overlapping overlays. Never push zoom past `2.0`.
4. **Mandatory Visual Frame QA Gate (`--still`)**:
   ```bash
   "$ENGINE_DIR/.venv/bin/python" "$ENGINE_DIR/scripts/fx.py" --plan "<plan.json>" "<video.mp4>" "<folder>/check.png" --still 1.5,4.6,8.7
   ```
   Inspect every generated check PNG with `view_file`! Verify NO text covers the speaker's face, nothing clips off-frame, and readability is crisp. Adjust `x`, `y`, `text`, or timing if needed.
5. **Final Render**:
   ```bash
   "$ENGINE_DIR/.venv/bin/python" "$ENGINE_DIR/scripts/fx.py" --plan "<plan.json>" "<video.mp4>" "<video-name>_effects.mp4"
   ```
   - Renders at `1080p` by default while preserving original audio; add `--width 2160` for 4K.
   - Single-effect shortcut: `"$ENGINE_DIR/.venv/bin/python" "$ENGINE_DIR/scripts/fx.py" orbit "<in.mp4>" "<out.mp4>" --start 3 --end 6 --text "..." --opt key=value`.
6. **Optional Post-Chain via `evid-skill` Video Suite**:
   - **Sound & Captions:** Because `claude-video-effects` focuses on visuals, seamlessly chain `ffmpeg-skill` for `-14 LUFS` / `-1.5 dBTP` loudness normalization, burned-in animated captions, and TikTok/Reels/Shorts safe-zone delivery checks!
   - **Motion Intro / B-Roll:** Chain `motlab` + `motlab-styles` (or `remotion-skills` / `anidoodle`) to generate custom motion-graphics scenes and join them with `ffmpeg-skill`.

---

## Quick Reference: 56 Effects + 4 Named Looks

### Viral Glass, UI & Data
`glass-widgets` (`look=simple`), `liquid-glass-graph` (`look=bento`), `over-the-shoulder-zoom`, `apple-toggles` (`pos=below`), `messages`, `checklist`, `todo`, `comment-box`, `tap`, `select-resize`, `wave-trim`, `tier-list`, `check-pills`, `the-bill`, `uninstall`

### Editorial, Cinema & Camera
`spotlight`, `glitter-spotlight` (`spotlight` + `look=sparkle`), `cover-star` (`look=editorial`), `slow-push`, `locked-on`, `lean-in`, `speed-ramp`, `moody` (`moody`/`bw`/`warm`/`cool`/`pop`), `swipe`, `timeline`, `dot-reveal`, `rabbit-hole`, `pause-point`, `reel-frame`

### Kinetic Text, Stamps & Hooks
`backdrop-word`, `fire-word`, `knockout-text`, `confetti-slam`, `huge-strike`, `crayon-write`, `red-collage`, `split-headline`, `pastel-word`, `headline-box`, `headline-wall`, `led-sign`, `match-cut`, `reject-stamp`, `tape-label`, `scribble`, `countdown-flip`, `shortcut-rain`

### Reels, Cards & Logo Showcases
`orbit`, `noise`, `lineup`, `profile-wall`, `phone-fan`, `carousel-spin`, `place-in-grid`, `fan-build`, `logo-pop`, `broll-split`

**Aliases supported:** `fire`, `knockout`, `logos`, `confetti`, `ramp`, `bill`, `to-do`, `follow`, `stamp`, `countdown`, `cover`, `rain`, `pause`, `glass`, `ots`, `imessage`, `grid`, `glitter`, `toggles`, `led`, `push`.

To verify all available names at runtime:
```bash
"$ENGINE_DIR/.venv/bin/python" "$ENGINE_DIR/scripts/fx.py" --list
```
