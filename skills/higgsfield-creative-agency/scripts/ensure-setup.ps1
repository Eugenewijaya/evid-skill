# Auto-connect & incremental setup for Vibha-Ramprakash/Higgsfield-Creative-Agency-Skill (Windows PowerShell)
param([switch]$Update)
$ErrorActionPreference = "Stop"

$UpstreamUrl = "https://github.com/Vibha-Ramprakash/Higgsfield-Creative-Agency-Skill.git"
$EngineDir = if ($env:EVID_HIGGSFIELD_AGENCY_DIR) { $env:EVID_HIGGSFIELD_AGENCY_DIR } else { Join-Path $HOME ".evid-skill\engines\higgsfield-creative-agency" }

if (-not (Test-Path (Join-Path $EngineDir "creative-agency-skill.skill"))) {
    Write-Host "[evid-skill] Cloning official upstream Higgsfield-Creative-Agency-Skill -> $EngineDir" -ForegroundColor Cyan
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $EngineDir) | Out-Null
    git clone --depth 1 $UpstreamUrl $EngineDir
} elseif ($Update) {
    git -C $EngineDir pull --ff-only
}

$UnpackedRoot = Join-Path $EngineDir "unpacked"
$UnpackedSkill = Join-Path $UnpackedRoot "creative-agency-skill"
if (-not (Test-Path (Join-Path $UnpackedSkill "SKILL.md")) -or $Update) {
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    New-Item -ItemType Directory -Force -Path $UnpackedRoot | Out-Null
    $Archive = [System.IO.Compression.ZipFile]::OpenRead((Join-Path $EngineDir "creative-agency-skill.skill"))
    try {
        foreach ($Entry in $Archive.Entries) {
            $OutPath = Join-Path $UnpackedRoot $Entry.FullName
            if ($Entry.FullName.EndsWith("/")) {
                New-Item -ItemType Directory -Force -Path $OutPath | Out-Null
            } else {
                New-Item -ItemType Directory -Force -Path (Split-Path -Parent $OutPath) | Out-Null
                [System.IO.Compression.ZipFileExtensions]::ExtractToFile($Entry, $OutPath, $true)
            }
        }
    } finally { $Archive.Dispose() }
}

Write-Host "READY"
Write-Host "ENGINE_DIR=$EngineDir"
Write-Host "UNPACKED_SKILL_DIR=$UnpackedSkill"
