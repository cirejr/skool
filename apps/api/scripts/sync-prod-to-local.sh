#!/usr/bin/env bash
# One-way snapshot sync: production (Neon) -> local `skool-db` Docker container.
# This is NOT ongoing replication: run it again whenever you want a fresh copy.
#
# Credentials (never commit these):
#   - Prod: put the Neon connection string in apps/api/.env.prod as
#       DATABASE_URL=postgresql://user:password@ep-....aws.neon.tech/neondb?sslmode=require
#     (gitignored via .env*), or export PROD_DATABASE_URL in your shell.
#     Prefer the DIRECT (non-pooler) Neon endpoint for pg_dump.
#   - Local: read from the running `skool-db` container (POSTGRES_PASSWORD),
#     or export LOCAL_PGPASSWORD. Override target with LOCAL_PGHOST/PORT/USER/DB.
#
# Safety: the current local DB is dumped to a timestamped backup file first.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
API_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
BACKUP_DIR="${BACKUP_DIR:-$API_DIR/.backups}"
STAMP="$(date +%Y%m%d-%H%M%S)"
mkdir -p "$BACKUP_DIR"

# --- Prod connection string -------------------------------------------------
PROD_URL="${PROD_DATABASE_URL:-}"
if [ -z "$PROD_URL" ] && [ -f "$API_DIR/.env.prod" ]; then
  PROD_URL="$(sed -n 's/^DATABASE_URL=//p' "$API_DIR/.env.prod" | head -1)"
fi
if [ -z "$PROD_URL" ]; then
  echo "ERROR: no production DATABASE_URL found." >&2
  echo "Set PROD_DATABASE_URL in your shell, or create $API_DIR/.env.prod with:" >&2
  echo "  DATABASE_URL=postgresql://...@ep-....aws.neon.tech/neondb?sslmode=require" >&2
  exit 1
fi
case "$PROD_URL" in
  *"-pooler"*)
    echo "WARNING: pooled Neon endpoint detected — pg_dump can be flaky over the" >&2
    echo "pooler; prefer the direct (non-pooler) connection string from Neon." >&2
    ;;
esac

# --- Local (skool-db container) ---------------------------------------------
LOCAL_HOST="${LOCAL_PGHOST:-localhost}"
LOCAL_PORT="${LOCAL_PGPORT:-5434}"
LOCAL_USER="${LOCAL_PGUSER:-postgres}"
LOCAL_DB="${LOCAL_PGDB:-postgres}"
if [ -z "${LOCAL_PGPASSWORD:-}" ]; then
  LOCAL_PGPASSWORD="$(docker inspect skool-db --format '{{range .Config.Env}}{{println .}}{{end}}' \
    | sed -n 's/^POSTGRES_PASSWORD=//p')"
fi
if [ -z "$LOCAL_PGPASSWORD" ]; then
  echo "ERROR: local password not found (set LOCAL_PGPASSWORD or keep container skool-db running)." >&2
  exit 1
fi
export PGPASSWORD="$LOCAL_PGPASSWORD"

PROD_DUMP="$BACKUP_DIR/prod-$STAMP.dump"
LOCAL_BACKUP="$BACKUP_DIR/local-before-sync-$STAMP.dump"

echo "==> Backing up current local DB -> $LOCAL_BACKUP"
pg_dump -h "$LOCAL_HOST" -p "$LOCAL_PORT" -U "$LOCAL_USER" -d "$LOCAL_DB" \
  -Fc --no-owner --no-privileges -f "$LOCAL_BACKUP"

echo "==> Dumping production (Neon) -> $PROD_DUMP"
pg_dump "$PROD_URL" -Fc --no-owner --no-privileges -f "$PROD_DUMP"

echo "==> Restoring production snapshot into local DB (overwrites local data)"
RESTORE_LOG="$BACKUP_DIR/restore-$STAMP.log"
if ! pg_restore --clean --if-exists --no-owner --no-privileges \
      -h "$LOCAL_HOST" -p "$LOCAL_PORT" -U "$LOCAL_USER" -d "$LOCAL_DB" \
      "$PROD_DUMP" >"$RESTORE_LOG" 2>&1; then
  echo "WARNING: pg_restore exited non-zero; check $RESTORE_LOG" >&2
  grep -i "error" "$RESTORE_LOG" | head -20 >&2 || true
fi

echo "==> Row counts in local DB after sync:"
psql -h "$LOCAL_HOST" -p "$LOCAL_PORT" -U "$LOCAL_USER" -d "$LOCAL_DB" -Atc \
  "SELECT 'users='||(SELECT count(*) FROM users)
   ||' formations='||(SELECT count(*) FROM formations)
   ||' prospects='||(SELECT count(*) FROM prospects)
   ||' registrations='||(SELECT count(*) FROM registrations)"

echo "Done. Local backup kept at $LOCAL_BACKUP"
echo "Rollback: pg_restore --clean --if-exists --no-owner --no-privileges \\"
echo "  -h $LOCAL_HOST -p $LOCAL_PORT -U $LOCAL_USER -d $LOCAL_DB $LOCAL_BACKUP"
