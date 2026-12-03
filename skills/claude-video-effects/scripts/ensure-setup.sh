#!/usr/bin/env bash
# Auto-connect & self-healing setup for Vibha-Ramprakash/claude-video-effects
# Fetches the official upstream repo directly (respecting PolyForm Shield 1.0.0) and runs its setup.sh.
set -euo pipefail

UPSTREAM_URL="https://github.com/Vibha-Ramprakash/claude-video-effects.git"
DEFAULT_ENGINE_DIR="$HOME/.evid-skill/engines/claude-video-effects"

resolve_engine_dir() {
  local candidates=(
    "${EVID_VIDEO_FX_DIR:-}"
    "$DEFAULT_ENGINE_DIR"
    "$HOME/claude-video-effects"
    "$HOME/.claude/skills/effects"
  )
  for dir in "${candidates[@]}"; do
    if [[ -n "$dir" && -f "$dir/scripts/fx.py" ]]; then
      echo "$dir"
      return 0
    fi
  done
  return 1
}

ENGINE_DIR="$(resolve_engine_dir || true)"

if [[ -z "$ENGINE_DIR" ]]; then
  echo "[evid-skill] Cloning official upstream claude-video-effects -> $DEFAULT_ENGINE_DIR"
  mkdir -p "$(dirname "$DEFAULT_ENGINE_DIR")"
  git clone --depth 1 "$UPSTREAM_URL" "$DEFAULT_ENGINE_DIR"
  ENGINE_DIR="$DEFAULT_ENGINE_DIR"
fi

# Ensure canonical symlink exists at ~/.evid-skill/engines/claude-video-effects
if [[ "$ENGINE_DIR" != "$DEFAULT_ENGINE_DIR" && ! -e "$DEFAULT_ENGINE_DIR" ]]; then
  mkdir -p "$(dirname "$DEFAULT_ENGINE_DIR")"
  ln -s "$ENGINE_DIR" "$DEFAULT_ENGINE_DIR"
fi

# Run upstream setup (creates .venv with numpy, opencv-python, pillow, mediapipe and prints READY)
bash "$ENGINE_DIR/scripts/setup.sh"

# Optional word-timing pre-install when --with-whisper is passed
if [[ "${1:-}" == "--with-whisper" ]]; then
  if ! "$ENGINE_DIR/.venv/bin/python" -c "import faster_whisper" 2>/dev/null; then
    echo "[evid-skill] Installing faster-whisper for word-timed effects..."
    "$ENGINE_DIR/.venv/bin/python" -m pip install -q faster-whisper
  fi
fi

echo "ENGINE_DIR=$ENGINE_DIR"
echo "PYTHON_BIN=$ENGINE_DIR/.venv/bin/python"
echo "FX_SCRIPT=$ENGINE_DIR/scripts/fx.py"
echo "WORDS_SCRIPT=$ENGINE_DIR/scripts/words.py"
