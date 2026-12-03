#!/usr/bin/env python3
"""evid-skill v2.2.0 — Incremental Auto-Setup, Smart Updater & Auto-Audit Engine.

Designed for AI agents (Google Antigravity, Claude Code, Codex, Cursor, Gemini CLI)
and humans across Linux, macOS, WSL, and Windows:
  - Computes SHA-256 hashes per skill/command/template and stores state in ~/.evid-skill/install-state.json.
  - Skips healthy, unchanged modules & packages (never wastes time reinstalling working deps).
  - Updates ONLY new, modified, or broken modules.
  - Non-destructively merges MCP servers into ~/.gemini/antigravity/mcp_config.json (never overwrites user secrets).
  - Optionally installs/updates the 14-repo Vision & Desktop Control environment (--with-vision).
  - Automatically runs a full post-install audit (scripts/doctor.py --audit-installed) at the end.
"""
import argparse
import concurrent.futures
import hashlib
import json
import os
import platform
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HOME = Path.home()
IS_WIN = platform.system() == "Windows"
STATE_DIR = HOME / ".evid-skill"
STATE_FILE = STATE_DIR / "install-state.json"

REQUIRED_VISION_MCP = {
    "playwright": {
        "command": "npx",
        "args": ["-y", "@playwright/mcp@latest"],
    },
    "desktop-commander": {
        "command": "npx",
        "args": ["-y", "@wonderwhy-er/desktop-commander@latest"],
    },
    "mcp-playwright-extra": {
        "command": "npx",
        "args": ["-y", "@executeautomation/playwright-mcp-server"],
    },
}

VISION_REPOS = [
    ("playwright-mcp", "https://github.com/microsoft/playwright-mcp.git"),
    ("browser-use", "https://github.com/browser-use/browser-use.git"),
    ("stagehand", "https://github.com/browserbase/stagehand.git"),
    ("skyvern", "https://github.com/skyvern-ai/skyvern.git"),
    ("mcp-playwright", "https://github.com/executeautomation/mcp-playwright.git"),
    ("steel-browser", "https://github.com/steel-dev/steel-browser.git"),
    ("OmniParser", "https://github.com/microsoft/OmniParser.git"),
    ("UI-TARS-desktop", "https://github.com/bytedance/UI-TARS-desktop.git"),
    ("cua", "https://github.com/trycua/cua.git"),
    ("self-operating-computer", "https://github.com/OthersideAI/self-operating-computer.git"),
    ("open-interpreter", "https://github.com/OpenInterpreter/open-interpreter.git"),
    ("anthropic-quickstarts", "https://github.com/anthropics/anthropic-quickstarts.git"),
    ("DesktopCommanderMCP", "https://github.com/wonderwhy-er/DesktopCommanderMCP.git"),
    ("cline", "https://github.com/cline/cline.git"),
]


def dir_sha256(path: Path) -> str:
    h = hashlib.sha256()
    if path.is_file():
        h.update(path.read_bytes())
        return h.hexdigest()
    for p in sorted(path.rglob("*")):
        if p.is_file() and "__pycache__" not in p.parts and ".git" not in p.parts:
            rel = p.relative_to(path).as_posix()
            h.update(rel.encode("utf-8"))
            h.update(b"\0")
            h.update(p.read_bytes())
            h.update(b"\0")
    return h.hexdigest()


def load_state() -> dict:
    if STATE_FILE.exists():
        try:
            return json.loads(STATE_FILE.read_text(encoding="utf-8"))
        except Exception:
            pass
    return {"version": "2.2.0", "skills": {}, "commands": {}, "templates": {}, "engines": {}}


def save_state(state: dict):
    STATE_DIR.mkdir(parents=True, exist_ok=True)
    state["version"] = "2.2.0"
    state["updated_at"] = datetime.now(timezone.utc).isoformat()
    STATE_FILE.write_text(json.dumps(state, indent=2) + "\n", encoding="utf-8")


