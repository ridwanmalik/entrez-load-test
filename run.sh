#!/usr/bin/env bash
# Usage:
#   ./run.sh                                          # all scenarios
#   ./run.sh --env SCENARIO=create-service-provider  # single scenario
#   ./run.sh --vus 20 --duration 60s                 # flat load, all endpoints

set -euo pipefail

ENV_FILE="${ENV_FILE:-.env}"

if [[ ! -f "$ENV_FILE" ]]; then
  echo "Error: $ENV_FILE not found. Copy .env.example to .env and fill in values." >&2
  exit 1
fi

# Load key=value pairs from .env, ignoring comments and blank lines
while IFS='=' read -r key value; do
  [[ "$key" =~ ^#.*$ || -z "$key" ]] && continue
  K6_ARGS+=(--env "${key}=${value}")
done < "$ENV_FILE"

k6 run "${K6_ARGS[@]}" "$@" main.js
