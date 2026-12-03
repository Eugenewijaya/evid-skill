# AI Agent Auto-Setup, Incremental Update & Auto-Audit Guide (`evid-skill`)

> **For Google Antigravity, Claude Code, OpenAI Codex, Cursor, Windsurf, and Gemini CLI:**
> Read this file whenever a user asks you to install, update, connect, or audit `Eugenewijaya/evid-skill` on their machine. Perform every step autonomously — never make the user copy-paste manual repair commands when you can run them safely.

---

## 1. Zero-Shot Auto-Setup (Fresh Machine — Ready to Use Immediately)

### Detect OS & Run Incremental Installer
- **macOS / Linux / WSL:**
  ```bash
  git clone https://github.com/Eugenewijaya/evid-skill.git ~/evid-skill
  bash ~/evid-skill/scripts/install.sh
  ```
- **Windows (PowerShell):**
  ```powershell
  git clone https://github.com/Eugenewijaya/evid-skill.git "$HOME\evid-skill"
  & "$HOME\evid-skill\scripts\install.ps1"
  ```
- **Optional Full Vision, Browser & Desktop Control Stack (14 repos + `.venv` + Chromium + OmniParser CPU/ONNX):**
  ```bash
  # macOS / Linux / WSL
  python3 ~/evid-skill/scripts/sync-update.py --with-vision

  # Windows (PowerShell)
  python "$HOME\evid-skill\scripts\sync-update.py" --with-vision
  ```

### What Happens Automatically
1. **30 Bundled Skills** (including `/evidskill`, `claude-video-effects`, `remotion-cinematic-skill`, `higgsfield-creative-agency`, `motlab*`, `video-editor-studio`, `unslop-anything`, `impeccable`, `vibe-security-docs`) are installed into:
   - `~/.agents/skills` (Codex, Cursor, OpenCode, Copilot, Gemini CLI, Windsurf)
   - `~/.gemini/antigravity/skills` & `~/.gemini/config/skills` (Google Antigravity App & CLI)
   - `~/.claude/skills` (Claude Code)
   - `~/.cursor/skills` (Cursor)
2. **One-Call Slash Commands (`/evidskill`, `/evid-skill`, `/effects`)** are installed into `~/.claude/commands`, `~/.gemini/antigravity/commands`, and `~/.gemini/config/commands`.
3. **Non-Destructive MCP Merge:** Reads `~/.gemini/antigravity/mcp_config.json`, preserves **all** existing user servers and API keys, and merges missing free local servers including:
   - `playwright` (`npx -y @playwright/mcp@latest`)
   - `desktop-commander` (`npx -y @wonderwhy-er/desktop-commander@latest`)
   - `mcp-playwright-extra` (`npx -y @executeautomation/playwright-mcp-server`)
4. **Upstream PolyForm-Licensed Creative Engines** (`claude-video-effects`, `remotion-cinematic-skill`, `higgsfield-creative-agency`) are fetched directly from their official GitHub repositories into `~/.evid-skill/engines/` (respecting PolyForm Shield 1.0.0 — never repackaged).
5. **Mandatory Post-Install Auto-Audit** executes automatically at the end (`python3 scripts/doctor.py --audit-installed`).

---

## 2. Smart Incremental Updates (DO NOT Reinstall Healthy Packages!)

When the user asks to **update `evid-skill`** on an existing machine:

```bash
cd ~/evid-skill && git pull --ff-only && python3 scripts/sync-update.py
```
*(Add `--with-vision` only if the user also wants to sync/repair `~/.evid-skill/vision-control`.)*

### Strict Agent Rules for Incremental Updates
1. **Hash-Tracked Diff Sync (`~/.evid-skill/install-state.json`):** `sync-update.py` compares SHA-256 content hashes of every skill folder, slash command, and security template against the installed copy and state manifest.
2. **Skip Healthy Packages:** If a skill, Python `.venv`, `node_modules`, Chromium binary, or upstream engine is already installed and passes its health check, **DO NOT reinstall or re-download it** (`[SKIP]`).
3. **Update Only New, Modified, or Broken Modules:** Only copy/install modules whose hash changed, did not exist before, or failed their health check.
4. **Never Overwrite User Configs:** Existing MCP servers, custom rules, and credentials in `~/.gemini/antigravity/mcp_config.json` MUST remain intact.

---

## 3. Mandatory Post-Install Auto-Audit Protocol

After **every** install or incremental update, the agent MUST verify and report:
1. **Deterministic Repo & Installed Environment Audit:**
   ```bash
   python3 scripts/doctor.py --audit-installed
   ```
2. **UI Anti-Slop Gate (if `docs/` or web UI was modified):**
   ```bash
   node skills/unslop-anything/scripts/detect.js docs/ --platform web --fail-on critical
   ```
3. **MCP Handshake Verification (when MCP servers were added/modified):**
   Confirm `playwright`, `desktop-commander`, and `mcp-playwright-extra` are valid entries in `~/.gemini/antigravity/mcp_config.json` and respond cleanly over stdio JSON-RPC `initialize`.
4. **Report Concisely:** List exactly which modules were `UPDATED / ADDED`, which were `SKIPPED (already healthy)`, and the final `PASS / WARN` audit summary.

---

## 4. Runtime Agent Contract (`/evidskill`)
- **Video Tasks:** ALWAYS present the Interactive Video Style Picker before writing scenes, plans, or rendering.
- **Vision / Browser / Desktop Tasks:** Follow the mandatory **Observe (Screenshot/Snapshot) -> Parse -> Act -> Verify (Screenshot Ulang)** cycle using `playwright` / `mcp-playwright-extra` / `desktop-commander` / `OmniParser` (CPU/ONNX).
