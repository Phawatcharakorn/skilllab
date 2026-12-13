# Pull the latest SkillLab and install every track's skill into ~/.claude/skills/<track>
# Run:  powershell -ExecutionPolicy Bypass -File E:\Claude\Active\SkillLab\sync-skill.ps1
$ErrorActionPreference = "Stop"
$repo = $PSScriptRoot
$skillsRoot = Join-Path $env:USERPROFILE ".claude\skills"

Push-Location $repo
try {
    git pull --ff-only origin main
} finally {
    Pop-Location
}

Get-ChildItem (Join-Path $repo "tracks") -Directory | ForEach-Object {
    $src = Join-Path $_.FullName "skill"
    if (Test-Path (Join-Path $src "SKILL.md")) {
        $dest = Join-Path $skillsRoot $_.Name
        New-Item -ItemType Directory -Force $dest | Out-Null
        # /MIR keeps dest identical to src (removes notes deleted upstream)
        robocopy $src $dest /MIR /NFL /NDL /NJH /NJS /NP | Out-Null
        if ($LASTEXITCODE -ge 8) { throw "robocopy failed for $($_.Name) ($LASTEXITCODE)" }
        $n = (Get-ChildItem (Join-Path $dest "references") -Filter *.md -ErrorAction SilentlyContinue).Count
        Write-Host "installed skill '$($_.Name)' -> $dest ($n reference files)"
    }
}
$global:LASTEXITCODE = 0
