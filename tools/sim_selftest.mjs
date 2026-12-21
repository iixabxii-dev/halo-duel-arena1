#!/usr/bin/env node
/* Halo TCG sim self-test — verifies tools/halo_sim_engine.js mirrors the v1.5-2E1/2E2/2F/2G rules (2H and 2I add no sim rule changes).
 * Usage: node tools/sim_selftest.mjs   (exit code 0 = all checks passed)
 * Dev tool only; does not touch index.html.
 */
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const data = require("./halo_card_snapshot.js");
const engine = require("./halo_sim_engine.js");
const I = engine._internals;
const db = data.CARD_DB;
let uid = 50000;
const mk = (id, owner = "player") => I.mkCard(db, id, owner, uid++);
const side = (over = {}) => Object.assign({ name: "player", faction: "UNSC", lp: 8000, deck: [], extra: [], hand: [], monsters: [null, null, null, null, null], st: [null, null, null, null, null], gy: [], banished: [], normalSummonUsed: true, faminePlayed: false }, over);
const mkState = (over = {}) => Object.assign({
  turn: 5, active: "player", phase: "MP1", gameOver: false, winner: null, winReason: null, field: null, fieldOwner: null, deckSize: 60,
  sheilaUsedThisDuel: false, noAttacksUntilEndPhaseOf: null, stalemateIdleTurns: 0, _activityThisTurn: false,
  biomassShortUsedSides: { player: false, ai: false }, objectiveSurvive: { player: -1, ai: -1 },
  telemetry: { played: {}, banished: 0, destroyed: 0, tokensSpawned: 0, infestations: 0, bossSummons: 0, tributes: 0, fusions: 0, t1Brick: { player: false, ai: false } },
  log: [], player: side({ name: "player" }), ai: side({ name: "ai", faction: "Covenant" })
}, over);
const results = [];
const check = (name, cond, extra = "") => { results.push({ name, ok: !!cond, extra }); if (!cond) console.log("FAIL:", name, extra); };
const put = (arr, idx, card) => { arr[idx] = card; return card; };
const contSpell = Object.values(db).find(d => d.cardType === "Spell" && d.subType === "Continuous" && !["sen_array", "fld_biomass"].includes(d.id)).id;

// 0) Snapshot reflects 2F stats / flags
check("snapshot badge 2J", data.badgeHint === "v1.5-2J", data.badgeHint);
check("cov_grunts 1100/900", db.cov_grunts.atk === 1100 && db.cov_grunts.def === 900);
check("cov_brute 2000/1300", db.cov_brute.atk === 2000 && db.cov_brute.def === 1300);
check("cov_rtas 2350/2100", db.cov_rtas.atk === 2350 && db.cov_rtas.def === 2100);
check("fld_human_combat 1700/1400", db.fld_human_combat.atk === 1700 && db.fld_human_combat.def === 1400);
check("fld_rocket 1700/1300", db.fld_rocket.atk === 1700 && db.fld_rocket.def === 1300);
check("ranger 1650/1300 + rangerEvade, no summon lock", db.cov_elite_ranger.atk === 1650 && db.cov_elite_ranger.def === 1300 && db.cov_elite_ranger.rangerEvade && !db.cov_elite_ranger.noAttackOnSummonTurn);
check("specops once-per-summon camo", db.cov_elite_specops.activeCamoOncePerSummon === true && !db.cov_brute_stalker.activeCamoOncePerSummon);
check("church is a Normal Spell", db.neu_rvb_church.cardType === "Spell" && db.neu_rvb_church.subType === "Normal");
check("forge mode max 1", db.neu_forge_mode.maxCopies === 1 && db.neu_forge_mode.cardType === "Spell");

// 1) Carter aura +200 (not +300), no self-buff
{
  const s = mkState();
  const carter = put(s.player.monsters, 0, mk("unsc_carter"));
  const six = put(s.player.monsters, 1, mk("unsc_noble_six"));
  const chief = put(s.player.monsters, 2, mk("unsc_chief"));
  check("Carter aura +200 on Spartans", I.effStats(s, db, six, "player", false, null).atk === 2550 && I.effStats(s, db, chief, "player", false, null).atk === 3000, JSON.stringify([I.effStats(s, db, six, "player", false, null).atk, I.effStats(s, db, chief, "player", false, null).atk]));
  check("Carter does not buff himself", I.effStats(s, db, carter, "player", false, null).atk === 2350);
}

// 1b) Flood Biomass Continuous: face-up Flood +200 ATK
{
  const s = mkState();
  const form = put(s.player.monsters, 0, mk("fld_human_combat"));
  check("Flood monster base 1700 without Biomass", I.effStats(s, db, form, "player", false, null).atk === 1700);
  const bio = put(s.player.st, 0, mk("fld_biomass")); bio.faceDown = false;
  check("Flood Biomass face-up gives +200 ATK", I.effStats(s, db, form, "player", false, null).atk === 1900);
  bio.faceDown = true;
  check("Face-down Biomass gives no ATK", I.effStats(s, db, form, "player", false, null).atk === 1700);
}

