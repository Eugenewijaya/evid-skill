# evid-skill v2.0.0 — Universal One-Command Antigravity Super-Master Installer (Windows PowerShell)
param(
    [string]$McpProfile = "free-forever"
)

$ErrorActionPreference = "Stop"
$RepoDir = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)

Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "  evid-skill v2.0.0 — Antigravity Super-Master Setup" -ForegroundColor Cyan
Write-Host "  104+ Verified Repos | 26 Bundled Skills | Zero-Slop Gate" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan

$Targets = @(
    (Join-Path $HOME ".agents\skills"),
    (Join-Path $HOME ".gemini\antigravity\skills"),
    (Join-Path $HOME ".claude\skills"),
    (Join-Path $HOME ".cursor\skills")
)

$SkillDirs = Get-ChildItem -Path (Join-Path $RepoDir "skills") -Directory

foreach ($Target in $Targets) {
    New-Item -ItemType Directory -Force -Path $Target | Out-Null
    foreach ($Skill in $SkillDirs) {
        $Dest = Join-Path $Target $Skill.Name
        if (Test-Path $Dest) { Remove-Item -Recurse -Force $Dest }
        Copy-Item -Recurse -Force $Skill.FullName $Dest
    }
    Write-Host "[OK] Installed $($SkillDirs.Count) skills -> $Target" -ForegroundColor Green
}

$AntigravityDir = Join-Path $HOME ".gemini\antigravity"
$ProfilesDest = Join-Path $AntigravityDir "mcp-profiles"
New-Item -ItemType Directory -Force -Path $ProfilesDest | Out-Null
Copy-Item -Recurse -Force (Join-Path $RepoDir "mcp-configs\profiles\*") $ProfilesDest
Copy-Item -Force (Join-Path $RepoDir "mcp-configs\evid-mcp.json") (Join-Path $ProfilesDest "evid-master.json")

$McpTarget = Join-Path $AntigravityDir "mcp_config.json"
$McpSrc = Join-Path $RepoDir "mcp-configs\profiles\$McpProfile.json"
if (-not (Test-Path $McpSrc)) { $McpSrc = Join-Path $RepoDir "mcp-configs\evid-mcp.json" }

if (-not (Test-Path $McpTarget)) {
    Copy-Item -Force $McpSrc $McpTarget
    Write-Host "[OK] Installed default MCP profile ($McpProfile) -> $McpTarget" -ForegroundColor Green
} else {
    Write-Host "[SKIP] Existing $McpTarget preserved (profiles copied to $ProfilesDest)" -ForegroundColor Yellow
}

$SecDest = Join-Path $HOME ".antigravity-templates\security"
New-Item -ItemType Directory -Force -Path $SecDest | Out-Null
Copy-Item -Recurse -Force (Join-Path $RepoDir "templates\security\*") $SecDest
Write-Host "[OK] Installed 4 Security Doc templates -> $SecDest" -ForegroundColor Green

if (Get-Command python -ErrorAction SilentlyContinue) {
    python (Join-Path $RepoDir "scripts\doctor.py")
} elseif (Get-Command python3 -ErrorAction SilentlyContinue) {
    python3 (Join-Path $RepoDir "scripts\doctor.py")
}

Write-Host "`nSetup complete! Your Antigravity machine is now Super-Master ready (Rp 0 / 100% Free)." -ForegroundColor Green
