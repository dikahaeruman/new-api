#!/usr/bin/env bash
# Fails if new self-referential upstream brand strings appear outside the allowlist
# (useful after merging upstream QuantumNous/new-api into Torana).
set -euo pipefail

ALLOWLIST="${1:-.brand-check-allowlist}"
PATTERN='new ?api|new-api|newapi\.pro|calciumion'

# Collect current hits in user-facing surfaces (excluding i18n JSON, tests, lockfiles, and newapi: storage keys).
hits=$(git grep -n -i -E "$PATTERN" -- \
  web/src \
  web/index.html \
  electron \
  README*.md \
  ':!web/src/i18n/**' \
  ':!**/__tests__/**' \
  ':!electron/package-lock.json' \
  | grep -v -E 'newapi:' || true)

if [ -z "$hits" ]; then
  echo "brand-check: clean (0 hits)"
  exit 0
fi

# Strip line numbers so upstream line shifts don't cause false positives; match file:content.
normalized=$(printf '%s\n' "$hits" | sed -E 's/^([^:]+):[0-9]+:/\1:/')

if [ ! -f "$ALLOWLIST" ]; then
  echo "brand-check: missing allowlist file $ALLOWLIST" >&2
  exit 1
fi

unexpected=""
while IFS= read -r line; do
  [ -z "$line" ] && continue
  if ! grep -Fqx "$line" "$ALLOWLIST"; then
    unexpected="${unexpected}${line}"$'\n'
  fi
done <<< "$normalized"

if [ -n "$unexpected" ]; then
  echo "brand-check: unexpected upstream brand references found:" >&2
  printf '%s' "$unexpected" >&2
  echo "" >&2
  echo "Rebrand them for Torana, or add intentional upstream/AGPL references to $ALLOWLIST." >&2
  exit 1
fi

echo "brand-check: passed (all references are allowlisted)"
