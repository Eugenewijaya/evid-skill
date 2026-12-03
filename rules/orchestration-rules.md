# Orchestration Rules (evid-skill v2.1.0)

1. **Single-Call `/evidskill` Superpower:** Calling `/evidskill` (or `/evid-skill`) immediately detects context, auto-connects missing local engines silently, and chains all matching skills end-to-end.
2. **Mandatory Video Style Picker Exception:** Whenever a task involves creating or editing a video, reel, short, animation, or video effects, ALWAYS prompt the user with an interactive style picker (Video Production Style + Effects Aesthetic Preset) before generating code or rendering, unless already explicitly confirmed in the same turn.
3. **Auto-Resolve Non-Video Tasks:** For non-video domains (SWE, UI, Security, Research, Deploy), auto-resolve and chain specialized skills without unnecessary prompts.
4. **Prefer Specialized Skills & Rp 0 Local Tools:** Always chain dedicated domain skills over generic solutions and keep default cost at Rp 0.
5. **Visual & Deterministic QA Gate:** Inspect check frames (`--still` / contact sheets) for video, run `unslop-anything` for web UI, and run `scripts/doctor.py` for skill/catalog changes before shipping.
