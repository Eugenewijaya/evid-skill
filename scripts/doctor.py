#!/usr/bin/env python3
"""Deterministic verification & post-install auto-audit suite for evid-skill v2.2.0."""
import argparse
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HOME = Path.home()
ERRORS = []


def check(cond: bool, msg: str):
    if cond:
        print(f"[PASS] {msg}")
    else:
        print(f"[FAIL] {msg}")
        ERRORS.append(msg)


def audit_installed_machine():
    print("\n--- Post-Install Machine Auto-Audit ---")
    # 1. Verify active MCP config & required Vision/Browser/Desktop servers
    mcp_cfg = HOME / ".gemini" / "antigravity" / "mcp_config.json"
    check(mcp_cfg.exists(), f"Active MCP config present: {mcp_cfg}")
    if mcp_cfg.exists():
        try:
            obj = json.loads(mcp_cfg.read_text(encoding="utf-8"))
            servers = obj.get("mcpServers", {})
            for req in ("playwright", "desktop-commander", "mcp-playwright-extra"):
                check(req in servers, f"MCP server registered in mcp_config.json: {req}")
            print(f"[INFO] Total registered MCP servers in mcp_config.json: {len(servers)}")
        except Exception as e:
            check(False, f"Invalid active mcp_config.json: {e}")

    # 2. Verify installed skills synced across agent folders
    for target in (
        HOME / ".agents" / "skills",
        HOME / ".gemini" / "antigravity" / "skills",
        HOME / ".gemini" / "config" / "skills",
        HOME / ".claude" / "skills",
        HOME / ".cursor" / "skills",
    ):
        evid_md = target / "evid-skill" / "SKILL.md"
        check(evid_md.exists(), f"Installed evid-skill synced: {evid_md}")
        if evid_md.exists():
            txt = evid_md.read_text(encoding="utf-8", errors="replace")
            check("## Modul Vision, Browser & Desktop Control" in txt, f"Vision/Desktop routing module present in {evid_md}")

    # 3. Verify incremental state manifest
    state_file = HOME / ".evid-skill" / "install-state.json"
    check(state_file.exists(), f"Incremental sync state manifest present: {state_file}")

    # 4. Report local engine connection health
    engines_root = HOME / ".evid-skill" / "engines"
    fx_ready = (engines_root / "claude-video-effects" / "scripts" / "fx.py").exists()
    rem_ready = (engines_root / "remotion-cinematic-skill" / "SKILL.md").exists()
    higgs_ready = (engines_root / "higgsfield-creative-agency" / "unpacked" / "creative-agency-skill" / "SKILL.md").exists()
    print(f"[INFO] Engine: claude-video-effects      -> {'connected' if fx_ready else 'auto-connects on demand'}")
    print(f"[INFO] Engine: remotion-cinematic-skill  -> {'connected' if rem_ready else 'auto-connects on demand'}")
    print(f"[INFO] Engine: higgsfield-creative-agency -> {'connected' if higgs_ready else 'auto-connects on demand'}")

    vision_dir = HOME / ".evid-skill" / "vision-control"
    if vision_dir.exists():
        repos_dir = vision_dir / "repos"
        repo_count = len([p for p in repos_dir.iterdir() if (p / ".git").exists()]) if repos_dir.exists() else 0
        omni_cfg = vision_dir / "omniparser_cpu_config.json"
        venv_py = vision_dir / (".venv/Scripts/python.exe" if os.name == "nt" else ".venv/bin/python")
        print(f"[INFO] Vision-Control repos cloned: {repo_count}/14 | OmniParser CPU config: {omni_cfg.exists()} | .venv: {venv_py.exists()}")
    else:
        print("[INFO] Vision-Control stack: not installed yet (run `python3 scripts/sync-update.py --with-vision` to install)")


