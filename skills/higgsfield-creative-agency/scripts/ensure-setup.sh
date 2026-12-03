#!/usr/bin/env bash
# Auto-connect & incremental setup for Vibha-Ramprakash/Higgsfield-Creative-Agency-Skill
# Fetches official upstream directly (respecting PolyForm Shield 1.0.0) and unpacks creative-agency-skill.skill locally.
set -euo pipefail

UPSTREAM_URL="https://github.com/Vibha-Ramprakash/Higgsfield-Creative-Agency-Skill.git"
DEFAULT_ENGINE_DIR="$HOME/.evid-skill/engines/higgsfield-creative-agency"
ENGINE_DIR="${EVID_HIGGSFIELD_AGENCY_DIR:-$DEFAULT_ENGINE_DIR}"

if [[ ! -f "$ENGINE_DIR/creative-agency-skill.skill" ]]; then
  echo "[evid-skill] Cloning official upstream Higgsfield-Creative-Agency-Skill -> $ENGINE_DIR"
  mkdir -p "$(dirname "$ENGINE_DIR")"
  git clone --depth 1 "$UPSTREAM_URL" "$ENGINE_DIR"
elif [[ "${1:-}" == "--update" ]]; then
  git -C "$ENGINE_DIR" pull --ff-only || true
fi

UNPACKED_DIR="$ENGINE_DIR/unpacked/creative-agency-skill"
if [[ ! -f "$UNPACKED_DIR/SKILL.md" || "${1:-}" == "--update" ]]; then
  python3 - "$ENGINE_DIR/creative-agency-skill.skill" "$ENGINE_DIR/unpacked" <<'PY'
import pathlib, sys, zipfile
src, dest = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
dest.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(src) as zf:
    zf.extractall(dest)
PY
fi

echo "READY"
echo "ENGINE_DIR=$ENGINE_DIR"
echo "UNPACKED_SKILL_DIR=$UNPACKED_DIR"
echo "SUBSKILLS_DIR=$UNPACKED_DIR/sub-skills"
echo "BRAND_MEMORY=$UNPACKED_DIR/memory/signed-off/brand-voice.md"
