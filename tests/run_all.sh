#!/bin/sh
# Headless checks for the puzzle generator and verifier (Node 18+, no dependencies).
set -e
cd "$(dirname "$0")"
node pars.js        # every par solution verifies; classic backlog covers every family
node robustness.js  # near misses (e.g. α = 0.3 vs 1/3) are rejected, valid alternatives accepted
node stability.js   # published dailies never change
node sim.js | tail -4
