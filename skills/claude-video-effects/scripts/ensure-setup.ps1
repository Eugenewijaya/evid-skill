# Auto-connect & self-healing setup for Vibha-Ramprakash/claude-video-effects (Windows PowerShell)
# Fetches the official upstream repo directly (respecting PolyForm Shield 1.0.0) and sets up .venv.
param(
    [switch]$WithWhisper
)

$ErrorActionPreference = "Stop"
$UpstreamUrl = "https://github.com/Vibha-Ramprakash/claude-video-effects.git"
$DefaultEngineDir = Join-Path $HOME ".evid-skill\engines\claude-video-effects"

$Candidates = @(
    $env:EVID_VIDEO_FX_DIR,
    $DefaultEngineDir,
    (Join-Path $HOME "claude-video-effects"),
    (Join-Path $HOME ".claude\skills\effects")
) | Where-Object { $_ -and (Test-Path (Join-Path $_ "scripts\fx.py")) }

if ($Candidates.Count -gt 0) {
    $EngineDir = $Candidates[0]
} else {
    Write-Host "[evid-skill] Cloning official upstream claude-video-effects -> $DefaultEngineDir" -ForegroundColor Cyan
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $DefaultEngineDir) | Out-Null
    git clone --depth 1 $UpstreamUrl $DefaultEngineDir
    $EngineDir = $DefaultEngineDir
}

if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue) -or -not (Get-Command ffprobe -ErrorAction SilentlyContinue)) {
    Write-Error "NEED_FFMPEG: install ffmpeg first (winget install ffmpeg)"
    exit 1
}

$VenvPython = Join-Path $EngineDir ".venv\Scripts\python.exe"
$Ready = $false
if (Test-Path $VenvPython) {
    & $VenvPython -c "import mediapipe, cv2, PIL, numpy" 2>$null
    if ($LASTEXITCODE -eq 0) { $Ready = $true }
}

if (-not $Ready) {
    $Py = Get-Command python -ErrorAction SilentlyContinue
    if (-not $Py) { $Py = Get-Command py -ErrorAction SilentlyContinue }
    if (-not $Py) {
        Write-Error "NEED_PYTHON: install Python 3.12 (winget install Python.Python.3.12)"
        exit 1
    }
    Push-Location $EngineDir
    try {
        & $Py.Source -m venv .venv
        & $VenvPython -m pip install -q --upgrade pip
        & $VenvPython -m pip install -q -r requirements.txt
    } finally {
        Pop-Location
    }
}

if ($WithWhisper) {
    & $VenvPython -c "import faster_whisper" 2>$null
    if ($LASTEXITCODE -ne 0) {
        & $VenvPython -m pip install -q faster-whisper
    }
}

& $VenvPython -c "import mediapipe, cv2, PIL, numpy; print('READY')"
Write-Host "ENGINE_DIR=$EngineDir"
Write-Host "PYTHON_BIN=$VenvPython"
Write-Host "FX_SCRIPT=$(Join-Path $EngineDir 'scripts\fx.py')"
Write-Host "WORDS_SCRIPT=$(Join-Path $EngineDir 'scripts\words.py')"