def sync_skills(state: dict, force: bool = False) -> dict:
    # Keep skills/evid-skill/SKILL.md in sync with root SKILL.md
    evid_skill_dir = ROOT / "skills" / "evid-skill"
    evid_skill_dir.mkdir(parents=True, exist_ok=True)
    root_skill = ROOT / "SKILL.md"
    bundled_root_skill = evid_skill_dir / "SKILL.md"
    if root_skill.exists() and (not bundled_root_skill.exists() or root_skill.read_bytes() != bundled_root_skill.read_bytes()):
        shutil.copy2(root_skill, bundled_root_skill)

    targets = [
        HOME / ".agents" / "skills",
        HOME / ".gemini" / "antigravity" / "skills",
        HOME / ".gemini" / "config" / "skills",
        HOME / ".claude" / "skills",
        HOME / ".cursor" / "skills",
    ]
    for t in targets:
        t.mkdir(parents=True, exist_ok=True)

    summary = {"updated": [], "skipped": []}
    skill_dirs = sorted([p for p in (ROOT / "skills").iterdir() if p.is_dir()])

    for sdir in skill_dirs:
        name = sdir.name
        src_hash = dir_sha256(sdir)
        all_healthy = (
            not force
            and state.get("skills", {}).get(name) == src_hash
            and all((t / name / "SKILL.md").exists() and dir_sha256(t / name) == src_hash for t in targets)
        )
        if all_healthy:
            summary["skipped"].append(name)
            continue
        for t in targets:
            dest = t / name
            if dest.exists() or dest.is_symlink():
                if dest.is_symlink():
                    dest.unlink()
                else:
                    shutil.rmtree(dest)
            shutil.copytree(sdir, dest)
        state.setdefault("skills", {})[name] = src_hash
        summary["updated"].append(name)

    print(f"[SKILLS] Updated/Installed: {len(summary['updated'])} | Skipped (already healthy & unchanged): {len(summary['skipped'])}")
    if summary["updated"]:
        print("         Changed skills:", ", ".join(summary["updated"]))
    return summary


def sync_commands(state: dict, force: bool = False):
    cmd_targets = [
        HOME / ".claude" / "commands",
        HOME / ".gemini" / "antigravity" / "commands",
        HOME / ".gemini" / "config" / "commands",
    ]
    files = [
        ("evidskill.md", ROOT / "commands" / "evidskill.md"),
        ("evid-skill.md", ROOT / "commands" / "evidskill.md"),
        ("effects.md", ROOT / "commands" / "effects.md"),
    ]
    updated, skipped = 0, 0
    for dest_name, src in files:
        if not src.exists():
            continue
        src_hash = dir_sha256(src)
        healthy = (
            not force
            and state.get("commands", {}).get(dest_name) == src_hash
            and all((d / dest_name).exists() and dir_sha256(d / dest_name) == src_hash for d in cmd_targets)
        )
        if healthy:
            skipped += 1
            continue
        for d in cmd_targets:
            d.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, d / dest_name)
        state.setdefault("commands", {})[dest_name] = src_hash
        updated += 1
    print(f"[COMMANDS] Updated: {updated} | Skipped (unchanged): {skipped}")


def sync_security_templates(state: dict, force: bool = False):
    src_dir = ROOT / "templates" / "security"
    dest_dir = HOME / ".antigravity-templates" / "security"
    src_hash = dir_sha256(src_dir)
    if not force and dest_dir.exists() and state.get("templates", {}).get("security") == src_hash and dir_sha256(dest_dir) == src_hash:
        print("[TEMPLATES] Skipped 4 Security Docs (already healthy & unchanged)")
        return
    dest_dir.mkdir(parents=True, exist_ok=True)
    for f in src_dir.iterdir():
        if f.is_file():
            shutil.copy2(f, dest_dir / f.name)
    state.setdefault("templates", {})["security"] = src_hash
    print(f"[TEMPLATES] Synced 4 Security Docs -> {dest_dir}")


def merge_mcp_configs(profile: str):
    ag_dir = HOME / ".gemini" / "antigravity"
    profiles_dest = ag_dir / "mcp-profiles"
    profiles_dest.mkdir(parents=True, exist_ok=True)

    for pf in (ROOT / "mcp-configs" / "profiles").glob("*.json"):
        shutil.copy2(pf, profiles_dest / pf.name)
    shutil.copy2(ROOT / "mcp-configs" / "evid-mcp.json", profiles_dest / "evid-master.json")

    mcp_target = ag_dir / "mcp_config.json"
    profile_src = ROOT / "mcp-configs" / "profiles" / f"{profile}.json"
    if not profile_src.exists():
        profile_src = ROOT / "mcp-configs" / "evid-mcp.json"

    if mcp_target.exists():
        existing = json.loads(mcp_target.read_text(encoding="utf-8"))
        servers = existing.setdefault("mcpServers", {})
        added = []
        for name, spec in REQUIRED_VISION_MCP.items():
            if name not in servers:
                servers[name] = spec
                added.append(name)
        if added:
            mcp_target.write_text(json.dumps(existing, indent=2) + "\n", encoding="utf-8")
            print(f"[MCP] Non-destructive merge added {added} -> {mcp_target} (preserved all existing servers)")
        else:
            print(f"[MCP] Skipped merge — all required MCP servers already registered in {mcp_target}")
    else:
        cfg = json.loads(profile_src.read_text(encoding="utf-8"))
        servers = cfg.setdefault("mcpServers", {})
        for name, spec in REQUIRED_VISION_MCP.items():
            servers.setdefault(name, spec)
        mcp_target.write_text(json.dumps(cfg, indent=2) + "\n", encoding="utf-8")
        print(f"[MCP] Created {mcp_target} from profile '{profile}' + Vision/Desktop MCP servers")


