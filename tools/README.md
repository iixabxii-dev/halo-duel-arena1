# Halo TCG balance tools

Standalone balance lab for the current 4-faction build. **Does not modify** playable `index.html` card stats until patches are approved.

## Files

| File | Role |
|------|------|
| `halo_simulator.html` | Browser UI — win-rate matrix, telemetry, hypergeometric math, guardrails, A/B patch toggles, match logs |
| `halo_sim_engine.js` | Sync AI-vs-AI engine (Normal-tier approximation of `runAITurn`) |
| `halo_card_snapshot.js` | Extracted `CARD_DB` / cores / packs from `index.html` |
| `extract_for_sim.mjs` | Regen snapshot after card DB changes |
| `run_balance_batch.mjs` | Headless Node batch → `balance_results.json` |
| `balance_results.json` | Last headless run (committed for PR evidence) |

## Quick start

```bash
node tools/extract_for_sim.mjs
node tools/run_balance_batch.mjs --games 80 --seed 7 --out tools/balance_results.json
```

Open `tools/halo_simulator.html` via a static server (or raw.githack on the branch).

## Caveat

The sim AI mirrors summon / field / equip / a subset of spells / battle / Halo Array counters / Flood Carrier tokens. It is **not** a line-perfect port of every ignition, trap timing, BAIL OUT, or Active Camo interaction. Use for relative matchup pressure and patch A/B, then confirm in the real arena.
