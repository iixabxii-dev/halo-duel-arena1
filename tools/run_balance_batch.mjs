#!/usr/bin/env node
/**
 * Headless balance batch for Halo TCG.
 * Usage: node tools/run_balance_batch.mjs [--games 40] [--seed 42] [--out /tmp/balance.json]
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
const outPath = arg("--out", path.join(__dirname, "balance_results.json"));

const PROPOSED_PATCHES = [
  { id: "fld_gravemind", atk: 2800, def: 2600, reason: "Boss above 2800 ace ceiling (was 3200/2800)" },
  { id: "cov_scarab", atk: 2800, def: 2500, reason: "Boss ATK to Chief/Arbiter ceiling (was 3000)" },
  { id: "cov_scarab_token", atk: 2600, def: 2000, reason: "Two Scarabs token shared 3000 ATK ceiling breach + extreme impact delta" },
  { id: "cov_red_elite", atk: 1900, reason: "Lv4 drawback-free ATK >1900 (was 1950)" },
  { id: "cov_elite_specops", atk: 1900, reason: "Lv4 2100 with Dual-Wield+Camo — treat keywords as the drawback, snap ATK to cap" },
  { id: "cov_honorguard", atk: 2450, reason: "1-tribute band 2100-2450 (was 2550)" },
  { id: "fld_carrier", atk: 1200, def: 1500, reason: "Carrier token engine over-indexed in Flood matchups" },
  { id: "fld_juggernaut", atk: 2550, reason: "Flood boss curve soft trim (was 2700)" },
  { id: "sen_aggressor", atk: 1450, def: 1100, reason: "Sentinel monster density/atk too low in sims (faction WR collapse)" },
  { id: "sen_protector", atk: 1800, def: 1800, reason: "Buff Sentinel midcurve toward parity" },
  { id: "sen_major", atk: 2100, def: 1800, reason: "Buff Sentinel 1-tribute into band" },
  { id: "sen_enforcer", atk: 2350, def: 2400, reason: "Slight trim vs Flood bonus while keeping identity (was 2400/2500)" },
  { id: "sen_spark", atk: 2700, def: 2300, reason: "Slight Sentinel ace buff (still ≤2800)" },
  { id: "sen_array", note: "rules", reason: "Propose: Array counters advance at controller's Standby (alt-win currently ~0% before LP races)" },
  { id: "sen_pack_density", note: "packs", reason: "Propose: swap 2 Neutral skull seats in sen_chaos / sen_protocol_pack for Aggressor/Watcher to cut 38% brick rate" },
  { id: "cov_elite_specops_note", note: "guardrail", reason: "Lv4 2100 — keywords Dual-Wield/Camo; snap to 1900 or add explicit drawback text" }
];

function openingReport() {
  const rows = [];
  for (const fac of Object.keys(data.FACTION_CORES)) {
    for (const trio of engine.packTrios(data.FACTION_PACKS, fac)) {
      const deck = engine.assemble60(data.FACTION_CORES, data.FACTION_PACKS, fac, trio).main;
      const first = engine.analyzeOpening(data.CARD_DB, deck, 5);
      const second = engine.analyzeOpening(data.CARD_DB, deck, 6);
      rows.push({ faction: fac, packs: trio, first, second });
    }
  }
  return rows;
}

console.log("Running baseline…");
const baseline = engine.runBatch(data, {
  gamesPerMatchup: games,
  seed,
  patchesOn: false,
  patches: [],
  recordLogs: 30
});

console.log("Running patched A/B…");
const patched = engine.runBatch(data, {
  gamesPerMatchup: games,
  seed: seed + 10000,
  patchesOn: true,
  patches: PROPOSED_PATCHES.filter(p => p.atk != null || p.def != null || p.extraAtk),
  recordLogs: 10
});

const guard = engine.guardrailAudit(data.CARD_DB, data.FACTION_CORES, data.FACTION_PACKS);
const openings = openingReport();

// summarize openings
const openSum = {};
for (const fac of Object.keys(data.FACTION_CORES)) {
  const subset = openings.filter(o => o.faction === fac);
  openSum[fac] = {
    avgBrickFirst: avg(subset.map(o => o.first.brickRate)),
    avgStarterFirst: avg(subset.map(o => o.first.turn1StarterOdds)),
    avgEquipFloodFirst: avg(subset.map(o => o.first.equipFloodRisk)),
    avgMonsterShare: avg(subset.map(o => o.first.monsterShare)),
    avgSpellShare: avg(subset.map(o => o.first.spellShare)),
    avgTrapShare: avg(subset.map(o => o.first.trapShare))
  };
}

function avg(a) { return a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0; }

function matrixTable(m) {
  const facs = Object.keys(m);
  const lines = [];
  for (const pf of facs) {
    for (const af of facs) {
      const c = m[pf][af];
      lines.push({ pl: pf, ai: af, winRate: +c.winRate.toFixed(4), avgTurns: +c.avgTurns.toFixed(2), games: c.games, inBand: c.winRate >= 0.46 && c.winRate <= 0.54 });
    }
  }
  return lines;
}

const report = {
  meta: {
    badge: data.badgeHint,
    gamesPerMatchup: games,
    seed,
    totalBaseline: baseline.totalGames,
    totalPatched: patched.totalGames,
    caveat: "Sim AI is a sync Normal-tier approximation of index.html runAITurn (summon/equip/field/removal/battle/Array/Flood tokens). Full ignition/trap timing/BAIL OUT/camo stacks are simplified — use for relative balance, not absolute prediction."
  },
  baseline: {
    firstPlayerWR: baseline.firstPlayerWR,
    avgTurns: baseline.avgTurns,
    t1BrickRate: baseline.t1BrickRate,
    arrayAltWinRate: baseline.arrayAltWinRate,
    arrayAvgTurn: baseline.arrayAvgTurn,
    floodStats: baseline.floodStats,
    matrix: matrixTable(baseline.winMatrix),
    impactTop: baseline.impactTop.slice(0, 15),
    impactBottom: baseline.impactBottom.slice(0, 15)
  },
  patched: {
    firstPlayerWR: patched.firstPlayerWR,
    avgTurns: patched.avgTurns,
    t1BrickRate: patched.t1BrickRate,
    arrayAltWinRate: patched.arrayAltWinRate,
    matrix: matrixTable(patched.winMatrix),
    impactTop: patched.impactTop.slice(0, 10)
  },
  openings: openSum,
  guardrails: {
    hard: guard.issues.filter(i => !String(i.rule).includes("soft") && i.rule !== "type_ratio_monsters" && i.rule !== "type_ratio_spells" && i.rule !== "type_ratio_traps"),
    ratios: guard.issues.filter(i => String(i.rule).startsWith("type_ratio")).slice(0, 40),
    soft: guard.issues.filter(i => String(i.rule).includes("soft") || i.rule === "possible_loop")
  },
  proposedPatches: PROPOSED_PATCHES,
  sampleLogs: baseline.logs.slice(0, 5)
};

fs.writeFileSync(outPath, JSON.stringify(report, null, 2));
console.log("Wrote", outPath);
console.log("Baseline firstWR", baseline.firstPlayerWR.toFixed(3), "avgTurns", baseline.avgTurns.toFixed(2));
console.log("Patched  firstWR", patched.firstPlayerWR.toFixed(3), "avgTurns", patched.avgTurns.toFixed(2));
const bandBase = report.baseline.matrix.filter(r => r.inBand).length;
const bandPatch = report.patched.matrix.filter(r => r.inBand).length;
console.log("Matchups in 46-54 band: baseline", bandBase, "/16 patched", bandPatch, "/16");
