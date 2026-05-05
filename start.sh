#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FRONTEND_DIR="$ROOT_DIR/frontend"
PORT="${PORT:-5173}"
API_PORT="${API_PORT:-3001}"
APP_PORT="${APP_PORT:-3000}"
TSX_BIN="$FRONTEND_DIR/node_modules/.bin/tsx"
API_PID=""
FRONTEND_PID=""
APP_PID=""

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

cleanup_dev() {
  trap - EXIT INT TERM

  if [ -n "$FRONTEND_PID" ]; then
    kill "$FRONTEND_PID" 2>/dev/null || true
  fi
  if [ -n "$API_PID" ]; then
    kill "$API_PID" 2>/dev/null || true
  fi

  wait "$FRONTEND_PID" "$API_PID" 2>/dev/null || true
  kill_port "$PORT" "Frontend"
  kill_port "$API_PORT" "API"
}

cleanup_prod() {
  trap - EXIT INT TERM

  if [ -n "$APP_PID" ]; then
    kill "$APP_PID" 2>/dev/null || true
  fi

  wait "$APP_PID" 2>/dev/null || true
  kill_port "$APP_PORT" "App"
}

cd "$FRONTEND_DIR"

if [ ! -d node_modules ]; then
  npm install
fi

if [ "${1:-}" = "--prod" ]; then
  npm run build
  cd "$ROOT_DIR"
  kill_port "$APP_PORT" "App"
  trap cleanup_prod EXIT INT TERM
  PORT="$APP_PORT" "$TSX_BIN" server/index.ts &
  APP_PID=$!
  wait "$APP_PID"
else
  cd "$ROOT_DIR"
  kill_port "$API_PORT" "API"
  kill_port "$PORT" "Frontend"
  API_PORT="$API_PORT" "$TSX_BIN" server/index.ts --api-only &
  API_PID=$!
  trap cleanup_dev EXIT INT TERM
  cd "$FRONTEND_DIR"
  npm run dev -- --host 0.0.0.0 --port "$PORT" --strictPort &
  FRONTEND_PID=$!
  wait "$FRONTEND_PID"
fi
