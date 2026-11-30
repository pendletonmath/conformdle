#!/bin/sh
# Headless checks for the puzzle generator and verifier (Node 18+): run from repo root.
set -e
cd "$(dirname "$0")"
node robustness.js
node new_builders_test.js
node check_legacy.js | tail -1
node sim.js | tail -4
