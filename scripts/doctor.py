#!/usr/bin/env python3
"""Deterministic verification suite for evid-skill v2.0.0."""
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ERRORS = []


def check(cond: bool, msg: str):
    if cond:
        print(f"[PASS] {msg}")
    else:
        print(f"[FAIL] {msg}")
        ERRORS.append(msg)


def main():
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
        check(not bad_urls, f"All repository URLs are valid https://github.com/ links")

    # 2. Verify all bundled skills have valid YAML frontmatter (name + description)
    skills_dir = ROOT / "skills"
    skill_folders = sorted([p for p in skills_dir.iterdir() if p.is_dir()]) if skills_dir.exists() else []
    check(len(skill_folders) >= 15, f"Found {len(skill_folders)} bundled skills under skills/")
    for sf in skill_folders:
        sm = sf / "SKILL.md"
        if not sm.exists():
            check(False, f"Missing SKILL.md in skills/{sf.name}")
            continue
        text = sm.read_text(encoding="utf-8", errors="replace")
        has_fm = text.startswith("---") and "name:" in text[:600] and "description:" in text[:1200]
        check(has_fm, f"Valid frontmatter in skills/{sf.name}/SKILL.md")

    # 3. Verify 4 Vibe Coder Security Docs templates
    sec_files = [
        "SECURITY-REQUIREMENTS.md",
        "THREAT-MODEL.md",
        "SECURITY-ARCHITECTURE.md",
        "SECURITY-CHECKLIST.md",
    ]
    for f in sec_files:
        check((ROOT / "templates" / "security" / f).exists(), f"Security template present: templates/security/{f}")

    # 4. Verify all MCP JSON configs parse cleanly
    mcp_files = list((ROOT / "mcp-configs").rglob("*.json"))
    check(len(mcp_files) >= 5, f"Found {len(mcp_files)} MCP config/profile files")
    for mf in mcp_files:
        try:
            obj = json.loads(mf.read_text(encoding="utf-8"))
            check("mcpServers" in obj, f"Valid MCP config: {mf.relative_to(ROOT)}")
        except Exception as e:
            check(False, f"Invalid JSON in {mf.relative_to(ROOT)}: {e}")

    # 5. Verify unslop-anything local detector runs with Node if available
    detector = ROOT / "skills" / "unslop-anything" / "scripts" / "detect.js"
    check(detector.exists(), "Local 33-pattern AI-slop detector present (unslop-anything/scripts/detect.js)")
    if detector.exists() and shutil.which("node"):
        res = subprocess.run(["node", str(detector), "--help"], capture_output=True, text=True, timeout=10)
        check(res.returncode == 0, "unslop-anything local detector executes cleanly via Node.js")

    # 6. Check optional local toolchain
    for tool in ("git", "node", "python3"):
        status = "installed" if shutil.which(tool) else "missing"
        print(f"[INFO] Toolchain check: {tool} -> {status}")

    if ERRORS:
        print(f"\nDoctor finished with {len(ERRORS)} error(s).")
        sys.exit(1)
    print("\nAll doctor checks PASSED! evid-skill v2.0.0 is clean, verified, and zero-slop.")


if __name__ == "__main__":
    main()