def main():
    parser = argparse.ArgumentParser(description="evid-skill v2.2.0 deterministic verification & auto-audit")
    parser.add_argument("--audit-installed", action="store_true", help="Also audit local installed skills, MCP config, state manifest, and engines")
    args = parser.parse_args()

    # 1. Verify master catalog JSON & deduplication
    cat_path = ROOT / "catalog" / "repos-master.json"
    check(cat_path.exists(), "catalog/repos-master.json exists")
    if cat_path.exists():
        data = json.loads(cat_path.read_text(encoding="utf-8"))
        repos = data.get("repositories", [])
        names = [r["full_name"].lower() for r in repos]
        check(len(repos) >= 100, f"Master catalog has {len(repos)} verified repositories (>= 100)")
        check(len(names) == len(set(names)), "Zero duplicate repositories in catalog/repos-master.json")
        bad_urls = [r["full_name"] for r in repos if not r.get("url", "").startswith("https://github.com/")]
        check(not bad_urls, "All repository URLs are valid https://github.com/ links")

    # 2. Verify all bundled skills have valid YAML frontmatter (name + description)
    skills_dir = ROOT / "skills"
    skill_folders = sorted([p for p in skills_dir.iterdir() if p.is_dir()]) if skills_dir.exists() else []
    check(len(skill_folders) >= 28, f"Found {len(skill_folders)} bundled skills under skills/")
    for sf in skill_folders:
        sm = sf / "SKILL.md"
        if not sm.exists():
            check(False, f"Missing SKILL.md in skills/{sf.name}")
            continue
        text = sm.read_text(encoding="utf-8", errors="replace")
        has_fm = text.startswith("---") and "name:" in text[:600] and "description:" in text[:1800]
        check(has_fm, f"Valid frontmatter in skills/{sf.name}/SKILL.md")

    # 3. Verify /evidskill superpower, agent auto-setup guides, incremental updater & bridges
    check((ROOT / "AGENTS.md").exists(), "AI Agent Auto-Setup guide present: AGENTS.md")
    check((ROOT / "docs" / "AGENT-AUTO-SETUP.md").exists(), "Agent Auto-Setup doc present: docs/AGENT-AUTO-SETUP.md")
    check((ROOT / "scripts" / "sync-update.py").exists(), "Incremental sync & auto-audit script present: scripts/sync-update.py")
    check((ROOT / "skills" / "evid-skill" / "SKILL.md").exists(), "Bundled Super-Master skill present: skills/evid-skill/SKILL.md")
    check((ROOT / "commands" / "evidskill.json").exists(), "Slash command manifest present: commands/evidskill.json")
    check((ROOT / "commands" / "evidskill.md").exists(), "Slash command prompt present: commands/evidskill.md")
    check((ROOT / "commands" / "effects.md").exists(), "Slash command prompt present: commands/effects.md")

    for bridge in ("claude-video-effects", "remotion-cinematic-skill", "higgsfield-creative-agency"):
        check(
            (ROOT / "skills" / bridge / "scripts" / "ensure-setup.sh").exists(),
            f"Auto-connect Bash bridge present: skills/{bridge}/scripts/ensure-setup.sh",
        )
        check(
            (ROOT / "skills" / bridge / "scripts" / "ensure-setup.ps1").exists(),
            f"Auto-connect PowerShell bridge present: skills/{bridge}/scripts/ensure-setup.ps1",
        )

    # 4. Verify 4 Vibe Coder Security Docs templates
    sec_files = [
        "SECURITY-REQUIREMENTS.md",
        "THREAT-MODEL.md",
        "SECURITY-ARCHITECTURE.md",
        "SECURITY-CHECKLIST.md",
    ]
    for f in sec_files:
        check((ROOT / "templates" / "security" / f).exists(), f"Security template present: templates/security/{f}")

    # 5. Verify all MCP JSON configs parse cleanly
    mcp_files = list((ROOT / "mcp-configs").rglob("*.json"))
    check(len(mcp_files) >= 6, f"Found {len(mcp_files)} MCP config/profile files")
    for mf in mcp_files:
        try:
            obj = json.loads(mf.read_text(encoding="utf-8"))
            check("mcpServers" in obj, f"Valid MCP config: {mf.relative_to(ROOT)}")
        except Exception as e:
            check(False, f"Invalid JSON in {mf.relative_to(ROOT)}: {e}")

    # 6. Verify unslop-anything local detector runs with Node if available
    detector = ROOT / "skills" / "unslop-anything" / "scripts" / "detect.js"
    check(detector.exists(), "Local 33-pattern AI-slop detector present (unslop-anything/scripts/detect.js)")
    if detector.exists() and shutil.which("node"):
        res = subprocess.run(["node", str(detector), "--help"], capture_output=True, text=True, timeout=10)
        check(res.returncode == 0, "unslop-anything local detector executes cleanly via Node.js")

    # 7. Check optional local toolchain
    for tool in ("git", "node", "python3", "ffmpeg", "motlab"):
        status = "installed" if shutil.which(tool) else "missing (optional)"
        print(f"[INFO] Toolchain check: {tool} -> {status}")

    if args.audit_installed:
        audit_installed_machine()

    if ERRORS:
        print(f"\nDoctor finished with {len(ERRORS)} error(s).")
        sys.exit(1)
    print("\nAll doctor checks PASSED! evid-skill v2.2.0 is clean, verified, and zero-slop.")


if __name__ == "__main__":
    main()
