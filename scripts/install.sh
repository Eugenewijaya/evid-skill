#!/usr/bin/env bash
set -euo pipefail

# evid-skill v2.1.0 — Universal One-Command Antigravity Super-Master Installer (Linux / macOS / WSL)
REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MCP_PROFILE="${1:-free-forever}"

echo "============================================================"
echo "  evid-skill v2.1.0 — Antigravity Super-Master Setup"
echo "  105+ Verified Repos | 28 Bundled Skills | /evidskill"
echo "  Auto-Connect: claude-video-effects + motlab + Zero-Slop"
echo "============================================================"

# Keep skills/evid-skill/SKILL.md synced with root SKILL.md
mkdir -p "$REPO_DIR/skills/evid-skill"
cp "$REPO_DIR/SKILL.md" "$REPO_DIR/skills/evid-skill/SKILL.md"
chmod +x "$REPO_DIR/skills/claude-video-effects/scripts/ensure-setup.sh" 2>/dev/null || true

TARGETS=(
  "$HOME/.agents/skills"
  "$HOME/.gemini/antigravity/skills"
  "$HOME/.gemini/config/skills"
  "$HOME/.claude/skills"
  "$HOME/.cursor/skills"
)

# 1. Install all bundled skills cleanly across all supported agent directories
SKILL_COUNT="$(find "$REPO_DIR/skills" -mindepth 1 -maxdepth 1 -type d | wc -l | tr -d ' ')"
for target in "${TARGETS[@]}"; do
  mkdir -p "$target"
  for skill_dir in "$REPO_DIR"/skills/*/; do
    skill_name="$(basename "$skill_dir")"
    rm -rf "${target:?}/$skill_name"
    cp -R "$skill_dir" "$target/$skill_name"
  done
  echo "[OK] Installed $SKILL_COUNT skills -> $target"
done

# 2. Install one-call /evidskill, /evid-skill, and /effects slash commands
CMD_TARGETS=(
  "$HOME/.claude/commands"
  "$HOME/.gemini/antigravity/commands"
  "$HOME/.gemini/config/commands"
)
for cmd_dir in "${CMD_TARGETS[@]}"; do
  mkdir -p "$cmd_dir"
  cp "$REPO_DIR/commands/evidskill.md" "$cmd_dir/evidskill.md"
  cp "$REPO_DIR/commands/evidskill.md" "$cmd_dir/evid-skill.md"
  cp "$REPO_DIR/commands/effects.md" "$cmd_dir/effects.md"
  echo "[OK] Installed /evidskill, /evid-skill & /effects commands -> $cmd_dir"
done

# 3. Install MCP configuration safely (never overwrite existing user mcp_config.json with secrets)
ANTIGRAVITY_DIR="$HOME/.gemini/antigravity"
mkdir -p "$ANTIGRAVITY_DIR/mcp-profiles"
cp -R "$REPO_DIR/mcp-configs/profiles/." "$ANTIGRAVITY_DIR/mcp-profiles/"
cp "$REPO_DIR/mcp-configs/evid-mcp.json" "$ANTIGRAVITY_DIR/mcp-profiles/evid-master.json"

MCP_SRC="$REPO_DIR/mcp-configs/profiles/${MCP_PROFILE}.json"
if [[ ! -f "$MCP_SRC" ]]; then
  MCP_SRC="$REPO_DIR/mcp-configs/evid-mcp.json"
fi

if [[ ! -f "$ANTIGRAVITY_DIR/mcp_config.json" ]]; then
  cp "$MCP_SRC" "$ANTIGRAVITY_DIR/mcp_config.json"
  echo "[OK] Installed default MCP profile ($MCP_PROFILE) -> $ANTIGRAVITY_DIR/mcp_config.json"
else
  echo "[SKIP] Existing $ANTIGRAVITY_DIR/mcp_config.json preserved (profiles copied to $ANTIGRAVITY_DIR/mcp-profiles/)"
fi

# 4. Copy 4 Vibe Coder Security Doc templates globally
mkdir -p "$HOME/.antigravity-templates/security"
cp -R "$REPO_DIR/templates/security/." "$HOME/.antigravity-templates/security/"
echo "[OK] Installed 4 Security Doc templates -> $HOME/.antigravity-templates/security/"

# 5. Auto-connect upstream claude-video-effects engine (respects PolyForm Shield 1.0.0; set SKIP_VIDEO_FX_SETUP=1 to skip)
if [[ "${SKIP_VIDEO_FX_SETUP:-0}" != "1" ]]; then
  echo ""
  echo "[INFO] Auto-connecting claude-video-effects upstream engine..."
  if bash "$REPO_DIR/skills/claude-video-effects/scripts/ensure-setup.sh"; then
    echo "[OK] claude-video-effects engine connected and READY."
  else
    echo "[WARN] claude-video-effects auto-connect deferred (will self-heal automatically on first /evidskill video run)."
  fi
fi

# 6. Run deterministic doctor verification
echo ""
python3 "$REPO_DIR/scripts/doctor.py"
echo ""
echo "Setup complete! Call /evidskill anytime — your Antigravity machine is Super-Master ready (Rp 0 / 100% Free)."
