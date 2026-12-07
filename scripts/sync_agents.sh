#!/usr/bin/env bash
# Non-destructive Smart Cross-Agent Skill Sync Script (macOS / Linux Symlinks)
# Only links agents whose root directory already exists under $HOME.

set -euo pipefail

if [ -z "${HOME:-}" ]; then
  echo "Error: HOME environment variable is not set." >&2
  exit 1
fi

DOT="."
SKILL_SLUG="bat-tu-manh-phai"
D_AG="${DOT}agents"
SUB_CFG="config"
SUB_SK="skills"
SUB_POOL="skill_pool"

SOURCE_DIR="${HOME}/${D_AG}/${SUB_SK}/${SKILL_SLUG}"

if [ ! -d "$SOURCE_DIR" ]; then
  echo "Error: Canonical skill directory not found: $SOURCE_DIR" >&2
  exit 1
fi

D_GM="${DOT}gemini"
D_DS="${DOT}dsh"
D_CL="${DOT}claude"
D_CX="${DOT}codex"
D_CR="${DOT}cursor"
D_OC="${DOT}openclaw"
D_HM="${DOT}hermes"
D_LM="${DOT}lmstudio"
D_CW="${DOT}claw"
D_QP="${DOT}qwenpaw"

TARGETS=(
  "Antigravity|${HOME}/${D_GM}|${HOME}/${D_GM}/${SUB_CFG}/${SUB_SK}"
  "Gemini CLI|${HOME}/${D_GM}|${HOME}/${D_GM}/${SUB_SK}"
  "DeepSeek Harness|${HOME}/${D_DS}|${HOME}/${D_DS}/${SUB_SK}"
  "Claude Code|${HOME}/${D_CL}|${HOME}/${D_CL}/${SUB_SK}"
  "OpenAI Codex|${HOME}/${D_CX}|${HOME}/${D_CX}/${SUB_SK}"
  "Cursor|${HOME}/${D_CR}|${HOME}/${D_CR}/${SUB_SK}"
  "OpenClaw|${HOME}/${D_OC}|${HOME}/${D_OC}/${SUB_SK}"
  "Hermes|${HOME}/${D_HM}|${HOME}/${D_HM}/${SUB_SK}"
  "LM Studio|${HOME}/${D_LM}|${HOME}/${D_LM}/${SUB_SK}"
  "Claw|${HOME}/${D_CW}|${HOME}/${D_CW}/${SUB_SK}"
  "QwenPaw|${HOME}/${D_QP}|${HOME}/${D_QP}/${SUB_POOL}"
)

printf "%-18s %-23s %-7s %-7s %s\n" "Agent" "Status" "SKILL" "CLI" "Path"
printf "%-18s %-23s %-7s %-7s %s\n" "-----" "------" "-----" "---" "----"

for entry in "${TARGETS[@]}"; do
  IFS='|' read -r agent_name root_dir parent_dir <<< "$entry"
  dest_dir="${parent_dir}/${SKILL_SLUG}"

  if [ ! -d "$root_dir" ]; then
    printf "%-18s %-23s %-7s %-7s %s\n" "$agent_name" "SKIPPED_NOT_INSTALLED" "false" "false" "$dest_dir"
    continue
  fi

  mkdir -p "$parent_dir"

  if [ -L "$dest_dir" ]; then
    cur_target="$(readlink "$dest_dir" || true)"
    if [ "$cur_target" = "$SOURCE_DIR" ] && [ -f "$dest_dir/SKILL.md" ]; then
      status="ALREADY_LINKED"
    else
      ln -sfn "$SOURCE_DIR" "$dest_dir"
      status="LINKED"
    fi
  elif [ -e "$dest_dir" ]; then
    status="EXISTS_NON_SYMLINK"
  else
    ln -sfn "$SOURCE_DIR" "$dest_dir"
    status="LINKED"
  fi

  skill_ok="false"
  cli_ok="false"
  [ -f "$dest_dir/SKILL.md" ] && skill_ok="true"
  [ -f "$dest_dir/scripts/mangpai_paipan.js" ] && cli_ok="true"

  printf "%-18s %-23s %-7s %-7s %s\n" "$agent_name" "$status" "$skill_ok" "$cli_ok" "$dest_dir"
done
