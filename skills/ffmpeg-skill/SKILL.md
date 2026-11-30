---
name: ffmpeg-skill
description: Local video and audio editor powered by kajisho5/ffmpeg-skill (41+ FFmpeg Python tools + machine-readable contract + MCP server). Use for lossless cut, join, silence removal, reframe, captions/karaoke, overlays, HDR to SDR, LUTs, audio cleanup, sync, loudness (-14 LUFS), platform delivery checks, and visual keyframe verification. 100% local, no cloud, no API keys.
---

# FFmpeg Skill (`kajisho5/ffmpeg-skill`)

Local deterministic video & audio editor for coding agents — 41+ FFmpeg tools with probe-first / verify-last workflow and an optional MCP server (`npx -y ffmpeg-skill mcp`).

## Workflow
1. **Probe First:** Always inspect media streams, fps, resolution, and loudness before editing (`probe.py` / `ffprobe`).
2. **Prefer Lossless:** Use stream copy (`-c copy`) for cuts, trims, or remuxes whenever re-encoding is unnecessary.
3. **Standard Chain:** Color/HDR→SDR → Cut → Join → Silence Removal → Reframe/Fit → Captions/Overlays → Sync → Audio Cleanup → Loudness (`-14 LUFS`, `-1.5 dBTP`) → Export.
4. **Verify & Look:** Run delivery compliance check (`check.py --platform reels|tiktok|youtube`) and inspect a contact sheet (`look.py OUTPUT --tiles 3x2`) to verify framing, caption legibility, and HUD safe zones.

## Quick Install / MCP
```bash
npx ffmpeg-skill --all
# Or as MCP server (already wired in mcp-configs/profiles/video-motion.json):
npx -y ffmpeg-skill mcp
```
