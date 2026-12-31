#!/usr/bin/env bash
# Builds and starts the site on this server. Safe to run again after every change.
set -euo pipefail
cd "$(dirname "$0")/.."
PORT="${PORT:-8087}"

command -v docker >/dev/null || { echo "Docker is missing. Install it first: https://docs.docker.com/engine/install/"; exit 1; }
[ -f .env ] || { cp .env.example .env; echo "Created .env. Fill in the two Supabase values to show the lunch menu."; }

PORT="$PORT" docker compose up -d --build
for _ in $(seq 1 30); do
  if curl -fsS "http://127.0.0.1:$PORT/healthz" >/dev/null 2>&1; then
    echo "Running at http://127.0.0.1:$PORT"
    echo "Next: point your web server at it. Example: deploy/nginx.conf"
    exit 0
  fi
  sleep 1
done
echo "It did not answer. Last log lines:"; docker compose logs --tail 40; exit 1
