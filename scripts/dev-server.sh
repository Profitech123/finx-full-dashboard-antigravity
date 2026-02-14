#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PID_FILE="$ROOT_DIR/.dev-server.pid"
LOG_FILE="$ROOT_DIR/.dev-server.log"
PORT="${PORT:-8888}"
HOST="${HOST:-0.0.0.0}"
STARTUP_TIMEOUT="${STARTUP_TIMEOUT:-30}"
NEXT_BIN="$ROOT_DIR/node_modules/next/dist/bin/next"
SCREEN_NAME="${DEV_SERVER_SCREEN_NAME:-finx_dev}"

usage() {
  cat <<EOF
Usage: $(basename "$0") <start|stop|restart|status|logs>
EOF
}

read_pid() {
  if [[ -f "$PID_FILE" ]]; then
    tr -dc '0-9' <"$PID_FILE" || true
  fi
}

is_pid_running() {
  local pid="${1:-}"
  [[ -n "$pid" ]] && kill -0 "$pid" 2>/dev/null
}

listener_pid() {
  lsof -tiTCP:"$PORT" -sTCP:LISTEN 2>/dev/null | head -n 1 || true
}

screen_exists() {
  screen -ls 2>/dev/null | grep -Eq "[[:space:]][0-9]+\\.${SCREEN_NAME}[[:space:]]"
}

wait_for_server() {
  local seconds=0
  while (( seconds < STARTUP_TIMEOUT )); do
    if curl -fsS "http://localhost:${PORT}/login" >/dev/null 2>&1; then
      return 0
    fi
    sleep 1
    ((seconds += 1))
  done
  return 1
}

start_server() {
  local pid
  pid="$(read_pid)"
  if is_pid_running "$pid"; then
    echo "Dev server already running (PID: $pid) on http://localhost:${PORT}"
    return 0
  fi

  if [[ -f "$PID_FILE" ]]; then
    rm -f "$PID_FILE"
  fi

  local port_pid
  port_pid="$(listener_pid)"
  if [[ -n "$port_pid" ]]; then
    echo "Port ${PORT} is already in use by PID ${port_pid}. Stop that process first."
    return 1
  fi

  if [[ ! -f "$NEXT_BIN" ]]; then
    echo "Next.js binary not found at $NEXT_BIN"
    echo "Run: pnpm install"
    return 1
  fi

  if screen_exists; then
    if wait_for_server; then
      local existing_pid
      existing_pid="$(listener_pid)"
      if [[ -n "$existing_pid" ]]; then
        echo "$existing_pid" >"$PID_FILE"
      fi
      echo "Dev server already running in screen session '${SCREEN_NAME}' on http://localhost:${PORT}"
      return 0
    fi
    screen -S "$SCREEN_NAME" -X quit >/dev/null 2>&1 || true
    sleep 1
  fi

  cd "$ROOT_DIR"
  local launch_cmd
  launch_cmd="cd \"$ROOT_DIR\" && exec node \"$NEXT_BIN\" dev -H \"$HOST\" -p \"$PORT\" >>\"$LOG_FILE\" 2>&1"
  screen -dmS "$SCREEN_NAME" bash -lc "$launch_cmd"

  if wait_for_server; then
    local running_pid
    running_pid="$(listener_pid)"

    if [[ -z "$running_pid" ]]; then
      echo "Dev server became reachable but no listener was found on port ${PORT}."
      echo "Last log lines:"
      tail -n 40 "$LOG_FILE" || true
      return 1
    fi

    echo "$running_pid" >"$PID_FILE"
    echo "Dev server started (PID: $running_pid, screen: $SCREEN_NAME) on http://localhost:${PORT}"
    return 0
  fi

  echo "Dev server failed to become ready within ${STARTUP_TIMEOUT}s."
  echo "Last log lines:"
  tail -n 40 "$LOG_FILE" || true
  return 1
}

stop_server() {
  local pid
  pid="$(read_pid)"
  local port_pid
  port_pid="$(listener_pid)"

  if ! is_pid_running "$pid" && [[ -z "$port_pid" ]] && ! screen_exists; then
    rm -f "$PID_FILE"
    echo "Dev server is not running."
    return 0
  fi

  if screen_exists; then
    screen -S "$SCREEN_NAME" -X quit >/dev/null 2>&1 || true
  fi

  if is_pid_running "$pid"; then
    kill "$pid" 2>/dev/null || true
  fi
  if [[ -n "$port_pid" ]] && [[ "$port_pid" != "$pid" ]]; then
    kill "$port_pid" 2>/dev/null || true
  fi

  local seconds=0
  while (( seconds < 10 )); do
    local now_pid
    now_pid="$(listener_pid)"
    if [[ -z "$now_pid" ]] && ! is_pid_running "$pid" && ! screen_exists; then
      break
    fi
    sleep 1
    ((seconds += 1))
  done

  port_pid="$(listener_pid)"
  if is_pid_running "$pid"; then
    kill -9 "$pid" 2>/dev/null || true
  fi
  if [[ -n "$port_pid" ]]; then
    kill -9 "$port_pid" 2>/dev/null || true
  fi

  rm -f "$PID_FILE"
  echo "Dev server stopped."
}

status_server() {
  local pid
  pid="$(read_pid)"
  local port_pid
  port_pid="$(listener_pid)"

  if screen_exists && [[ -n "$port_pid" ]]; then
    if [[ -n "$port_pid" ]]; then
      echo "$port_pid" >"$PID_FILE"
    fi
    echo "running (PID: $port_pid, screen: $SCREEN_NAME) on http://localhost:${PORT}"
    echo "log: $LOG_FILE"
    return 0
  fi

  if is_pid_running "$pid" && [[ -n "$port_pid" ]]; then
    echo "running (PID: $pid) on http://localhost:${PORT}"
    echo "log: $LOG_FILE"
    return 0
  fi

  if screen_exists; then
    echo "screen session '$SCREEN_NAME' exists but server is not listening on port ${PORT}."
    echo "Try: pnpm run dev:restart"
    return 0
  fi

  if [[ -n "$port_pid" ]]; then
    echo "not managed by PID file, but port ${PORT} is in use by PID ${port_pid}"
    return 0
  fi

  echo "stopped"
}

logs_server() {
  if [[ ! -f "$LOG_FILE" ]]; then
    echo "No log file found at $LOG_FILE"
    return 1
  fi
  tail -n 80 -f "$LOG_FILE"
}

main() {
  local cmd="${1:-}"
  case "$cmd" in
    start)
      start_server
      ;;
    stop)
      stop_server
      ;;
    restart)
      stop_server
      start_server
      ;;
    status)
      status_server
      ;;
    logs)
      logs_server
      ;;
    *)
      usage
      return 1
      ;;
  esac
}

main "$@"
