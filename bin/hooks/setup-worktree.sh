#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."
pnpm install --frozen-lockfile
DATABASE_URL=postgresql://ci:ci@localhost:5432/ci node_modules/.bin/prisma generate
bin/hooks/install.sh
