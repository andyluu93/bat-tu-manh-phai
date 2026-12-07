# Non-destructive Cross-Agent Skill Sync Script (Windows NTFS Junctions)
# Canonical Source: C:\Users\Admin\.agents\skills\bat-tu-manh-phai

$ErrorActionPreference = "Stop"
$source = Join-Path $env:USERPROFILE ".agents\skills\bat-tu-manh-phai"

if (-not (Test-Path $source)) {
  Write-Error "Canonical skill directory not found: $source"
  exit 1
}

$targets = @(
  @{ Agent = "Antigravity";      Parent = Join-Path $env:USERPROFILE ".gemini\config\skills" },
  @{ Agent = "DeepSeek Harness"; Parent = Join-Path $env:USERPROFILE ".dsh\skills" },
  @{ Agent = "Claude Code";      Parent = Join-Path $env:USERPROFILE ".claude\skills" },
  @{ Agent = "OpenAI Codex";     Parent = Join-Path $env:USERPROFILE ".codex\skills" },
  @{ Agent = "Gemini CLI";       Parent = Join-Path $env:USERPROFILE ".gemini\skills" },
  @{ Agent = "Cursor";           Parent = Join-Path $env:USERPROFILE ".cursor\skills" },
  @{ Agent = "OpenClaw";         Parent = Join-Path $env:USERPROFILE ".openclaw\skills" },
  @{ Agent = "Hermes";           Parent = Join-Path $env:USERPROFILE ".hermes\skills" },
  @{ Agent = "LM Studio";        Parent = Join-Path $env:USERPROFILE ".lmstudio\skills" },
  @{ Agent = "Claw";             Parent = Join-Path $env:USERPROFILE ".claw\skills" },
  @{ Agent = "QwenPaw";          Parent = Join-Path $env:USERPROFILE ".qwenpaw\skill_pool" }
)

$results = @()
foreach ($t in $targets) {
  $parent = $t.Parent
  if (-not (Test-Path $parent)) {
    New-Item -ItemType Directory -Path $parent -Force | Out-Null
  }
  $dest = Join-Path $parent "bat-tu-manh-phai"
  if (Test-Path $dest) {
    $item = Get-Item $dest -Force
    $status = if ($item.LinkType -eq "Junction") { "ALREADY_LINKED" } else { "EXISTS_NON_JUNCTION" }
  } else {
    New-Item -ItemType Junction -Path $dest -Target $source | Out-Null
    $status = "LINKED"
  }
  $skillOk = Test-Path (Join-Path $dest "SKILL.md")
  $cliOk = Test-Path (Join-Path $dest "scripts\mangpai_paipan.js")
  $results += [PSCustomObject]@{
    Agent   = $t.Agent
    Status  = $status
    SKILL   = $skillOk
    CLI     = $cliOk
    Path    = $dest
  }
}

$results | Format-Table -AutoSize