// 2) Forge Mode: monster from either GY -> field; Spell/Trap -> hand; empty GY = no play
{
  const s = mkState();
  put(s.player.hand, 0, mk("neu_forge_mode"));
  const brute = mk("cov_brute", "ai"); s.ai.gy.push(brute);
  s.ai.gy.push(mk("cov_pink_mist", "ai"));
  const ok = I.trySimpleSpell(s, db, "player", 0);
  check("Forge takes 2000 ATK monster from opp GY to field", ok && s.player.monsters[0] && s.player.monsters[0].id === "cov_brute" && !s.ai.gy.some(c => c.id === "cov_brute") && s.player.hand.length === 0);
  check("Forge played counter", s.telemetry.played.neu_forge_mode === 1);
  const s2 = mkState();
  s2.player.hand = [mk("neu_forge_mode"), mk("unsc_marines")];
  s2.player.gy.push(mk("cov_needler")); s2.ai.gy.push(mk("cov_pink_mist"));
  const ok2 = I.trySimpleSpell(s2, db, "player", 0);
  check("Forge with no monster picks non-Equip Spell to hand", ok2 && s2.player.hand.some(c => c.id === "cov_pink_mist") && s2.ai.gy.length === 0 && !s2.player.monsters[0]);
  const s3 = mkState();
  s3.player.hand = [mk("neu_forge_mode")];
  s3.player.gy.push(mk("cov_brute", "player"));
  s3.player.monsters = [mk("unsc_marines"), mk("unsc_marines"), mk("unsc_marines"), mk("unsc_marines"), mk("unsc_marines")];
  const ok3 = I.trySimpleSpell(s3, db, "player", 0);
  check("Forge with full zones + only monster = not played", !ok3 && s3.player.hand.length === 1 && s3.player.gy.some(c => c.id === "cov_brute"));
  const s4 = mkState();
  s4.player.hand = [mk("neu_forge_mode")];
  check("Forge with empty GYs = not played", !I.trySimpleSpell(s4, db, "player", 0) && s4.player.hand.length === 1);
}

// 2b) Respawn still own GY only
{
  const s = mkState();
  s.player.hand = [mk("neu_respawn")];
  s.player.gy.push(mk("cov_brute", "player")); s.ai.gy.push(mk("unsc_chief", "ai"));
  const ok = I.trySimpleSpell(s, db, "player", 0);
  check("Respawn takes own GY monster only", ok && s.player.monsters[0] && s.player.monsters[0].id === "cov_brute" && s.ai.gy.some(c => c.id === "unsc_chief"));
}

// 3) Church – Alpha Ghost: steal, no direct attack, can attack monsters, returns at End Phase
{
  const s = mkState({ turn: 5, active: "player" });
  put(s.player.hand, 0, mk("neu_rvb_church"));
  put(s.ai.monsters, 0, mk("cov_brute", "ai"));
  const ok = I.trySimpleSpell(s, db, "player", 0);
  const stolen = s.player.monsters[0];
  check("Church steals opponent monster", ok && stolen && stolen.id === "cov_brute" && !s.ai.monsters[0] && s.telemetry.played.neu_rvb_church === 1);
  const aiLp0 = s.ai.lp;
  I.battle(s, db, "player", stolen, null);
  check("Possessed monster cannot attack directly", s.ai.lp === aiLp0 && stolen.attacksThisTurn === 0);
  const grunt = put(s.ai.monsters, 1, mk("cov_grunts", "ai"));
  I.battle(s, db, "player", stolen, grunt);
  check("Possessed monster can attack monsters", !s.ai.monsters[1] && s.ai.lp === aiLp0 - 900, "ai lp " + s.ai.lp);
  I.returnChurchPossessed(s, db);
  check("Church possession returns at End Phase", s.ai.monsters.some(m => m && m.id === "cov_brute") && !s.player.monsters[0]);
  const s2 = mkState();
  s2.player.hand = [mk("neu_rvb_church")];
  s2.player.monsters = [mk("unsc_marines"), mk("unsc_marines"), mk("unsc_marines"), mk("unsc_marines"), mk("unsc_marines")];
  s2.ai.monsters[0] = mk("cov_brute", "ai");
  check("Church needs a free zone", !I.trySimpleSpell(s2, db, "player", 0));
}

// 4) Elite Ranger: EVASION once per turn; can attack the turn it is summoned
{
  const s = mkState({ turn: 5, active: "ai" });
  const ranger = put(s.player.monsters, 0, mk("cov_elite_ranger"));
  const brute = put(s.ai.monsters, 0, mk("cov_brute", "ai"));
  I.battle(s, db, "ai", brute, ranger);
  check("Ranger evades first lethal attack", s.player.monsters[0] && s.player.monsters[0].uid === ranger.uid && ranger.rangerEvadeUsedTurn === 5);
  brute.attacksThisTurn = 0;
  I.battle(s, db, "ai", brute, ranger);
  check("Ranger dies to the second attack in the same turn", !s.player.monsters[0]);
  const s2 = mkState({ turn: 6, active: "player" });
  const ranger2 = put(s2.player.monsters, 0, mk("cov_elite_ranger"));
  ranger2.summonTurn = 6;
  put(s2.ai.monsters, 0, mk("cov_grunts", "ai"));
  I.battle(s2, db, "player", ranger2, s2.ai.monsters[0]);
  check("Ranger can attack on its summon turn", !s2.ai.monsters[0] && s2.player.monsters[0], "ranger2 atk 1650 vs grunts 1100");
  const s3 = mkState({ turn: 6, active: "player" });
  const r3 = put(s3.ai.monsters, 0, mk("cov_elite_ranger", "ai"));
  const weak = put(s3.player.monsters, 0, mk("cov_grunts"));
  I.battle(s3, db, "player", weak, r3);
  check("Ranger takes a winning hit without evading", s3.ai.monsters[0] && r3.rangerEvadeUsedTurn === -1);
}

