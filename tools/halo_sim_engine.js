/* Halo TCG sync battle simulator engine.
 * Mirrors assemble60CardDeck + Normal-tier AI priorities from index.html.
 * Intentionally DOM-free and sync for batch speed. Not a line-perfect port of every spell.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.HALO_SIM_ENGINE = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function applyPatches(CARD_DB, patches) {
    const db = clone(CARD_DB);
    for (const p of patches || []) {
      if (!p || !p.id || !db[p.id]) continue;
      if (p.atk != null) db[p.id].atk = p.atk;
      if (p.def != null) db[p.id].def = p.def;
      if (p.level != null) db[p.id].level = p.level;
      if (typeof p.extraAtk === "number") db[p.id].atk = (db[p.id].atk || 0) + p.extraAtk;
      if (typeof p.extraDef === "number") db[p.id].def = (db[p.id].def || 0) + p.extraDef;
      if (p.disable) db[p.id]._simDisabled = true;
    }
    return db;
  }

  function packCombos(packIds, n) {
    const out = [];
    const rec = (start, acc) => {
      if (acc.length === n) { out.push(acc.slice()); return; }
      for (let i = start; i < packIds.length; i++) { acc.push(packIds[i]); rec(i + 1, acc); acc.pop(); }
    };
    rec(0, []);
    return out;
  }

  function packListFor(data, faction) {
    if (typeof data.getFactionPackList === "function") return data.getFactionPackList(faction);
    const base = (data.FACTION_PACKS[faction] || []).slice();
    if (faction !== "Sentinel" && data.RVB_PACK && !base.some(p => p.id === "neu_rvb")) base.push(data.RVB_PACK);
    return base;
  }

  function packTrios(FACTION_PACKS, faction, data) {
    const packs = (data ? packListFor(data, faction) : (FACTION_PACKS[faction] || [])).map(p => p.id);
    return packCombos(packs, 3);
  }

  function packPicks(data, faction, deckSize) {
    const preset = (data.DECK_SIZE_PRESETS && data.DECK_SIZE_PRESETS[deckSize]) || { packs: 3, coreKey: "main", coreLen: 30 };
    const packs = packListFor(data, faction).map(p => p.id);
    return packCombos(packs, preset.packs);
  }

  function assemble60(FACTION_CORES, FACTION_PACKS, faction, packIds, data, deckSize) {
    return assembleDeck(FACTION_CORES, FACTION_PACKS, faction, packIds, data, deckSize || 60);
  }

  function assembleDeck(FACTION_CORES, FACTION_PACKS, faction, packIds, data, deckSize) {
    const size = deckSize || 60;
    const preset = (data && data.DECK_SIZE_PRESETS && data.DECK_SIZE_PRESETS[size]) || { packs: 3, coreKey: "main", coreLen: 30 };
    const core = FACTION_CORES[faction];
    const all = data ? packListFor(data, faction) : (FACTION_PACKS[faction] || []);
    const picked = packIds.map(id => all.find(p => p.id === id)).filter(Boolean);
    if (!core || picked.length !== preset.packs) throw new Error("bad deck " + faction + " size=" + size);
    const coreCards = (core[preset.coreKey] || core.main).slice();
    return {
      main: [...coreCards, ...picked.flatMap(p => p.cards)],
      extra: [...(core.extra || [])],
      packIds: packIds.slice(),
      deckSize: size,
      shortTag: picked.map(p => p.short).join(" • ")
    };
  }

  function mulberry32(a) {
    return function () {
      let t = a += 0x6D2B79F5;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function shuffle(arr, rnd) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function requiredTributes(level) { return level >= 7 ? 2 : (level >= 5 ? 1 : 0); }

  function hypGeom(N, K, n, k) {
    // P(X=k) drawing n from N with K successes
    function C(n, k) {
      if (k < 0 || k > n) return 0;
      if (k === 0 || k === n) return 1;
      k = Math.min(k, n - k);
      let num = 1, den = 1;
      for (let i = 1; i <= k; i++) { num *= n - k + i; den *= i; }
      return num / den;
    }
    return C(K, k) * C(N - K, n - k) / C(N, n);
  }

  function hypAtLeast(N, K, n, kMin) {
    let p = 0;
    for (let k = kMin; k <= Math.min(K, n); k++) p += hypGeom(N, K, n, k);
    return p;
  }

  function analyzeOpening(CARD_DB, deckIds, handSize) {
    const N = deckIds.length;
    const counts = {};
    deckIds.forEach(id => { counts[id] = (counts[id] || 0) + 1; });
    const monsters = deckIds.filter(id => CARD_DB[id] && CARD_DB[id].cardType === "Monster");
    const equips = deckIds.filter(id => CARD_DB[id] && CARD_DB[id].subType === "Equip");
    const spells = deckIds.filter(id => CARD_DB[id] && CARD_DB[id].cardType === "Spell");
    const traps = deckIds.filter(id => CARD_DB[id] && CARD_DB[id].cardType === "Trap");
    const starters = monsters.filter(id => requiredTributes(CARD_DB[id].level || 4) === 0);
    const bosses = monsters.filter(id => (CARD_DB[id].level || 0) >= 7);
    const arrayAccessIds = ["sen_array", "sen_spark", "sen_ark", "sen_index"];
    const arrayEngine = deckIds.filter(id => arrayAccessIds.includes(id)).length;
    const arrayAccessCount = arrayEngine;
    const Km = monsters.length, Ke = equips.length, Ks = starters.length, Kb = bosses.length;
    // brick: no Lv<=4 monster in opening hand
    const brick = 1 - hypAtLeast(N, Ks, handSize, 1);
    // equip flood: >=3 equips and 0 monsters
    let equipFlood = 0;
    for (let e = 3; e <= Math.min(Ke, handSize); e++) {
      const rem = handSize - e;
      if (rem > N - Ke) continue;
      // approx: e equips and rem non-monsters from non-equip pool — tighter: 0 monsters
      const nonMon = N - Km;
      if (e <= Ke && rem <= nonMon - (Ke - Math.min(e, Ke))) {
        // P(e equips) * P(0 monsters | remaining from non-equip? simplified)
      }
    }
    // Exact-ish equip flood: hand has 0 monsters and >=2 equips
    let flood = 0;
    for (let m = 0; m <= 0; m++) {
      for (let e = 2; e <= Math.min(Ke, handSize - m); e++) {
        const other = handSize - m - e;
        const nonME = N - Km - Ke;
        if (other < 0 || other > nonME) continue;
        flood += (hypGeom(N, Km, handSize, m) > 0)
          ? (function () {
              // multivariate approx via sequential
              // P(M=0,E=e) = C(Km,0)*C(Ke,e)*C(N-Km-Ke, hand-e) / C(N,hand)
              function C(n, k) {
                if (k < 0 || k > n) return 0;
                if (k === 0 || k === n) return 1;
                k = Math.min(k, n - k);
                let num = 1, den = 1;
                for (let i = 1; i <= k; i++) { num *= n - k + i; den *= i; }
                return num / den;
              }
              return C(Km, 0) * C(Ke, e) * C(N - Km - Ke, handSize - e) / C(N, handSize);
            })()
          : 0;
      }
    }
    const aceIds = ["unsc_chief", "cov_arbiter", "fld_gravemind", "sen_spark", "sen_array", "cov_scarab", "unsc_chief_cortana"];
    const aceOdds = {};
    for (const id of aceIds) {
      const K = counts[id] || 0;
      if (K) aceOdds[id] = hypAtLeast(N, K, handSize, 1);
    }
    return {
      handSize, N,
      monsterShare: Km / N, spellShare: spells.length / N, trapShare: traps.length / N, equipShare: Ke / N,
      turn1StarterOdds: hypAtLeast(N, Ks, handSize, 1),
      brickRate: brick,
      bossInHandOdds: hypAtLeast(N, Kb, handSize, 1),
      equipFloodRisk: flood,
      arrayEngineCopies: arrayEngine,
      arrayInHandOdds: hypAtLeast(N, counts.sen_array || 0, handSize, 1),
      arrayAccessOdds: hypAtLeast(N, arrayAccessCount, handSize, 1),
      arrayAccessByCard: Object.fromEntries(arrayAccessIds.map(id => [id, hypAtLeast(N, counts[id] || 0, handSize, 1)])),
      aceOdds,
      typeCounts: { monsters: Km, spells: spells.length, traps: traps.length, equips: Ke, starters: Ks, bosses: Kb }
    };
  }

  function guardrailAudit(CARD_DB, FACTION_CORES, FACTION_PACKS) {
    const issues = [];
    const allowedAbove = new Set(["unsc_chief_cortana", "cov_arbiter_rtas", "fld_gravemind"]);
    const FUSION_ONLY_ABOVE = allowedAbove;
    for (const d of Object.values(CARD_DB)) {
      if (d.cardType !== "Monster") continue;
      if ((d.atk || 0) > 2800 && !FUSION_ONLY_ABOVE.has(d.id) && !d.apexException) {
        issues.push({ rule: "2800_ace_ceiling", id: d.id, name: d.name, atk: d.atk, note: "Only Chief&Cortana / Arbiter&Shipmaster / Gravemind(apex) may exceed 2800" });
      }
      if ((d.level || 0) === 4 && (d.atk || 0) > 1900) {
        const drawback = /lose|cannot|must|tribute|discard|destroy|banish|once|1\/turn|drawback/i.test(d.desc || "");
        if (!drawback) issues.push({ rule: "lv4_1900_cap", id: d.id, name: d.name, atk: d.atk, note: "Drawback-free Level 4 ATK > 1900" });
        else issues.push({ rule: "lv4_1900_cap_soft", id: d.id, name: d.name, atk: d.atk, note: "Level 4 >1900 but desc may include drawback — review" });
      }
      if ((d.level || 0) >= 5 && (d.level || 0) <= 6) {
        const atk = d.atk || 0;
        if (atk < 2100 || atk > 2450) {
          // allow named exceptions below band (supports) and some above with notes
          if (atk > 2450) issues.push({ rule: "1tribute_band", id: d.id, name: d.name, atk, level: d.level, note: "1-tribute band target 2100-2450" });
        }
      }
    }
    // hierarchy
    const ladder = ["cov_blue_elite", "cov_red_elite", "cov_elite_specops", "cov_elite_ultra", "cov_elite_zealot", "cov_honorguard"];
    for (let i = 0; i < ladder.length - 1; i++) {
      const a = CARD_DB[ladder[i]], b = CARD_DB[ladder[i + 1]];
      if (!a || !b || !(a.atk < b.atk)) issues.push({ rule: "elite_ladder", id: ladder[i], name: a && a.name, note: `ATK must be < ${ladder[i + 1]}` });
    }
    const chief = CARD_DB.unsc_chief;
    for (const id of ["unsc_noble_six", "unsc_fred", "unsc_kelly", "unsc_linda"]) {
      const d = CARD_DB[id];
      if (!d || !chief) continue;
      if ((d.atk || 0) >= (chief.atk || 0) || (d.def || 0) >= (chief.def || 0)) {
        issues.push({ rule: "chief_ceiling", id, name: d.name, atk: d.atk, def: d.def, note: "Must not outclass Master Chief 2800/2400" });
      }
    }
    // deck composition targets for each pack trio
    const comps = [];
    for (const fac of Object.keys(FACTION_CORES)) {
      for (const trio of packTrios(FACTION_PACKS, fac)) {
        const deck = assemble60(FACTION_CORES, FACTION_PACKS, fac, trio).main;
        let m = 0, s = 0, t = 0;
        for (const id of deck) {
          const d = CARD_DB[id]; if (!d) continue;
          if (d.cardType === "Monster") m++;
          else if (d.cardType === "Spell") s++;
          else if (d.cardType === "Trap") t++;
        }
        const tot = m + s + t || 1;
        comps.push({ faction: fac, packs: trio, m: m / tot, s: s / tot, t: t / tot, counts: { m, s, t } });
        if (Math.abs(m / tot - 0.5) > 0.12) issues.push({ rule: "type_ratio_monsters", faction: fac, packs: trio.join("+"), value: +(m / tot).toFixed(3), note: "Monster share far from ~50%" });
        if (Math.abs(s / tot - 0.3) > 0.12) issues.push({ rule: "type_ratio_spells", faction: fac, packs: trio.join("+"), value: +(s / tot).toFixed(3), note: "Spell share far from ~30%" });
        if (Math.abs(t / tot - 0.2) > 0.12) issues.push({ rule: "type_ratio_traps", faction: fac, packs: trio.join("+"), value: +(t / tot).toFixed(3), note: "Trap share far from ~20%" });
      }
    }
    // recursion / loop flags (static description scan)
    for (const d of Object.values(CARD_DB)) {
      const text = `${d.name || ""} ${d.desc || ""}`;
      if (/special summon.*this card.*when.*special summon/i.test(text) || /infinite|loop|again this turn.*same/i.test(text)) {
        issues.push({ rule: "possible_loop", id: d.id, name: d.name, note: "Wording may allow recursion — manual review" });
      }
    }
    return { issues, comps };
  }

  // ——— Battle sim ———
  function mkCard(db, id, owner, uid) {
    const d = db[id];
    return {
      id, uid, owner, faceDown: false, pos: "ATK",
      attacksThisTurn: 0, summonTurn: 0,
      permAtkMod: 0, permDefMod: 0, tempAtkMod: 0, tempDefMod: 0,
      floodInfested: false,
      // v1.5-2E1/2F state: per-Duel guards (enforcerShieldUsed, battleProtectDuelUsed), per-summon (loneWolfUsed),
      // per-turn (rangerEvadeUsedTurn, tempBattleProtectTurn, tempTrapImmuneTurn, churchNoDirectTurn, churchControlledTurn)
      loneWolfUsed: false, enforcerShieldUsed: false, battleProtectDuelUsed: false, rangerEvadeUsedTurn: -1,
      tempBattleProtectTurn: -1, tempTrapImmuneTurn: -1, churchNoDirectTurn: -1, churchControlledTurn: -1,
      // v1.5-2G state: RANK UP / battle-trigger disruptions / Overshield doubling / High Ground position lock
      rankUpUsedTurn: -1, rankUpSickTurn: -1, battleTriggerUsedTurn: -1, overshieldTurn: -1, positionLocked: false,
      equipTargetUid: null
    };
  }

  function createMatch(data, opts) {
    const { CARD_DB, FACTION_CORES, FACTION_PACKS } = data;
    const db = opts.db || CARD_DB;
    const rnd = mulberry32(opts.seed >>> 0);
    const deckSize = opts.deckSize || 60;
    const pl = assembleDeck(FACTION_CORES, FACTION_PACKS, opts.plFaction, opts.plPacks, data, deckSize);
    const ai = assembleDeck(FACTION_CORES, FACTION_PACKS, opts.aiFaction, opts.aiPacks, data, deckSize);
    let uid = 1;
    const state = {
      turn: 1, active: opts.first || "player", phase: "MP1", gameOver: false,
      winner: null, winReason: null, first: opts.first || "player",
      field: null, fieldOwner: null, deckSize,
      sheilaUsedThisDuel: false, noAttacksUntilEndPhaseOf: null,
      stalemateIdleTurns: 0, _activityThisTurn: false,
      biomassShortUsedSides: { player: false, ai: false },
      objectiveSurvive: { player: -1, ai: -1 },
      log: opts.recordLog ? [] : null,
      telemetry: {
        played: {}, banished: 0, destroyed: 0, tokensSpawned: 0, infestations: 0,
        bossSummons: 0, tributes: 0, fusions: 0, arrayWin: false, arrayTurn: null,
        t1Brick: { player: false, ai: false }, stalemateDraw: false, deckOut: false,
        rvbInPl: false, rvbInAi: false
      },
      player: sideState("player", opts.plFaction, pl, db, rnd, () => uid++),
      ai: sideState("ai", opts.aiFaction, ai, db, rnd, () => uid++)
    };
    state.telemetry.rvbInPl = (opts.plPacks || []).includes("neu_rvb");
    state.telemetry.rvbInAi = (opts.aiPacks || []).includes("neu_rvb");
    // opening hands: both 5 for parity sims (Normal AI); legendary uses 6 for second — keep both 5 unless opts
    const handPl = opts.handSizePlayer || 5;
    const handAi = opts.handSizeAi || 5;
    draw(state, "player", handPl, db);
    draw(state, "ai", handAi, db);
    state.telemetry.t1Brick.player = !state.player.hand.some(c => db[c.id] && db[c.id].cardType === "Monster" && requiredTributes(db[c.id].level || 4) === 0);
    state.telemetry.t1Brick.ai = !state.ai.hand.some(c => db[c.id] && db[c.id].cardType === "Monster" && requiredTributes(db[c.id].level || 4) === 0);
    return state;
  }

  function sideState(name, faction, deck, db, rnd, nextUid) {
    return {
      name, faction, lp: 8000,
      deck: shuffle(deck.main.map(id => mkCard(db, id, name, nextUid())), rnd),
      extra: (deck.extra || []).map(id => mkCard(db, id, name, nextUid())),
      hand: [], monsters: [null, null, null, null, null], st: [null, null, null, null, null],
      gy: [], banished: [], normalSummonUsed: false, faminePlayed: false, packsTag: deck.shortTag
    };
  }

  function noteActivity(state) {
    if (!state || state.gameOver) return;
    state._activityThisTurn = true;
    state.stalemateIdleTurns = 0;
  }

  function hasFaceUpFamine(state) {
    for (const side of ["player", "ai"]) {
      if (state[side].st.some(st => st && !st.faceDown && st.id === "neu_skull_famine")) return true;
    }
    return false;
  }

  function tickFamine(state, controllerSide) {
    if (!state || state.gameOver) return;
    for (let i = 0; i < 5; i++) {
      const st = state[controllerSide].st[i];
      if (!st || st.faceDown || st.id !== "neu_skull_famine") continue;
      const left = typeof st.famineStandbysLeft === "number" ? st.famineStandbysLeft : 3;
      st.famineStandbysLeft = left - 1;
      log(state, `famine tick → ${st.famineStandbysLeft}`);
      if (st.famineStandbysLeft <= 0) {
        state[controllerSide].st[i] = null;
        state[controllerSide].gy.push(st);
        log(state, "famine duration ended");
      }
    }
  }

  function opp(side) { return side === "player" ? "ai" : "player"; }
  function defOf(db, c) { return db[c.id]; }
  function hasTag(db, c, tag) {
    const d = defOf(db, c);
    if (c.floodInfested && tag === "Flood") return true;
    return d && Array.isArray(d.tags) && d.tags.includes(tag);
  }
  function emptySlot(arr) { return arr.findIndex(x => x === null); }
  function mons(state, side) { return state[side].monsters.filter(Boolean); }
  function countM(state, side) { return mons(state, side).length; }

  function draw(state, side, n, db) {
    let drew = 0;
    for (let i = 0; i < n; i++) {
      if (state[side].deck.length === 0) {
        if (state.telemetry) state.telemetry.deckOut = true;
        end(state, opp(side), "deck_out");
        return;
      }
      state[side].hand.push(state[side].deck.shift());
      drew++;
    }
    if (drew > 0) noteActivity(state);
  }

  function log(state, msg) {
    if (state.log) state.log.push({ turn: state.turn, active: state.active, msg });
  }

  function end(state, winner, reason) {
    if (state.gameOver) return;
    state.gameOver = true;
    state.winner = winner;
    state.winReason = reason;
    log(state, `END ${winner} via ${reason}`);
  }

  function deal(state, side, amt, reason) {
    if (amt > 0) noteActivity(state);
    state[side].lp -= amt;
    if (state[side].lp <= 0) {
      state[side].lp = 0;
      end(state, opp(side), reason || "lp");
    }
  }

  function destroyMon(state, side, idx, db, opts) {
    const m = state[side].monsters[idx];
    if (!m) return;
    const d = defOf(db, m);
    if (opts && opts.byBattle) {
      // 2E1: one-shot per-Duel guards — Enforcer frontal shield, Honor Guard, Dutch
      if (d.enforcerShield && !m.enforcerShieldUsed) { m.enforcerShieldUsed = true; log(state, `${d.name} frontal shield`); return; }
      if ((d.id === "cov_honorguard" || d.id === "unsc_dutch") && !m.battleProtectDuelUsed) { m.battleProtectDuelUsed = true; log(state, `${d.name} once-per-Duel battle guard`); return; }
      // 2F: Noble Six LONE WOLF — once while face-up on the field
      if (d.loneWolf && !m.loneWolfUsed) { m.loneWolfUsed = true; log(state, `${d.name} LONE WOLF`); return; }
      // 2F: Jiralhanae Rage — cannot be destroyed by battle this turn
      if (m.tempBattleProtectTurn === state.turn) { log(state, `${d.name} Jiralhanae Rage guard`); return; }
      // 2F: Objective: Survive — UNSC monsters cannot be destroyed by battle on the opponent's next turn
      if (state.objectiveSurvive && state.objectiveSurvive[side] === state.turn && hasTag(db, m, "UNSC")) { log(state, `${d.name} Objective: Survive`); return; }
      // 2E1: Forerunner Hardlight Shield — the first battle destruction is negated, then the shield shatters
      const shield = equipsFor(state, side, m.uid).find(e => e.st.id === "neu_hardlight");
      if (shield) {
        state[shield.side].st[shield.idx] = null;
        state[shield.side].gy.push(shield.st);
        log(state, `${d.name} Hardlight Shield shattered`);
        return;
      }
    }
    // strip equips
    for (let i = 0; i < 5; i++) {
      const st = state[side].st[i];
      if (st && st.equipTargetUid === m.uid) {
        state[side].gy.push(st);
        state[side].st[i] = null;
      }
    }
    state[side].monsters[idx] = null;
    // Leaving the field clears per-summon / temporary state (per-Duel guards stay spent)
    m.tempAtkMod = 0; m.tempDefMod = 0; m.loneWolfUsed = false; m.rangerEvadeUsedTurn = -1;
    m.tempBattleProtectTurn = -1; m.tempTrapImmuneTurn = -1; m.churchNoDirectTurn = -1; m.churchControlledTurn = -1; m.attacksThisTurn = 0;
    if (opts && opts.banish) {
      state[side].banished = state[side].banished || [];
      state[side].banished.push(m);
      state.telemetry.banished++;
    } else {
      state[side].gy.push(m);
    }
    state.telemetry.destroyed++;
    if (d.id === "fld_carrier" && opts && opts.byBattle) {
      spawnTokens(state, side, db, 2);
    }
    if (d.hiveMindCollapse || d.id === "fld_gravemind" || d.id === "fld_proto_keyes") {
      for (let i = 0; i < 5; i++) {
        const t = state[side].monsters[i];
        if (t && t.id === "fld_infection_token") state[side].monsters[i] = null;
      }
      deal(state, side, 800, "hive_mind_collapse");
      state.telemetry.hiveCollapses = (state.telemetry.hiveCollapses || 0) + 1;
    }
  }

  function spawnTokens(state, side, db, count) {
    if (!db.fld_infection_token) return;
    for (let i = 0; i < count; i++) {
      const slot = emptySlot(state[side].monsters);
      if (slot === -1) break;
      const t = mkCard(db, "fld_infection_token", side, 900000 + state.turn * 10 + i);
      t.summonTurn = state.turn;
      state[side].monsters[slot] = t;
      state.telemetry.tokensSpawned++;
    }
  }

  /** v1.5-2G: Luminary — controller's 3rd Standby destroys it (turnsLeft starts at 3 on play). */
  function tickLuminary(state, controllerSide) {
    if (!state || state.gameOver) return;
    for (let i = 0; i < 5; i++) {
      const st = state[controllerSide].st[i];
      if (!st || st.faceDown || st.id !== "neu_luminary") continue;
      const left = typeof st.luminaryTurnsLeft === "number" ? st.luminaryTurnsLeft : 3;
      st.luminaryTurnsLeft = left - 1;
      if (st.luminaryTurnsLeft <= 0) {
        state[controllerSide].st[i] = null;
        state[controllerSide].gy.push(st);
        log(state, "Luminary faded");
      }
    }
  }

  /** v1.5-2G: deterministic discard (removes the last card in hand). */
  function simDiscard(state, side, n) {
    let d = 0;
    for (let k = 0; k < (n || 1); k++) {
      if (!state[side].hand.length) break;
      const c = state[side].hand.pop();
      state[side].gy.push(c);
      d++;
    }
    return d;
  }

  /** v1.5-2G: RANK UP + battle-trigger disruptions (Headhunter face-down pop, Field Marshal discard) after a battle kill. */
  function simBattleTriggers(state, db, side, atkMon) {
    const enh = opp(side);
    const d = defOf(db, atkMon);
    if (d.rankUp && atkMon.rankUpUsedTurn !== state.turn) {
      const myAtk = d.atk || 0;
      const pool = state[side].deck.filter(c => defOf(db, c).cardType === "Monster" && hasTag(db, c, d.rankUp.tag) && (defOf(db, c).level || 0) <= 6 && (defOf(db, c).atk || 0) > myAtk && !defOf(db, c).isToken)
        .sort((a, b) => (defOf(db, b).atk || 0) - (defOf(db, a).atk || 0));
      const aIdx = state[side].monsters.findIndex(m => m && m.uid === atkMon.uid);
      if (pool.length && aIdx >= 0) {
        const picked = pool[0];
        const di = state[side].deck.findIndex(c => c.uid === picked.uid);
        const carry = [];
        for (let i = 0; i < 5; i++) {
          const st = state[side].st[i];
          if (st && st.equipTargetUid === atkMon.uid) { st.equipTargetUid = null; carry.push(st); }
        }
        state[side].deck.splice(di, 1);
        destroyMon(state, side, aIdx, db, {});
        picked.owner = side; picked.pos = "ATK"; picked.faceDown = false; picked.summonTurn = state.turn; picked.rankUpSickTurn = state.turn; picked.attacksThisTurn = 0;
        state[side].monsters[aIdx] = picked;
        for (const eq of carry) {
          const ed = defOf(db, eq);
          const take = ed.cardType === "Spell" && ed.subType === "Equip" && !(ed.equipToOpponent || ed.curseEquip) && canEquip(state, db, side, eq, picked);
          if (take) eq.equipTargetUid = picked.uid; else state[side].hand.push(eq);
        }
        state.telemetry.played[d.id] = (state.telemetry.played[d.id] || 0) + 1;
        log(state, `${side} RANK UP ${d.name} → ${defOf(db, picked).name}`);
        state._activityThisTurn = true;
        return; // climber was tributed; its own battle triggers do not fire
      }
    }
    if (d.battleTrigger === "backrow" && atkMon.battleTriggerUsedTurn !== state.turn) {
      const si = state[enh].st.findIndex(st => st && st.faceDown);
      const mi = state[enh].monsters.findIndex(m => m && m.faceDown);
      if (si >= 0) {
        const gone = state[enh].st[si];
        state[enh].st[si] = null; gone.faceDown = false; state[enh].gy.push(gone);
        atkMon.battleTriggerUsedTurn = state.turn;
        state.telemetry.played[d.id] = (state.telemetry.played[d.id] || 0) + 1;
        log(state, `${side} Headhunter pops a face-down S/T`);
      } else if (mi >= 0) {
        destroyMon(state, enh, mi, db, {});
        atkMon.battleTriggerUsedTurn = state.turn;
        state.telemetry.played[d.id] = (state.telemetry.played[d.id] || 0) + 1;
        log(state, `${side} Headhunter pops a face-down monster`);
      }
    } else if (d.battleTrigger === "discard" && atkMon.battleTriggerUsedTurn !== state.turn) {
      atkMon.battleTriggerUsedTurn = state.turn;
      const n = simDiscard(state, enh, 1);
      if (n) {
        state.telemetry.played[d.id] = (state.telemetry.played[d.id] || 0) + 1;
        log(state, `${side} Field Marshal forces a random discard`);
      }
    }
  }

  function equipsFor(state, side, uid) {
    const out = [];
    for (const s of ["player", "ai"]) {
      state[s].st.forEach((st, idx) => {
        if (st && st.equipTargetUid === uid) out.push({ st, side: s, idx });
      });
    }
    return out;
  }

  function effStats(state, db, mon, side, isAttacking, oppMon) {
    const d = defOf(db, mon);
    let atk = (d.atk || 0) + (mon.permAtkMod || 0) + (mon.tempAtkMod || 0);
    let def = (d.def || 0) + (mon.permDefMod || 0) + (mon.tempDefMod || 0);
    let piercing = !!d.piercing;
    const eqs = equipsFor(state, side, mon.uid);
    // simplified auras
    if (hasTag(db, mon, "Spartan") && mons(state, side).some(m => m.uid !== mon.uid && m.id === "unsc_carter")) { atk += 200; def += 200; } // v1.5-2F: Carter aura +200
    if (hasTag(db, mon, "Flood") && state[side].st.some(st => st && !st.faceDown && st.id === "fld_biomass")) atk += 200; // Flood Biomass Continuous: face-up Flood +200 ATK
    if (hasTag(db, mon, "Elite") && mons(state, side).some(m => m.uid !== mon.uid && m.id === "cov_honorguard")) atk += 300;
    if (d.id === "sen_enforcer" && state.field) def += 400;
    if (equipsFor(state, side, mon.uid).some(e => e.st.id === "sen_lure")) def += 300;
    if (equipsFor(state, side, mon.uid).some(e => e.st.id === "sen_beam")) { atk += 300; def += 400; }
    if (equipsFor(state, side, mon.uid).some(e => e.st.id === "neu_rvb_tucker_sword")) { atk += 500; piercing = true; }
    if (equipsFor(state, side, mon.uid).some(e => e.st.id === "neu_rvb_sheila")) atk += 500;
    if (equipsFor(state, side, mon.uid).some(e => e.st.id === "neu_rvb_grifball")) atk += 400;
    if (mon.texAtkPenaltyUntil != null && state.turn <= mon.texAtkPenaltyUntil) atk -= 500;
    if (state.field) {
      const f = state.field.id;
      if (f === "fld_library" && hasTag(db, mon, "Flood")) atk += 300;
      if (f === "fld_infested_hc") { if (hasTag(db, mon, "Flood")) atk += 200; else atk -= 200; }
      if (f === "sen_ark" && (hasTag(db, mon, "Sentinel") || hasTag(db, mon, "Forerunner"))) def += 400;
      if (f === "cov_delta_halo") {
        if (hasTag(db, mon, "Covenant")) atk += 300;
        if (hasTag(db, mon, "Flood")) atk -= 300;
      }
      if (f === "cov_sanghelios" && hasTag(db, mon, "Elite")) { atk += 300; def += 300; }
      if (f === "cov_highcharity" && hasTag(db, mon, "Covenant")) atk += 300;
      if ((f === "unsc_autumn" || f === "unsc_reach") && hasTag(db, mon, "UNSC")) { atk += 200; def += 200; }
    }
    for (const { st } of eqs) {
      const boost = EQUIP_ATK[st.id];
      if (boost) {
        atk += boost.atk || 0;
        def += boost.def || 0;
        if (boost.pierce) piercing = true;
      }
      if (isAttacking && oppMon && hasTag(db, oppMon, "Flood")) {
        if (st.id === "unsc_flamer" || st.id === "unsc_m90") atk += 700;
        if (st.id === "sen_beam") atk += 600;
        if (st.id === "cov_plasma_rifle") atk += 500;
        if (st.id === "cov_sword") atk += 400;
        if (st.id === "cov_fuel_rod") atk += 300;
      }
    }
    if (isAttacking && oppMon && hasTag(db, oppMon, "Flood") && (d.vsFloodBonus || hasTag(db, mon, "Sentinel") || d.banishesFloodByBattle)) {
      atk += d.id === "sen_enforcer" ? 600 : (d.id === "sen_major" || d.id === "sen_super" ? 500 : 400);
    }
    if (isAttacking && oppMon && hasTag(db, oppMon, "Flood") && d.banishesFloodByBattle) {
      // flag consumed in battle()
    }
    // v1.5-2G: Overshield doubles ATK/DEF only while this monster is being attacked
    if (mon.overshieldTurn === state.turn && !isAttacking) { atk *= 2; def *= 2; }
    return { atk, def, piercing };
  }

  const EQUIP_ATK = {
    unsc_warthog: { atk: 400 }, unsc_scorpion: { atk: 700, def: 700, pierce: true },
    unsc_flamer: { atk: 400 }, unsc_sniper: { atk: 300 }, unsc_br55: { atk: 400 },
    unsc_m6d: { atk: 300 }, unsc_m90: { atk: 350 }, unsc_spartan_laser: { atk: 900, pierce: true },
    unsc_falcon: { atk: 500 }, unsc_elephant: { atk: 600, def: 500 }, unsc_ma5b: { atk: 350 },
    unsc_spnkr: { atk: 800, pierce: true }, unsc_s2_sniper: { atk: 400 },
    cov_ghost: { atk: 300 }, cov_banshee: { atk: 500 }, cov_chopper: { atk: 400, pierce: true },
    cov_wraith: { atk: 700, def: 500, pierce: true }, cov_sword: { atk: 500, pierce: true },
    cov_carbine: { atk: 400 }, cov_plasma_rifle: { atk: 350 }, cov_fuel_rod: { atk: 700, pierce: true },
    cov_brute_shot: { atk: 500 }, cov_beam_rifle: { atk: 450 }, cov_spiker: { atk: 300 },
    cov_spectre: { atk: 450 }, cov_shade: { atk: 200, def: 700 }, cov_grav_hammer: { atk: 600 },
    sen_beam: { atk: 400 }, neu_hardlight: { def: 800 }
  };

  function canEquip(state, db, side, equip, mon) {
    if (!equip || !mon || mon.faceDown) return false;
    const d = defOf(db, equip);
    if (d._simDisabled) return false;
    if (d.minEquipLevel && (defOf(db, mon).level || 0) < d.minEquipLevel) return false;
    // Curse equips target opponent monsters
    if (d.equipToOpponent || d.curseEquip) {
      if (mon.owner === side) return false;
      // mon.owner may be unset — infer from board
      const onSelf = state[side].monsters.some(m => m && m.uid === mon.uid);
      if (onSelf) return false;
      return !equipsFor(state, opp(side), mon.uid).some(e => e.st.id === equip.id)
        && !equipsFor(state, side, mon.uid).some(e => e.st.id === equip.id);
    }
    const eqs = equipsFor(state, side, mon.uid);
    let w = 0, v = 0;
    for (const e of eqs) {
      if (hasTag(db, e.st, "Vehicle")) v++;
      else if (hasTag(db, e.st, "Weapon")) w++;
    }
    const maxW = defOf(db, mon).dualWield ? 2 : 1;
    if (hasTag(db, equip, "Vehicle")) return v < 1;
    if (hasTag(db, equip, "Weapon")) return w < maxW;
    if (d.grifball || d.tauntEquip) return true;
    return eqs.length < 2;
  }

  function summon(state, db, side, handIdx, pos) {
    const c = state[side].hand[handIdx];
    if (!c) return false;
    const d = defOf(db, c);
    if (d.cardType !== "Monster" || d._simDisabled || d.specialSummonOnly) return false;
    const cost = requiredTributes(d.level || 4);
    if (cost > countM(state, side)) return false;
    if (cost === 0 && emptySlot(state[side].monsters) === -1) return false;
    // tribute weakest
    for (let t = 0; t < cost; t++) {
      const alive = mons(state, side).slice().sort((a, b) => (defOf(db, a).atk || 0) - (defOf(db, b).atk || 0));
      if (!alive.length) return false;
      const idx = state[side].monsters.findIndex(m => m && m.uid === alive[0].uid);
      destroyMon(state, side, idx, db, {});
      state.telemetry.tributes++;
    }
    const slot = emptySlot(state[side].monsters);
    if (slot === -1) return false;
    state[side].hand.splice(handIdx, 1);
    c.pos = pos || "ATK";
    c.faceDown = false;
    c.summonTurn = state.turn;
    c.attacksThisTurn = 0;
    c.loneWolfUsed = false; c.churchControlledTurn = -1; c.churchNoDirectTurn = -1; // fresh summon
    state[side].monsters[slot] = c;
    state[side].normalSummonUsed = true;
    state.telemetry.played[c.id] = (state.telemetry.played[c.id] || 0) + 1;
    if ((d.level || 0) >= 7) state.telemetry.bossSummons++;
    log(state, `${side} summons ${d.name}`);
    return true;
  }

  function playField(state, db, side, handIdx) {
    const c = state[side].hand[handIdx];
    if (!c) return false;
    const d = defOf(db, c);
    if (d.subType !== "Field") return false;
    if (state.field) state[state.fieldOwner].gy.push(state.field);
    state[side].hand.splice(handIdx, 1);
    c.faceDown = false;
    state.field = c;
    state.fieldOwner = side;
    state.telemetry.played[c.id] = (state.telemetry.played[c.id] || 0) + 1;
    log(state, `${side} field ${d.name}`);
    return true;
  }

  function playEquip(state, db, side, handIdx, mon) {
    const c = state[side].hand[handIdx];
    if (!c || !canEquip(state, db, side, c, mon)) return false;
    const slot = emptySlot(state[side].st);
    if (slot === -1) return false;
    state[side].hand.splice(handIdx, 1);
    c.equipTargetUid = mon.uid;
    c.faceDown = false;
    state[side].st[slot] = c;
    state.telemetry.played[c.id] = (state.telemetry.played[c.id] || 0) + 1;
    // Spartan Laser on-equip: destroy 1 face-up Continuous (prefer Array)
    if (c.id === "unsc_spartan_laser") {
      const stSlots = state[opp(side)].st;
      let si = stSlots.findIndex(st => st && !st.faceDown && st.id === "sen_array");
      if (si < 0) si = stSlots.findIndex(st => st && !st.faceDown && defOf(db, st).subType === "Continuous");
      if (si >= 0) {
        const gone = stSlots[si];
        stSlots[si] = null;
        state[opp(side)].gy.push(gone);
        log(state, `${side} Spartan Laser cut ${gone.id}`);
      }
    }
    return true;
  }

  function trySimpleSpell(state, db, side, handIdx, opts) {
    const c = state[side].hand[handIdx];
    if (!c) return false;
    const d = defOf(db, c);
    if (d.cardType !== "Spell" || d.subType === "Equip" || d.subType === "Field") return false;
    if (d._simDisabled) return false;
    // simplified effects
    let did = false;
    if (d.id === "cov_glassing" || d.id === "neu_emp" || d.id === "neu_plasma_overload") {
      // Prefer popping Array / Continuous, then any S/T
      const stSlots = state[opp(side)].st;
      let si = stSlots.findIndex(st => st && st.id === "sen_array");
      if (si < 0) si = stSlots.findIndex(st => st && !st.faceDown && defOf(db, st).subType === "Continuous");
      // Hold Glassing/Overload for Continuous/Array — unless Flood purge opt-in.
      if (si < 0 && d.id !== "neu_emp" && d.id !== "neu_plasma_overload") {
        if (d.id === "cov_glassing" && opts && opts.glassingPurge) si = stSlots.findIndex(Boolean);
        else if (d.id !== "cov_glassing") si = stSlots.findIndex(Boolean);
      }
      if (d.id === "neu_emp") {
        // Opponent Equips only (v1.5-2A8), then 1 Continuous. Fire when Cont or opp Equip present.
        const oppEquip = stSlots.some(st => st && !st.faceDown && defOf(db, st).subType === "Equip");
        const worthIt = si >= 0 || oppEquip;
        if (worthIt) {
          for (let idx = stSlots.length - 1; idx >= 0; idx--) {
            const st = stSlots[idx];
            if (st && !st.faceDown && defOf(db, st).subType === "Equip") {
              stSlots[idx] = null;
              state[opp(side)].gy.push(st);
            }
          }
          si = stSlots.findIndex(st => st && st.id === "sen_array");
          if (si < 0) si = stSlots.findIndex(st => st && !st.faceDown && defOf(db, st).subType === "Continuous");
          if (si >= 0) {
            const gone = stSlots[si];
            stSlots[si] = null;
            state[opp(side)].gy.push(gone);
          }
          did = true;
        }
      } else if (si >= 0) {
        const gone = stSlots[si];
        stSlots[si] = null;
        state[opp(side)].gy.push(gone);
        state.telemetry.played[d.id] = (state.telemetry.played[d.id] || 0) + 1;
        did = true;
      } else if (d.id === "cov_glassing" && state.field) {
        state.field = null; state.fieldOwner = null; did = true;
      } else if (d.id === "cov_glassing" && opts && opts.glassingPurge) {
        // Orbital purge with no backrow: still banish GY for burn
        did = state[opp(side)].gy.some(c => defOf(db, c).cardType === "Monster");
      }
      if (d.id === "cov_glassing") {
        let burned = 0;
        for (let k = 0; k < 3; k++) {
          const gi = state[opp(side)].gy.findIndex(c => defOf(db, c).cardType === "Monster");
          if (gi >= 0) { state[opp(side)].banished.push(state[opp(side)].gy.splice(gi, 1)[0]); burned++; }
        }
        if (burned) deal(state, opp(side), burned * 200, "glassing");
        if (burned && opts && opts.glassingPurge) did = true;
      }
      if (did) {
        state[side].hand.splice(handIdx, 1);
        state[side].gy.push(c);
        state.telemetry.played[d.id] = (state.telemetry.played[d.id] || 0) + 1;
        return true;
      }
    }
    if (d.id === "fld_spore") {
      // Prefer Array/Continuous, else ATK≤1800 monster (approx via destroy top threat if ≤1800)
      const stSlots = state[opp(side)].st;
      let si = stSlots.findIndex(st => st && st.id === "sen_array");
      if (si < 0) si = stSlots.findIndex(st => st && !st.faceDown && defOf(db, st).subType === "Continuous");
      if (si >= 0) {
        const gone = stSlots[si];
        stSlots[si] = null;
        state[opp(side)].gy.push(gone);
        did = true;
      } else {
        const oppM = mons(state, opp(side)).filter(m => !m.faceDown && (defOf(db, m).atk || 0) <= 1800)
          .sort((a, b) => {
            const score = (m) => (m.id === "sen_spark" ? 10000 : 0) + (defOf(db, m).atk || 0);
            return score(b) - score(a);
          });
        if (oppM.length) {
          const idx = state[opp(side)].monsters.findIndex(m => m && m.uid === oppM[0].uid);
          destroyMon(state, opp(side), idx, db, {});
          did = true;
        }
      }
      if (did) spawnTokens(state, side, db, 1);
    }
    if (["sen_containment", "sen_pulse", "unsc_mac", "neu_legendary"].includes(d.id)) {
      const oppM = mons(state, opp(side)).slice().sort((a, b) => {
        const score = (m) => (m.id === "sen_spark" ? 10000 : 0) + (m.id === "sen_enforcer" ? 500 : 0) + (defOf(db, m).atk || 0);
        return score(b) - score(a);
      });
      if (oppM.length) {
        const idx = state[opp(side)].monsters.findIndex(m => m && m.uid === oppM[0].uid);
        if (d.id === "sen_pulse") {
          // temporary atk loss approximated as 500 burn instead if no face-up flood
          deal(state, opp(side), 500, d.id);
        } else if (d.id === "neu_legendary") {
          oppM[0].tempAtkMod -= Math.floor((defOf(db, oppM[0]).atk || 0) / 2);
        } else {
          destroyMon(state, opp(side), idx, db, {});
        }
        did = true;
      }
    }
    if (d.id === "fld_dispersal" || d.id === "fld_infestation") {
      if (d.id === "fld_dispersal") spawnTokens(state, side, db, 2);
      if (d.id === "fld_infestation") {
        // revive/take weak approximation: spawn token + mark infestation
        spawnTokens(state, side, db, 1);
        state.telemetry.infestations++;
      }
      did = true;
    }
    if (d.id === "sen_assembler") {
      // summon a low sentinel from deck
      const ix = state[side].deck.findIndex(x => defOf(db, x).cardType === "Monster" && (defOf(db, x).level || 4) <= 4 && hasTag(db, x, "Sentinel"));
      if (ix >= 0 && emptySlot(state[side].monsters) !== -1) {
        const card = state[side].deck.splice(ix, 1)[0];
        const slot = emptySlot(state[side].monsters);
        card.summonTurn = state.turn;
        state[side].monsters[slot] = card;
        did = true;
      }
    }
    if (d.id === "cov_twoscarabs") {
      if (emptySlot(state[side].monsters) !== -1 && db.cov_scarab_token) {
        const slot = emptySlot(state[side].monsters);
        const t = mkCard(db, "cov_scarab_token", side, 800000 + state.turn);
        t.summonTurn = state.turn;
        state[side].monsters[slot] = t;
        did = true;
      }
    }
    // burn stubs + Archer backrow prefer Continuous/Array
    if (d.id === "unsc_archer") {
      deal(state, opp(side), 800, d.id);
      const stSlots = state[opp(side)].st;
      let si = stSlots.findIndex(st => st && st.id === "sen_array");
      if (si < 0) si = stSlots.findIndex(st => st && !st.faceDown && defOf(db, st).subType === "Continuous");
      if (si < 0) si = stSlots.findIndex(Boolean);
      if (si >= 0) {
        const gone = stSlots[si];
        stSlots[si] = null;
        state[opp(side)].gy.push(gone);
      }
      did = true;
    }
    if (d.id === "cov_firebomb") {
      deal(state, opp(side), 500, d.id);
      did = true;
    }
    if (d.id === "unsc_frag") {
      // 2F: M9 Frag Grenade — destroy 1 face-up opponent monster with DEF <= 1600 (effective DEF)
      const fragT = mons(state, opp(side)).filter(m => effStats(state, db, m, opp(side), false, null).def <= 1600)
        .sort((a, b) => (defOf(db, b).atk || 0) - (defOf(db, a).atk || 0));
      if (fragT.length) {
        const idx = state[opp(side)].monsters.findIndex(m => m && m.uid === fragT[0].uid);
        if (idx >= 0) { destroyMon(state, opp(side), idx, db, {}); did = true; }
      }
    }
    // —— v1.5-2F reworked spells ——
    if (d.id === "cov_grunt_suicide") {
      // Tribute 1 face-up Grunt; destroy 1 face-up opponent monster with ATK <= 2500, then 400 BURN
      const grunts = mons(state, side).filter(m => hasTag(db, m, "Grunt"));
      const targets = mons(state, opp(side)).filter(m => effStats(state, db, m, opp(side), false, null).atk <= 2500)
        .sort((a, b) => (defOf(db, b).atk || 0) - (defOf(db, a).atk || 0));
      if (grunts.length && targets.length) {
        const weakest = grunts.slice().sort((a, b) => (defOf(db, a).atk || 0) - (defOf(db, b).atk || 0))[0];
        const gi = state[side].monsters.findIndex(m => m && m.uid === weakest.uid);
        const ti = state[opp(side)].monsters.findIndex(m => m && m.uid === targets[0].uid);
        if (gi >= 0 && ti >= 0) {
          destroyMon(state, side, gi, db, {});
          destroyMon(state, opp(side), ti, db, {});
          deal(state, opp(side), 400, "grunt_suicide");
          did = true;
        }
      }
    }
    if (d.id === "cov_pink_mist") {
      // Destroy 1 face-up opponent monster with DEF <= 1800, then 300 BURN
      const targets = mons(state, opp(side)).filter(m => effStats(state, db, m, opp(side), false, null).def <= 1800)
        .sort((a, b) => (defOf(db, b).atk || 0) - (defOf(db, a).atk || 0));
      if (targets.length) {
        const ti = state[opp(side)].monsters.findIndex(m => m && m.uid === targets[0].uid);
        if (ti >= 0) { destroyMon(state, opp(side), ti, db, {}); deal(state, opp(side), 300, "pink_mist"); did = true; }
      }
    }
    if (d.id === "cov_jiralhanae_rage") {
      // +400 ATK to a Brute (+800 with another face-up Brute), Trap-immune + battle guard this turn
      const brutes = mons(state, side).filter(m => hasTag(db, m, "Brute"));
      if (brutes.length) {
        const target = brutes.slice().sort((a, b) => (defOf(db, b).atk || 0) - (defOf(db, a).atk || 0))[0];
        const other = brutes.some(m => m.uid !== target.uid);
        target.tempAtkMod += other ? 800 : 400;
        target.tempTrapImmuneTurn = state.turn;
        target.tempBattleProtectTurn = state.turn;
        did = true;
      }
    }
    if (d.id === "unsc_objective_survive") {
      // UNSC monsters cannot be destroyed by battle during your opponent's next turn; draw 1 if you control a Spartan
      state.objectiveSurvive = state.objectiveSurvive || { player: -1, ai: -1 };
      state.objectiveSurvive[side] = state.turn + 1; // played on your own turn -> protects the opponent's next turn
      if (mons(state, side).some(m => hasTag(db, m, "Spartan"))) draw(state, side, 1, db);
      did = true;
    }
    if (d.id === "unsc_boom_headshot") {
      const oppM = mons(state, opp(side)).filter(m => {
        if (m.faceDown) return false;
        const def = (defOf(db, m).def || 0) + (m.permDefMod || 0) + (m.tempDefMod || 0);
        if (def <= 1600) return true;
        return def <= 2000 && (hasTag(db, m, "Sentinel") || hasTag(db, m, "Forerunner"));
      }).sort((a, b) => {
        const score = (m) => (m.id === "sen_spark" ? 10000 : 0) + (defOf(db, m).atk || 0);
        return score(b) - score(a);
      });
      if (oppM.length) {
        const idx = state[opp(side)].monsters.findIndex(m => m && m.uid === oppM[0].uid);
        destroyMon(state, opp(side), idx, db, {});
        deal(state, opp(side), 400, "boom");
        did = true;
      }
    }
    if (!did && d.subType === "Continuous") {
      const slot = emptySlot(state[side].st);
      if (slot === -1) return false;
      // AI/sim: do not re-set Famine forever after one activation
      if (c.id === "neu_skull_famine" && state[side].faminePlayed) return false;
      state[side].hand.splice(handIdx, 1);
      c.faceDown = false;
      if (c.id === "sen_array") { c.arrayCounters = 0; c.arrayDelayCounters = 0; }
      if (c.id === "neu_skull_famine") {
        c.famineStandbysLeft = 3;
        state[side].faminePlayed = true;
      }
      state[side].st[slot] = c;
      state.telemetry.played[c.id] = (state.telemetry.played[c.id] || 0) + 1;
      return true;
    }
    // Respawn: SS best GY monster (max 1 copy — Monster Reborn style)
    if (d.id === "neu_respawn") {
      const slot = emptySlot(state[side].monsters);
      const pool = state[side].gy.filter(x => defOf(db, x) && defOf(db, x).cardType === "Monster" && !defOf(db, x).isToken);
      if (slot === -1 || !pool.length) return false;
      pool.sort((a, b) => (defOf(db, b).atk || 0) - (defOf(db, a).atk || 0));
      const pick = pool[0];
      const gi = state[side].gy.findIndex(x => x.uid === pick.uid);
      if (gi < 0) return false;
      state[side].hand.splice(handIdx, 1);
      state[side].gy.push(c);
      const sp = state[side].gy.splice(gi, 1)[0];
      sp.pos = "ATK"; sp.faceDown = false; sp.summonTurn = state.turn; sp.attacksThisTurn = 0;
      state[side].monsters[slot] = sp;
      state.telemetry.played[c.id] = (state.telemetry.played[c.id] || 0) + 1;
      log(state, `${side} respawn ${defOf(db, sp).name}`);
      return true;
    }
    // 2F: Church – Alpha Ghost (Normal Spell): take control of 1 face-up opponent monster until the End Phase; it cannot attack directly this turn
    if (d.id === "neu_rvb_church") {
      const slot = emptySlot(state[side].monsters);
      if (slot === -1) return false;
      const oppMon = mons(state, opp(side)).filter(m => !defOf(db, m).untargetableByEffects)
        .sort((a, b) => (defOf(db, b).atk || 0) - (defOf(db, a).atk || 0))[0];
      if (!oppMon) return false;
      const oi = state[opp(side)].monsters.findIndex(m => m && m.uid === oppMon.uid);
      if (oi < 0) return false;
      state[side].hand.splice(handIdx, 1);
      state[side].gy.push(c);
      state[opp(side)].monsters[oi] = null;
      oppMon.churchControlledTurn = state.turn;
      oppMon.churchNoDirectTurn = state.turn;
      oppMon.attacksThisTurn = 0;
      state[side].monsters[slot] = oppMon;
      state.telemetry.played[c.id] = (state.telemetry.played[c.id] || 0) + 1;
      log(state, `${side} Church – Alpha Ghost takes ${defOf(db, oppMon).name} until End Phase`);
      return true;
    }
    // v1.5-2G: Breach Charge — banish 1 opponent S/T (face-down allowed)
    if (d.id === "neu_breach_charge") {
      const stSlots = state[opp(side)].st;
      let si = stSlots.findIndex(st => st && st.id === "sen_array");
      if (si < 0) si = stSlots.findIndex(st => st && !st.faceDown && defOf(db, st).subType === "Continuous");
      if (si < 0) si = stSlots.findIndex(Boolean);
      if (si < 0) return false;
      const gone = stSlots[si];
      stSlots[si] = null; gone.faceDown = false;
      state[opp(side)].banished.push(gone);
      state[side].hand.splice(handIdx, 1);
      state[side].gy.push(c);
      state.telemetry.played[d.id] = (state.telemetry.played[d.id] || 0) + 1;
      log(state, `${side} Breach Charge banishes ${gone.id}`);
      return true;
    }
    // v1.5-2G: Field Commission — Tribute 1 Spartan → higher-ATK Lv≤6 Spartan from Deck (no attack this turn)
    if (d.id === "unsc_field_commission") {
      const spartans = mons(state, side).filter(m => !m.faceDown && hasTag(db, m, "Spartan"))
        .sort((a, b) => (defOf(db, a).atk || 0) - (defOf(db, b).atk || 0));
      for (const trib of spartans) {
        const pool = state[side].deck.filter(x => defOf(db, x).cardType === "Monster" && hasTag(db, x, "Spartan") && (defOf(db, x).level || 0) <= 6 && (defOf(db, x).atk || 0) > (defOf(db, trib).atk || 0))
          .sort((a, b) => (defOf(db, b).atk || 0) - (defOf(db, a).atk || 0));
        if (!pool.length) continue;
        const ti = state[side].monsters.findIndex(m => m && m.uid === trib.uid);
        if (ti < 0) continue;
        const picked = pool[0];
        const di = state[side].deck.findIndex(x => x.uid === picked.uid);
        const carry = [];
        for (let i = 0; i < 5; i++) {
          const st = state[side].st[i];
          if (st && st.equipTargetUid === trib.uid) { st.equipTargetUid = null; carry.push(st); }
        }
        state[side].hand.splice(handIdx, 1);
        state[side].gy.push(c);
        state[side].deck.splice(di, 1);
        destroyMon(state, side, ti, db, {});
        picked.owner = side; picked.pos = "ATK"; picked.faceDown = false; picked.summonTurn = state.turn; picked.rankUpSickTurn = state.turn; picked.attacksThisTurn = 0;
        state[side].monsters[ti] = picked;
        for (const eq of carry) {
          const ed = defOf(db, eq);
          const take = ed.cardType === "Spell" && ed.subType === "Equip" && !(ed.equipToOpponent || ed.curseEquip) && canEquip(state, db, side, eq, picked);
          if (take) eq.equipTargetUid = picked.uid; else state[side].hand.push(eq);
        }
        state.telemetry.played[d.id] = (state.telemetry.played[d.id] || 0) + 1;
        log(state, `${side} Field Commission → ${defOf(db, picked).name}`);
        return true;
      }
      return false;
    }
    // 2E2: Forge Mode (Ultra, max 1) — any card from either GY: 1500+ ATK monster first, else Spell, else Trap, else best monster
    if (d.id === "neu_forge_mode") {
      const all = [
        ...state[opp(side)].gy.map(x => ({ c: x, from: opp(side) })),
        ...state[side].gy.map(x => ({ c: x, from: side }))
      ];
      const slot = emptySlot(state[side].monsters);
      const mPool = all.filter(x => defOf(db, x.c).cardType === "Monster" && !defOf(db, x.c).isToken)
        .sort((a, b) => (defOf(db, b.c).atk || 0) - (defOf(db, a.c).atk || 0));
      const sPool = all.filter(x => defOf(db, x.c).cardType === "Spell")
        .sort((a, b) => (defOf(db, a.c).subType === "Equip" ? 1 : 0) - (defOf(db, b.c).subType === "Equip" ? 1 : 0));
      const tPool = all.filter(x => defOf(db, x.c).cardType === "Trap");
      let pick = null;
      if (slot !== -1 && mPool.length && (defOf(db, mPool[0].c).atk || 0) >= 1500) pick = mPool[0];
      else if (sPool.length) pick = sPool[0];
      else if (tPool.length) pick = tPool[0];
      else if (slot !== -1 && mPool.length) pick = mPool[0];
      if (!pick) return false;
      const fromGy = state[pick.from].gy;
      const gi = fromGy.findIndex(x => x.uid === pick.c.uid);
      if (gi < 0) return false;
      state[side].hand.splice(handIdx, 1);
      fromGy.splice(gi, 1);
      state[side].gy.push(c);
      const taken = pick.c;
      if (defOf(db, taken).cardType === "Monster") {
        taken.pos = "ATK"; taken.faceDown = false; taken.summonTurn = state.turn; taken.attacksThisTurn = 0;
        taken.loneWolfUsed = false; taken.churchControlledTurn = -1; taken.churchNoDirectTurn = -1;
        state[side].monsters[slot] = taken;
      } else {
        state[side].hand.push(taken);
      }
      state.telemetry.played[c.id] = (state.telemetry.played[c.id] || 0) + 1;
      log(state, `${side} Forge Mode takes ${defOf(db, taken).name} from ${pick.from === side ? "own" : "opponent"} GY`);
      return true;
    }
    // Archive Array accelerators
    if (d.id === "sen_index") {
      if (!findArray(state, side)) return false;
      state[side].hand.splice(handIdx, 1);
      state[side].banished = state[side].banished || [];
      state[side].banished.push(c);
      advanceArray(state, side, 4, "index");
      draw(state, side, 1, db);
      state.telemetry.played[c.id] = (state.telemetry.played[c.id] || 0) + 1;
      state.telemetry.indexPlays = (state.telemetry.indexPlays || 0) + 1;
      return true;
    }
    if (d.id === "sen_maw") {
      state[side].hand.splice(handIdx, 1);
      state[side].banished = state[side].banished || [];
      state[side].banished.push(c);
      const forceRemove = !!(opts && opts.mawRemove);
      if (!forceRemove && findArray(state, side)) advanceArray(state, side, 1, "maw");
      else if (!forceRemove && findArray(state, opp(side))) {
        const oa = findArray(state, opp(side));
        oa.arrayDelayCounters = (oa.arrayDelayCounters || 0) + 2;
      } else {
        const oppM = mons(state, opp(side)).slice().sort((a, b) => (defOf(db, b).atk || 0) - (defOf(db, a).atk || 0));
        if (oppM.length) {
          const idx = state[opp(side)].monsters.findIndex(m => m && m.uid === oppM[0].uid);
          destroyMon(state, opp(side), idx, db, {});
        }
      }
      state.telemetry.played[c.id] = (state.telemetry.played[c.id] || 0) + 1;
      state.telemetry.mawPlays = (state.telemetry.mawPlays || 0) + 1;
      return true;
    }
    if (d.id === "sen_delta") {
      state[side].hand.splice(handIdx, 1);
      state[side].gy.push(c);
      draw(state, side, 2, db);
      if (state[side].hand.length) {
        const disc = state[side].hand.pop();
        state[side].gy.push(disc);
      }
      state.telemetry.played[c.id] = (state.telemetry.played[c.id] || 0) + 1;
      return true;
    }
    if (d.id === "fld_monument") {
      const floods = mons(state, side).filter(m => hasTag(db, m, "Flood"));
      const proto = floods.find(m => m.id === "fld_proto_keyes");
      if (!proto && floods.length < 2) return false;
      const spellUid = c.uid;
      const trib = proto ? [proto] : floods.slice(0, 2);
      for (const t of trib) {
        const idx = state[side].monsters.findIndex(m => m && m.uid === t.uid);
        destroyMon(state, side, idx, db, {});
      }
      let host = null;
      for (const zone of ["hand", "deck", "gy"]) {
        const zi = state[side][zone].findIndex(c2 => c2.id === "fld_gravemind");
        if (zi !== -1) { host = state[side][zone].splice(zi, 1)[0]; break; }
      }
      const hi = state[side].hand.findIndex(x => x && x.uid === spellUid);
      if (hi !== -1) state[side].gy.push(state[side].hand.splice(hi, 1)[0]);
      const slot = emptySlot(state[side].monsters);
      if (host && slot !== -1) {
        host.summonTurn = state.turn;
        state[side].monsters[slot] = host;
        state.telemetry.bossSummons++;
      }
      state.telemetry.played[c.id] = (state.telemetry.played[c.id] || 0) + 1;
      return true;
    }
    if (d.id === "fld_floodgate") {
      state[side].hand.splice(handIdx, 1);
      state[side].gy.push(c);
      for (let i = 0; i < 2 && state[side].deck.length; i++) state[side].gy.push(state[side].deck.shift());
      const ix = state[side].deck.findIndex(x => hasTag(db, x, "Flood") && (defOf(db, x).level || 0) <= 4);
      if (ix >= 0) state[side].hand.push(state[side].deck.splice(ix, 1)[0]);
      state.telemetry.played[c.id] = (state.telemetry.played[c.id] || 0) + 1;
      return true;
    }
    if (!did) return false;
    state[side].hand.splice(handIdx, 1);
    state[side].gy.push(c);
    state.telemetry.played[c.id] = (state.telemetry.played[c.id] || 0) + 1;
    return true;
  }

  function setTrap(state, db, side, handIdx) {
    const c = state[side].hand[handIdx];
    if (!c || defOf(db, c).cardType !== "Trap") return false;
    const slot = emptySlot(state[side].st);
    if (slot === -1) return false;
    state[side].hand.splice(handIdx, 1);
    c.faceDown = true;
    c.setTurn = state.turn;
    state[side].st[slot] = c;
    return true;
  }

  /** Resolve known battle-stall traps only (do not consume unrelated face-downs). */
  function tryBattleTrap(state, db, defSide, atkMon, targetMon) {
    const out = { endBp: false, destroyedAtk: false, negated: false, atkMul: 1 };
    const slots = state[defSide].st;
    // 2F/2G: Trap-immune attackers (Jiralhanae Rage, Noble Six in BP, card-level trapImmune like Chief & Cortana / Arbiter & Shipmaster, Jun / Tex in BP) are unaffected by opponent battle Traps — mirrors isUnaffectedByOppTraps + isBattleTrapImmune gates
    const atkDefGate = defOf(db, atkMon);
    const bpTrapImmune = state.phase === "BP" && (atkDefGate.trapImmuneInBP || atkMon.id === "neu_rvb_tex" || atkMon.id === "unsc_jun");
    if (atkMon.tempTrapImmuneTurn === state.turn || (state.phase === "BP" && atkMon.id === "unsc_noble_six") || atkDefGate.trapImmune || bpTrapImmune) return out;
    // v1.5-2G: Overshield / Snowbound — stat-swing traps (Overshield targets the defending monster; only matters while attacked)
    if (targetMon && !targetMon.faceDown) {
      const atkSide0 = opp(defSide);
      const a0 = effStats(state, db, atkMon, atkSide0, true, targetMon).atk;
      const b0 = effStats(state, db, targetMon, defSide, false, atkMon);
      const tPos0 = targetMon.pos || "ATK";
      const tVal0 = tPos0 === "ATK" ? b0.atk : b0.def;
      const wouldLose = tPos0 === "ATK" ? a0 >= tVal0 : a0 > tVal0;
      const oi = slots.findIndex(st => st && st.faceDown && st.id === "neu_overshield" && (st.setTurn == null || st.setTurn < state.turn));
      if (oi >= 0 && wouldLose && (tPos0 === "ATK" ? a0 < tVal0 * 2 : a0 <= tVal0 * 2)) {
        const st = slots[oi];
        slots[oi] = null; st.faceDown = false; state[defSide].gy.push(st);
        state.telemetry.played.neu_overshield = (state.telemetry.played.neu_overshield || 0) + 1;
        targetMon.overshieldTurn = state.turn;
        log(state, `${defSide} Overshield doubles ${targetMon.id}`);
        return out;
      }
      const si = slots.findIndex(st => st && st.faceDown && st.id === "neu_snowbound" && (st.setTurn == null || st.setTurn < state.turn));
      if (si >= 0 && tPos0 === "ATK" && a0 >= tVal0 && Math.floor(a0 / 2) < tVal0) {
        const st = slots[si];
        slots[si] = null; st.faceDown = false; state[defSide].gy.push(st);
        state.telemetry.played.neu_snowbound = (state.telemetry.played.neu_snowbound || 0) + 1;
        out.atkMul = 0.5;
        log(state, `${defSide} Snowbound halves ${atkMon.id}`);
        return out;
      }
    }
    // 2E1/2F: Needler Supercombine — attack response: negate the attack + 300 BURN; destroy the attacker only if its ATK <= 2500
    {
      const atkSide = opp(defSide);
      const ni = slots.findIndex(st => st && st.faceDown && st.id === "cov_needler" && (st.setTurn == null || st.setTurn < state.turn));
      if (ni >= 0) {
        const st = slots[ni];
        slots[ni] = null;
        st.faceDown = false;
        state[defSide].gy.push(st);
        state.telemetry.played[st.id] = (state.telemetry.played[st.id] || 0) + 1;
        if (effStats(state, db, atkMon, atkSide, false, null).atk <= 2500) {
          const aIdx = state[atkSide].monsters.findIndex(m => m && m.uid === atkMon.uid);
          if (aIdx >= 0) destroyMon(state, atkSide, aIdx, db, {});
        }
        deal(state, atkSide, 300, "cov_needler");
        log(state, `${defSide} trap cov_needler`);
        out.negated = true; // attack negated (attacker survives when ATK > 2500)
        return out;
      }
    }
    const vsFloodAtk = hasTag(db, atkMon, "Flood") || factionOf(state, opp(defSide)) === "Flood";
    // v1.5-2B2: Why Are We Here? Continuous attack lock; Lockdown jumps ahead vs Flood
    // v1.5-2G: The Pit / High Ground / Sangheili Bodyguard added as utility attack responses
    const preference = vsFloodAtk
      ? ["neu_rvb_why_here", "neu_the_pit", "unsc_high_ground", "sen_lockdown", "sen_valhalla", "neu_bubble", "sen_sandtrap", "sen_guardian", "cov_bodyguard", "neu_armor_lock", "unsc_im_ready", "cov_zanzibar"]
      : ["neu_rvb_why_here", "neu_the_pit", "unsc_high_ground", "sen_valhalla", "neu_bubble", "sen_sandtrap", "sen_lockdown", "sen_guardian", "cov_bodyguard", "neu_armor_lock", "unsc_im_ready", "cov_zanzibar"];
    let pick = -1;
    for (const id of preference) {
      if (id === "cov_bodyguard" && !mons(state, defSide).some(m => !m.faceDown && (!targetMon || m.uid !== targetMon.uid))) continue;
      pick = slots.findIndex(st => st && st.faceDown && st.id === id && (st.setTurn == null || st.setTurn < state.turn));
      if (pick >= 0) break;
    }
    if (pick < 0) return out;
    const st = slots[pick];
    // Why Are We Here? stays on field (Continuous) until controller's next End Phase
    if (st.id === "neu_rvb_why_here") {
      st.faceDown = false;
      state.noAttacksUntilEndPhaseOf = defSide;
      state.telemetry.played[st.id] = (state.telemetry.played[st.id] || 0) + 1;
      log(state, `${defSide} trap why_here lock`);
      out.endBp = true;
      return out;
    }
    slots[pick] = null;
    st.faceDown = false;
    state[defSide].gy.push(st);
    state.telemetry.played[st.id] = (state.telemetry.played[st.id] || 0) + 1;
    log(state, `${defSide} trap ${st.id}`);
    if (st.id === "sen_valhalla" || st.id === "neu_bubble" || st.id === "neu_armor_lock" || st.id === "unsc_im_ready" || st.id === "cov_zanzibar") {
      out.endBp = true;
      return out;
    }
    if (st.id === "sen_sandtrap" || st.id === "sen_lockdown") {
      out.destroyedAtk = true;
      return out;
    }
    if (st.id === "sen_guardian") {
      out.atkMul = 0.5;
      draw(state, defSide, 1, db);
      return out;
    }
    if (st.id === "neu_the_pit") {
      simDiscard(state, opp(defSide), 1);
      out.negated = true;
      return out;
    }
    if (st.id === "unsc_high_ground") {
      const aIdx = state[opp(defSide)].monsters.findIndex(m => m && m.uid === atkMon.uid);
      if (aIdx >= 0) { atkMon.pos = "DEF"; atkMon.positionLocked = true; }
      out.negated = true;
      return out;
    }
    if (st.id === "cov_bodyguard") {
      const alts = mons(state, defSide).filter(m => !m.faceDown && (!targetMon || m.uid !== targetMon.uid))
        .sort((a, b) => effStats(state, db, b, defSide, false, atkMon).def - effStats(state, db, a, defSide, false, atkMon).def);
      if (alts.length) out.redirectTo = alts[0].uid;
      else out.negated = true;
      return out;
    }
    return out;
  }

  function battle(state, db, side, atkMon, targetMon) {
    if (state.gameOver) return;
    if (state.bpEndedTurn === state.turn) return;
    if (state.noAttacksUntilEndPhaseOf) return; // Why Are We Here? global attack lock
    if (atkMon.summonTurn === state.turn && state.turn === 1) return; // no attack T1 handled outside
    if (atkMon.pos === "DEF") return; // v1.5-2G: Defense Position monsters cannot attack (High Ground position lock)
    if (atkMon.rankUpSickTurn === state.turn) return; // v1.5-2G: RANK UP / Field Commission promotion cannot attack this turn
    if (state[opp(side)].st.some(st => st && !st.faceDown && st.id === "neu_luminary" && (st.luminaryTurnsLeft || 0) > 0)) return; // v1.5-2G: Luminary attack lock
    {
      const aDefGate = defOf(db, atkMon);
      if (aDefGate.noAttackOnSummonTurn && atkMon.summonTurn === state.turn) return;
      // 2F: Church – Alpha Ghost possession: the stolen monster cannot attack directly this turn
      if (!targetMon && atkMon.churchNoDirectTurn === state.turn) return;
      // Church's Sniper Rifle curse
      if (equipsFor(state, side, atkMon.uid).some(e => e.st.id === "neu_rvb_church_rifle")) return;
    }
    if (atkMon.attacksThisTurn >= 1 && !(defOf(db, atkMon).multiAttackAll || atkMon.id === "neu_rvb_tex")) return;
    if ((defOf(db, atkMon).multiAttackAll || atkMon.id === "neu_rvb_tex") && atkMon.attacksThisTurn >= Math.max(1, mons(state, opp(side)).length)) return;
    atkMon.attacksThisTurn++;
    noteActivity(state);
    // Battle traps on declaration (defending side)
    const trap = tryBattleTrap(state, db, opp(side), atkMon, targetMon);
    if (trap.endBp) {
      state.bpEndedTurn = state.turn;
      return;
    }
    if (trap.negated) return; // Needler Supercombine / The Pit / High Ground: attack negated
    if (trap.destroyedAtk) {
      const aIdx = state[side].monsters.findIndex(m => m && m.uid === atkMon.uid);
      if (aIdx >= 0) destroyMon(state, side, aIdx, db, {});
      return;
    }
    if (trap.redirectTo) {
      // v1.5-2G: Sangheili Bodyguard redirects the attack to another face-up monster
      const alt = state[opp(side)].monsters.find(m => m && m.uid === trap.redirectTo);
      if (alt) targetMon = alt;
    }
    if (!targetMon) {
      let st = effStats(state, db, atkMon, side, true, null);
      let dmg = Math.floor(st.atk * (trap.atkMul || 1));
      deal(state, opp(side), dmg, "direct");
      return;
    }
    // Taunt: must attack Containment Lure target if present
    const taunts = mons(state, opp(side)).filter(m => equipsFor(state, opp(side), m.uid).some(e => e.st.id === "sen_lure"));
    if (taunts.length && !taunts.some(t => t.uid === targetMon.uid)) targetMon = taunts[0];
    let a = effStats(state, db, atkMon, side, true, targetMon);
    a = { ...a, atk: Math.floor(a.atk * (trap.atkMul || 1)) };
    const b = effStats(state, db, targetMon, opp(side), false, atkMon);
    targetMon.overshieldTurn = -1; // v1.5-2G: Overshield doubling lasts only for this battle
    const tPos = targetMon.pos || "ATK";
    const tVal = tPos === "ATK" ? b.atk : b.def;
    if (targetMon.id === "fld_infection_token" || defOf(db, targetMon).fragileBiomass) a = { ...a, piercing: true };
    const aIdx = state[side].monsters.findIndex(m => m && m.uid === atkMon.uid);
    const tIdx = state[opp(side)].monsters.findIndex(m => m && m.uid === targetMon.uid);
    const aDef = defOf(db, atkMon);
    // 2F: Elite Ranger EVASION (1/TURN) — negates an attack that would destroy it
    if ((targetMon.id === "cov_elite_ranger" || defOf(db, targetMon).rangerEvade) && targetMon.rangerEvadeUsedTurn !== state.turn) {
      const wouldDie = tPos === "ATK" ? a.atk >= tVal : a.atk > tVal;
      if (wouldDie) {
        targetMon.rangerEvadeUsedTurn = state.turn;
        log(state, `${defOf(db, targetMon).name} EVASION negated attack from ${aDef.name}`);
        return;
      }
    }
    const flamerBanish = equipsFor(state, side, atkMon.uid).some(e => e.st.id === "unsc_flamer");
    const banishKill = flamerBanish || !!(aDef && aDef.banishesFloodByBattle && hasTag(db, targetMon, "Flood"));
    if (a.atk > tVal) {
      const victimUid = targetMon.uid;
      destroyMon(state, opp(side), tIdx, db, { byBattle: true, banish: banishKill });
      if (tPos === "ATK") deal(state, opp(side), a.atk - tVal, "battle");
      else if (a.piercing) deal(state, opp(side), a.atk - tVal, "pierce");
      // v1.5-2G: battle-destroy payoffs (RANK UP, Headhunter face-down pop, Field Marshal discard) if the defender was destroyed
      if (!state.gameOver && aIdx >= 0 && !state[opp(side)].monsters.some(m => m && m.uid === victimUid)
          && state[side].monsters.some(m => m && m.uid === atkMon.uid)) {
        simBattleTriggers(state, db, side, atkMon);
      }
    } else if (a.atk < tVal && tPos === "ATK") {
      destroyMon(state, side, aIdx, db, { byBattle: true });
      deal(state, side, tVal - a.atk, "battle");
    } else if (a.atk === tVal && tPos === "ATK") {
      destroyMon(state, side, aIdx, db, { byBattle: true });
      destroyMon(state, opp(side), tIdx, db, { byBattle: true, banish: banishKill });
    } else if (a.atk < tVal && tPos === "DEF") {
      // attacker survives, no damage unless reverse
    }
  }

  function findArray(state, side) {
    return (state[side].st || []).find(st => st && st.id === "sen_array") || null;
  }
  function advanceArray(state, side, amt, reason) {
    const arr = findArray(state, side);
    if (!arr || !amt) return;
    if (amt > 0 && (arr.arrayDelayCounters || 0) > 0) {
      const abs = Math.min(amt, arr.arrayDelayCounters);
      arr.arrayDelayCounters -= abs;
      amt -= abs;
    }
    if (amt <= 0) return;
    arr.arrayCounters = (arr.arrayCounters || 0) + amt;
    // Installation cannot fire before turn 7 (v1.5-2A6 hard floor)
    if (arr.arrayCounters >= 20 && state.turn >= 7) {
      state.telemetry.arrayWin = true;
      state.telemetry.arrayTurn = state.turn;
      end(state, side, "halo_array");
    }
  }
  function tickArrayStandby(state) {
    for (const side of ["player", "ai"]) {
      const arr = findArray(state, side);
      if (arr && (arr.arrayCounters || 0) >= 20 && state.turn >= 7) {
        state.telemetry.arrayWin = true;
        state.telemetry.arrayTurn = state.turn;
        end(state, side, "halo_array");
        return;
      }
      if (arr) advanceArray(state, side, 1, "standby");
      if (state.gameOver) return;
    }
  }

  function factionOf(state, side) {
    return state[side].faction || null;
  }

  function playEquipPrefer(state, db, side, handIdx, preferIds) {
    const c = state[side].hand[handIdx];
    if (!c) return false;
    let targets = mons(state, side).filter(m => canEquip(state, db, side, c, m));
    if (!targets.length) return false;
    for (const id of preferIds || []) {
      const hit = targets.find(m => m.id === id);
      if (hit) { return playEquip(state, db, side, handIdx, hit); }
    }
    targets.sort((a, b) => (defOf(db, b).def || 0) - (defOf(db, a).def || 0));
    return playEquip(state, db, side, handIdx, targets[0]);
  }

  function sentinelArrayPlan(state, db, side) {
    const planLog = state.telemetry.arrayPlanLog || (state.telemetry.arrayPlanLog = []);
    const push = (msg) => { planLog.push(`T${state.turn} ${side}: ${msg}`); log(state, msg); };
    let spells = 0;

    // 1) Array Continuous ASAP
    if (!findArray(state, side)) {
      const i = state[side].hand.findIndex(c => c.id === "sen_array");
      if (i >= 0 && trySimpleSpell(state, db, side, i)) { spells++; push("play Array"); }
    }
    // 2) Ark field
    if (!(state.field && state.fieldOwner === side && state.field.id === "sen_ark")) {
      const i = state[side].hand.findIndex(c => c.id === "sen_ark");
      if (i >= 0 && playField(state, db, side, i)) { spells++; push("play Ark"); }
    }
    // 3) Quarantine only under LP pressure (avoid early GY-lock vs Flood/midrange)
    if (state[side].lp <= 4500) {
      const i = state[side].hand.findIndex(c => c.id === "sen_quarantine");
      if (i >= 0 && trySimpleSpell(state, db, side, i)) { spells++; push("play Quarantine"); }
    }
    // 4) Ark search every turn — Array if missing, else Spark/Index/Aggressor
    if (state.field && state.field.id === "sen_ark" && state.fieldOwner === side && state.arkUsedTurn !== state.turn) {
      const prefer = !findArray(state, side)
        ? ["sen_array", "sen_spark", "sen_index", "sen_aggressor"]
        : ["sen_index", "sen_spark", "sen_aggressor"];
      let di = -1;
      for (const id of prefer) {
        di = state[side].deck.findIndex(c => c.id === id);
        if (di >= 0) break;
      }
      state.arkUsedTurn = state.turn;
      if (di >= 0) {
        state[side].hand.push(state[side].deck.splice(di, 1)[0]);
        state.telemetry.arkSearches = (state.telemetry.arkSearches || 0) + 1;
        push("Ark search " + state[side].hand[state[side].hand.length - 1].id);
      } else if (emptySlot(state[side].monsters) !== -1 && db.sen_token) {
        const slot = emptySlot(state[side].monsters);
        const t = mkCard(db, "sen_token", side, 910000 + state.turn);
        t.pos = "DEF"; t.summonTurn = state.turn;
        state[side].monsters[slot] = t;
        push("Ark deploy token");
      }
    }
    // 5) Summon Spark DEF if missing
    if (!state[side].normalSummonUsed && !mons(state, side).some(m => m.id === "sen_spark")) {
      const i = state[side].hand.findIndex(c => c.id === "sen_spark");
      if (i >= 0 && summon(state, db, side, i, "DEF")) push("summon Spark DEF");
    }
    // 6) Spark ignition — 1/turn total (even if multiple Sparks are on board)
    // Prefer search Array if missing; if Array up prefer Index (+4) over mere +1 advance
    {
      const spark = mons(state, side).find(m => m.id === "sen_spark" && m.ignitionUsedTurn !== state.turn);
      if (spark) {
        spark.ignitionUsedTurn = state.turn;
        for (const m of mons(state, side)) if (m.id === "sen_spark") m.ignitionUsedTurn = state.turn;
        const hasArr = !!findArray(state, side);
        let want = null;
        if (!hasArr && state[side].deck.some(c => c.id === "sen_array")) want = "sen_array";
        else if (state[side].deck.some(c => c.id === "sen_index")) want = "sen_index";
        if (want) {
          const di = state[side].deck.findIndex(c => c.id === want);
          state[side].hand.push(state[side].deck.splice(di, 1)[0]);
          state.telemetry.sparkSearches = (state.telemetry.sparkSearches || 0) + 1;
          push("Spark search " + want);
        } else if (hasArr) {
          advanceArray(state, side, 1, "spark");
          state.telemetry.sparkAdvances = (state.telemetry.sparkAdvances || 0) + 1;
          push("Spark advance +1");
        }
      }
    }
    // 7) Play Array if searched into hand
    if (!findArray(state, side)) {
      const i = state[side].hand.findIndex(c => c.id === "sen_array");
      if (i >= 0 && trySimpleSpell(state, db, side, i)) { spells++; push("play Array (post-search)"); }
    }
    // 8) Index as soon as Array is face-up (all copies; T7 fire floor prevents pre-7 wins)
    if (findArray(state, side)) {
      for (let n = 0; n < 3; n++) {
        const i = state[side].hand.findIndex(c => c.id === "sen_index");
        if (i < 0) break;
        if (trySimpleSpell(state, db, side, i)) { spells++; push("Index +4"); }
        else break;
      }
    }
    // 9) Maw +1 as soon as Array is face-up (all copies; T7 fire floor prevents pre-7 wins)
    if (findArray(state, side)) {
      for (let n = 0; n < 3; n++) {
        const i = state[side].hand.findIndex(c => c.id === "sen_maw");
        if (i < 0) break;
        if (trySimpleSpell(state, db, side, i)) { spells++; push("Maw +1"); }
        else break;
      }
    }
    // 10) Monitor Safeguard when pressured (not every turn — Spark must remain killable)
    if (mons(state, side).some(m => m.id === "sen_spark") && (state[side].lp <= 5500 || countM(state, opp(side)) >= 2)) {
      const i = state[side].hand.findIndex(c => c.id === "sen_monitor_ward");
      if (i >= 0) {
        const spark = mons(state, side).find(m => m.id === "sen_spark");
        spark.monitorWardTurn = state.turn;
        spark.tempProtectedTurn = state.turn;
        const ward = state[side].hand.splice(i, 1)[0];
        state[side].gy.push(ward);
        state.telemetry.played.sen_monitor_ward = (state.telemetry.played.sen_monitor_ward || 0) + 1;
        spells++;
        push("Monitor Safeguard");
      }
    }
    // 11) Summon Enforcer DEF
    if (!state[side].normalSummonUsed) {
      const i = state[side].hand.findIndex(c => c.id === "sen_enforcer");
      if (i >= 0 && summon(state, db, side, i, "DEF")) push("summon Enforcer DEF");
    }
    // 12) Lure on Enforcer (taunt wall); Hardlight on Enforcer first — keep Spark killable as the real answer
    for (let guard = 0; guard < 4; guard++) {
      const li = state[side].hand.findIndex(c => c.id === "sen_lure");
      if (li >= 0 && playEquipPrefer(state, db, side, li, ["sen_enforcer", "sen_protector", "sen_aggressor"])) {
        spells++; push("equip Lure"); continue;
      }
      const hi = state[side].hand.findIndex(c => c.id === "neu_hardlight");
      if (hi >= 0 && playEquipPrefer(state, db, side, hi, ["sen_enforcer", "sen_protector", "sen_aggressor"])) {
        spells++; push("equip Hardlight"); continue;
      }
      break;
    }
    // 13) Other high-DEF summons
    if (!state[side].normalSummonUsed) {
      const opts = [];
      for (let i = 0; i < state[side].hand.length; i++) {
        const c = state[side].hand[i];
        const d = defOf(db, c);
        if (!d || d.cardType !== "Monster" || d.specialSummonOnly) continue;
        const cost = requiredTributes(d.level || 4);
        if (cost > countM(state, side)) continue;
        if (cost === 0 && emptySlot(state[side].monsters) === -1) continue;
        const score = (d.def || 0) * 2 + (d.atk || 0) * 0.25 + (d.id === "sen_protector" ? 150 : 0);
        opts.push({ i, score, def: d.def || 0, atk: d.atk || 0, id: d.id });
      }
      opts.sort((a, b) => b.score - a.score);
      if (opts.length) {
        const pos = opts[0].def >= opts[0].atk ? "DEF" : "ATK";
        if (summon(state, db, side, opts[0].i, pos)) push("summon " + opts[0].id + " " + pos);
      }
    }
    // 14) Misc spells (delta, containment) after plan
    for (let guard = 0; guard < 4 && spells < 5; guard++) {
      let played = false;
      for (let i = 0; i < state[side].hand.length; i++) {
        const d = defOf(db, state[side].hand[i]);
        if (!d || d.cardType !== "Spell" || d.subType === "Equip" || d.subType === "Field") continue;
        if (["sen_array", "sen_index", "sen_maw", "sen_quarantine"].includes(d.id)) continue;
        if (trySimpleSpell(state, db, side, i)) { spells++; played = true; break; }
      }
      if (!played) break;
    }
    // 15) Stall traps: hold until Array online (or LP ≤ 3500), cap 1 face-down (Valhalla last resort)
    const faceDownTraps = state[side].st.filter(st => st && st.faceDown).length;
    const wantStall = !!findArray(state, side) || state[side].lp <= 3500;
    if (wantStall && faceDownTraps < 1) {
      const trapOrder = state[side].lp <= 3500
        ? ["sen_valhalla", "neu_bubble", "sen_sandtrap", "sen_guardian", "sen_protocol", "sen_lockdown"]
        : ["sen_sandtrap", "sen_guardian", "sen_protocol", "sen_lockdown", "neu_bubble", "sen_valhalla"];
      for (const tid of trapOrder) {
        const i = state[side].hand.findIndex(c => c.id === tid);
        if (i >= 0 && setTrap(state, db, side, i)) { push("set " + tid); break; }
      }
    }
    // 16) Conservative battle
    if (state.turn > 1) {
      state.phase = "BP";
      const arrayOnline = !!findArray(state, side);
      for (const attacker of mons(state, side).slice()) {
        if (state.gameOver) break;
        if (!state[side].monsters.some(m => m && m.uid === attacker.uid)) continue;
        if (attacker.pos === "DEF") continue;
        if (attacker.id === "sen_spark" || attacker.id === "sen_constructor") continue;
        const enemies = mons(state, opp(side));
        if (!enemies.length) {
          const dmg = effStats(state, db, attacker, side, true, null).atk;
          if (arrayOnline && state[side].lp > 2000 && dmg < state[opp(side)].lp) continue;
          battle(state, db, side, attacker, null);
          continue;
        }
        const myAtk = effStats(state, db, attacker, side, true, null).atk;
        const killable = enemies.filter(pm => {
          const st = effStats(state, db, pm, opp(side), false, attacker);
          const val = pm.pos === "DEF" ? st.def : st.atk;
          return myAtk > val;
        }).sort((a, b) => (defOf(db, b).atk || 0) - (defOf(db, a).atk || 0));
        if (killable.length) battle(state, db, side, attacker, killable[0]);
      }
    }
    return spells;
  }

  function aiTurn(state, db, side) {
    if (state.gameOver) return;
    state.active = side;
    state.phase = "MP1";
    state[side].normalSummonUsed = false;
    for (const m of mons(state, side)) { m.attacksThisTurn = 0; m.tempAtkMod = 0; m.tempDefMod = 0; }

    if (factionOf(state, side) === "Sentinel") {
      sentinelArrayPlan(state, db, side);
      return;
    }

    // Non-Sentinel: generic AI
    // Prefer Delta Halo field vs Flood; Flood prefers Infested High Charity vs Sentinel
    {
      const preferDelta = factionOf(state, side) === "Covenant" && (
        factionOf(state, opp(side)) === "Flood" || mons(state, opp(side)).some(m => hasTag(db, m, "Flood"))
      );
      const preferInfested = factionOf(state, side) === "Flood" && factionOf(state, opp(side)) === "Sentinel";
      let fi = preferDelta ? state[side].hand.findIndex(c => c.id === "cov_delta_halo") : -1;
      if (fi < 0 && preferInfested) fi = state[side].hand.findIndex(c => c.id === "fld_infested_hc");
      if (fi >= 0 && (!state.field || (preferDelta && state.field.id !== "cov_delta_halo") || (preferInfested && state.field.id !== "fld_infested_hc"))) {
        playField(state, db, side, fi);
      } else if (!state.field) {
        fi = state[side].hand.findIndex(c => defOf(db, c) && defOf(db, c).subType === "Field");
        if (fi >= 0) playField(state, db, side, fi);
      }
    }
    // Covenant: Truth / Elite Ranger heresy vs face-up Continuous (prefer Array)
    if (factionOf(state, side) === "Covenant") {
      const heretics = mons(state, side).filter(m =>
        (m.id === "cov_truth" || m.id === "cov_elite_ranger") && m.ignitionUsedTurn !== state.turn
      );
      for (const heretic of heretics) {
        let oi = state[opp(side)].st.findIndex(st => st && !st.faceDown && st.id === "sen_array");
        if (oi < 0) oi = state[opp(side)].st.findIndex(st => st && !st.faceDown && defOf(db, st).subType === "Continuous");
        if (oi >= 0) {
          const gone = state[opp(side)].st[oi];
          state[opp(side)].st[oi] = null;
          state[opp(side)].gy.push(gone);
          heretic.ignitionUsedTurn = state.turn;
          state.telemetry.played[heretic.id] = (state.telemetry.played[heretic.id] || 0) + 1;
          log(state, heretic.id + " pop Continuous " + gone.id);
          break;
        }
      }
    }
    // UNSC: Kat network hack vs face-up Continuous / Equip / Field (Array answer)
    if (factionOf(state, side) === "UNSC") {
      const kat = mons(state, side).find(m => m.id === "unsc_kat" && m.ignitionUsedTurn !== state.turn);
      if (kat) {
        let oi = state[opp(side)].st.findIndex(st => st && !st.faceDown && st.id === "sen_array");
        if (oi < 0) oi = state[opp(side)].st.findIndex(st => st && !st.faceDown && defOf(db, st).subType === "Continuous");
        if (oi < 0) oi = state[opp(side)].st.findIndex(st => st && !st.faceDown && defOf(db, st).subType === "Equip");
        if (oi >= 0) {
          const gone = state[opp(side)].st[oi];
          state[opp(side)].st[oi] = null;
          state[opp(side)].gy.push(gone);
          kat.ignitionUsedTurn = state.turn;
          state.telemetry.played.unsc_kat = (state.telemetry.played.unsc_kat || 0) + 1;
          log(state, "Kat hack " + gone.id);
        } else if (state.field && state.fieldOwner === opp(side)) {
          state[opp(side)].gy.push(state.field);
          state.field = null; state.fieldOwner = null;
          kat.ignitionUsedTurn = state.turn;
          state.telemetry.played.unsc_kat = (state.telemetry.played.unsc_kat || 0) + 1;
          log(state, "Kat hack field");
        }
      }
    }
    let spells = 0;
    // Covenant: hold Glassing/Overload for face-up Continuous (Array); EMP also answers opp Equips.
    // Vs Flood with no Continuous: still allow Glassing orbital purge (GY banish / field).
    if (factionOf(state, side) === "Covenant") {
      const stSlots = state[opp(side)].st;
      const oppHasCont = stSlots.some(st => st && !st.faceDown && (st.id === "sen_array" || defOf(db, st).subType === "Continuous"));
      const oppHasEquip = stSlots.some(st => st && !st.faceDown && defOf(db, st).subType === "Equip");
      const vsFlood = factionOf(state, opp(side)) === "Flood" || mons(state, opp(side)).some(m => hasTag(db, m, "Flood"));
      if (oppHasCont || oppHasEquip) {
        const order = oppHasCont ? ["neu_emp", "cov_glassing", "neu_plasma_overload"] : ["neu_emp"];
        for (const id of order) {
          if (id !== "neu_emp" && !oppHasCont) continue;
          const i = state[side].hand.findIndex(c => c.id === id);
          if (i >= 0 && trySimpleSpell(state, db, side, i)) spells++;
        }
      } else if (vsFlood) {
        const i = state[side].hand.findIndex(c => c.id === "cov_glassing");
        if (i >= 0 && trySimpleSpell(state, db, side, i, { glassingPurge: true })) spells++;
      }
    }
    // Flood: prioritize EMP / Spore / Overload vs Array; Biomass ignition shorts Continuous
    // v1.5-2B2: vs Sentinel, hold until Array counters ≥8
    if (factionOf(state, side) === "Flood") {
      const stSlots = state[opp(side)].st;
      const oppHasCont = stSlots.some(st => st && !st.faceDown && (st.id === "sen_array" || defOf(db, st).subType === "Continuous"));
      const arr = findArray(state, opp(side));
      const vsSenHold = factionOf(state, opp(side)) === "Sentinel" && arr && (arr.arrayCounters || 0) < 8; // EMP / Spore / Overload keep the old hold
      const holdBiomass = factionOf(state, opp(side)) === "Sentinel" && arr && (arr.arrayCounters || 0) < 12; // Biomass (once per Duel) waits longer
      if (oppHasCont && !vsSenHold) {
        for (const id of ["neu_emp", "fld_spore", "neu_plasma_overload"]) {
          const i = state[side].hand.findIndex(c => c.id === id);
          if (i >= 0 && trySimpleSpell(state, db, side, i)) spells++;
        }
      }
      // 2F: Flood Biomass ignition — once per Duel per side (across all copies); vs Sentinel Array holds until 12 counters
      const bioUsed = !!(state.biomassShortUsedSides && state.biomassShortUsedSides[side]);
      const bio = (!bioUsed && !holdBiomass && oppHasCont) ? state[side].st.find(st => st && !st.faceDown && st.id === "fld_biomass") : null;
      if (bio) {
        let oi = stSlots.findIndex(st => st && !st.faceDown && st.id === "sen_array");
        if (oi < 0) oi = stSlots.findIndex(st => st && !st.faceDown && defOf(db, st).subType === "Continuous");
        if (oi >= 0) {
          const gone = stSlots[oi];
          stSlots[oi] = null;
          state[opp(side)].gy.push(gone);
          bio.ignitionUsedTurn = state.turn;
          state.biomassShortUsedSides = state.biomassShortUsedSides || { player: false, ai: false };
          state.biomassShortUsedSides[side] = true;
          state.telemetry.played.fld_biomass = (state.telemetry.played.fld_biomass || 0) + 1;
          log(state, "Biomass short " + gone.id);
        }
      }
    }
    // UNSC: prioritize EMP / Archer / Boom vs Array / Spark
    if (factionOf(state, side) === "UNSC") {
      const oppHasArray = !!findArray(state, opp(side));
      const oppHasSpark = mons(state, opp(side)).some(m => m.id === "sen_spark");
      const anti = [];
      if (oppHasArray) anti.push("neu_emp", "unsc_archer");
      if (oppHasSpark || oppHasArray) anti.push("unsc_boom_headshot");
      for (const id of anti) {
        const i = state[side].hand.findIndex(c => c.id === id);
        if (i >= 0 && trySimpleSpell(state, db, side, i)) spells++;
      }
    }
    for (let guard = 0; guard < 6 && spells < 3; guard++) {
      let played = false;
      for (let i = 0; i < state[side].hand.length; i++) {
        const d = defOf(db, state[side].hand[i]);
        if (!d || d.cardType !== "Spell" || d.subType === "Equip" || d.subType === "Field") continue;
        if (["cov_glassing", "neu_emp", "neu_plasma_overload", "unsc_archer", "unsc_boom_headshot"].includes(d.id)) continue;
        if (trySimpleSpell(state, db, side, i)) { spells++; played = true; break; }
      }
      if (!played) break;
    }
    if (!state[side].normalSummonUsed) {
      const opts = [];
      for (let i = 0; i < state[side].hand.length; i++) {
        const c = state[side].hand[i];
        const d = defOf(db, c);
        if (!d || d.cardType !== "Monster" || d.specialSummonOnly) continue;
        const cost = requiredTributes(d.level || 4);
        if (cost > countM(state, side)) continue;
        if (cost === 0 && emptySlot(state[side].monsters) === -1) continue;
        opts.push({ i, atk: d.atk || 0, cost, id: d.id });
      }
      const vsFlood = factionOf(state, opp(side)) === "Flood" || mons(state, opp(side)).some(m => hasTag(db, m, "Flood"));
      const vsSen = factionOf(state, opp(side)) === "Sentinel" || !!findArray(state, opp(side));
      opts.sort((a, b) => {
        const da = defOf(db, state[side].hand[a.i]);
        const db_ = defOf(db, state[side].hand[b.i]);
        const floodBoost = (d) => (vsFlood && (d.vsFloodBonus || d.banishesFloodByBattle) ? 200 : 0);
        const senBoost = (d) => (vsSen && d.id === "cov_elite_ranger" ? 400 : (vsSen && d.id === "cov_truth" ? 300 : 0));
        return (b.atk + floodBoost(db_) + senBoost(db_)) - (a.atk + floodBoost(da) + senBoost(da));
      });
      if (opts.length) {
        const top = Math.max(0, ...mons(state, side).map(m => defOf(db, m).atk || 0));
        if (opts[0].cost === 0 || opts[0].atk > top) {
          const before = new Set(mons(state, side).map(m => m.uid));
          summon(state, db, side, opts[0].i, "ATK");
          // Same-turn Array answer if we just summoned Truth / Ranger
          if (factionOf(state, side) === "Covenant") {
            const summoned = mons(state, side).find(m =>
              !before.has(m.uid) && (m.id === "cov_truth" || m.id === "cov_elite_ranger") && m.ignitionUsedTurn !== state.turn
            );
            if (summoned) {
              let oi = state[opp(side)].st.findIndex(st => st && !st.faceDown && st.id === "sen_array");
              if (oi < 0) oi = state[opp(side)].st.findIndex(st => st && !st.faceDown && defOf(db, st).subType === "Continuous");
              if (oi >= 0) {
                const gone = state[opp(side)].st[oi];
                state[opp(side)].st[oi] = null;
                state[opp(side)].gy.push(gone);
                summoned.ignitionUsedTurn = state.turn;
                state.telemetry.played[summoned.id] = (state.telemetry.played[summoned.id] || 0) + 1;
                log(state, summoned.id + " post-summon pop " + gone.id);
              }
            }
          }
        }
      }
    }
    // v1.5-2G: Luminary — play when the opponent has monsters (blocks their attacks for 3 of their turns)
    {
      const li = state[side].hand.findIndex(x => x.id === "neu_luminary");
      const lumSlot = emptySlot(state[side].st);
      if (li >= 0 && lumSlot >= 0 && mons(state, opp(side)).length > 0) {
        const lum = state[side].hand.splice(li, 1)[0];
        lum.faceDown = false; lum.luminaryTurnsLeft = 3;
        state[side].st[lumSlot] = lum;
        state.telemetry.played.neu_luminary = (state.telemetry.played.neu_luminary || 0) + 1;
        log(state, `${side} plays Luminary`);
      }
    }
    // Prefer Flamer / Plasma Rifle vs Flood before other equips
    if (
      factionOf(state, opp(side)) === "Flood" || mons(state, opp(side)).some(m => hasTag(db, m, "Flood"))
    ) {
      const preferIds = factionOf(state, side) === "UNSC"
        ? ["unsc_flamer"]
        : (factionOf(state, side) === "Covenant" ? ["cov_plasma_rifle", "cov_fuel_rod", "cov_sword"] : []);
      for (const pid of preferIds) {
        const fi = state[side].hand.findIndex(c => c.id === pid);
        if (fi < 0) continue;
        const targets = mons(state, side).filter(m => canEquip(state, db, side, state[side].hand[fi], m));
        if (targets.length) {
          targets.sort((a, b) => (defOf(db, b).atk || 0) - (defOf(db, a).atk || 0));
          playEquip(state, db, side, fi, targets[0]);
          break;
        }
      }
    }
    for (let guard = 0; guard < 5; guard++) {
      let played = false;
      for (let i = 0; i < state[side].hand.length; i++) {
        const c = state[side].hand[i];
        const d = defOf(db, c);
        if (!d || d.subType !== "Equip") continue;
        const curse = !!(d.equipToOpponent || d.curseEquip);
        let targets = curse
          ? mons(state, opp(side)).filter(m => canEquip(state, db, side, c, m))
          : mons(state, side).filter(m => canEquip(state, db, side, c, m));
        if (!targets.length) continue;
        if (c.id === "neu_rvb_church_rifle") {
          targets = [
            targets.find(m => m.id === "sen_spark"),
            targets.find(m => m.id === "sen_enforcer"),
            ...targets.sort((a, b) => (defOf(db, b).atk || 0) - (defOf(db, a).atk || 0))
          ].filter(Boolean);
          // unique
          const seen = new Set();
          targets = targets.filter(m => { if (seen.has(m.uid)) return false; seen.add(m.uid); return true; });
        } else {
          targets.sort((a, b) => (defOf(db, b).atk || 0) - (defOf(db, a).atk || 0));
        }
        if (playEquip(state, db, side, i, targets[0])) { played = true; break; }
      }
      if (!played) break;
    }
    for (let i = 0; i < state[side].hand.length; i++) {
      if (defOf(db, state[side].hand[i]).cardType === "Trap") { setTrap(state, db, side, i); break; }
    }
    if (state.turn > 1) {
      state.phase = "BP";
      for (const attacker of mons(state, side).slice()) {
        if (state.gameOver || state.noAttacksUntilEndPhaseOf) break;
        if (!state[side].monsters.some(m => m && m.uid === attacker.uid)) continue;
        const isTex = attacker.id === "neu_rvb_tex" || !!(defOf(db, attacker).multiAttackAll);
        let sweeps = 0;
        while (sweeps < (isTex ? 5 : 1)) {
          sweeps++;
          if (state.gameOver || state.noAttacksUntilEndPhaseOf) break;
          if (!state[side].monsters.some(m => m && m.uid === attacker.uid)) break;
          const enemies = mons(state, opp(side));
          if (!enemies.length) { battle(state, db, side, attacker, null); break; }
          const myAtk = effStats(state, db, attacker, side, true, null).atk;
          const killable = enemies.filter(pm => {
            const st = effStats(state, db, pm, opp(side), false, attacker);
            const val = pm.pos === "DEF" ? st.def : st.atk;
            return myAtk > val;
          }).sort((a, b) => {
            const floodVsSen = factionOf(state, side) === "Flood" && factionOf(state, opp(side)) === "Sentinel";
            // v1.5-2B2: soften Spark sniping so Array race can breathe
            const score = (m) => (m.id === "sen_spark" ? (floodVsSen ? 5500 : 5000) : 0) + (m.id === "sen_enforcer" ? (floodVsSen ? 1200 : 800) : 0) + (defOf(db, m).atk || 0);
            return score(b) - score(a);
          });
          if (!killable.length) break;
          battle(state, db, side, attacker, killable[0]);
          if (!isTex) break;
        }
      }
    }
  }

  // Also tick Array for the controller at the start of any turn (optional pacing so alt-win can appear in longer games)

  /** 2F: End Phase — return monsters stolen by Church – Alpha Ghost to their owner's field (GY if no zone). */
  function returnChurchPossessed(state, db) {
    for (const s of ["player", "ai"]) {
      for (let i = 0; i < 5; i++) {
        const m = state[s].monsters[i];
        if (!m || m.churchControlledTurn !== state.turn) continue;
        const home = opp(s);
        const slot = emptySlot(state[home].monsters);
        state[s].monsters[i] = null;
        m.churchControlledTurn = -1; m.churchNoDirectTurn = -1; m.attacksThisTurn = 0;
        if (slot !== -1) state[home].monsters[slot] = m; else state[s].gy.push(m);
        log(state, `Church possession returns ${defOf(db, m).name}`);
      }
    }
  }

  function runGame(data, opts) {
    const db = opts.db || applyPatches(data.CARD_DB, opts.patches);
    const state = createMatch({ ...data, CARD_DB: db }, { ...opts, db });
    const maxTurns = opts.maxTurns || 60;
    // Mirror index.html startTurn: Standby (Array + Famine) → Draw (Famine −1) → MP/BP AI.
    // v1.5-2A6: first player also draws on T1. Battle Phase still blocked on turn === 1.
    while (!state.gameOver && state.turn <= maxTurns) {
      state._activityThisTurn = false;
      if (state.turn > 1) {
        tickArrayStandby(state);
        if (state.gameOver) break;
        tickFamine(state, state.active);
        if (state.gameOver) break;
        tickLuminary(state, state.active);
        if (state.gameOver) break;
      }
      {
        let n = hasFaceUpFamine(state) ? 0 : 1;
        if (n > 0) draw(state, state.active, n, db);
        else log(state, "famine: no draw");
      }
      if (state.gameOver) break;
      aiTurn(state, db, state.active);
      if (state.gameOver) break;
      // Why Are We Here?: unlock + destroy on controller's End Phase
      if (state.noAttacksUntilEndPhaseOf === state.active) {
        const wi = state[state.active].st.findIndex(st => st && !st.faceDown && st.id === "neu_rvb_why_here");
        if (wi >= 0) {
          const gone = state[state.active].st[wi];
          state[state.active].st[wi] = null;
          state[state.active].gy.push(gone);
        }
        state.noAttacksUntilEndPhaseOf = null;
        log(state, "why_here faded");
      }
      // 2F: Church – Alpha Ghost possession ends at the End Phase (monster returns to its owner's field)
      returnChurchPossessed(state, db);
      // Stalemate: 10 consecutive turns with no draw / attack / LP change → DRAW
      if (!state._activityThisTurn) {
        state.stalemateIdleTurns = (state.stalemateIdleTurns || 0) + 1;
        if (state.stalemateIdleTurns >= 10) {
          state.telemetry.stalemateDraw = true;
          end(state, null, "stalemate_draw");
          break;
        }
      } else {
        state.stalemateIdleTurns = 0;
      }
      state.turn++;
      state.active = opp(state.active);
    }
    if (!state.gameOver) {
      // timeout: higher LP wins
      if (state.player.lp === state.ai.lp) end(state, null, "timeout_draw");
      else end(state, state.player.lp > state.ai.lp ? "player" : "ai", "timeout_lp");
    }
    return state;
  }

  function runBatch(data, config) {
    const patches = config.patchesOn ? (config.patches || []) : [];
    const db = applyPatches(data.CARD_DB, patches);
    const factions = config.factions || ["UNSC", "Covenant", "Flood", "Sentinel"];
    const gamesPerMatchup = config.gamesPerMatchup || 50;
    const deckSize = config.deckSize || 60;
    const recordLogs = config.recordLogs || 0;
    const matrix = {};
    const firstWins = { first: 0, second: 0, games: 0 };
    const lengths = [];
    const bricks = [];
    const cardGames = {}; // id -> {inDeckGames, winWhenPlayed, playedGames, baselineWins, baselineGames}
    const arrayStats = { wins: 0, turns: [], games: 0, earliest: null };
    const floodStats = { tokens: 0, infestations: 0, games: 0 };
    const sentinelWins = { array: 0, lp: 0, other: 0, gamesAsWinner: 0, gamesPlayed: 0 };
    const arrayPlanSamples = [];
    const logs = [];
    let stalemateDraws = 0;
    let deckOuts = 0;
    const rvbStats = { withPickGames: 0, withPickWins: 0, withoutPickGames: 0, withoutPickWins: 0, playedGames: 0, playedWins: 0 };
    let seed = config.seed || 1;
    let total = 0;

    for (const pf of factions) {
      matrix[pf] = {};
      for (const af of factions) matrix[pf][af] = { wins: 0, losses: 0, games: 0, turns: 0 };
    }

    const picks = {};
    for (const f of factions) picks[f] = packPicks(data, f, deckSize);

    for (const pf of factions) {
      for (const af of factions) {
        for (let g = 0; g < gamesPerMatchup; g++) {
          const plPacks = picks[pf][g % picks[pf].length];
          const aiPacks = picks[af][(g * 3) % picks[af].length];
          const first = (g % 2 === 0) ? "player" : "ai";
          const st = runGame({ ...data, CARD_DB: db }, {
            plFaction: pf, aiFaction: af, plPacks, aiPacks, first,
            seed: seed++, patches: [], db, deckSize,
            recordLog: logs.length < recordLogs
          });
          total++;
          const cell = matrix[pf][af];
          cell.games++;
          cell.turns += st.turn;
          lengths.push(st.turn);
          bricks.push(st.telemetry.t1Brick.player || st.telemetry.t1Brick.ai ? 1 : 0);
          firstWins.games++;
          const firstSideWon = st.winner === first;
          if (st.winner) {
            if (firstSideWon) firstWins.first++; else firstWins.second++;
          }
          if (st.winner === "player") cell.wins++;
          else if (st.winner === "ai") cell.losses++;
          if (st.winReason === "stalemate_draw" || st.telemetry.stalemateDraw) stalemateDraws++;
          if (st.winReason === "deck_out" || st.telemetry.deckOut) deckOuts++;

          const plHasRvb = (plPacks || []).includes("neu_rvb");
          const playerWon = st.winner === "player";
          if (pf !== "Sentinel") {
            if (plHasRvb) {
              rvbStats.withPickGames++;
              if (playerWon) rvbStats.withPickWins++;
            } else {
              rvbStats.withoutPickGames++;
              if (playerWon) rvbStats.withoutPickWins++;
            }
          }
          const rvbPlayed = Object.keys(st.telemetry.played || {}).some(id => id.startsWith("neu_rvb_"));
          if (rvbPlayed && plHasRvb) {
            rvbStats.playedGames++;
            if (playerWon) rvbStats.playedWins++;
          }

          // card impact
          const deckIds = new Set([
            ...assembleDeck(data.FACTION_CORES, data.FACTION_PACKS, pf, plPacks, data, deckSize).main,
            ...assembleDeck(data.FACTION_CORES, data.FACTION_PACKS, af, aiPacks, data, deckSize).main
          ]);
          const played = st.telemetry.played;
          for (const id of deckIds) {
            if (!cardGames[id]) cardGames[id] = { baselineGames: 0, baselineWins: 0, playedGames: 0, playedWins: 0 };
            cardGames[id].baselineGames++;
          }
          const plDeck = new Set(assembleDeck(data.FACTION_CORES, data.FACTION_PACKS, pf, plPacks, data, deckSize).main);
          for (const id of plDeck) {
            if (!cardGames[id]) cardGames[id] = { baselineGames: 0, baselineWins: 0, playedGames: 0, playedWins: 0 };
            cardGames[id].baselineGames++;
            if (playerWon) cardGames[id].baselineWins++;
            if (played[id]) {
              cardGames[id].playedGames++;
              if (playerWon) cardGames[id].playedWins++;
            }
          }

          arrayStats.games++;
          if (st.telemetry.arrayWin) {
            arrayStats.wins++;
            const tFire = st.telemetry.arrayTurn || st.turn;
            arrayStats.turns.push(tFire);
            if (arrayStats.earliest == null || tFire < arrayStats.earliest) arrayStats.earliest = tFire;
          }
          if (pf === "Sentinel" || af === "Sentinel") {
            sentinelWins.gamesPlayed++;
            const senWon = (st.winner === "player" && pf === "Sentinel") || (st.winner === "ai" && af === "Sentinel");
            if (senWon) {
              sentinelWins.gamesAsWinner++;
              if (st.winReason === "halo_array" || st.telemetry.arrayWin) sentinelWins.array++;
              else if ((st.winReason || "").includes("lp") || st.winReason === "direct" || st.winReason === "battle" || st.winReason === "timeout_lp") sentinelWins.lp++;
              else sentinelWins.other++;
            }
          }
          if (pf === "Flood" || af === "Flood") {
            floodStats.games++;
            floodStats.tokens += st.telemetry.tokensSpawned;
            floodStats.infestations += st.telemetry.infestations;
          }
          if ((pf === "Sentinel" || af === "Sentinel") && st.telemetry.arrayPlanLog && arrayPlanSamples.length < 8) {
            arrayPlanSamples.push({
              pl: pf, ai: af, winner: st.winner, reason: st.winReason, turns: st.turn,
              plan: (st.telemetry.arrayPlanLog || []).slice(0, 40)
            });
          }
          const wantLog = (pf === "Sentinel" || af === "Sentinel") ? logs.length < Math.max(recordLogs, 12) : logs.length < recordLogs;
          if (st.log && wantLog) {
            logs.push({
              pl: pf, ai: af, plPacks, aiPacks, first, winner: st.winner, reason: st.winReason,
              turns: st.turn, lp: [st.player.lp, st.ai.lp],
              arrayPlan: (st.telemetry.arrayPlanLog || []).slice(0, 40),
              log: st.log.slice(0, 100)
            });
          }
        }
      }
    }

    // finalize matrix rates
    const winMatrix = {};
    for (const pf of factions) {
      winMatrix[pf] = {};
      for (const af of factions) {
        const c = matrix[pf][af];
        winMatrix[pf][af] = {
          games: c.games,
          winRate: c.games ? c.wins / c.games : 0,
          avgTurns: c.games ? c.turns / c.games : 0
        };
      }
    }

    const impact = Object.entries(cardGames).map(([id, s]) => {
      const base = s.baselineGames ? s.baselineWins / s.baselineGames : 0;
      const when = s.playedGames ? s.playedWins / s.playedGames : null;
      const delta = when == null || s.playedGames < 8 ? null : (when - base);
      return {
        id, name: (db[id] || data.CARD_DB[id] || {}).name || id,
        faction: (db[id] || data.CARD_DB[id] || {}).faction,
        baselineWR: base, playedWR: when, delta, playedGames: s.playedGames, baselineGames: s.baselineGames
      };
    }).filter(x => x.delta != null).sort((a, b) => b.delta - a.delta);

    return {
      totalGames: total,
      deckSize,
      patchesOn: !!config.patchesOn,
      patches,
      winMatrix,
      firstPlayerWR: firstWins.games ? firstWins.first / firstWins.games : 0,
      avgTurns: lengths.length ? lengths.reduce((a, b) => a + b, 0) / lengths.length : 0,
      t1BrickRate: bricks.length ? bricks.reduce((a, b) => a + b, 0) / bricks.length : 0,
      arrayAltWinRate: arrayStats.games ? arrayStats.wins / arrayStats.games : 0,
      arrayAvgTurn: arrayStats.turns.length ? arrayStats.turns.reduce((a, b) => a + b, 0) / arrayStats.turns.length : null,
      arrayEarliestFire: arrayStats.earliest,
      stalemateDrawRate: total ? stalemateDraws / total : 0,
      stalemateDraws,
      deckOutRate: total ? deckOuts / total : 0,
      deckOuts,
      rvbImpact: {
        pickRate: (rvbStats.withPickGames + rvbStats.withoutPickGames)
          ? rvbStats.withPickGames / (rvbStats.withPickGames + rvbStats.withoutPickGames) : 0,
        wrWithPick: rvbStats.withPickGames ? rvbStats.withPickWins / rvbStats.withPickGames : null,
        wrWithoutPick: rvbStats.withoutPickGames ? rvbStats.withoutPickWins / rvbStats.withoutPickGames : null,
        wrWhenPlayed: rvbStats.playedGames ? rvbStats.playedWins / rvbStats.playedGames : null,
        withPickGames: rvbStats.withPickGames,
        withoutPickGames: rvbStats.withoutPickGames,
        playedGames: rvbStats.playedGames
      },
      sentinelWinBreakdown: sentinelWins,
      floodStats,
      impactTop: impact.slice(0, 25),
      impactBottom: impact.slice(-25).reverse(),
      arrayPlanSamples,
      logs,
      bossSummonRate: null
    };
  }

  return {
    applyPatches, packTrios, packPicks, packCombos, assemble60, assembleDeck, hypGeom, hypAtLeast, analyzeOpening,
    guardrailAudit, runGame, runBatch, mulberry32, requiredTributes, packListFor,
    _internals: { mkCard, createMatch, sideState, destroyMon, effStats, battle, trySimpleSpell, tryBattleTrap, aiTurn, spawnTokens, returnChurchPossessed, tickLuminary, simBattleTriggers, simDiscard }
  };
});
