#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FRONTEND_DIR="$ROOT_DIR/frontend"
PORT="${PORT:-5173}"
APP_PORT="${APP_PORT:-$PORT}"
APP_PID=""
ACTIVE_PORT=""

kill_port() {
  local port="$1"
  local label="$2"
  local pids

  pids="$(lsof -tiTCP:"$port" -sTCP:LISTEN 2>/dev/null || true)"
  if [ -z "$pids" ]; then
    return
  fi

  echo "$label port $port is already in use by PID(s): ${pids//$'\n'/ }. Stopping them..."
  kill $pids 2>/dev/null || true

  for _ in {1..20}; do
    if ! lsof -tiTCP:"$port" -sTCP:LISTEN >/dev/null 2>&1; then
      return
    fi
    sleep 0.25
  done

  pids="$(lsof -tiTCP:"$port" -sTCP:LISTEN 2>/dev/null || true)"
  if [ -n "$pids" ]; then
    echo "$label port $port is still busy. Force stopping PID(s): ${pids//$'\n'/ }..."
    kill -9 $pids 2>/dev/null || true
  fi
}

cleanup() {
  trap - EXIT INT TERM

  if [ -n "$APP_PID" ]; then
    kill "$APP_PID" 2>/dev/null || true
  fi

  wait "$APP_PID" 2>/dev/null || true
  if [ -n "$ACTIVE_PORT" ]; then
    kill_port "$ACTIVE_PORT" "App"
  fi
}

cd "$FRONTEND_DIR"

if [ ! -d node_modules ]; then
  npm install
fi

if [ "${1:-}" = "--prod" ]; then
  npm run build
  ACTIVE_PORT="$APP_PORT"
  kill_port "$APP_PORT" "App"
  trap cleanup EXIT INT TERM
  HOSTNAME=0.0.0.0 PORT="$APP_PORT" npm run start &
  APP_PID=$!
  wait "$APP_PID"
else
  ACTIVE_PORT="$PORT"
  kill_port "$PORT" "App"
  trap cleanup EXIT INT TERM
  npm run dev -- --hostname 0.0.0.0 --port "$PORT" &
  APP_PID=$!
  wait "$APP_PID"
fi