// 5) Noble Six LONE WOLF: once while face-up; refreshed after leaving and returning (Forge)
{
  const s = mkState({ turn: 5, active: "ai" });
  const six = put(s.player.monsters, 0, mk("unsc_noble_six"));
  const chief = put(s.ai.monsters, 0, mk("unsc_chief", "ai"));
  I.battle(s, db, "ai", chief, six);
  check("Noble Six survives first battle (LONE WOLF)", s.player.monsters[0] && six.loneWolfUsed === true);
  chief.attacksThisTurn = 0;
  I.battle(s, db, "ai", chief, six);
  check("Noble Six dies to second battle after LONE WOLF is spent", !s.player.monsters[0] && s.player.gy.some(c => c.id === "unsc_noble_six"));
  s.player.hand = [mk("neu_forge_mode")];
  delete s.telemetry.played.neu_forge_mode;
  const ok = I.trySimpleSpell(s, db, "player", 0);
  const back = s.player.monsters[0];
  check("Forge Mode revives Noble Six with fresh LONE WOLF", ok && back && back.id === "unsc_noble_six" && back.loneWolfUsed === false);
  chief.attacksThisTurn = 0;
  I.battle(s, db, "ai", chief, back);
  check("Resummoned Noble Six survives the first battle again", s.player.monsters[0] && back.loneWolfUsed === true);
}

// 6) Jiralhanae Rage: +400 solo / +800 with another Brute, battle guard, Trap immunity
{
  const solo = mkState();
  const b1 = put(solo.player.monsters, 0, mk("cov_brute"));
  solo.player.hand = [mk("cov_jiralhanae_rage")];
  const ok = I.trySimpleSpell(solo, db, "player", 0);
  check("Rage solo: +400 ATK + guards", ok && b1.tempAtkMod === 400 && I.effStats(solo, db, b1, "player", false, null).atk === 2400 && b1.tempBattleProtectTurn === 5 && b1.tempTrapImmuneTurn === 5);
  const pair = mkState();
  const p1 = put(pair.player.monsters, 0, mk("cov_brute"));
  put(pair.player.monsters, 1, mk("cov_jump_brute"));
  pair.player.hand = [mk("cov_jiralhanae_rage")];
  const okP = I.trySimpleSpell(pair, db, "player", 0);
  check("Rage with another Brute: +800 ATK", okP && p1.tempAtkMod === 800 && I.effStats(pair, db, p1, "player", false, null).atk === 2800);
  const g = mkState({ turn: 5, active: "ai" });
  const gb = put(g.player.monsters, 0, mk("cov_brute"));
  gb.tempBattleProtectTurn = 5; gb.tempTrapImmuneTurn = 5;
  const big = put(g.ai.monsters, 0, mk("cov_scarab", "ai"));
  I.battle(g, db, "ai", big, gb);
  check("Rage: cannot be destroyed by battle this turn", g.player.monsters[0] && g.player.monsters[0].uid === gb.uid);
  // Trap immunity blocks EVERY opponent Trap: Needler and stall Traps alike
  const im = mkState({ turn: 5, active: "player" });
  const ib = put(im.player.monsters, 0, mk("cov_brute"));
  ib.tempTrapImmuneTurn = 5;
  const nd = put(im.ai.st, 0, mk("cov_needler", "ai")); nd.faceDown = true; nd.setTurn = 1;
  I.battle(im, db, "player", ib, null);
  check("Rage Trap immunity blocks Needler (2000 direct damage)", im.player.monsters[0] && im.ai.st[0] === nd && im.ai.lp === 6000, "ai lp " + im.ai.lp);
  const st1 = mkState({ turn: 5, active: "player" });
  const sb = put(st1.player.monsters, 0, mk("cov_brute"));
  sb.tempTrapImmuneTurn = 5;
  const sand = put(st1.ai.st, 0, mk("sen_sandtrap", "ai")); sand.faceDown = true; sand.setTurn = 1;
  I.battle(st1, db, "player", sb, null);
  check("Rage Trap immunity blocks stall Traps (Sandtrap/Pitfall)", st1.player.monsters[0] && st1.ai.st[0] === sand && st1.ai.lp === 6000, "ai lp " + st1.ai.lp + " sand=" + (st1.ai.st[0] && st1.ai.st[0].id));
  const st2 = mkState({ turn: 5, active: "player" });
  const nb2 = put(st2.player.monsters, 0, mk("cov_brute"));
  const sand2 = put(st2.ai.st, 0, mk("sen_sandtrap", "ai")); sand2.faceDown = true; sand2.setTurn = 1;
  I.battle(st2, db, "player", nb2, null);
  check("Non-immune attacker is destroyed by Sandtrap", !st2.player.monsters[0] && st2.ai.st[0] === null && st2.ai.lp === 8000);
  // Non-immune attacker vs Needler: ATK <= 2500 destroyed + 300 burn; ATK > 2500 survives, 300 burn, attack negated
  const nm = mkState({ turn: 5, active: "player" });
  const nb = put(nm.player.monsters, 0, mk("cov_brute"));
  const nd2 = put(nm.ai.st, 0, mk("cov_needler", "ai")); nd2.faceDown = true; nd2.setTurn = 1;
  const lpBefore = nm.player.lp;
  I.battle(nm, db, "player", nb, null);
  check("Needler destroys a non-immune 2000 ATK attacker + 300 burn", !nm.player.monsters[0] && nm.ai.st[0] === null && nm.player.lp === lpBefore - 300 && nm.ai.lp === 8000, "lp " + nm.player.lp);
  const nbig = mkState({ turn: 5, active: "player" });
  const chief2 = put(nbig.player.monsters, 0, mk("unsc_chief"));
  const nd3 = put(nbig.ai.st, 0, mk("cov_needler", "ai")); nd3.faceDown = true; nd3.setTurn = 1;
  I.battle(nbig, db, "player", chief2, null);
  check("Needler vs 2800 ATK attacker: survives, 300 burn, attack negated", nbig.player.monsters[0] && nbig.ai.st[0] === null && nbig.player.lp === 7700 && nbig.ai.lp === 8000, "p" + nbig.player.lp + " a" + nbig.ai.lp);
  // Noble Six is unaffected by Traps during the Battle Phase
  const s6 = mkState({ turn: 5, active: "player", phase: "BP" });
  const six6 = put(s6.player.monsters, 0, mk("unsc_noble_six"));
  const nd4 = put(s6.ai.st, 0, mk("cov_needler", "ai")); nd4.faceDown = true; nd4.setTurn = 1;
  I.battle(s6, db, "player", six6, null);
  check("Noble Six (BP) ignores Needler and hits direct", s6.player.monsters[0] && s6.ai.st[0] === nd4 && s6.ai.lp === 8000 - 2350 && s6.player.lp === 8000, "ai lp " + s6.ai.lp);
}

