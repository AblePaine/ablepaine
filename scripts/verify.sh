#!/usr/bin/env bash
# AblePaine verify — web-ts stack. Stamped from ~/projects/_templates/verify-web-ts.sh (WORKFLOW v2.2 §5),
# adapted to this repo's standing gate: astro check + tests + build + hard 350-line cap across src/.
# WARNING ONLY (non-blocking): hardcoded localhost/127.0.0.1 in src/ (tests/comments excluded).
set -u
cd "$(dirname "$0")/.." || exit 1
export PATH="$HOME/.local/bin:$PATH"
FAIL=0
note() { echo "[verify] $*"; }
fail() { echo "[verify] FAIL: $*"; FAIL=1; }

note "npx astro check"
npx astro check || fail "astro check"

note "npm test"
CI=true npm test || fail "npm test"

note "npm run build"
npm run build || fail "npm run build"

# --- 350-line cap across src/ (hard fail; >300 watch) ---
note "line cap check (src/ <=350 hard fail, >300 watch)"
MAX=0; MAXF=""
while IFS= read -r f; do
  n=$(wc -l < "$f")
  if [ "$n" -gt "$MAX" ]; then MAX=$n; MAXF=$f; fi
  if [ "$n" -gt 350 ]; then fail "line cap: $f has $n lines (>350)";
  elif [ "$n" -gt 300 ]; then note "watch: $f at $n lines"; fi
done < <(find src -type f)
note "max source file: $MAX lines ($MAXF)"

# --- localhost / 127.0.0.1 grep on src/ (EYEBALL WARNING, never blocks) ---
note "localhost scan on src/ (warning only)"
grep -rnE "localhost|127\.0\.0\.1" src/ 2>/dev/null \
  | grep -vE "__tests__|\.test\.|\.spec\." \
  | grep -vE ":[0-9]+:[[:space:]]*(//|#|\*|<!--)" \
  | sed "s/^/[verify] WARN localhost: /" || true

if [ "$FAIL" -ne 0 ]; then note "RESULT: FAIL"; exit 1; fi
note "RESULT: PASS"
