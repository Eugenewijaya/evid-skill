---
description: "Auto-active 56 face-tracked video effects with mandatory Interactive Style Picker & auto-connect setup (claude-video-effects)."
---

Activate the `claude-video-effects` skill (`lookup_skill("claude-video-effects")` or read `~/.agents/skills/claude-video-effects/SKILL.md`) for this user request:

$ARGUMENTS

1. ALWAYS present the Interactive Video Style Picker first (unless style + exact effects were already confirmed in this message).
2. Auto-connect the upstream engine via `bash ~/.agents/skills/claude-video-effects/scripts/ensure-setup.sh` (Windows: `ensure-setup.ps1`).
3. Draft plan, visually check `--still` frames, render 1080p/4K preserving audio, and optionally chain `ffmpeg-skill` (`-14 LUFS`, captions) or `motlab` intros.
