# evid-skill v2.2.0 — Universal One-Command Incremental Auto-Setup & Auto-Audit (Windows PowerShell)
param(
    [string]$McpProfile = "free-forever",
    [switch]$WithVision,
    [switch]$SkipEngines,
    [switch]$Force
)

$ErrorActionPreference = "Stop"
$RepoDir = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$SyncScript = Join-Path $RepoDir "scripts\sync-update.py"

$Py = Get-Command python -ErrorAction SilentlyContinue
if (-not $Py) { $Py = Get-Command python3 -ErrorAction SilentlyContinue }
if (-not $Py) {
    Write-Error "Python 3.10+ is required for incremental sync & auto-audit. Install with: winget install Python.Python.3.12"
    exit 1
}

$ArgsList = @($SyncScript, "--profile", $McpProfile)
if ($WithVision) { $ArgsList += "--with-vision" }
if ($SkipEngines) { $ArgsList += "--skip-engines" }
if ($Force) { $ArgsList += "--force" }

& $Py.Source @ArgsList
exit $LASTEXITCODE
