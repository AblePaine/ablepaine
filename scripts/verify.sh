#!/usr/bin/env bash
# AblePaine site verification gate: typecheck, tests, build, source line cap.
set -euo pipefail
cd "$(dirname "$0")/.."
export PATH="$HOME/.local/bin:$PATH"

echo "== astro check =="
npx astro check

echo "== vitest run =="
npm test

echo "== astro build =="
npm run build

echo "== src line audit (<= 350 lines per file) =="
fail=0
while IFS= read -r f; do
  n=$(wc -l < "$f")
  if [ "$n" -gt 350 ]; then
    echo "OVER LIMIT: $f ($n lines)"
    fail=1
  fi
done < <(find src -type f)
if [ "$fail" -eq 0 ]; then
  echo "all src files <= 350 lines"
fi
exit "$fail"
