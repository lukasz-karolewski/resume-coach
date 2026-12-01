#!/bin/bash

# Update all project dependencies
set -e

WORKSPACE_ROOT="${WORKSPACE_ROOT:-$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)}"

cd "$WORKSPACE_ROOT"

(cd "$WORKSPACE_ROOT" && pnpm update) &
APP_PID=$!

echo "Waiting for updates to complete..."
wait $APP_PID && echo "✓ App dependencies updated"

echo "Migrating biome config..."
(cd "$WORKSPACE_ROOT" && npx biome migrate --write) && echo "✓ Biome migrated"
