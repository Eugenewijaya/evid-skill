#!/usr/bin/env bash
set -euo pipefail

# evid-skill v2.2.0 — Universal One-Command Incremental Auto-Setup & Auto-Audit (Linux / macOS / WSL)
# Usage:
#   bash scripts/install.sh                      # Incremental install/update + auto-audit
#   bash scripts/install.sh --with-vision        # Also install/verify 14-repo Vision & Desktop Control stack
#   bash scripts/install.sh --profile video-motion --force
REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

chmod +x "$REPO_DIR/scripts/sync-update.py" "$REPO_DIR/scripts/doctor.py" 2>/dev/null || true
chmod +x "$REPO_DIR/skills/"*/scripts/ensure-setup.sh 2>/dev/null || true

if command -v python3 >/dev/null 2>&1; then
  EXTRA_ARGS=()
  if [[ "${SKIP_VIDEO_FX_SETUP:-0}" == "1" ]]; then
    EXTRA_ARGS+=(--skip-engines)
  fi
  # Backward-compatible positional profile argument (e.g. `bash install.sh free-forever`)
  if [[ $# -ge 1 && "$1" != --* ]]; then
    PROFILE="$1"
    shift
    exec python3 "$REPO_DIR/scripts/sync-update.py" --profile "$PROFILE" "${EXTRA_ARGS[@]}" "$@"
  else
    exec python3 "$REPO_DIR/scripts/sync-update.py" "${EXTRA_ARGS[@]}" "$@"
  fi
fi

echo "[ERROR] python3 is required for incremental sync & auto-audit. Please install Python 3.10+ and re-run." >&2
exit 1
