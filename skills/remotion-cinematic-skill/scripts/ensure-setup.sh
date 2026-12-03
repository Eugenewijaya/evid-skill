#!/usr/bin/env bash
# Auto-connect & incremental setup for Vibha-Ramprakash/remotion-cinematic-skill
# Fetches official upstream directly (respecting PolyForm Shield 1.0.0).
# Skips npm install if starter/node_modules is already healthy.
set -euo pipefail

UPSTREAM_URL="https://github.com/Vibha-Ramprakash/remotion-cinematic-skill.git"
DEFAULT_ENGINE_DIR="$HOME/.evid-skill/engines/remotion-cinematic-skill"
ENGINE_DIR="${EVID_REMOTION_CINEMATIC_DIR:-$DEFAULT_ENGINE_DIR}"

if [[ ! -f "$ENGINE_DIR/SKILL.md" ]]; then
  echo "[evid-skill] Cloning official upstream remotion-cinematic-skill -> $ENGINE_DIR"
  mkdir -p "$(dirname "$ENGINE_DIR")"
  git clone --depth 1 "$UPSTREAM_URL" "$ENGINE_DIR"
elif [[ "${1:-}" == "--update" ]]; then
  git -C "$ENGINE_DIR" pull --ff-only || true
fi

if [[ -f "$ENGINE_DIR/starter/package.json" ]]; then
  if [[ -d "$ENGINE_DIR/starter/node_modules/remotion" ]]; then
    echo "[SKIP] remotion-cinematic-skill starter dependencies already healthy."
  elif command -v npm >/dev/null 2>&1; then
    echo "[evid-skill] Installing starter npm packages for remotion-cinematic-skill..."
    (cd "$ENGINE_DIR/starter" && npm install --no-audit --no-fund)
  fi
fi

echo "READY"
echo "ENGINE_DIR=$ENGINE_DIR"
echo "STARTER_DIR=$ENGINE_DIR/starter"
echo "TEMPLATES_DIR=$ENGINE_DIR/scene-templates"
