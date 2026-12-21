#!/usr/bin/env node
/**
 * Headless balance batch for Halo TCG.
 * Usage: node tools/run_balance_batch.mjs [--games 40] [--seed 42] [--out /tmp/balance.json]
 *
 * NOTE: Proposed UNSC/Covenant stat patches are REPORTED ONLY (not applied to index.html).
 * Flood/Sentinel follow Abraham's locked v1.4 archive — do not A/B-nerf those here.
 */
import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const data = require("./halo_card_snapshot.js");
const engine = require("./halo_sim_engine.js");

const args = process.argv.slice(2);
function arg(name, def) {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : def;
}

const games = Number(arg("--games", "40"));
const seed = Number(arg("--seed", "42"));
const deckSize = Number(arg("--deckSize", "60"));
const outPath = arg("--out", path.join(__dirname, "balance_results.json"));

/** Reported-only proposals — Honor Guard 2550 & Spec Ops 2100 stay as Abraham set them. */
const REPORTED_ONLY_PATCHES = [
  { id: "cov_honorguard", atk: 2550, proposedAtk: 2450, applied: false, reason: "Prior proposal: 1-tribute band 2100-2450 — KEEP 2550 per Abraham" },
  { id: "cov_elite_specops", atk: 2100, proposedAtk: 1900, applied: false, reason: "Prior proposal: Lv4 cap snap — KEEP 2100 per Abraham" },
  { id: "cov_scarab", atk: 3000, proposedAtk: 2800, applied: false, reason: "Prior proposal: boss ceiling — KEEP unchanged per Abraham" },
  { id: "cov_scarab_token", atk: 3000, proposedAtk: 2600, applied: false, reason: "Prior proposal — KEEP unchanged" },
  { id: "cov_red_elite", atk: 1950, proposedAtk: 1900, applied: false, reason: "Prior Lv4 1900-cap proposal — report only" },
  { id: "cov_elite_marshal", atk: 2500, proposedAtk: 2450, applied: false, reason: "2G: 1-tribute band 2100-2450 — KEEP 2500 (Lv6 Elite Field Marshal sits just above Honor Guard as the rank-archetype boss payoff)" },
];

/** Optional A/B toggles within archive rules (not applied unless --ab). */
const ARCHIVE_AB_TOGGLES = [
  { id: "sen_index", note: "rules", applied: false, reason: "Index +4 restored for 9–12 fire window; AI plays as soon as Array is up" },
  { id: "sen_maw", note: "rules", applied: true, reason: "APPLIED: Maw advance +1 (was +2); AI plays as soon as Array is up" },
  { id: "fld_carrier", note: "tokens", applied: false, reason: "If Flood swarm overperforms: Carrier SS 1 token instead of 2" },
  { id: "sen_spark", note: "protection", applied: true, reason: "APPLIED: Accel Safeguard x1; Hardlight→Enforcer; trap cap 1; Spark prefers Index search when Array up; 3rd Array restored to accel" },
  { id: "first_player_t1_draw", note: "rules", applied: true, reason: "APPLIED v1.5-2A6: first player draws 1 on turn 1; BP still blocked on turn 1" },
  { id: "unsc_anti_array", note: "effects", applied: true, reason: "APPLIED: Kat→Continuous; EMP→Continuous; Laser on-equip Continuous; Boom hits Forerunner DEF≤2000; EMP in UNSC Armory pack" },
];

function openingReport() {
  const rows = [];
  for (const fac of Object.keys(data.FACTION_CORES)) {
    for (const trio of engine.packPicks(data, fac, deckSize)) {
      const deck = engine.assembleDeck(data.FACTION_CORES, data.FACTION_PACKS, fac, trio, data, deckSize).main;
      const first = engine.analyzeOpening(data.CARD_DB, deck, 5);
      const second = engine.analyzeOpening(data.CARD_DB, deck, 6);
      // By T3 approximate: hand 5+2 draws going 1st = 7 cards seen; going 2nd = 8
      const t3first = engine.analyzeOpening(data.CARD_DB, deck, 7);
      const t3second = engine.analyzeOpening(data.CARD_DB, deck, 8);
      rows.push({ faction: fac, packs: trio, first, second, t3first, t3second });
    }
  }
  return rows;
}

console.log(`Running baseline (${games}/matchup, deckSize=${deckSize})…`);
const baseline = engine.runBatch(data, {
  gamesPerMatchup: games,
  seed,
  deckSize,
  patchesOn: false,
  patches: [],
  recordLogs: 20
});

const guard = engine.guardrailAudit(data.CARD_DB, data.FACTION_CORES, data.FACTION_PACKS);
const openings = openingReport();

