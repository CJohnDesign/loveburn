#!/bin/sh
# Runs the YEA conformance kit against this app. Needs ~/dev/yea and .env.local (owner and app logins).
# Every data check runs in a transaction and rolls back.
#   sh scripts/conformance.sh
set -e
cd "$(dirname "$0")/.."
KIT="${YEA_DIR:-$HOME/dev/yea}/conformance"
YEA_ADMIN_URL="$(grep '^OWNER_DATABASE_URL=' .env.local | cut -d= -f2-)" \
YEA_APP_URL="$(grep '^DATABASE_URL=' .env.local | cut -d= -f2-)" \
  node "$KIT/check.mjs" --config "$PWD/yea.conformance.json" --app "$PWD"