// 7) Objective: Survive: protects UNSC on the opponent's next turn only (per-side slots)
{
  const s = mkState({ turn: 5, active: "player" });
  const marine = put(s.player.monsters, 0, mk("unsc_marines"));
  put(s.player.monsters, 1, mk("unsc_chief"));
  s.player.deck.push(mk("unsc_marines", "player"));
  s.player.hand = [mk("unsc_objective_survive")];
  I.trySimpleSpell(s, db, "player", 0);
  check("Objective: Survive schedules opponent's next turn + Spartan draw", s.objectiveSurvive.player === 6 && s.player.hand.length === 1, JSON.stringify(s.objectiveSurvive) + " hand " + s.player.hand.length);
  const m2 = put(s.player.monsters, 2, mk("unsc_marines"));
  I.destroyMon(s, "player", 2, db, { byBattle: true });
  check("Objective: Survive does not protect on the same turn", !s.player.monsters[2]);
  s.turn = 6;
  s.objectiveSurvive.ai = 6; // both sides can hold protection at once
  s.ai.faction = "UNSC";
  const aiMarine = put(s.ai.monsters, 0, mk("unsc_marines", "ai"));
  I.destroyMon(s, "player", 0, db, { byBattle: true });
  check("Objective: Survive protects UNSC by battle on turn 6 (player slot)", s.player.monsters[0] && s.player.monsters[0].uid === marine.uid);
  I.destroyMon(s, "ai", 0, db, { byBattle: true });
  check("Objective: Survive protects the AI's own UNSC (per-side slot)", s.ai.monsters[0] && s.ai.monsters[0].uid === aiMarine.uid);
  I.destroyMon(s, "player", 0, db, { byBattle: false, cause: "effect" });
  check("Objective: Survive does not stop effect destruction", !s.player.monsters[0]);
  check("Per-side slots intact", s.objectiveSurvive.player === 6 && s.objectiveSurvive.ai === 6);
  s.turn = 7;
  const m3 = put(s.player.monsters, 3, mk("unsc_marines"));
  I.destroyMon(s, "player", 3, db, { byBattle: true });
  check("Objective: Survive expires on turn 7", !s.player.monsters[3]);
}

// 8) M9 Frag: only DEF <= 1600 (Red Elite 1600 yes, Scarab no); not played with no target
{
  const s = mkState();
  put(s.ai.monsters, 0, mk("cov_red_elite", "ai"));
  put(s.ai.monsters, 1, mk("cov_scarab", "ai"));
  s.player.hand = [mk("unsc_frag")];
  const ok = I.trySimpleSpell(s, db, "player", 0);
  check("M9 Frag destroys DEF<=1600 (Red Elite) and leaves Scarab", ok && !s.ai.monsters[0] && s.ai.monsters[1] && s.ai.monsters[1].id === "cov_scarab");
  const s2 = mkState();
  put(s2.ai.monsters, 0, mk("cov_scarab", "ai"));
  s2.player.hand = [mk("unsc_frag")];
  check("M9 Frag not played vs Scarab only", !I.trySimpleSpell(s2, db, "player", 0) && s2.player.hand.length === 1);
}

