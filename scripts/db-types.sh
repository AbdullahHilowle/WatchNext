#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
target=src/lib/database.types.ts

case "${1:-}" in
  ''|--check) ;;
  *) echo 'Usage: npm run db:types [-- --check]' >&2; exit 2 ;;
esac

tmp=$(mktemp "${target}.XXXXXX")
trap 'rm -f "$tmp" "$tmp.formatted"' EXIT
trap 'exit 1' HUP INT TERM

# Supabase CLI 3.7.0 defaults to local; never supply --remote.
SUPABASE_TELEMETRY_DISABLED=1 SUPABASE_NO_UPDATE_NOTIFIER=1 \
  supabase gen types --lang typescript --schema public > "$tmp"
test -s "$tmp"
./node_modules/.bin/prettier --parser typescript "$tmp" > "$tmp.formatted"

if [ "${1:-}" = --check ]; then
  cmp "$tmp.formatted" "$target"
  echo 'Database types match.'
else
  mv "$tmp.formatted" "$target"
  echo "Generated $target"
fi