def run_engine_bridge(name: str, rel_sh: str, rel_ps1: str, health_check_fn, state: dict, force: bool = False):
    if not force and health_check_fn():
        print(f"[ENGINE] {name}: SKIP (already connected & healthy)")
        state.setdefault("engines", {})[name] = "healthy"
        return
    script = ROOT / (rel_ps1 if IS_WIN else rel_sh)
    if not script.exists():
        print(f"[ENGINE] {name}: bridge script missing ({script})")
        return
    print(f"[ENGINE] {name}: setting up / repairing...")
    cmd = ["powershell", "-ExecutionPolicy", "Bypass", "-File", str(script)] if IS_WIN else ["bash", str(script)]
    res = subprocess.run(cmd, capture_output=False)
    state.setdefault("engines", {})[name] = "healthy" if res.returncode == 0 else "deferred"


def setup_vision_control(state: dict, force: bool = False):
    vision_dir = STATE_DIR / "vision-control"
    if IS_WIN and not STATE_DIR.exists():
        vision_dir = Path("C:/ai-vision-tools")
    repos_dir = vision_dir / "repos"
    repos_dir.mkdir(parents=True, exist_ok=True)

    # Write lightweight OmniParser CPU/ONNX config if missing
    omni_cfg = vision_dir / "omniparser_cpu_config.json"
    if not omni_cfg.exists() or force:
        omni_cfg.write_text(json.dumps({
            "device": "cpu",
            "use_cuda": False,
            "onnx_execution_providers": ["CPUExecutionProvider"],
            "som_model_path": "weights/icon_detect/model.pt",
            "caption_model_name": "florence2",
            "box_threshold": 0.05,
            "iou_threshold": 0.1,
            "notes": "Lightweight CPU/ONNX mode configured by evid-skill vision-control. No CUDA GPU required."
        }, indent=2) + "\n", encoding="utf-8")

    # Incrementally clone only missing repos
    missing = [(n, u) for n, u in VISION_REPOS if not (repos_dir / n / ".git").exists()]
    if not missing:
        print(f"[VISION] All {len(VISION_REPOS)} vision/browser repos already present in {repos_dir} (SKIP)")
    else:
        print(f"[VISION] Cloning {len(missing)} missing vision/browser repos into {repos_dir}...")
        def _clone(item):
            n, u = item
            r = subprocess.run(["git", "clone", "--depth", "1", u, str(repos_dir / n)], capture_output=True, text=True)
            return n, r.returncode == 0
        with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
            for n, ok in ex.map(_clone, missing):
                print(f"         [{'OK' if ok else 'WARN'}] {n}")

    # Incremental venv + Python packages check
    venv_dir = vision_dir / ".venv"
    venv_py = venv_dir / ("Scripts/python.exe" if IS_WIN else "bin/python")
    if not venv_py.exists():
        subprocess.run([sys.executable, "-m", "venv", str(venv_dir)], check=True)

    def _has_mod(mod: str) -> bool:
        return subprocess.run([str(venv_py), "-c", f"import {mod}"], capture_output=True).returncode == 0

    pkgs = [
        ("pkg_resources", "setuptools<81", False),
        ("playwright", "playwright", False),
        ("browser_use", "browser-use", False),
        ("onnxruntime", "onnxruntime", False),
        ("PIL", "pillow", False),
        ("interpreter", "open-interpreter", False),
        ("operate", "self-operating-computer", True),
    ]
    for mod, pkg, no_deps in pkgs:
        if not force and _has_mod(mod):
            print(f"[VISION-PY] {pkg}: SKIP (already healthy)")
            continue
        print(f"[VISION-PY] Installing {pkg}...")
        cmd = [str(venv_py), "-m", "pip", "install", "-q"] + (["--no-deps"] if no_deps else []) + [pkg]
        r = subprocess.run(cmd)
        if r.returncode != 0 and not no_deps:
            subprocess.run([str(venv_py), "-m", "pip", "install", "-q", "--no-deps", pkg])

    # Check Chromium binary before running playwright install chromium
    pw_check = subprocess.run(
        [str(venv_py), "-c", "from playwright.sync_api import sync_playwright; p=sync_playwright().start(); import os; ok=os.path.exists(p.chromium.executable_path); p.stop(); raise SystemExit(0 if ok else 1)"],
        capture_output=True,
    )
    if pw_check.returncode == 0 and not force:
        print("[VISION-PY] Playwright Chromium: SKIP (already installed)")
    else:
        pw_bin = venv_dir / ("Scripts/playwright.exe" if IS_WIN else "bin/playwright")
        subprocess.run([str(pw_bin), "install", "chromium"], check=False)

    state.setdefault("engines", {})["vision-control"] = str(vision_dir)


