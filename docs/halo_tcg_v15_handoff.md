# HALO TCG v1.5 — CONTINUATION HANDOFF DOCUMENT (Pass 1B-2a → Pass 1C-2b)

> **Status (repo):** Feature branch **`cursor/halo-tcg-2c1-deck-builder-34c1`** is **`v1.5-2C2`** (Deck Builder UX polish on 2C1 legality/Chest), stacked on **`cursor/halo-tcg-2b2-rvb-decksize-34c1`** / PR #11 (`v1.5-2B3` Array fire fix + 2B2). Main has **`v1.5-2B1`** via merged PR #10. No ATK/DEF or card changes in 2C2. Do **not** merge unless Abraham asks.

> **Purpose:** Single source of truth inside the **HALO Yu gi oh** notebook for continuing **Halo TCG v1.5 — Battle City Duel Arena** cleanly in a fresh chat without timeouts, truncation, or placeholder diffs.

---

## 1. NOTEBOOK SOURCE HYGIENE (DO THIS BEFORE STARTING A NEW CHAT)

To keep the project inside the **HALO Yu gi oh** notebook without crashing:
1. **Uncheck** all old chat logs and all 115+ raw image files in the notebook sidebar.
2. **Keep checked ONLY:**
   - `halo_tcg_v15_handoff.md` *(this document)*
   - `MANIFEST.csv` and `MANIFEST (1).csv` *(only needed when pulling verified Halopedia direct image URLs)*
3. **Upload** your downloaded `halo_duel_arena_v15_1b1.html` directly into the new chat message so the full working HTML file is patched directly without notebook retrieval truncation.
4. **One micro-pass per turn:** Verify the green `PASS ✓` badge in Preview and download a new `.html` backup after every single step.

---

## 2. VERIFIED BASELINE (`halo_duel_arena_v15_1b1.html` — `v1.5-1B1 PASS ✓`)

`halo_duel_arena_v15_1b1.html` is a complete, working single-file HTML5 Battle City 1v1 game (**UNSC Tactical** vs. **Covenant Armada** — **Flood** and **Halo Array Control** are intentionally shelved until Phase 2). Already built and verified:

* **60-Card Core + Selectable Faction Packs Engine:**
  * Each faction uses a locked **30-card Core + 3 of 4 selectable 10-card Faction Packs** (*Vehicles*, *Weapons*, *Command*, *Support*) = **60 Main + 1 Extra**.
  * Strictly faction-consistent (UNSC packs are UNSC-only; Covenant packs are Covenant-only) with max 3 copies of any card across all 8 pack combinations.
  * Pre-Match Pack Picker modal with quick presets (*Balanced Mix*, *Armored Assault*, *High Command*), **Preview 60-Card Decklist** viewer, Random 3 Packs vs. Custom AI Packs, and all **4 Halo AI Difficulty Tiers** (*Easy*, *Normal*, *Heroic*, *Legendary* 6-card AI start).
* **Vehicle Equip Spells + `BAIL OUT`:**
  * *M12 Warthog*, *M808B Scorpion Tank*, *Type-32 Ghost* (double monster attack), *Type-26 Banshee*, and *Type-25 Brute Chopper* are Vehicle Equip Spells in the S/T row with `EQ: [Driver]` pills.
  * **`BAIL OUT`:** If the equipped driver would be destroyed by battle or card effect, destroy the Vehicle Equip instead so the driver survives. (*Type-47 Scarab* stays a Level 8 Boss Monster.)
* **Strict Equip Slot Limits, `DUAL-WIELD` & `SCAVENGER`:**
  * Every monster is capped at **1 Weapon Equip + 1 Vehicle Equip** (`canEquipToMonster`, `getMonsterEquipCounts`) with live `W X/Y • V X/1` indicators.
  * **`DUAL-WIELD`:** Can hold **up to 2 Weapon Equips + 1 Vehicle Equip** (*Master Chief*, *Master Chief & Cortana*, *The Arbiter*, *Arbiter & Shipmaster*).
  * **`SCAVENGER`:** When an allied monster leaves the field carrying Weapon Equip(s), `resolveScavengerPickups()` lets an eligible face-up Scavenger pick up the weapon directly (*UNSC Marine Squad*, *Gunnery Sgt. Stacker*, *Grunt Squad*).
* **Hand/Field-Only Contact Fusion:**
  * *Luck* and *The Great Schism* strictly require both Fusion materials in **Hand or on the Monster Field** (`findFusionMaterialsHandOrField`, never Deck or GY).