const openSum = {};
for (const row of openings) {
  const fac = row.faction;
  if (!openSum[fac]) openSum[fac] = { n: 0, brick1: 0, brick2: 0, arrayAccess1: 0, arrayAccess2: 0, arrayAccessT3_1: 0, arrayAccessT3_2: 0, arrayOnly1: 0, arrayOnly2: 0 };
  const s = openSum[fac];
  s.n++;
  s.brick1 += row.first.brickRate;
  s.brick2 += row.second.brickRate;
  s.arrayAccess1 += row.first.arrayAccessOdds || 0;
  s.arrayAccess2 += row.second.arrayAccessOdds || 0;
  s.arrayAccessT3_1 += row.t3first.arrayAccessOdds || 0;
  s.arrayAccessT3_2 += row.t3second.arrayAccessOdds || 0;
  s.arrayOnly1 += row.first.arrayInHandOdds || 0;
  s.arrayOnly2 += row.second.arrayInHandOdds || 0;
}
for (const fac of Object.keys(openSum)) {
  const s = openSum[fac];
  const n = s.n || 1;
  for (const k of Object.keys(s)) if (k !== "n") s[k] = s[k] / n;
}

const v13eTargets = {
  arrayAccessFirst: 0.427,
  arrayAccessSecond: 0.493,
  arrayAccessT3First: 0.552,
  arrayAccessT3Second: 0.607,
  firingWindow: "turns 7-9 (~51% parity)"
};

const out = {
  meta: {
    gamesPerMatchup: games,
    seed,
    deckSize,
    badge: data.badgeHint,
    note: "v1.5-2G: Pass 2G Tactics & Rank Up mirrored in engine — RANK UP (Spartan-IV Recruit / Red-Elite-Ultra-Zealot), Headhunter face-down pop, Field Marshal random discard, Overshield doubling (defense only), Luminary attack lock + 3-Standby timer, Breach Charge (face-down allowed), Field Commission, Snowbound, The Pit, High Ground position lock, Sangheili Bodyguard redirect, 2 new packs per UNSC/Covenant, sen_fortress seats Luminary. On top of 2F/2E2: Forge Mode, Carter aura +200, one-shot guards, Elite Ranger EVASION, Jiralhanae Rage, Objective: Survive, Church Spell, Frag/Suicide/Needler/Pink Mist thresholds, Biomass ignition once per Duel, Covenant/Flood stat tuning. Sim simplifications: random discards pop the last card in hand; AI plays Luminary only in main phase vs a non-empty opponent board.",
    v13eTargets
  },
  guardrails: guard,
  openingSummary: openSum,
  openingsSample: openings.filter(r => r.faction === "Sentinel").slice(0, 5),
  baseline,
  reportedOnlyPatches: REPORTED_ONLY_PATCHES,
  archiveABToggles: ARCHIVE_AB_TOGGLES
};

fs.writeFileSync(outPath, JSON.stringify(out, null, 2));
console.log("Wrote", outPath);

// Console matrix
const factions = ["UNSC", "Covenant", "Flood", "Sentinel"];
console.log("\n=== Win-rate matrix (row vs col, row win%) ===");
console.log("        " + factions.map(f => f.slice(0, 7).padStart(8)).join(""));
for (const a of factions) {
  let line = a.slice(0, 7).padEnd(8);
  for (const b of factions) {
    const cell = baseline.winMatrix?.[a]?.[b];
    const wr = cell ? (100 * cell.winRate).toFixed(1) : "  —  ";
    line += String(wr).padStart(8);
  }
  console.log(line);
}
console.log("\nArray alt-win rate:", baseline.arrayAltWinRate, "avgTurn:", baseline.arrayAvgTurn, "earliest:", baseline.arrayEarliestFire);
console.log("First-player WR:", baseline.firstPlayerWR);
console.log("Deck-out rate:", baseline.deckOutRate, "stalemate:", baseline.stalemateDrawRate);
console.log("RvB impact:", JSON.stringify(baseline.rvbImpact));
console.log("Sentinel win breakdown:", JSON.stringify(baseline.sentinelWinBreakdown));
console.log("Sentinel opening arrayAccess 1st/2nd:", openSum.Sentinel?.arrayAccess1?.toFixed(3), openSum.Sentinel?.arrayAccess2?.toFixed(3));
console.log("Sentinel T3 arrayAccess 1st/2nd:", openSum.Sentinel?.arrayAccessT3_1?.toFixed(3), openSum.Sentinel?.arrayAccessT3_2?.toFixed(3));
console.log("v1.3e targets 1st/2nd:", v13eTargets.arrayAccessFirst, v13eTargets.arrayAccessSecond, "T3:", v13eTargets.arrayAccessT3First, v13eTargets.arrayAccessT3Second);
if (baseline.arrayPlanSamples?.length) {
  console.log("\nArray plan sample chains:");
  for (const s of baseline.arrayPlanSamples.slice(0, 4)) {
    console.log(`  ${s.pl} vs ${s.ai} W=${s.winner}/${s.reason} T${s.turns}:`, (s.plan || []).slice(0, 12).join(" | "));
  }
}