// 9) Grunt Suicide Charge: tributes a Grunt, kills ATK<=2500 (Zealot 2450), 400 burn, Scarab survives
{
  const s = mkState();
  put(s.player.monsters, 0, mk("cov_grunts"));
  put(s.ai.monsters, 0, mk("cov_elite_zealot", "ai"));
  put(s.ai.monsters, 1, mk("cov_scarab", "ai"));
  s.player.hand = [mk("cov_grunt_suicide")];
  const ok = I.trySimpleSpell(s, db, "player", 0);
  check("Grunt Suicide: Grunt tributed, 2450 ATK Zealot destroyed, 400 burn", ok && !s.player.monsters[0] && !s.ai.monsters[0] && s.ai.monsters[1] && s.ai.lp === 7600, "ai lp " + s.ai.lp);
  const s2 = mkState();
  put(s2.player.monsters, 0, mk("cov_grunts"));
  put(s2.ai.monsters, 0, mk("cov_scarab", "ai"));
  s2.player.hand = [mk("cov_grunt_suicide")];
  const ok2 = I.trySimpleSpell(s2, db, "player", 0);
  check("Grunt Suicide not played vs 3000 ATK Scarab", !ok2 && s2.player.monsters[0] && s2.ai.monsters[0] && s2.player.hand.length === 1);
  const s3 = mkState();
  put(s3.ai.monsters, 0, mk("cov_elite_zealot", "ai"));
  s3.player.hand = [mk("cov_grunt_suicide")];
  check("Grunt Suicide needs a Grunt", !I.trySimpleSpell(s3, db, "player", 0));
}

// 10) Fear the Pink Mist: DEF<=1800 destroyed + 300 burn
{
  const s = mkState();
  put(s.ai.monsters, 0, mk("cov_elite_ultra", "ai"));
  put(s.ai.monsters, 1, mk("cov_scarab", "ai"));
  s.player.hand = [mk("cov_pink_mist")];
  const ok = I.trySimpleSpell(s, db, "player", 0);
  check("Pink Mist destroys Elite Ultra (DEF 1800) + 300 burn, Scarab survives", ok && db.cov_elite_ultra.def === 1800 && !s.ai.monsters[0] && s.ai.monsters[1] && s.ai.lp === 7700, "ai lp " + s.ai.lp);
}

// 11) Flood Biomass: once per Duel across 2 copies; AI holds it vs Sentinel Array < 12, EMP/Spore keep hold at < 8
{
  const s = mkState({ turn: 6, active: "ai", player: side({ faction: "UNSC", st: [mk("sen_array"), mk("sen_array"), null, null, null] }), ai: side({ name: "ai", faction: "Flood", st: [mk("fld_biomass", "ai"), mk("fld_biomass", "ai"), null, null, null] }) });
  s.player.st.forEach(x => { if (x) x.faceDown = false; });
  s.ai.st.forEach(x => { if (x) x.faceDown = false; });
  I.aiTurn(s, db, "ai");
  check("Biomass copy 1 shorts Array", !s.player.st[0] && s.player.st[1] && s.biomassShortUsedSides.ai === true);
  s.turn = 7;
  I.aiTurn(s, db, "ai");
  check("Biomass copy 2 cannot short a 2nd Continuous (once per Duel)", !!s.player.st[1]);
  const h = mkState({ turn: 6, active: "ai", player: side({ faction: "Sentinel", st: [mk("sen_array"), mk("sen_array"), null, null, null] }), ai: side({ name: "ai", faction: "Flood", st: [mk("fld_biomass", "ai"), null, null, null, null], hand: [] }) });
  h.player.st[0].faceDown = false; h.player.st[0].arrayCounters = 8;
  h.player.st[1].faceDown = false; h.player.st[1].arrayCounters = 0;
  h.ai.st[0].faceDown = false;
  h.player.st[3] = mk(contSpell); h.player.st[3].faceDown = false;
  I.aiTurn(h, db, "ai");
  check("Biomass held vs Sentinel Array at 8 counters", !!h.player.st[0] && !!h.ai.st[0] && h.biomassShortUsedSides.ai === false);
  h.turn = 7; h.player.st[0].arrayCounters = 12;
  I.aiTurn(h, db, "ai");
  check("Biomass fires vs Sentinel Array once counters >= 12", !h.player.st[0] && h.biomassShortUsedSides.ai === true, "arr0=" + JSON.stringify(h.player.st[0] && h.player.st[0].id));
  const e = mkState({ turn: 6, active: "ai", player: side({ faction: "Sentinel", st: [mk("sen_array"), null, null, null, null] }), ai: side({ name: "ai", faction: "Flood", st: [null, null, null, null, null], hand: [mk("neu_emp", "ai")] }) });
  e.player.st[0].faceDown = false; e.player.st[0].arrayCounters = 8;
  I.aiTurn(e, db, "ai");
  check("EMP still fires vs Sentinel Array at 8 counters", !e.player.st[0]);
}