* **Simpler Covenant Troop Names:**
  * *Grunt Squad*, *Jackal Sniper*, *Blue Elite*, *Red Elite*, *Brute Captain*, *Honor Guard*, and *Hunter Pair* (keeping internal tribal tags intact).
* **Pass 1B-1 Frontline & Armory Additions:**
  * *Gunnery Sgt. Stacker* (`SCAVENGER`), *Spartan-III Recon*, *Foehammer (Echo 419)*, *Sgt. John Forge*, and *Covenant Carbine*.
* **Readability Overhaul & UX:**
  * Floating **Hover Pop-Out Card Reader** (`#hover-popout`, `Hover: ON/OFF` HUD toggle).
  * Clean sans-serif mechanical effect text with color-coded keyword badges (`BAIL OUT`, `BANISH`, `PIERCING`, `1/TURN`, `DUAL-WIELD`, `SCAVENGER`, `VEHICLE EQUIP`, `WEAPON EQUIP`, `FUSION`, `MIA QUEUE`, etc.) separated from italic flavor quotes.
  * **Plain-English Combat Log** (`All` / `Key Moves` filter) explaining Cause → Target → Outcome on complex moves, plus mid-screen **Action Callout Pills** (`#action-callout`).
  * Live **AI Speed Toggle** (`Normal` 700ms / `Slow` 1300ms / `Fast` 280ms).
  * Obvious Direct Attack UX, clickable Zone Drawers (GY, Banished, Extra, MIA Queue), async `matchId` abort safety, and AI spell-loop guards.

---

## 3. MANDATORY ANTI-CRASH ENGINEERING RULES

1. **Do NOT rebuild from scratch:** Start from the uploaded HTML baseline and output a **100% complete, single-file HTML5 document** (`<!DOCTYPE html>` to `</html>`, inline CSS + JS, zero external frameworks).
2. **Zero Placeholders & Zero Stray Fences:** Never leave `<!-- ... existing code ... -->`, `/* ... existing code ... */`, or literal markdown code fences inside the HTML file.
3. **Programmatic Patching Preferred:** If a Python/code tool is available, patch the uploaded HTML programmatically and verify zero placeholders, valid tags, and balanced JS syntax before exporting.
4. **Preserve Art Fallback Chain:** Keep `<meta name="referrer" content="no-referrer">`, `referrerpolicy="no-referrer"`, `loading="lazy"`, `cycleAltImg()`, Smart CSS Crops, and `generateCardSVG(card, uid)` underneath every `<img>`.
5. **Held-Back / Excluded Cards (DO NOT ADD YET):**
   * Hold back *Shadow of Intent – Purification Beam*, *Tell 'Em to Make It Count*, and *The Logic Plague*.
   * Exclude HUD-breaking Skulls (*Blind*, *Iron*, *IWHBYD*).

---

## 4. MICRO-PASS ROADMAP (HALF-SIZE STEPS)

### Pass 1B-2a — Individual Noble Team (UNSC Command Pack)
Replace the generic *Noble Team* card with all **6 individual Noble Team Spartans** inside the UNSC Command Pack (keep Core = 30, every Pack = 10, max 3 copies across all combos):
* **Carter-A259 (Noble One):** Lv 6, 2350/1900, `Spartan / UNSC` — Other Spartans gain +300 ATK/DEF; 1/turn protects another Spartan from effect destruction.
* **Kat-B320 (Noble Two):** Lv 4, 1600/1800, `Spartan / UNSC` — 1/turn Ignition: destroy/negate 1 opponent face-up Equip or Field Spell.
* **Jun-A266 (Noble Three):** Lv 4, 1800/1200, `Spartan / UNSC` — 1/turn Ignition: deal 400 burn damage; Trap-untargetable during Battle Phase.
* **Emile-A239 (Noble Four):** Lv 5, 2250/1500, `Spartan / UNSC` — `PIERCING`; if destroyed by battle, destroys the opposing monster that battled him.
* **Jorge-052 (Noble Five):** Lv 6, 2400/2200, `Spartan / UNSC` — 1/turn effect-destruction immune; Ignition: Tribute himself to banish 1 opponent S/T or Lv ≤ 6 monster.
* **Noble Six (Spartan-B312):** Lv 6, 2450/2000, `Spartan / UNSC`, `DUAL-WIELD` — Gains +200 ATK per Spartan in your GY (max +600); unaffected by Traps during Battle Phase.
* **Boot Badge:** `v1.5-1B2A PASS ✓`.

