---
name: animation-motion-skills
description: Complete AI animation & motion design suite combining 5 upstream Agent Skills — reanimate (frame-by-frame reverse-engineering), LottieFiles/motion-design-skill (timing, easing, choreography, Disney principles), anidoodle (deterministic code-driven illustration, doodle & loop animation), cinetic (cinematic launch films & product teasers from code), and motionmaxxing (layout, composition & keyframe QA to eliminate AI video slop). Use whenever designing, reverse-engineering, coding, or auditing animations, motion graphics, product teasers, or UI micro-interactions.
---

# Animation & Motion Design Skills Suite

Bundles 5 specialized animation & motion-design Agent Skills under `references/`. Load the exact sub-skill `GUIDE.md` (and any referenced scripts/templates) via `get_skill_resources` before executing.

## End-to-End Animation Pipeline

`Reverse-Engineer Reference (reanimate)` → `Motion Principles & Easing (motion-design)` → `Code Illustration / Launch Film (anidoodle / cinetic)` → `Anti-Slop Visual QA (motionmaxxing)` → `Audio/Export (ffmpeg-skill / remotion-skills)`

## Skill Routing Table

| Sub-Skill | Upstream Repo | When to Use | Resource Path |
|---|---|---|---|
| **reanimate** | `NiazMorshed2007/reanimate` | Reverse-engineer a reference animation frame by frame, extract motion curves/timing deltas, and verify your recreation matches | `references/reanimate/GUIDE.md` |
| **motion-design** | `LottieFiles/motion-design-skill` | Apply universal motion design principles — timing, easing curves, choreography, entrance/exit order, and Disney principles for UI & video | `references/motion-design/GUIDE.md` |
| **anidoodle** | `alexgreensh/anidoodle` | Create deterministic code-driven illustrations, doodles, looping animations, interactive web art, and scored films in multiple styles | `references/anidoodle/GUIDE.md` |
| **cinetic** | `Leonxlnx/cinetic` | Direct and render cinematic product teasers, SaaS launch films, and high-craft motion visuals from code | `references/cinetic/GUIDE.md` |
| **motionmaxxing** | `Tejashmakwana/motionmaxxing` | Audit layout, composition, typography, pacing, and keyframes to polish raw motion graphics into designer-grade films | `references/motionmaxxing/GUIDE.md` |

## Usage Workflow

1. Pick the matching sub-skill(s) for the current stage of production.
2. Call `get_skill_resources` with `name: "animation-motion-skills"` and the sub-skill's `GUIDE.md` path.
3. Combine with `remotion-skills` (React video), `blender-skills` (3D), `ffmpeg-skill` (audio/captions/delivery), and `video-editor-studio` (3D VFX, `three.quarks`, `react-postprocessing`, `Tweakpane`, `Manim`, `librosa`, `WhisperX`, `Openverse`).