// 12) 2E1 guards: Hardlight shatter, Honor Guard / Dutch / Enforcer once per Duel
{
  const s = mkState({ turn: 5, active: "ai" });
  const marine = put(s.player.monsters, 0, mk("unsc_marines"));
  const hl = put(s.player.st, 0, mk("neu_hardlight")); hl.equipTargetUid = marine.uid; hl.faceDown = false;
  const chief = put(s.ai.monsters, 0, mk("unsc_chief", "ai"));
  I.battle(s, db, "ai", chief, marine);
  check("Hardlight Shield negates first battle destruction, then shatters", s.player.monsters[0] && s.player.st[0] === null && s.player.gy.some(c => c.id === "neu_hardlight"));
  chief.attacksThisTurn = 0;
  I.battle(s, db, "ai", chief, marine);
  check("Second battle destroys the marine", !s.player.monsters[0]);
  for (const id of ["cov_honorguard", "unsc_dutch", "sen_enforcer"]) {
    const g = mkState({ turn: 5, active: "ai" });
    const m = put(g.player.monsters, 0, mk(id));
    const big = put(g.ai.monsters, 0, mk("cov_scarab", "ai"));
    if (id === "sen_enforcer") big.permAtkMod = 500; // 3500 ATK so it beats 2400 DEF / 2300 ATK
    m.pos = "ATK";
    I.battle(g, db, "ai", big, m);
    const firstOk = g.player.monsters[0] && g.player.monsters[0].uid === m.uid;
    big.attacksThisTurn = 0;
    I.battle(g, db, "ai", big, m);
    const secondOk = !g.player.monsters[0];
    check(id + " once-per-Duel battle guard", firstOk && secondOk, JSON.stringify({ firstOk, secondOk }));
  }
}

