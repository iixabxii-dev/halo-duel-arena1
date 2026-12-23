# Halo TCG balance tools

Standalone balance lab for the current 4-faction build. **Does not modify** playable `index.html` card stats until patches are approved.

## Files

| File | Role |
|------|------|
| `halo_simulator.html` | Browser UI — win-rate matrix, telemetry, hypergeometric math, guardrails, A/B patch toggles, match logs |
| `halo_sim_engine.js` | Sync AI-vs-AI engine (Normal-tier approximation of `runAITurn`) |
| `halo_card_snapshot.js` | Extracted `CARD_DB` / cores / packs from `index.html` |
| `extract_for_sim.mjs` | Regen snapshot after card DB changes |
| `cards_page_template.html` | Source template for the iPhone card browser (`cards.html`) |
| `build_cards_page.mjs` | Builds `cards.html` from the card data in `index.html` + the template |
| `run_balance_batch.mjs` | Headless Node batch → `balance_results.json` |
| `sim_selftest.mjs` | Re-runnable engine rule checks (`node tools/sim_selftest.mjs`, 86 checks) for the 2E1/2E2/2F/2G modeling (snapshot badge now `v1.5-2K`; 2H/2I/2J/2K add no card or sim-rule changes) |
| `balance_results.json` | Last headless run (committed for PR evidence) |
| `balance_results_tuned.json` | Latest **v1.5-2G** 60-card matrix (1000 games/matchup, seed 42) — engine/snapshot synced for 2E1/2E2/2F/2G. Passes 2H, 2I, 2J and 2K change no cards or rules, so these 2G numbers still apply (the snapshot badge is now `v1.5-2K`) |

## Quick start

```bash
node tools/extract_for_sim.mjs
node tools/run_balance_batch.mjs --games 80 --seed 7 --out tools/balance_results.json
```

Open `tools/halo_simulator.html` via a static server (or raw.githack on the branch).

## Card browser build

`cards.html` (repo root) is the phone-first card viewer for all 233 cards. It reads `CARD_DB`, `ASSETS.emblems`, `KEYWORD_RULES` and the rarity sets from `index.html`. Rebuild it after any card change:

```bash
node tools/build_cards_page.mjs
```

## Caveat

The sim AI mirrors summon / field / equip / a subset of spells / battle / Halo Array counters / Flood Carrier tokens / 2G rules (RANK UP, Headhunter pop, Field Marshal discard, Overshield, Snowbound, The Pit, High Ground, Bodyguard redirect, Luminary attack lock + 3-Standby timer, Breach Charge, Field Commission). It is **not** a line-perfect port of every ignition, trap timing, BAIL OUT, or Active Camo interaction; 2G simplifications: random discards remove the last card in hand, the AI only plays Luminary in its main phase when the opponent has monsters, and the revealed-face-down UI is not modeled. Use for relative matchup pressure and patch A/B, then confirm in the real arena.