### Pass 1B-2b — Expanded Covenant Ranks, Brutes & Type-26 Wraith
Upgrade Covenant Packs (Core = 30, every Pack = 10, max 3 copies across all combos) using simpler names:
* **Elite Spec Ops:** Lv 4, 1850/1300, `Elite / Covenant`, `DUAL-WIELD`.
* **Elite Zealot:** Lv 6, 2450/1900, `Elite / Covenant`, `DUAL-WIELD`, `PIERCING`.
* **Jackal Shield:** Lv 4, 1300/2000, `Jackal / Covenant`, `SCAVENGER` — First time each turn it would be destroyed by battle, it is not.
* **Brute Minor:** Lv 4, 1750/1100, `Brute / Covenant` — Gains +400 ATK if another Brute is in your GY.
* **Brute Chieftain:** Lv 6, 2400/1800, `Brute / Covenant`, `PIERCING` — Other Brutes gain +300 ATK.
* **Tartarus – Chieftain of the Brutes:** Lv 7, 2600/2000, `Brute / Covenant`, `PIERCING` — On summon, adds 1 Covenant Weapon Equip from Deck/GY to hand.
* **Prophet of Truth:** Lv 5, 1400/2100, `Prophet / Covenant` — 1/turn Ignition: search 1 Covenant Spell/Trap from Deck.
* **Drone Swarm:** Lv 3, 1200/1000, `Covenant` — +300 ATK while you control another Covenant monster (or direct attack at half damage).
* **Type-26 Wraith:** Vehicle Equip Spell (`Covenant`, `BAIL OUT`) — +700 ATK / +500 DEF, `PIERCING`, 1/turn Ignition: 300 mortar burn damage.
* **Boot Badge:** `v1.5-1B2B PASS ✓`.