// ================= Pass 2G: ranks, utility Traps, Luminary, Overshield, backrow/face-down targeting =================
check("2G: rankUp flags (Spartan-IV Recruit / Red-Elite-Ultra-Zealot)", db.unsc_spartan_iv.rankUp && db.unsc_spartan_iv.rankUp.tag === "Spartan" && db.cov_red_elite.rankUp && db.cov_red_elite.rankUp.tag === "Elite" && db.cov_elite_ultra.rankUp && db.cov_elite_zealot.rankUp);
check("2G: battleTrigger flags (Headhunter backrow / Field Marshal discard)", db.unsc_spartan_iii.battleTrigger === "backrow" && db.cov_elite_marshal.battleTrigger === "discard");
check("2G: new packs exist (10 cards each) + sen_fortress seats Luminary", data.FACTION_PACKS.UNSC.some(p => p.id === "unsc_spartan_ops" && p.cards.length === 10) && data.FACTION_PACKS.Covenant.some(p => p.id === "cov_elite_ascension" && p.cards.length === 10) && data.FACTION_PACKS.Sentinel.find(p => p.id === "sen_fortress").cards.includes("neu_luminary"));
check("2G: Breach Charge allows face-down S/T targets", /face-down allowed/i.test(db.neu_breach_charge.desc || "") && db.neu_breach_charge.cardType === "Spell");
check("2G: Overshield text says doubled only when attacked", /DOUBLED/.test(db.neu_overshield.desc || "") && /being attacked/.test(db.neu_overshield.desc || ""));
check("2G: Luminary text says reveal face-down + 3rd Standby", /reveal all face-down/i.test(db.neu_luminary.desc || "") && /3rd Standby/.test(db.neu_luminary.desc || ""));
check("2G: pack picks for UNSC/Covenant include new trios", engine.packPicks(data, "UNSC", 60).some(t => t.includes("unsc_spartan_ops")) && engine.packPicks(data, "Covenant", 60).some(t => t.includes("cov_elite_ascension")));
// Overshield doubles ATK/DEF only while defending
{
  const g = mkState();
  const m = put(g.player.monsters, 0, mk("cov_grunts")); m.pos = "ATK";
  const b0 = I.effStats(g, db, m, "player", false, null);
  m.overshieldTurn = g.turn;
  const b1 = I.effStats(g, db, m, "player", false, null);
  const b2 = I.effStats(g, db, m, "player", true, null);
  check("2G: Overshield doubles ATK/DEF on defense, not on attack", b1.atk === b0.atk * 2 && b1.def === b0.def * 2 && b2.atk === b0.atk && b0.atk === 1100, JSON.stringify({ b0, b1, b2 }));
}
// Overshield Trap swings the battle: Brute 2000 crashes into Grunts 1100 → doubled to 2200, Brute destroyed
{
  const g = mkState();
  const atk = put(g.ai.monsters, 0, mk("cov_brute", "ai")); atk.pos = "ATK";
  const def = put(g.player.monsters, 0, mk("cov_grunts")); def.pos = "ATK";
  const st = put(g.player.st, 0, mk("neu_overshield")); st.faceDown = true; st.setTurn = 1;
  I.battle(g, db, "ai", atk, def);
  check("2G: Overshield Trap resolves in battle and clears after use", !g.ai.monsters[0] && g.player.monsters[0] === def && def.overshieldTurn === -1 && g.ai.lp === 7800, JSON.stringify({ aiM: g.ai.monsters[0] && g.ai.monsters[0].id, lp: g.ai.lp, os: def.overshieldTurn }));
}
// Luminary: attack lock, 3 controller Standbys then self-destruct
{
  const g = mkState();
  const lum = put(g.player.st, 0, mk("neu_luminary")); lum.faceDown = false; lum.setTurn = 1; lum.luminaryTurnsLeft = 3;
  const atk = put(g.ai.monsters, 0, mk("cov_brute", "ai")); atk.pos = "ATK";
  const own = put(g.player.monsters, 0, mk("unsc_recon")); own.pos = "ATK";
  I.battle(g, db, "ai", atk, own);
  const blocked = g.player.lp === 8000 && g.player.monsters[0] === own && atk.attacksThisTurn === 0;
  I.tickLuminary(g, "player"); I.tickLuminary(g, "player");
  const still2 = g.player.st[0] === lum && lum.luminaryTurnsLeft === 1;
  I.tickLuminary(g, "player");
  const gone = g.player.st[0] === null && g.player.gy.includes(lum);
  I.battle(g, db, "ai", atk, own);
  const unlocked = g.player.lp < 8000 || g.player.monsters[0] !== own;
  check("2G: Luminary locks opponent attacks, fades on 3rd Standby, then unlocks", blocked && still2 && gone && unlocked, JSON.stringify({ blocked, still2, gone, unlocked }));
}
// High Ground: negates the attack, sets attacker to DEF and locks its position
{
  const g = mkState();
  const atk = put(g.ai.monsters, 0, mk("cov_brute", "ai")); atk.pos = "ATK";
  const def = put(g.player.monsters, 0, mk("cov_grunts")); def.pos = "ATK";
  const st = put(g.player.st, 0, mk("unsc_high_ground")); st.faceDown = true; st.setTurn = 1;
  I.battle(g, db, "ai", atk, def);
  const setDef = atk.pos === "DEF" && atk.positionLocked === true && g.player.monsters[0] === def && g.player.lp === 8000 && g.ai.monsters[0] === atk;
  atk.attacksThisTurn = 0;
  I.battle(g, db, "ai", atk, def);
  const noSecond = g.player.monsters[0] === def && g.player.lp === 8000 && atk.attacksThisTurn === 0;
  check("2G: High Ground negates attack, sets attacker DEF, locks position", setDef && noSecond, JSON.stringify({ setDef, noSecond, pos: atk.pos, locked: atk.positionLocked }));
}
// Sangheili Bodyguard: redirects the attack to another face-up monster
{
  const g = mkState();
  const atk = put(g.ai.monsters, 0, mk("cov_brute", "ai")); atk.pos = "ATK";
  const target = put(g.player.monsters, 0, mk("cov_grunts")); target.pos = "ATK";
  const alt = put(g.player.monsters, 1, mk("unsc_spartan_iv")); alt.pos = "ATK";
  const st = put(g.player.st, 0, mk("cov_bodyguard")); st.faceDown = true; st.setTurn = 1;
  I.battle(g, db, "ai", atk, target);
  check("2G: Sangheili Bodyguard redirects attack to the other monster", g.player.monsters[0] === target && !g.player.monsters[1] && g.player.lp === 7750 && g.ai.lp === 8000, JSON.stringify({ m0: g.player.monsters[0] && g.player.monsters[0].id, m1: g.player.monsters[1], plLp: g.player.lp, aiLp: g.ai.lp }));
}
// The Pit: negates the attack + attacker's controller discards 1 random card
{
  const g = mkState();
  const atk = put(g.ai.monsters, 0, mk("cov_brute", "ai")); atk.pos = "ATK";
  const def = put(g.player.monsters, 0, mk("cov_grunts")); def.pos = "ATK";
  g.ai.hand = [mk("cov_grunts", "ai"), mk("cov_grunts", "ai")];
  const st = put(g.player.st, 0, mk("neu_the_pit")); st.faceDown = true; st.setTurn = 1;
  I.battle(g, db, "ai", atk, def);
  check("2G: The Pit negates attack and forces random discard", g.player.monsters[0] === def && g.player.lp === 8000 && g.ai.hand.length === 1 && g.ai.gy.length === 1, JSON.stringify({ hand: g.ai.hand.length, gy: g.ai.gy.length }));
}
// Snowbound: halves the attacker's ATK for the battle only
{
  const g = mkState();
  const atk = put(g.ai.monsters, 0, mk("cov_brute", "ai")); atk.pos = "ATK";
  const def = put(g.player.monsters, 0, mk("unsc_spartan_iv")); def.pos = "ATK";
  const st = put(g.player.st, 0, mk("neu_snowbound")); st.faceDown = true; st.setTurn = 1;
  I.battle(g, db, "ai", atk, def);
  check("2G: Snowbound halves attacker (Brute 2000 → 1000 loses to 1750)", !g.ai.monsters[0] && g.player.monsters[0] === def && g.ai.lp === 7250, JSON.stringify({ aiM: g.ai.monsters[0] && g.ai.monsters[0].id, aiLp: g.ai.lp }));
}
// RANK UP: Spartan-IV Recruit destroys by battle → tributes into Spartan-III Headhunter from Deck, cannot attack this turn
{
  const g = mkState();
  const atk = put(g.player.monsters, 0, mk("unsc_spartan_iv")); atk.pos = "ATK"; atk.summonTurn = 1;
  const def = put(g.ai.monsters, 0, mk("cov_grunts", "ai")); def.pos = "ATK"; def.summonTurn = 1;
  g.player.deck = [mk("unsc_spartan_iii")];
  I.battle(g, db, "player", atk, def);
  const nm = g.player.monsters[0];
  const up = nm && nm.id === "unsc_spartan_iii" && g.player.gy.some(c => c.id === "unsc_spartan_iv") && g.player.deck.length === 0 && nm.rankUpSickTurn === g.turn;
  const def2 = put(g.ai.monsters, 0, mk("cov_grunts", "ai")); def2.pos = "ATK"; def2.summonTurn = 1;
  I.battle(g, db, "player", nm, def2);
  const sick = g.ai.monsters[0] === def2 && g.player.monsters[0] === nm;
  check("2G: RANK UP tributes climber into higher-ATK Lv≤6 Deck target, cannot attack that turn", up && sick, JSON.stringify({ nm: nm && nm.id, up, sick }));
}
// Battle triggers: Headhunter pops face-down S/T; Field Marshal forces random discard
{
  const g = mkState();
  const atk = put(g.player.monsters, 0, mk("unsc_spartan_iii")); atk.pos = "ATK"; atk.summonTurn = 1;
  const def = put(g.ai.monsters, 0, mk("cov_grunts", "ai")); def.pos = "ATK"; def.summonTurn = 1;
  const setT = put(g.ai.st, 0, mk("cov_glassing", "ai")); setT.faceDown = true; setT.setTurn = 1;
  I.battle(g, db, "player", atk, def);
  check("2G: Headhunter destroys opponent's face-down S/T after battle kill", g.ai.st[0] === null && g.ai.gy.some(c => c.id === "cov_glassing") && g.ai.gy.length === 2 && atk.battleTriggerUsedTurn === g.turn, JSON.stringify({ st0: g.ai.st[0] && g.ai.st[0].id, gy: g.ai.gy.map(c => c.id), used: atk.battleTriggerUsedTurn }));
}
{
  const g = mkState();
  const atk = put(g.ai.monsters, 0, mk("cov_elite_marshal", "ai")); atk.pos = "ATK"; atk.summonTurn = 1;
  const def = put(g.player.monsters, 0, mk("unsc_recon")); def.pos = "ATK"; def.summonTurn = 1;
  g.player.hand = [mk("unsc_marines"), mk("unsc_odst")];
  I.battle(g, db, "ai", atk, def);
  check("2G: Elite Field Marshal forces a random discard after battle kill", g.player.hand.length === 1 && g.player.hand[0].id === "unsc_marines" && g.player.gy.some(c => c.id === "unsc_odst") && atk.battleTriggerUsedTurn === g.turn, JSON.stringify({ hand: g.player.hand.map(c => c.id), gy: g.player.gy.map(c => c.id), used: atk.battleTriggerUsedTurn }));
}
// Backrow & face-down targeting: Breach Charge banishes a face-down opponent S/T
{
  const g = mkState();
  const setT = put(g.ai.st, 0, mk("cov_needler", "ai")); setT.faceDown = true; setT.setTurn = 1;
  g.player.hand = [mk("neu_breach_charge")];
  const ok = I.trySimpleSpell(g, db, "player", 0);
  check("2G: Breach Charge banishes face-down opponent S/T", ok && g.ai.st[0] === null && g.ai.banished.some(c => c.id === "cov_needler") && g.ai.gy.length === 0, JSON.stringify({ ok, st0: g.ai.st[0] && g.ai.st[0].id, ban: g.ai.banished.map(c => c.id) }));
}
// Field Commission: Tribute 1 Spartan → higher-ATK Lv≤6 Spartan from Deck (no attack this turn)
{
  const g = mkState();
  const sp = put(g.player.monsters, 0, mk("unsc_spartan_iv")); sp.pos = "ATK";
  g.player.deck = [mk("unsc_spartan_iii"), mk("cov_grunts")];
  g.player.hand = [mk("unsc_field_commission")];
  const ok = I.trySimpleSpell(g, db, "player", 0);
  const nm = g.player.monsters[0];
  check("2G: Field Commission tributes a Spartan into a higher-ATK Spartan from Deck", ok && nm && nm.id === "unsc_spartan_iii" && nm.rankUpSickTurn === g.turn && g.player.gy.some(c => c.id === "unsc_spartan_iv") && g.player.deck.length === 1, JSON.stringify({ ok, nm: nm && nm.id }));
}
// 2G.1 hardening: card-level Trap-immune attackers ignore battle Traps (The Pit / High Ground / Snowbound) in the sim
{
  const g = mkState({ phase: "BP" });
  const atk = put(g.ai.monsters, 0, mk("unsc_chief_cortana", "ai")); atk.pos = "ATK"; atk.summonTurn = 1;
  const def = put(g.player.monsters, 0, mk("cov_grunts")); def.pos = "ATK"; def.summonTurn = 1;
  const pit = put(g.player.st, 0, mk("neu_the_pit")); pit.faceDown = true; pit.setTurn = 1;
  const hg = put(g.player.st, 1, mk("unsc_high_ground")); hg.faceDown = true; hg.setTurn = 1;
  const sn = put(g.player.st, 2, mk("neu_snowbound")); sn.faceDown = true; sn.setTurn = 1;
  g.ai.hand = [mk("cov_grunts", "ai")];
  I.battle(g, db, "ai", atk, def);
  check("2G.1: trap-immune attacker ignores The Pit / High Ground / Snowbound", !g.player.monsters[0] && g.ai.hand.length === 1 && g.player.st[0] === pit && g.player.st[1] === hg && g.player.st[2] === sn && atk.pos === "ATK", JSON.stringify({ defAlive: !!g.player.monsters[0], aiHand: g.ai.hand.length, pos: atk.pos }));
}
// Summary
const fails = results.filter(r => !r.ok);
console.log(`${results.length - fails.length}/${results.length} sim self-test checks passed`);
if (fails.length) { console.log("FAILED:", fails.map(f => f.name).join(" | ")); process.exit(1); }
