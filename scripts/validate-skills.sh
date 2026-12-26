#!/usr/bin/env bash
set -euo pipefail

SKILLS_DIR=".agents/skills"
REQUIRED_SECTIONS=(
  "1. Activation"
  "2. Execution steps"
  "3. Project file references"
  "4. Do"
  "5. Don't"
  "6. Verification checklist"
  "7. Commands"
)

if [ ! -d "$SKILLS_DIR" ]; then
  echo "FAIL: Missing directory $SKILLS_DIR"
  exit 1
fi

errors=0
checked=0

for dir in "$SKILLS_DIR"/*/; do
  [ -d "$dir" ] || continue
  folder="$(basename "$dir")"
  file="${dir}SKILL.md"
  checked=$((checked + 1))

  if [ ! -f "$file" ]; then
    echo "FAIL [$folder]: Missing SKILL.md"
    errors=$((errors + 1))
    continue
  fi

  content="$(tr -d '\r' < "$file")"

  # Check line 1 starts with ---
  first_line="$(printf '%s\n' "$content" | sed -n '1p')"
  if [ "$first_line" != "---" ]; then
    echo "FAIL [$folder]: SKILL.md must start with '---' on line 1"
    errors=$((errors + 1))
    continue
  fi

  # Extract YAML frontmatter between line 1 --- and next ---
  closing_line="$(printf '%s\n' "$content" | awk 'NR>1 && $0=="---" {print NR; exit}')"
  if [ -z "$closing_line" ]; then
    echo "FAIL [$folder]: Unclosed YAML frontmatter block"
    errors=$((errors + 1))
    continue
  fi

  frontmatter="$(printf '%s\n' "$content" | sed -n "2,$((closing_line - 1))p")"

  # Validate name
  skill_name="$(printf '%s\n' "$frontmatter" | awk -F': *' '$1=="name" {print $2; exit}')"
  if [ -z "$skill_name" ]; then
    echo "FAIL [$folder]: Missing 'name' in frontmatter"
    errors=$((errors + 1))
  else
    if [ "$skill_name" != "$folder" ]; then
      echo "FAIL [$folder]: Frontmatter name '$skill_name' does not match folder '$folder'"
      errors=$((errors + 1))
    fi
    if ! printf '%s' "$skill_name" | grep -Eq '^[a-z0-9]+(-[a-z0-9]+)*$'; then
      echo "FAIL [$folder]: Invalid name format '$skill_name'"
      errors=$((errors + 1))
    fi
  fi

  # Extract description (supports single-line or folded >- / | block)
  description="$(printf '%s\n' "$frontmatter" | awk '
    /^description:/ {
      sub(/^description:[[:space:]]*/, "", $0)
      if ($0 == ">-" || $0 == ">" || $0 == "|" || $0 == "|-") {
        in_desc = 1
        next
      } else {
        print $0
        exit
      }
    }
    in_desc {
      if ($0 ~ /^[[:space:]]+/) {
        sub(/^[[:space:]]+/, "", $0)
        buf = (buf == "" ? $0 : buf " " $0)
      } else {
        in_desc = 0
      }
    }
    END {
      if (buf != "") print buf
    }
  ')"

  desc_len=${#description}
  if [ "$desc_len" -eq 0 ]; then
    echo "FAIL [$folder]: Missing 'description' in frontmatter"
    errors=$((errors + 1))
  elif [ "$desc_len" -ge 1024 ]; then
    echo "FAIL [$folder]: Description length ($desc_len) must be under 1024 characters"
    errors=$((errors + 1))
  fi

  # Check all 7 required sections exist in exact order
  prev_line=0
  section_ok=1
  for sec in "${REQUIRED_SECTIONS[@]}"; do
    sec_line="$(printf '%s\n' "$content" | awk -v target="## $sec" '$0==target {print NR; exit}')"
    if [ -z "$sec_line" ]; then
      echo "FAIL [$folder]: Missing section '## $sec'"
      errors=$((errors + 1))
      section_ok=0
    elif [ "$sec_line" -le "$prev_line" ]; then
      echo "FAIL [$folder]: Section '## $sec' is out of order (line $sec_line <= $prev_line)"
      errors=$((errors + 1))
      section_ok=0
    else
      prev_line="$sec_line"
    fi
  done

  if [ "$section_ok" -eq 1 ] && [ -n "$skill_name" ] && [ "$skill_name" = "$folder" ] && [ "$desc_len" -gt 0 ] && [ "$desc_len" -lt 1024 ]; then
    echo "PASS [$folder]: name='$skill_name', description=${desc_len} chars, 7/7 sections in order"
  fi
done

if [ "$checked" -eq 0 ]; then
  echo "FAIL: No skill folders found in $SKILLS_DIR"
  exit 1
fi

echo ""
echo "Validated $checked skill(s) with $errors error(s)."
if [ "$errors" -gt 0 ]; then
  exit 1
fi
