# Auto-connect & incremental setup for Vibha-Ramprakash/remotion-cinematic-skill (Windows PowerShell)
param([switch]$Update)
$ErrorActionPreference = "Stop"

$UpstreamUrl = "https://github.com/Vibha-Ramprakash/remotion-cinematic-skill.git"
$EngineDir = if ($env:EVID_REMOTION_CINEMATIC_DIR) { $env:EVID_REMOTION_CINEMATIC_DIR } else { Join-Path $HOME ".evid-skill\engines\remotion-cinematic-skill" }

if (-not (Test-Path (Join-Path $EngineDir "SKILL.md"))) {
    Write-Host "[evid-skill] Cloning official upstream remotion-cinematic-skill -> $EngineDir" -ForegroundColor Cyan
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $EngineDir) | Out-Null
    git clone --depth 1 $UpstreamUrl $EngineDir
} elseif ($Update) {
    git -C $EngineDir pull --ff-only
}

$StarterDir = Join-Path $EngineDir "starter"
if (Test-Path (Join-Path $StarterDir "package.json")) {
    if (Test-Path (Join-Path $StarterDir "node_modules\remotion")) {
        Write-Host "[SKIP] remotion-cinematic-skill starter dependencies already healthy." -ForegroundColor Green
    } elseif (Get-Command npm -ErrorAction SilentlyContinue) {
        Push-Location $StarterDir
        try { npm install --no-audit --no-fund } finally { Pop-Location }
    }
}

Write-Host "READY"
Write-Host "ENGINE_DIR=$EngineDir"
Write-Host "STARTER_DIR=$StarterDir"