def main():
    parser = argparse.ArgumentParser(description="evid-skill v2.2.0 incremental installer, updater & auto-auditor")
    parser.add_argument("--profile", default="free-forever", help="Default MCP profile for fresh installs")
    parser.add_argument("--with-vision", action="store_true", help="Also install/verify the 14-repo Vision & Desktop Control stack")
    parser.add_argument("--skip-engines", action="store_true", help="Skip external upstream video/creative engine checks")
    parser.add_argument("--force", action="store_true", help="Force re-sync even if hashes match")
    parser.add_argument("--no-audit", action="store_true", help="Skip automatic post-install audit")
    args = parser.parse_args()

    print("============================================================")
    print("  evid-skill v2.2.0 — Smart Incremental Sync & Auto-Audit")
    print("  Skips healthy unchanged modules; updates only new/modified")
    print("============================================================")

    state = load_state()
    sync_skills(state, force=args.force)
    sync_commands(state, force=args.force)
    sync_security_templates(state, force=args.force)
    merge_mcp_configs(args.profile)

    if not args.skip_engines:
        # 1. claude-video-effects
        def _fx_healthy():
            eng = STATE_DIR / "engines" / "claude-video-effects"
            py = eng / (".venv/Scripts/python.exe" if IS_WIN else ".venv/bin/python")
            return (eng / "scripts" / "fx.py").exists() and py.exists() and subprocess.run(
                [str(py), "-c", "import mediapipe, cv2, PIL, numpy"], capture_output=True
            ).returncode == 0
        run_engine_bridge(
            "claude-video-effects",
            "skills/claude-video-effects/scripts/ensure-setup.sh",
            "skills/claude-video-effects/scripts/ensure-setup.ps1",
            _fx_healthy,
            state,
            force=args.force,
        )

        # 2. remotion-cinematic-skill
        def _remotion_healthy():
            eng = STATE_DIR / "engines" / "remotion-cinematic-skill"
            return (eng / "SKILL.md").exists() and (eng / "starter" / "node_modules" / "remotion").exists()
        run_engine_bridge(
            "remotion-cinematic-skill",
            "skills/remotion-cinematic-skill/scripts/ensure-setup.sh",
            "skills/remotion-cinematic-skill/scripts/ensure-setup.ps1",
            _remotion_healthy,
            state,
            force=args.force,
        )

        # 3. higgsfield-creative-agency
        def _higgs_healthy():
            eng = STATE_DIR / "engines" / "higgsfield-creative-agency"
            return (eng / "unpacked" / "creative-agency-skill" / "SKILL.md").exists()
        run_engine_bridge(
            "higgsfield-creative-agency",
            "skills/higgsfield-creative-agency/scripts/ensure-setup.sh",
            "skills/higgsfield-creative-agency/scripts/ensure-setup.ps1",
            _higgs_healthy,
            state,
            force=args.force,
        )

    if args.with_vision:
        setup_vision_control(state, force=args.force)

    save_state(state)

    if not args.no_audit:
        print("\n[AUTO-AUDIT] Running post-install deterministic verification...")
        res = subprocess.run([sys.executable, str(ROOT / "scripts" / "doctor.py"), "--audit-installed"])
        sys.exit(res.returncode)


if __name__ == "__main__":
    main()
