#!/usr/bin/env bash
set -euo pipefail

# evid-skill v2.0.0 — Universal One-Command Antigravity Super-Master Installer (Linux / macOS / WSL)
REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MCP_PROFILE="${1:-free-forever}"

echo "============================================================"
echo "  evid-skill v2.0.0 — Antigravity Super-Master Setup"
echo "  103+ Verified Repos | 23 Bundled Skills | Zero-Slop Gate"
echo "============================================================"

TARGETS=(
  "$HOME/.agents/skills"
  "$HOME/.gemini/antigravity/skills"
  "$HOME/.claude/skills"
  "$HOME/.cursor/skills"
)

# 1. Install all bundled skills cleanly across all supported agent directories
for target in "${TARGETS[@]}"; do
  mkdir -p "$target"
  for skill_dir in "$REPO_DIR"/skills/*/; do
    skill_name="$(basename "$skill_dir")"
    rm -rf "${target:?}/$skill_name"
    cp -R "$skill_dir" "$target/$skill_name"
  done
  echo "[OK] Installed $(ls -1 "$REPO_DIR/skills" | wc -l | tr -d ' ') skills -> $target"
done

# 2. Install MCP configuration safely (never overwrite existing user mcp_config.json with secrets)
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

# 3. Copy 4 Vibe Coder Security Doc templates globally
mkdir -p "$HOME/.antigravity-templates/security"
cp -R "$REPO_DIR/templates/security/." "$HOME/.antigravity-templates/security/"
echo "[OK] Installed 4 Security Doc templates -> $HOME/.antigravity-templates/security/"

# 4. Run deterministic doctor verification
echo ""
python3 "$REPO_DIR/scripts/doctor.py"
echo ""
echo "Setup complete! Your Antigravity machine is now Super-Master ready (Rp 0 / 100% Free)."
