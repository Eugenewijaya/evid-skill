---
name: video-editor-studio
description: Autonomous video editing, motion graphics, kinetic typography, talking-head reels, longform-to-shorts clipping, and programmatic 2D/3D video production using yt-dlp, Whisper, FFmpeg, bang-motion, HyperFrames, Remotion, Ghost Editor, Claude Shorts, Three.js, and Manim.
---

# Video Editor & Motion Graphics Studio

Turn Google Antigravity into an end-to-end autonomous video production studio without needing After Effects or Premiere Pro.

## Tool Selection Decision Tree

Choose the exact engine based on the requested output:

1. **Single-File Browser Motion Graphics (Openers, Promos, Kinetic Type, Explainers)**
   - Use **`bangtutorial/bang-motion`** for self-contained `index.html` motion graphics that move like video (not slide decks).
   - Use **`heygen-com/hyperframes`** when you need deterministic HTML/CSS/JS -> MP4 rendering or compositing on top of real footage.
2. **Raw Footage Editing (Talking-Head Reels, Podcasts, Longform -> Shorts)**
   - **Ingest**: `yt-dlp` to download reference/source media cleanly (`yt-dlp -f "bv*+ba/b" --merge-output-format mp4`).
   - **Transcribe & Word Timestamps**: `openai/whisper` (`whisper input.mp4 --model medium --word_timestamps True --output_format json`) to detect silences, filler words, hooks, and exact sentence boundaries.
   - **Cut & Style**:
     - Talking-head reels (19 styles): **`kurbaitaev/ghost-editor`**.
     - Longform-to-shortform with Remotion animated captions & segment scoring: **`AgriciDaniel/claude-shorts`**.
     - Precision trims, loudness normalization (`loudnorm`), picture-in-picture, LUTs & muxing: **`FFmpeg`** guided by **`ychoi-kr/claude-ffmpeg-skill`**.
3. **Programmatic React / 3D / Math Animation**
   - Multi-scene SaaS demos & data-driven MP4s: **`remotion-dev/remotion`** + **`remotion-dev/skills`**.
   - 3D WebGL scenes, camera rigs & animated 3D shorts: **`CloudAI-X/threejs-skills`** + **`mromidev/claude-animated-shorts`**.
   - Motion graphics & sound-designed packs: **`iart-ai/motion-skills`**, **`Barty-Bart/motion-graphics`**, **`mattypark/Motion-graphics-skill`**.
   - Math, algorithm, and technical diagrams: **`3b1b/manim`**.
   - Motion transfer from a reference video: **`LPengYang/MotionClone`**.

## Standard Production Pipeline

1. **Probe Media First**: Always inspect inputs before building commands:
   ```bash
   ffprobe -v error -show_format -show_streams -of json input.mp4
   ```
2. **Audio-First Edit Decision List (EDL)**: Generate word-level JSON with Whisper, identify hook (0–3s), remove dead air > 0.35s, and write a deterministic EDL JSON before rendering.
3. **Motion Craft Rules (Anti-Slop Video)**:
   - Avoid flat linear easing — use custom cubic-bezier / spring physics (`cubic-bezier(0.16, 1, 0.3, 1)`).
   - Keep visual rhythm changing every 2–4 seconds (camera punch-in, kinetic caption highlight, B-roll cut, or UI callout).
   - Normalize final master audio to `-14 LUFS` (YouTube/Reels standard) with `-1.5 dBTP` true peak limit:
     ```bash
     ffmpeg -i in.mp4 -af "loudnorm=I=-14:TP=-1.5:LRA=11" -c:v copy out_loudnorm.mp4
     ```
4. **Visual QA Gate**: Before declaring a render complete, extract 4–6 keyframe thumbnails with FFmpeg (`ffmpeg -i out.mp4 -vf "fps=1/5,scale=640:-1" frame_%02d.png`) and inspect for text clipping, aspect-ratio distortion, safe-zone overlap (TikTok/Reels HUD), or audio/video desync.