### Pass 1C-1a — Remaining UNSC Pack Cards (Alpha-Nine & Orders)
Add into UNSC Faction Packs (keeping exact 10-card packs / 60-card decks; keep *Tell 'Em to Make It Count* held back):
* **Monsters:** *Gunnery Sgt. Edward Buck* (Lv 4, 1900/1400, buffs ODSTs +300 ATK), *The Rookie* (`SCAVENGER`), *Romeo* (sniper burn), *Mickey* (pops S/T), *Dutch* (heavy DEF), *Captain Jacob Keyes* (Lv 4, 1600/1900 — Normal Summon searches 1 UNSC Spell/Trap; other UNSC +300 DEF), *Commander Miranda Keyes*, *PFC Chips Dubbo* (`SCAVENGER`).
* **Spells & Field Spells:** *Planet Reach – Fall of the Fortress* (Field), *Planet Earth – New Mombasa* (Field), *UNSC Armory* (search/reload Weapon or Vehicle Equip from Deck/GY), *Warthog Run* (battle/effect protection for Vehicle-equipped monster + End Phase draw), *Objective: Survive*, *Boom, Headshot*, *Tip of the Spear*, *Archer Missile Salvo*.
* **Traps:** *Wake Me, When You Need Me*, *I'm Ready! How 'Bout You?!*, *Send Me Out... With a Bang*, *Don't Make a Girl a Promise...*, *Winter Contingency*.
* **Boot Badge:** `v1.5-1C1A PASS ✓`.

### Pass 1C-1b — Remaining Covenant Pack Cards
Add into Covenant Faction Packs (keeping exact 10-card packs; keep *Shadow of Intent – Purification Beam* held back):
* **Spells:** *Elite Coffins* (SS Lv ≤ 4 Elite from Deck), *Rite of Promotion* (Tribute Elite to summon +1 or +2 Lv higher Elite from Deck), *Mantle of the Arbiter* (Tribute Elite to summon *The Arbiter* from Hand/Deck/GY), *Fear the Pink Mist*, *Grunt Suicide Charge*, *Jiralhanae Rage* (+800 ATK Brute burst), *Swords of Sanghelios*.
* **Traps:** *Were It So Easy.* and *Needler Supercombine*.
* **Boot Badge:** `v1.5-1C1B PASS ✓`.

### Pass 1C-2a — Extra Weapons & Multiplayer Chaos Pack
Add an optional **Armory & Multiplayer Chaos** Pack (Vehicle-Equip compatible; keep *The Logic Plague* held back):
* **Weapons/Shields:** *MA5B Assault Rifle*, *M41 SPNKR Rocket Launcher* (+800 ATK, `PIERCING`, 2-attack ammo limit), *S2 AM Sniper Rifle*, *Type-2 Gravity Hammer* (+600 ATK, pops Set S/T on attack), *Forerunner Hardlight Shield*.
* **Chaos Spells & Traps:** *Respawn*, *Splatter Spree!* (Vehicle-equipped monster multi-attack + draw 2), *Type-1 Plasma Grenade* (sticky End Phase 500 burn), *Armor Lock* (negates attack, protects target, destroys opponent's Vehicle Equip), *Skyjack!* (steals opponent's Vehicle Equip onto your monster), *Assassination*, *Betrayal!* (redirects attack into opponent's own monster), *From the Grave*, *Killtacular!*, *Active Camouflage*, *Plasma Pistol Overload*, *Overcharged EMP*.
* **Boot Badge:** `v1.5-1C2A PASS ✓`.

### Pass 1C-2b — Combat Skulls, *Legendary* & *LASO (All Skulls On)*
* Add combat **Skulls** (*Tilt*, *Catch*, *Cowbell*, *Famine*, *Black Eye*, *Mythic*, *Thunderstorm*, *Grunt Birthday Party*). Exclude HUD-breaking Skulls (*Blind*, *Iron*, *IWHBYD*).
* Add **BOTH** Legendary Spells:
  1. **Legendary** (Quick-Play Spell): Non-targeting halves opponent's strongest face-up monster's ATK until End Phase and draws 1 card.
  2. **LASO (All Skulls On)** (Continuous Spell): Halves both players' current LP, doubles the original ATK of all monsters on the field, and prevents direct attacks on the turn it is activated.
* **Boot Badge:** `v1.5-1C2B PASS ✓`.

### Phase 2A — Flood + Sentinel + Gap Cards (`v1.5-2A2 PASS ✓`)
**Branch:** `cursor/halo-flood-sentinel-factions-34c1` (cut from `cursor/halo-tcg-1c-passes-34c1` / PR #3). Stacks on #3; do not merge #3 from this work.

**Factions (4 total):** UNSC Tactical · Covenant Armada · **Flood Infestation** · **Sentinel Network**. Each: 30-card core + pick **3 of 5** packs (max 3 copies all C(5,3) combos).

**Flood Infestation** (replaces shelved “Flood Infestation” docs plan name as a live faction):
* Monsters: Infection Form Swarm (L1), Flood Swarmer Pod, Human/Elite Combat Forms, Captive Host, Carrier Form (on destroy → Infection tokens), Pure Forms (Stalker / Ranged / Tank), Flood Juggernaut (Halo 2), Proto-Gravemind Keyes, Gravemind (L10 boss).
* Spells/Traps: Infestation, Spore Burst, Biomass, Dispersal Pod, The Library (Field), Infested High Charity (Field), trap *I Am a Monument to All Your Sins*, Outbreak Bloom.
* Lore weakness: Flamethrower, M90 Shotgun, and Sentinel monsters gain bonus ATK vs Flood.

**Sentinel Network** (replaces shelved “Halo Array Control”):
* Monsters: Aggressor (L2), Constructor (L2 heal), Watcher, Protector (Halo 3), Sentinel Major, Super Sentinel, Sentinel Enforcer (L7 frontal shield 1/turn + claws), 343 Guilty Spark (boss).
* Spells/Traps: Sentinel Beam, Containment Protocol, The Index, Quarantine Zone, trap *Protocol Dictates Action*, Assembler Code, Suppression Pulse, Facility Lockdown.
* **Halo Array Activation** (Field): 20-turn counter alternate win for the controller (`tickHaloArray` → `endGame`).
* Sentinels gain bonus ATK vs Flood.

**Hierarchy (must hold):** Blue Elite < Red < Spec Ops < **Elite Ultra** < Zealot < Honor Guard < named/bosses. Noble Six + Blue Team (Fred-104 / Kelly-087 / Linda-058) never outclass Master Chief (2800/2400).

**UNSC gap cards:** Marine Rifleman, Army Trooper, Mongoose Scout, Hornet Pilot, Lord Hood, Dr. Halsey, Fred/Kelly/Linda, BR55, M6D Magnum, M90 Shotgun (Flood bonus), Spartan Laser, Falcon, Elephant.

**Covenant gap cards:** Grunt Heavy, Jackal Skirmisher, Yanme'e Drone Leader, Engineer, Prophets of Regret & Mercy, Elite Ranger, Elite Ultra, Jump Pack Brute, Brute Stalker, Plasma Rifle, Fuel Rod, Brute Shot, Beam Rifle, Spiker, Spectre, Shade, Delta Halo, Sanghelios.

**Restored to packs in v1.5-2A2:** `unsc_desperate` (Vehicles; swapped pack Warthog already in core), `cov_twoscarabs` (Vehicles; swapped Hunters already in core), `cov_glassing` (Command; swapped Schism already in core).

**Still skipped (in `CARD_DB` only):** `unsc_mia`, `cov_zanzibar`.

### Balance tooling (v1.5-2A2+)
* **Simulator:** `tools/halo_simulator.html` + `tools/halo_sim_engine.js` + `tools/halo_card_snapshot.js` (regen via `node tools/extract_for_sim.mjs`).
* **Batch runner:** `node tools/run_balance_batch.mjs --games 1000 --out tools/balance_results_tuned.json`
* Does **not** patch playable `index.html` until Abraham approves the proposed nerf/buff list from the A/B toggles.

### Phase 2A balance soft-spot pass (`v1.5-2A6`, on main via PR #8)
* **First player:** draws 1 on turn 1 (starting hand still 5; Battle Phase still blocked on turn 1).
* **Array:** Index +4 / Maw +1 / Spark L4 1200/1900 / both-Standby ticks / win at 20; **cannot fire before turn 7**; Spark/Ark prefer Index once Array is up; Index·Maw banish; Sentinel decks Forerunner-pure.
* **UNSC anti-Array (no monster ATK/DEF changes):** Kat pops Continuous; EMP destroys Continuous after Equips; Spartan Laser on-equip Continuous cut; Boom Headshot hits Forerunner/Sentinel DEF≤2000; EMP in Vehicles + Armory chaos; Archer prefers Continuous; Chief + Blue Team `vsFloodBonus` (Chief also banishes Flood by battle).
* **Covenant:** EMP + Glassing + Delta Halo in chaos; Delta Halo also in Command (kept prior vsFlood Elite ladder / Glassing / Truth heresy).

### Pack seat restore (`v1.5-2A7`)
* Boot diagnostics require 1C pack membership again: `unsc_armory`; `cov_jiralhanae_rage`; chaos Legendary/LASO; UNSC chaos Tilt/Catch/Famine; Covenant chaos Cowbell/Black Eye/Mythic/Thunderstorm/Grunt Birthday; all eight Skulls somewhere in packs.
* Kept 2A6 balance seats (EMP, Spartan Laser, Delta Halo, Glassing, Fuel Rod). Trimmed lowest-impact fillers from packs only: `unsc_kizingo`, `unsc_m6d`, `cov_spectre`, `cov_shade`, `cov_jump_brute`, `cov_skirmisher`, `cov_elite_ranger` (still in `CARD_DB`).

### Covenant pack tune (`v1.5-2A8`, PR #9 — do not merge yet)
* **Goal:** Cov vs Flood / Cov vs Sen into 46–54% (2A7 was 44.4 / 44.3).
* **Pack seats (exact):**
  * **Vehicles:** … `cov_grunt_heavy`, `cov_drone_leader`, `neu_emp` (trimmed `cov_brute_stalker`; restored EMP density for Array).
  * **Support:** … `cov_elite_ranger`, `neu_active_camo`, `neu_killtacular`, `neu_emp` (Ranger in for Engineer; EMP in for Plasma Overload — Overload remains in Flood packs for 1C-2a).
  * **Weapons / Command / Chaos:** unchanged from 2A7 (Glassing + Delta in Command; EMP + Glassing + Delta in Chaos; Legendary/LASO + 5 Cov Skulls).
* **Effect / AI (no ATK/DEF):**
  * Elite Ranger → **Lv4** 2050/1600, `vsFloodBonus`, Ignition pops 1 face-up Continuous (prefer Array); AI same-turn ignition after summon.
  * Overcharged EMP → destroys **opponent** face-up Equips only, then 1 opponent Continuous (no self-strip of Wraith/Ghost when answering Array).
  * Cov AI holds Glassing/Overload for face-up Continuous; still allows Glassing orbital GY purge vs Flood; prefers Delta field vs Flood; EMP not fired for own-only Equips.

### Ranger drawback + Flood vs Sen (`v1.5-2A9`, PR #9 — do not merge yet)
* **Elite Ranger L4 1900-cap compliance:** keeps Lv4 **2050/1600**, `vsFloodBonus`, Continuous ignition. Drawback: **cannot attack the turn it is Normal Summoned/Set** (jetpack/EVA settle). Ladder note: ATK stays under Spec Ops (2100) / Ultra / Zealot / Honor Guard; summon-turn attack lock further prevents it from outracing Spec Ops/Ultra as an immediate beatstick. Named bosses remain above Honor Guard.
* **Flood vs Sen (was 41.3%):**
  * **Spore Burst:** may destroy 1 face-up Continuous (prefer Array) instead of an ATK≤1800 monster, then SS Infection Token.
  * **Flood Biomass:** Ignition 1/TURN destroy 1 face-up opponent Continuous (prefer Array).
  * **Infection Swarm pack:** `neu_skull_blackeye` → `neu_emp` (Black Eye remains in Ambush + Cov chaos).
  * Flood AI: EMP/Spore/Overload + Biomass ignition vs Array; prefer Infested High Charity field vs Sentinel; prioritize Spark/Enforcer in battle.
  * Kept: Fragile Biomass / banish-on-leave / Hive-Mind Collapse; Gravemind 3500/3500; no Flood ATK/DEF; no Sentinel nerfs; Index +4 / Maw +1 / Array rules unchanged.
* **1000/matchup vs 2A8 (seed 42):**

  | | UNSC | Cov | Flood | Sen |
  |---|---:|---:|---:|---:|
  | **UNSC** | 49.9 | 47.4 | 46.2 | 48.3 |
  | **Cov** | 50.8 | 51.0 | **49.6** | **46.5** |
  | **Flood** | **53.5** | 48.3 | 49.6 | **51.4** |
  | **Sen** | 50.6 | 51.4 | 47.2 | 51.4 |

  Array alt-win **24.4%**, avg fire **T12.7**, earliest **T7**, P1 WR **53.5%**. Headless Chrome: **PASS ✓**, empty issues.

### Famine duration + Respawn cores + GY viewer (`v1.5-2B1` — do not merge yet)
* **Skull: Famine:** Continuous still reduces Draw Phase by 1 (min 0), but now self-destructs during its controller's **3rd Standby** after activation (`famineStandbysLeft` counter on card + log). AI activates at most once per duel (no forever re-set).
* **Stalemate safeguard:** if neither player draws, declares an attack, nor changes LP for **10 consecutive turns**, duel ends in a **DRAW** with STALEMATE callout.
* **Respawn general:** exactly **1× `neu_respawn`** in each faction 30-card core (`maxCopies: 1`). Core swaps (lowest-impact core spells): UNSC `unsc_drop`→Respawn; Cov `cov_firebomb`→Respawn; Flood 1×`fld_floodgate`→Respawn; Sen `sen_pulse`→Respawn. Removed from Flood Infestation Legacy pack (seat → 2nd `fld_biomass`). Sentinel Neutral OK (same as Skulls/Bubble/Hardlight); purity stays no UNSC/Covenant splash. AI SS best GY monster by ATK.
* **GY viewer:** clicking Player/AI GY opens modal (art thumb, name, ATK/DEF or subtype, newest on top, inspect on click); zone count already on pills; mid-turn, no action cost.
* **1000/matchup vs 2A9 (seed 42):**

  | | UNSC | Cov | Flood | Sen |
  |---|---:|---:|---:|---:|
  | **UNSC** | 49.2 | 46.5 | 49.4 | 48.0 |
  | **Cov** | 51.2 | 49.8 | **48.3** | **45.7** |
  | **Flood** | **52.7** | 48.9 | 48.3 | **53.4** |
  | **Sen** | 50.3 | 52.5 | 43.8 | 51.4 |

  2A9 refs: UNSC 49.9/47.4/46.2/48.3 · Cov 50.8/51.0/49.6/46.5 · Flood 53.5/48.3/49.6/51.4 · Sen 50.6/51.4/47.2/51.4.
  Array alt-win **23.9%**, avg fire **T12.7**, earliest **T7**, P1 WR **53.8%**, stalemate DRAW rate **0%** (0/16000). Headless Chrome: **PASS ✓**, empty issues.

### Red vs Blue + deck sizes + band (`v1.5-2B2` — stacked on #10; do not merge yet)
* **Red vs Blue Neutral pack** (`neu_rvb`, 10 cards): draftable by **UNSC / Covenant / Flood only** (Sentinel stays 100% Forerunner). Cards: Looks More Like a Puma; Worst Throw Ever; Church's Sniper Rifle (curse); Church – Alpha Ghost; Caboose – Friendly Fire (L4 1900/1000); Tucker's Energy Sword; Sheila (M808V, Vehicle, OPD destroy); Agent Texas (L6 2450/2000, under Chief); Why Are We Here? (Continuous attack lock); Grifball. Alternates held: It's Not Pink…, Grifball Court.
* **Deck size picker:** **60** Standard = 30 main core + **3** packs; **50** Quick = 30 main + **2** packs; **40** Quick = **20** quick core + **2** packs. Keeps ~50/30/20 type ratios intent, max-copies, faction purity, all combos valid. Deck-out still loses. AI uses the same size the player chose. Diagnostics validate all three sizes.
* **Light non-stat band (vs 2B1 Sen/Flood 43.8 & Cov/Sen 45.7):** Flood Legacy pack `neu_emp`→`neu_armor_lock`; Flood AI holds EMP/biomass until Array counters ≥8 vs Sentinel; Flood Spark snipe softened in sim; Sentinel Lockdown trap priority vs Flood; Cov Truth/Ranger summon bias kept. No ATK/DEF changes.
* **1000/matchup @60 (seed 42, RvB in UNSC/Cov/Flood pack rotation):**

  | | UNSC | Cov | Flood | Sen |
  |---|---:|---:|---:|---:|
  | **UNSC** | 49.9 | 47.4 | 47.4 | 48.2 |
  | **Cov** | 53.1 | 52.7 | 49.5 | **46.1** |
  | **Flood** | 54.5 | 47.9 | 50.2 | **50.9** |
  | **Sen** | 50.3 | 55.7 | **46.9** | 51.4 |

  Array alt-win **24.4%**, avg fire **T12.7**, earliest **T7**, P1 WR **54.0%**, deck-out **0%**, stalemate **0%**. RvB pick rate **50%** among non-Sen seats; WR with pick **51.3%** vs without **48.3%**; when an RvB card is played **52.1%**.
* **500/matchup @50:** Sen/Flood **50.6**, Flood/Sen **47.2**, Cov/Sen **40.8**; Array **26.7%** T12.2 T7; P1 **54.1%**; deck-out **0.30%**; RvB pick **33.2%**, WR with/without **51.6/48.7**.
* **500/matchup @40:** Sen/Flood **40.2**, Flood/Sen **50.4**, Cov/Sen **48.2**; Array **23.5%** T13.2 T7; P1 **53.2%**; deck-out **1.63%**; RvB pick **33.2%**, WR with/without **54.8/49.2**.
* Headless Chrome: **v1.5-2B2 PASS ✓**, empty issues. Screenshots: `/opt/cursor/artifacts/diag_pass_2b2.png`, `rvb_pack_picker_2b2.png`, `rvb_card_tex_2b2.png`.

### Array fire hardening (`v1.5-2B3` — on PR #11; do not merge yet)
* **Bug report:** Abraham saw Halo Array reach firing threshold and not win. Audit found the win path itself worked in isolation, but early-20 holds were easy to misread (callout said `20/20` with no LOCK), counters were invisible on the card, and fire rechecks lived only inside Standby tick.
* **Fix (rules unchanged):** centralized `tryFireHaloArray` / `tryFireAllHaloArrays`; recheck after turn++ and after Standby/draw; Index/Maw/Spark still fire immediately when legal; on-card + HUD `ARRAY n/20` with **LOCK until Turn 7**; mandatory Array victory modal; `drawCard` ignores post-win deck-outs.
* **Diagnostics:** human+AI tick 19→20 @T7, Index +4 @T7, early-20 hold then fire on first T7 check, destroy/replay resets. Headless Chrome **v1.5-2B3 PASS ✓**. No sim matrix (rules mirrored; no balance change).

### Phase 2 polish (optional, later)
1. Layer back Web Audio Tactical SFX, 3D Holographic Foil Inspector, Fullscreen Canvas Combat VFX, IndexedDB Art Studio + Local Folder Picker, and 9-Up 63×88mm Print-and-Play one micro-pass at a time.

---

## 5. COPY-PASTE PROMPTS FOR YOUR NEXT CHAT (ONE PER TURN)

### Prompt 1 — Pass 1B-2a (Individual Noble Team)
```text
Using halo_tcg_v15_handoff.md from my notebook and the attached halo_duel_arena_v15_1b1.html as our exact starting baseline (do NOT rebuild from scratch), build ONLY Pass 1B-2a (Individual Noble Team).

Strict Anti-Crash Rules:
- Output a 100% complete, single-file HTML5 document (<!DOCTYPE html> to </html>, zero <!-- ... existing code ... --> placeholders, zero stray markdown fences). If a Python/code tool is available, patch the uploaded HTML programmatically and validate syntax before exporting halo_duel_arena_v15_1b2a.html.
- Preserve all Pass 1B-1 features (60-card Core + 3x 10-card Faction Packs, 4 AI tiers, Vehicle Equips + BAIL OUT, 1-Weapon/1-Vehicle cap, DUAL-WIELD, SCAVENGER, Hand/Field-only Fusion, Hover Pop-Out Reader, Plain-English Combat Log, and AI Speed toggle).

Build ONLY Pass 1B-2a:
1. Replace the generic Noble Team card with all 6 individual Noble Team Spartans (Carter-A259, Kat-B320, Jun-A266, Emile-A239, Jorge-052, and Noble Six with DUAL-WIELD) per Section 4 of halo_tcg_v15_handoff.md, wired into the UNSC Command Pack (exact 30-card Core + 10-card Packs, max 3 copies across all combos).
2. Wire all 6 Spartans' passive/ignition/battle effects cleanly for both Player and AI, with Plain-English Combat Log entries, Action Callout Pills, and Hover Pop-Out keyword highlights.
3. Update the boot check badge to v1.5-1B2A PASS ✓ verifying all 6 Noble Team Spartans and every 60-card deck combination.

Defer Pass 1B-2b (Covenant Ranks) and Pass 1C to later turns.
```

### Prompt 2 — Pass 1B-2b (Expanded Covenant Ranks, Brutes & Wraith)
```text
Upgrade our verified Pass 1B-2a HTML file to Pass 1B-2b using Section 4 of halo_tcg_v15_handoff.md. Output a complete, zero-placeholder HTML5 file (halo_duel_arena_v15_1b2b.html). Add ONLY the 9 Covenant additions (Elite Spec Ops, Elite Zealot, Jackal Shield, Brute Minor, Brute Chieftain, Tartarus, Prophet of Truth, Drone Swarm, and Type-26 Wraith Vehicle Equip w/ BAIL OUT + 300 burn Ignition) into the Covenant Faction Packs (30 Core + 10-card Packs, max 3 copies), wire Player/AI logic and Plain-English Combat Log callouts, and update the boot badge to v1.5-1B2B PASS ✓.
```

### Prompt 3 — Pass 1C-1a (Remaining UNSC Pack Cards)
```text
Upgrade our verified Pass 1B-2b HTML file to Pass 1C-1a using Section 4 of halo_tcg_v15_handoff.md. Output a complete, zero-placeholder HTML5 file (halo_duel_arena_v15_1c1a.html). Keep Tell 'Em to Make It Count held back. Add the remaining UNSC monsters (Alpha-Nine, Jacob & Miranda Keyes, Chips Dubbo), Spells/Field Spells, and Traps into UNSC selectable Faction Packs (exact 10-card packs, 60-card total), wire Player/AI logic and Combat Log callouts, and update the boot badge to v1.5-1C1A PASS ✓.
```

### Prompt 4 — Pass 1C-1b (Remaining Covenant Pack Cards)
```text
Upgrade our verified Pass 1C-1a HTML file to Pass 1C-1b using Section 4 of halo_tcg_v15_handoff.md. Output a complete, zero-placeholder HTML5 file (halo_duel_arena_v15_1c1b.html). Keep Shadow of Intent – Purification Beam held back. Add the remaining Covenant Spells and Traps (Elite Coffins, Rite of Promotion, Mantle of the Arbiter, Fear the Pink Mist, Grunt Suicide Charge, Jiralhanae Rage, Swords of Sanghelios, Were It So Easy., Needler Supercombine) into Covenant selectable Faction Packs (exact 10-card packs), wire Player/AI logic and Combat Log callouts, and update the boot badge to v1.5-1C1B PASS ✓.
```

### Prompt 5 — Pass 1C-2a (Extra Weapons & Multiplayer Chaos Pack)
```text
Upgrade our verified Pass 1C-1b HTML file to Pass 1C-2a using Section 4 of halo_tcg_v15_handoff.md. Output a complete, zero-placeholder HTML5 file (halo_duel_arena_v15_1c2a.html). Keep The Logic Plague held back. Add the remaining Weapon/Shield Equips (MA5B, M41 SPNKR w/ 2-ammo limit, S2 AM Sniper, Gravity Hammer, Hardlight Shield) and Multiplayer Chaos Spells/Traps (Respawn, Splatter Spree!, Plasma Grenade, Armor Lock, Skyjack! for Vehicle Equips, Assassination, Betrayal!, From the Grave, Killtacular!, Active Camo, Plasma Pistol Overload, Overcharged EMP) into selectable Packs, wire Player/AI logic + Combat Log callouts, and update the boot badge to v1.5-1C2A PASS ✓.
```

### Prompt 6 — Pass 1C-2b (Combat Skulls, Legendary & LASO)
```text
Upgrade our verified Pass 1C-2a HTML file to Pass 1C-2b using Section 4 of halo_tcg_v15_handoff.md. Output a complete, zero-placeholder HTML5 file (halo_duel_arena_v15_1c2b.html). Exclude HUD-breaking Skulls (Blind, Iron, IWHBYD). Add the combat Skulls (Tilt, Catch, Cowbell, Famine, Black Eye, Mythic, Thunderstorm, Grunt Birthday Party) plus BOTH Legendary (Quick-Play) and LASO – All Skulls On (Continuous: halves both players' LP, doubles original ATK, no direct attacks on activation turn), wire Player/AI logic + Combat Log callouts, and update the boot badge to v1.5-1C2B PASS ✓.
```