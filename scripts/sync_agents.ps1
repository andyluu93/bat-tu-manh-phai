# Non-destructive Smart Cross-Agent Skill Sync Script (Windows NTFS Junctions)
# Canonical Source: %USERPROFILE%\.agents\skills\bat-tu-manh-phai
# Only links agents whose root config directory already exists on this machine.

$ErrorActionPreference = "Stop"
$source = Join-Path $env:USERPROFILE ".agents\skills\bat-tu-manh-phai"

if (-not (Test-Path $source)) {
  Write-Error "Canonical skill directory not found: $source"
  exit 1
}

$targets = @(
  @{ Agent = "Antigravity";      Root = Join-Path $env:USERPROFILE ".gemini";   Parent = Join-Path $env:USERPROFILE ".gemini\config\skills" },
  @{ Agent = "Gemini CLI";       Root = Join-Path $env:USERPROFILE ".gemini";   Parent = Join-Path $env:USERPROFILE ".gemini\skills" },
  @{ Agent = "DeepSeek Harness"; Root = Join-Path $env:USERPROFILE ".dsh";      Parent = Join-Path $env:USERPROFILE ".dsh\skills" },
  @{ Agent = "Claude Code";      Root = Join-Path $env:USERPROFILE ".claude";   Parent = Join-Path $env:USERPROFILE ".claude\skills" },
  @{ Agent = "OpenAI Codex";     Root = Join-Path $env:USERPROFILE ".codex";    Parent = Join-Path $env:USERPROFILE ".codex\skills" },
  @{ Agent = "Cursor";           Root = Join-Path $env:USERPROFILE ".cursor";   Parent = Join-Path $env:USERPROFILE ".cursor\skills" },
  @{ Agent = "OpenClaw";         Root = Join-Path $env:USERPROFILE ".openclaw"; Parent = Join-Path $env:USERPROFILE ".openclaw\skills" },
  @{ Agent = "Hermes";           Root = Join-Path $env:USERPROFILE ".hermes";   Parent = Join-Path $env:USERPROFILE ".hermes\skills" },
  @{ Agent = "LM Studio";        Root = Join-Path $env:USERPROFILE ".lmstudio"; Parent = Join-Path $env:USERPROFILE ".lmstudio\skills" },
  @{ Agent = "Claw";             Root = Join-Path $env:USERPROFILE ".claw";     Parent = Join-Path $env:USERPROFILE ".claw\skills" },
  @{ Agent = "QwenPaw";          Root = Join-Path $env:USERPROFILE ".qwenpaw";  Parent = Join-Path $env:USERPROFILE ".qwenpaw\skill_pool" }
)

$results = @()
foreach ($t in $targets) {
  $root = $t.Root
  $parent = $t.Parent
  $dest = Join-Path $parent "bat-tu-manh-phai"

  if (-not (Test-Path $root)) {
    $results += [PSCustomObject]@{
      Agent  = $t.Agent
      Status = "SKIPPED_NOT_INSTALLED"
      SKILL  = $false
      CLI    = $false
      Path   = $dest
    }
    continue
  }

  if (-not (Test-Path $parent)) {
    New-Item -ItemType Directory -Path $parent -Force | Out-Null
  }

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
    Agent  = $t.Agent
    Status = $status
    SKILL  = $skillOk
    CLI    = $cliOk
    Path   = $dest
  }
}

$results | Format-Table -AutoSize
