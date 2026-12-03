---
description: "One-call Super-Master orchestrator (/evidskill): auto-detects context, self-heals & connects local engines (claude-video-effects, motlab, ffmpeg-skill, unslop-anything), prompts the interactive Video Style Picker on video tasks, and chains all matching skills end-to-end."
---

Activate the `evid-skill` Super-Master Orchestrator (`lookup_skill("evid-skill")` or read `~/.agents/skills/evid-skill/SKILL.md`) for this user request:

$ARGUMENTS

Follow the 5-stage `/evidskill` Superpower Pipeline strictly:
1. Detect all relevant domains & load matching skills (`lookup_skill`).
2. Silently auto-connect/verify required local engines (for video effects run `bash ~/.agents/skills/claude-video-effects/scripts/ensure-setup.sh`; for motlab verify `motlab doctor`).
3. **MANDATORY:** If this task creates or edits a video, reel, short, animation, or video effects, ALWAYS present the interactive **Video Style Picker** (`ask_question`) FIRST before coding or rendering!
4. Chain all complementary skills automatically (e.g., `claude-video-effects` + `motlab` + `ffmpeg-skill` + `video-editor-studio` + `remotion-skills`, or UI/SWE/Security/Deploy depending on context).
5. Run verification gates (`fx.py --still` / `unslop-anything` / `doctor.py`) and report chained skills + output paths.
