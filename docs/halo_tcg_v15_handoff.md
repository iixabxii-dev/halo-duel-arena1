# HALO TCG v1.5 — CONTINUATION HANDOFF DOCUMENT (Pass 1B-2a → Pass 1C-2b)

> **Status (repo):** Feature branch **`freebuff/db4e56894b4fcb10f3242c52`** is now **`v1.5-2J`** (Pass 2J Art Studio + 9-Up 63×88mm Print-and-Play — the last Phase 2 polish items — stacked on 2I Career Mode + Rewind/Replay + Heroic/Legendary AI tuning + card-footer fix, 2H Foil & Shiny Cards + Laser VFX/SFX, 2G Tactics & Rank Up, 2F/2E2/2E1 rules fixes, 2D1 UI polish + iPhone/PWA, and 2C1/2C2 deck builder). Uncommitted preview work — do **not** merge unless Abraham asks. Sim tools synced and 1000/matchup @60 matrix recorded in the 2G and 2E2/2F sections below (2H/2I/2J change no cards or rules; snapshot badge now `v1.5-2J`, self-test 86/86). Main has **`v1.5-2B1`** via merged PR #10.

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
* **Carter-A259 (Noble One):** Lv 6, 2350/1900, `Spartan / UNSC` — Other Spartans gain +300 ATK/DEF; 1/turn protects another Spartan from effect destruction. *(Superseded in v1.5-2F: aura is **+200 ATK/DEF**; the effect-destruction cover is **once while face-up** — see 2E2/2F section.)*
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
* **Spells:** *Elite Coffins* (SS Lv ≤ 4 Elite from Deck), *Rite of Promotion* (Tribute Elite to summon +1 or +2 Lv higher Elite from Deck), *Mantle of the Arbiter* (Tribute Elite to summon *The Arbiter* from Hand/Deck/GY), *Fear the Pink Mist*, *Grunt Suicide Charge*, *Jiralhanae Rage* (+800 ATK Brute burst), *Swords of Sanghelios*. *(Superseded in v1.5-2F: Jiralhanae Rage is **+400 ATK, or +800 if you control another face-up Brute**, also unaffected by the opponent's Traps and cannot be destroyed by battle this turn; Pink Mist checks DEF ≤ 1800, Grunt Suicide ATK ≤ 2500 — see 2E2/2F section.)*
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
  * Elite Ranger → **Lv4** 2050/1600, `vsFloodBonus`, Ignition pops 1 face-up Continuous (prefer Array); AI same-turn ignition after summon. *(Superseded in v1.5-2F: Lv4 **1650/1300** with **EVASION (1/TURN)** and no summon-turn attack lock — see 2E2/2F section.)*
  * Overcharged EMP → destroys **opponent** face-up Equips only, then 1 opponent Continuous (no self-strip of Wraith/Ghost when answering Array).
  * Cov AI holds Glassing/Overload for face-up Continuous; still allows Glassing orbital GY purge vs Flood; prefers Delta field vs Flood; EMP not fired for own-only Equips.

### Ranger drawback + Flood vs Sen (`v1.5-2A9`, PR #9 — do not merge yet)
* **Elite Ranger L4 1900-cap compliance:** keeps Lv4 **2050/1600**, `vsFloodBonus`, Continuous ignition. Drawback: **cannot attack the turn it is Normal Summoned/Set** (jetpack/EVA settle). Ladder note: ATK stays under Spec Ops (2100) / Ultra / Zealot / Honor Guard; summon-turn attack lock further prevents it from outracing Spec Ops/Ultra as an immediate beatstick. Named bosses remain above Honor Guard. *(Superseded in v1.5-2F: the summon-turn lock is removed; Ranger is Lv4 **1650/1300** with **EVASION (1/TURN)** — see 2E2/2F section.)*
* **Flood vs Sen (was 41.3%):**
  * **Spore Burst:** may destroy 1 face-up Continuous (prefer Array) instead of an ATK≤1800 monster, then SS Infection Token.
  * **Flood Biomass:** Ignition 1/TURN destroy 1 face-up opponent Continuous (prefer Array). *(Superseded in v1.5-2F: Ignition is **once per Duel per player** across all copies; the Flood AI holds it vs a Sentinel Array until counters ≥ 12 — see 2E2/2F section.)*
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
* **Respawn general:** exactly **1× `neu_respawn`** in each faction 30-card core (`maxCopies: 1`). Core swaps (lowest-impact core spells): UNSC `unsc_drop`→Respawn; Cov `cov_firebomb`→Respawn; Flood 1×`fld_floodgate`→Respawn; Sen `sen_pulse`→Respawn. Removed from Flood Infestation Legacy pack (seat → 2nd `fld_biomass`). Sentinel Neutral OK (same as Skulls/Bubble/Hardlight); purity stays no UNSC/Covenant splash. AI SS best GY monster by ATK. *(Superseded in v1.5-2E1: Respawn now allows **up to 3 copies per deck** and the revived monster **can attack that turn**; **Forge Mode** (max 1) was added to each faction core/pack rotation — see 2E1/2E2 sections.)*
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
* **Red vs Blue Neutral pack** (`neu_rvb`, 10 cards): draftable by **UNSC / Covenant / Flood only** (Sentinel stays 100% Forerunner). Cards: Looks More Like a Puma; Worst Throw Ever; Church's Sniper Rifle (curse); Church – Alpha Ghost (now a **Normal Spell** in v1.5-2F: take control of 1 face-up opponent monster until the End Phase, no direct attack, negatable — see 2E2/2F section); Caboose – Friendly Fire (L4 1900/1000); Tucker's Energy Sword; Sheila (M808V, Vehicle, OPD destroy); Agent Texas (L6 2450/2000, under Chief); Why Are We Here? (Continuous attack lock); Grifball. Alternates held: It's Not Pink…, Grifball Court.
* **Deck size picker:** **60** Standard = 30 main core + **3** packs; **50** Quick = 30 main + **2** packs; **40** Quick = **20** quick core + **2** packs. Keeps ~50/30/20 type ratios intent, max-copies, faction purity, all combos valid. Deck-out still loses. AI uses the same size the player chose. Diagnostics validate all three sizes.
* **Light non-stat band (vs 2B1 Sen/Flood 43.8 & Cov/Sen 45.7):** Flood Legacy pack `neu_emp`→`neu_armor_lock`; Flood AI holds EMP/biomass until Array counters ≥8 vs Sentinel (v1.5-2F split: EMP/Spore/Overload keep ≥ 8; Biomass holds until ≥ 12 and is once per Duel); Flood Spark snipe softened in sim; Sentinel Lockdown trap priority vs Flood; Cov Truth/Ranger summon bias kept. No ATK/DEF changes.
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

### Deck Builder + UI polish (`v1.5-2C1` → `v1.5-2D1`)
* **2C1:** Deck Builder tab (searchable/filterable pool, live legality 40/50/60 + maxCopies + faction purity, soft ~50/30/20 hint, localStorage save/rename/duplicate/delete, premade seed, base64 export/import); Deck Chest at duel setup (Premade + Custom; AI stays on premade pack decks). Diagnostics: all premades legal + export/import identity.
* **2C2:** Deck Builder UX redesign: guided My Decks → faction/size wizard → art-grid editor with slim deck list; Deck Chest My Decks/Premade tabs; mobile drawer. Presentation only.
* **2D1:** UI design system + main menu/settings; clearer duel HUD (phase CTA, playable/target highlights, LP hit flashes, toast log on phone); iPhone layout (safe areas, 44px targets, action sheet, long-press inspect); PWA (`manifest.webmanifest`, icons, service worker). No card/stat/rule changes.

### Rules fixes + Respawn/Forge Mode (`v1.5-2E1`)
* **One-shot guards:** Honor Guard, Dutch, Sentinel Enforcer (frontal shield) and Hardlight Shield now trigger **once per Duel** (Hardlight: first battle destruction negated, then the shield shatters).
* **Prophet of Regret** Ignition and **Quick-Play attack-response timing** fixed; *Were It So Easy* / *Fragile Biomass* callouts added.
* **Respawn** (max 3 copies per deck) Special Summons your own GY monster and it **can attack that turn**.
* **Forge Mode** (`neu_forge_mode`, Ultra, max 1) added to the core/pack rotation.
* Diagnostics PASS (empty).

### Forge Mode correction + balance reworks (`v1.5-2E2` + `v1.5-2F`)
* **Forge Mode (2E2):** takes **ANY card from ANY Graveyard** — monster → Special Summon to your field (ATK, can attack); Spell/Trap → add to your hand (owner = picker). Picker lists the opponent's GY first and tags each card "Opponent GY" / "Your GY". With no free Monster Zone the pool filters to Spells/Traps. AI pick: 1500+ ATK monster first, else Spell (non-Equip first), else Trap, else best monster. Respawn stays own-GY monster only (3 copies, can attack).
* **2F reworks:**
  * **Carter-A259:** aura **+200 ATK/DEF** (was +300); effect-destruction cover for other Spartans **once while face-up** (`carterShieldUsed`).
  * **Noble Six LONE WOLF / Elite Spec Ops ACTIVE CAMO:** **once while face-up on the field** (fresh use if the card leaves and returns). Brute Stalker stays 1/turn (keeps its own per-turn flag).
  * **Elite Ranger:** Lv4 **1650/1300**, summon-turn attack lock removed, **EVASION (1/TURN)**: when targeted by an attack, negate it (player prompt "Evade / Take the Hit"; AI evades only if it would lose the battle).
  * **Jiralhanae Rage:** +400 ATK (+800 with another face-up Brute), unaffected by the opponent's Traps this turn, cannot be destroyed by battle this turn.
  * **Objective: Survive:** UNSC monsters cannot be destroyed by battle during **your opponent's next turn**; per-side slots (`objectiveSurvive[side]`) so both players can hold it at once.
  * **Church – Alpha Ghost:** now a **Normal Spell** — take control of 1 face-up opponent monster until the End Phase (needs a free Monster Zone); it cannot attack directly this turn; negatable like any Spell.
  * **Thresholds:** M9 Frag Grenade checks **DEF ≤ 1600**; Grunt Suicide Charge and Needler Supercombine **ATK ≤ 2500**; Fear the Pink Mist **DEF ≤ 1800**.
  * **Flood Biomass:** Ignition **once per Duel per player across all copies** (`biomassShortUsedSides`); the Flood AI holds it vs a Sentinel Array until counters ≥ 12, while EMP/Spore/Overload keep the ≥ 8 hold.
  * **Stat tuning:** Grunt Squad 1100/900, Jackal Sniper 1700/1100, Brute Captain 2000/1300, Shipmaster Rtas 2350/2100; Human Combat 1700/1400, Elite Combat 1800/1500, Carrier 1100/1600, Stalker 1750/1300, Rocket Flood 1700/1300.
  * **AI:** Forge Mode / Respawn only attempted with a legal pick, and the generic spell loop now tries the next spell when one has no legal play (no stall on empty GYs).
* **Sim tooling synced (2E1/2F):** `tools/halo_card_snapshot.js` re-extracted (`node tools/extract_for_sim.mjs`, badge hint `v1.5-2F`). `tools/halo_sim_engine.js` now mirrors: Carter +200 aura; one-shot guards (Enforcer / Honor Guard / Dutch per Duel, Noble Six LONE WOLF per summon, Hardlight shatter); Elite Ranger EVASION + no summon lock; Jiralhanae Rage (+400/+800, battle guard, Trap-immune vs all opponent Traps — Needler and stall Traps alike — and Noble Six Trap-immune in the Battle Phase); Objective: Survive (per-side, opponent's next turn, battle only); Church – Alpha Ghost as a Normal Spell (steal, no direct attack, End Phase return); Forge Mode (any card, either GY); M9 Frag DEF ≤ 1600; Grunt Suicide Charge; Fear the Pink Mist; Needler attack response (negate attack + 300 burn; destroys the attacker only when ATK ≤ 2500); Flood Biomass Continuous +200 ATK, once-per-Duel ignition + split AI hold.
* **Sim self-test:** `node tools/sim_selftest.mjs` — **66/66** engine rule checks passed (re-runnable; covers the items above).
* **1000/matchup @60 (seed 42, 16,000 games):**

  | | UNSC | Cov | Flood | Sen |
  |---|---:|---:|---:|---:|
  | **UNSC** | 48.8 | 41.8 | 45.1 | 48.1 |
  | **Cov** | 57.1 | 52.9 | 53.1 | 46.0 |
  | **Flood** | 57.7 | 44.6 | 52.4 | 51.6 |
  | **Sen** | 49.6 | 52.8 | 45.9 | 51.8 |

  2B2 refs: UNSC 49.9/47.4/47.4/48.2 · Cov 53.1/52.7/49.5/46.1 · Flood 54.5/47.9/50.2/50.9 · Sen 50.3/55.7/46.9/51.4. Array alt-win **24.5%**, avg fire **T12.7**, earliest **T7**; P1 WR **53.7%**; avg turns 12.0; deck-out **0%**, stalemate **0%**; T1 brick (either side) **40.1%**; RvB pick 50%, WR with/without pick **51.7% / 48.2%**, when played **52.9%**. Guardrail flags: new `lv4_1900_cap cov_brute Brute Captain 2000` (owner-requested 2F buff, ATK > 1900 at Lv4); older flags unchanged (Red Elite 1950, Honor Guard 2550 1-tribute band, Scarab 3000, Spec Ops 2100 soft, type-ratio warnings). The sim is an approximation, not a line-perfect port (e.g. `cov_firebomb` is still a simplified 500 burn) — confirm in the real arena.
* **Browser live check (v1.5-2F):** AI turn with empty GYs and `[Forge Mode, Fear the Pink Mist]` in hand ran in **1.3 s** (Fast speed): Pink Mist destroyed the Grunt (+300 burn), Forge Mode then found the Spell in the GY and added it to hand, AI set a Trap, control returned to the player, no error banner. Forge Mode alone with empty GYs: AI turn finished in **0.8 s**, card stayed in hand, no stall. Page diagnostics: **v1.5-2F PASS ✓**, empty issues.

### Tactics & Rank Up (`v1.5-2G`, feedback doc §3)
* **New cards (12):**
  * *Spartan-IV Recruit* (UNSC, Lv4 1750/1300, `rankUp: Spartan`) — RANK UP (1/TURN): battle destroy → Tribute it → Special Summon 1 Lv ≤ 6 higher-ATK Spartan from the Deck (cannot attack this turn; AI auto-picks, player gets a picker with Decline).
  * *Spartan-III Headhunter* (UNSC, Lv5 2150/1700, 1 Tribute, `battleTrigger: backrow`) — battle destroy → destroy 1 face-down card your opponent controls (Set Spell/Trap first; player picks from hidden labels "Face-Down Spell/Trap" / "Face-Down Monster", AI auto-pops).
  * *Field Commission* (UNSC Normal Spell) — Tribute 1 face-up Spartan → Special Summon 1 Lv ≤ 6 higher-ATK Spartan from the Deck (cannot attack this turn).
  * *High Ground* (UNSC Normal Trap, attack response) — negate the attack; attacker is changed to Defense Position and gets `positionLocked` (cannot manually switch position; cannot attack since not in ATK).
  * *ONI Section III* (UNSC Counter Trap) — negates an opponent monster's IGNITION effect (player prompt; AI springs it automatically; `setTurn < state.turn`).
  * *Elite Field Marshal* (Covenant, Lv6 2500/2000, 1 Tribute, `battleTrigger: discard`) — battle destroy → opponent discards 1 random card from hand.
  * *Sangheili Bodyguard* (Covenant Normal Trap, attack response) — redirects the attack to another face-up monster you control (needs a 2nd face-up monster; player picks via `_pickBodyguard`, AI picks highest DEF).
  * *Overshield* (Neutral Normal Trap, attack response) — the targeted defending monster's ATK/DEF are DOUBLED for that battle only (`overshieldTurn === state.turn`, consumed and cleared after damage; `getEffectiveStats` doubles only when `!isAttacking`; shown as a pill).
  * *Luminary* (Neutral Continuous Spell; also in Sentinel Fortress in place of Lure; no longer in `sen_fortress`) — on activation: reveals all face-down cards until your next turn (`revealFaceDownUntilTurn = turn + 1`; revealed cards show a REVEALED badge, can be hovered/inspected) and the opponent cannot declare attacks while `luminaryTurnsLeft > 0`; countdown starts at 3 and self-destructs on the controller's 3rd Standby (`tickLuminaryStandby` in `startTurn`).
  * *Breach Charge* (Neutral Normal Spell) — banish 1 opponent Spell/Trap, **face-down allowed** (player picker shows "Face-Down Spell/Trap (hidden)"; AI prefers Array → face-up Continuous → face-down).
  * *Snowbound* (Neutral Normal Trap, attack response) — halves the attacker's ATK for that battle (temp ATK penalty); the attack still resolves.
  * *The Pit* (Neutral Normal Trap, attack response) — negates the attack and the attacker's controller discards 1 random card.
* **RANK UP keyword** (`KEYWORD_RULES`, `rankUp` flag): also added to *Red Elite*, *Elite Ultra*, *Elite Zealot* (tag `Elite`). `rankUpSickTurn` blocks attacking that turn (`canMonsterAttack`).
* **Packs & premades:** new 10-card packs `unsc_spartan_ops` (UNSC, "RANK") and `cov_elite_ascension` (Covenant, "RANK"); 2 new rank archetype premades ("UNSC — Spartan Ops (Rank Up)", "Covenant — Elite Ascension (Rank Up)") → **14 premades**; setup button **★ Rank Up** (`applyPlayerPreset('rank')`). Diag now allows 6 packs per faction and expects 14 premades.
* **Backrow & face-down targeting:** Breach Charge / Headhunter work on face-down S/T (hidden labels); Luminary-revealed face-down cards are inspectable.
* **Equip transfer (`detachEquipsForTribute` / `reattachOrReturnEquips`):** when a monster is Tributed or upgraded (Tribute Summon, Rite of Promotion, Mantle of the Arbiter, Field Commission, RANK UP), its Equips move to the new monster if `canEquipToMonster` allows, else return to the owner's hand.
* **Rendering/AI:** LUM counter + REVEALED badge + RANK/LOCKED mini pills; AI spell preconditions for Breach Charge / Field Commission / Luminary and situational AI Trap choices (Pit/High Ground vs lethal or multi-attacker, Overshield/Snowbound when the defender would lose, Bodyguard when the defender would lose).
* **Diagnostics:** 2G unit block (cards/flags/packs/premades, Overshield doubling, Luminary lock + 3-Standby expiry, reveal helper, RANK UP attack lock, attack-response eligibility for the 5 new Traps, Equip transfer/return-to-hand, random discard). Badge `v1.5-2G PASS ✓`.
* **Sim tooling synced (2G):** `tools/halo_card_snapshot.js` re-extracted (badge `v1.5-2G`, 233 cards). `tools/halo_sim_engine.js` mirrors: effStats Overshield doubling; `battle()` DEF-position / RANK UP sick-turn / Luminary attack lock; `tryBattleTrap(state, db, defSide, atkMon, targetMon)` with Overshield, Snowbound, The Pit, High Ground, Bodyguard (redirect), plus preference entries; `simBattleTriggers` (RANK UP, Headhunter face-down pop, Field Marshal discard; deterministic discard = last card in hand); `tickLuminary` at Standby; AI plays Luminary; Breach Charge (face-down allowed) and Field Commission in `trySimpleSpell`.
* **Sim self-test:** `node tools/sim_selftest.mjs` — **86/86** checks passed (21 new 2G checks).
* **1000/matchup @60 (seed 42, 16,000 games):**

  | | UNSC | Cov | Flood | Sen |
  |---|---:|---:|---:|---:|
  | **UNSC** | 47.1 | 41.8 | 43.5 | 45.8 |
  | **Cov** | 58.4 | 51.6 | 54.9 | 44.7 |
  | **Flood** | 55.7 | 42.5 | 52.3 | 54.0 |
  | **Sen** | 53.7 | 55.8 | 43.6 | 51.8 |

  (Final 2G.1 run, after the sim Trap-immunity gate.) 2F refs: UNSC 48.8/41.8/45.1/48.1 · Cov 57.1/52.9/53.1/46.0 · Flood 57.7/44.6/52.4/51.6 · Sen 49.6/52.8/45.9/51.8. Array alt-win **24.9%**, avg fire **T12.8**, earliest **T7**; P1 WR **53.6%**; deck-out **0%**, stalemate **0%**; RvB pick 45% (WR with/without pick 50.3% / 48.6%, when played 51.0%). Guardrail flags: 72 total (60→72): +11 type-ratio warnings from the new pack trios, +`1tribute_band cov_elite_marshal` (2500 — same exception class as Honor Guard 2550, kept as the Lv6 Elite boss-payoff). The sim is an approximation (e.g. random discard = last card in hand; AI plays Luminary only in main phase when the opponent has monsters) — confirm in the real arena.
* **Browser live check (v1.5-2G, Playwright against local `index.html`):** badge `v1.5-2G PASS ✓`, `lastDiagIssues = []`, error banner hidden. Probes passed: Overshield doubling (Brute 2000 crashes into Marines 1650×2=3300 → Brute destroyed, AI −1300, flag cleared, Trap consumed); High Ground (attack negated, attacker DEF + `positionLocked`, `canMonsterAttack` false); Bodyguard (redirect modal → Spartan-IV intercepts, 250 recoil); The Pit (attack negated, AI hand 3→2, 1 in GY); Snowbound (Brute 2000→1000 loses to Spartan-IV 1750, AI −750); Luminary (play from hand → `luminaryTurnsLeft 3`, reveal flag `turn+1`, REVEALED badge in AI S/T row, AI `canMonsterAttack` false while player's stays true; ticks 3→2→1→destroyed→unlock); Breach Charge (hidden face-down picker → banished face-down Glassing); Field Commission (Warthog Equip transferred to promoted Headhunter, cannot attack); RANK UP (modal → Spartan-IV Tributed, Headhunter summoned from Deck, MA5B carried, cannot attack); Headhunter player modal (hidden labels) + AI auto-pop; Field Marshal discard (hand 3→2); ONI Section III (player prompt negates AI Arbiter; AI auto-negates player Chief & Cortana; Array untouched both ways); Tribute Equip transfer + Set-Summon return-to-hand; 14 premades listed and both archetype decks validate (60 cards).

* **2G.1 audit hardening (after independent review of the 2G diff):**
  * **ONI Section III vs Trap-immune:** `tryNegateMonsterIgnition` now skips monsters where `isUnaffectedByOppTraps` / `isBattleTrapImmune` is true (Master Chief & Cortana, Arbiter & Shipmaster, Jiralhanae Rage, Jun, Noble Six in BP, Tex, temp-immune) — their IGNITION resolves and the Counter Trap stays Set.
  * **Battle-Trap immunity:** Snowbound, The Pit, High Ground and Sangheili Bodyguard are no longer offered against `isBattleTrapImmune` attackers in `getEligibleAttackResponses` (Overshield stays legal — it only buffs the defending monster). Sim `tryBattleTrap` mirrors the gate (card `trapImmune`, `trapImmuneInBP`, Jun/Tex in BP).
  * **Snowbound:** now a battle-scoped `snowboundTurn` flag applied in `getEffectiveStats` to the attacker's FINAL battle ATK (includes defender-conditional bonuses such as Beam Rifle vs Lv ≥ 5); it no longer touches `tempAtkMod`, so it does not leak to later attacks of multi-attackers, and is cleared right after damage beside `overshieldTurn`.
  * **★ Rank Up preset:** hidden for Flood / Sentinel (`buildSetupPickers`) and `applyPlayerPreset('rank')` refuses without touching picks for those factions.
  * **Equip transfer now covers the Flood upgrade paths too:** `tryProtoGravemindSS` and `A Monument to All Your Sins` (`fld_monument`) detach/re-attach through the same helpers (Tribute Summon, Rite of Promotion, Mantle of the Arbiter, Field Commission, RANK UP already did). Fusion materials and Grunt Suicide Charge costs are still consumed normally (not treated as upgrades).
  * Known accepted limits: the sim does not model ONI Section III (face-down ONI is inert there) or the Luminary reveal UI; the RANK UP / Field Commission pipeline is still duplicated between the two sites.

### Pass 2H — Foil & Shiny Cards + Laser VFX/SFX (done)
Feedback doc Phase 2 polish pass. **No card, rule or balance changes** — 2G stays intact.

* **Foil tiers (`getCardRarity(d)`):** `boss` = named leaders/bosses (`BOSS_CARD_IDS`: Master Chief, Chief & Cortana, Arbiter, Arbiter RTAS, Scarab, Tartarus, Truth, Regret, Mercy, Gravemind, Proto-Gravemind Keyes, Juggernaut, Guilty Spark 343); `unique` = one-copy cards (`maxCopies === 1`, e.g. Forge Mode) + Halo Array (`UNIQUE_CARD_IDS`); `rare` = Lv 6+ non-token monsters, `subType === "Fusion"`, `rankUp` cards, Vehicle Equips; else `common`. Labels: `RARITY_LABEL` (BOSS / ULTRA RARE / RARE).
* **Foil look:** `renderCardHTML` adds `foil foil-<rarity>` on card roots (animated sheen + glowing border via `.card.foil::after`, `@keyframes foilSweep`). Hover reader art gets `hp-foil foil-<rarity>` + rarity tag pill. Inspector `#insp-art-box` gets `foil-<rarity> foil-show`, `#insp-foil-glare` overlay and pointer-driven 3D tilt (`bindHoloInspector`, CSS vars `--tilt-x/--tilt-y/--glare-x/--glare-y`, `resetHoloTilt()`). `html[data-foil="0"]` (Settings → Foil & shiny cards OFF) hides sheen/glare/tilt.
* **Web Audio SFX (`HaloSFX`, `SFX_RECIPES`):** synthesized oscillators/noise only (no files), master gain 0.22, lazy `AudioContext` on first play/pointerdown, silently no-ops when `uiSettings.sound` is false. Recipes: click, set, summon, trap, negate, counter, tick, hit, laser, laserBig, boss, fusion, destroy, banish, heal, win, lose. Hooks: `pushActionCallout` (`CALLOUT_SFX` tag overrides + `CALLOUT_TONE_SFX`), `dealDamage` → hit, `endGame` → win/lose, attack lasers, counter ticks, boss entrance.
* **Canvas VFX (`HaloVFX`):** `#vfx-canvas` (z 172, pointer-events none) with rAF loop; `beam()` (glow + core + bend + impact ring + sparks), `pulse()` (rings + cross + sparks), `banner()` (`#vfx-banner` title/sub, 1.5 s in/out). `HaloVFX.enabled()` = not Reduced Motion and `animSpeed !== 0`.
* **Laser hooks:** `getAttackLaserSpec(attacker, side)` = equipped weapon spec from `ATTACK_LASER_EQUIPS` first (Spartan Laser, Fuel Rod, Beam Rifle, Energy Sword, Tucker's Sword, Sniper, SPNKR, Sentinel Beam, Plasma Rifle, Brute Shot, Gravity Hammer, Wraith, Scorpion, Ghost, Banshee, Falcon, Warthog, Elephant, Sheila) → boss (big, `laserBig`) → unique → rare; common unequipped monsters fire nothing. `fireAttackLaserFx` is called inside `declareAttack → resolveDamage` for direct attacks (card → opponent LP box) and monster battles (attacker card → defender card). `fireIgnitionFx` beams monster → opponent LP box on IGNITION (boss adds banner + `laserBig`). Spartan Laser on-equip cut fires a big red beam; `tryFireHaloArray` fires a big cyan beam + `HALO ARRAY FIRED` banner + `laserBig`.
* **Counters & boss entrances:** `advanceHaloArray` / `tickFamineStandby` / `tickLuminaryStandby` call `pulseCounterEl()` (`.card.counter-pulse`) + counter/tick SFX. `announceNewFieldCards()` (end of `renderAll`, uid-diff per `matchId` via `_bossSeen`) shows the banner + `pulseEl` + boss/fusion SFX when a face-up boss or unique card appears on either field.
* **Settings:** `uiSettings` defaults `{animSpeed:1, aiSpeed:0, hover:true, sound:true, foil:true, settingsV:2}`; `loadUiSettings` migrates pre-v2 saved settings to sound/foil ON; `syncSettingsUI` / `applySettingsFromUI` / `resetSavedDataConfirm` handle `#set-sound` and `#set-foil` (both enabled, checked); `boot2D1` runs `bindHoloInspector()` and installs a one-time pointerdown unlock for `HaloSFX.ensure()`.
* **Diagnostics:** 2H block in `runSelfCheck` (rarity tiers, foil classes in `renderCardHTML`, laser spec resolution incl. Equip override, SFX recipe table, silent no-op when sound off, VFX DOM/API, settings toggles/defaults, 2G guardrails: boss stats + 14 premades). Badge `v1.5-2H PASS ✓`. 2G diagnostics unchanged.

* **Browser live check (v1.5-2H, Playwright against local `index.html`):** badge `v1.5-2H PASS ✓`, `lastDiagIssues = []`, error banner hidden. Probes passed: foil classes on board/hand cards (`foil-boss`, `foil-rare`, `foil-unique`; none on common), hover reader `hp-foil` art + rarity pill, inspector `foil-<rarity> foil-show` + rarity meta, pointer tilt (`holo-tilted`, `matrix3d(...)`, glare vars, reset on leave), SFX `play` true/false by sound toggle (AudioContext running), VFX beam/pulse/banner draw (canvas pixels lit), counter pulse add/clear on `advanceHaloArray`, live `declareAttack` (boss direct 8000→5200, canvas lit; Grunt destroyed; plain Marine → only `hit`; sword-equipped Marine → `laser` + `hit`), Wraith mortar ignition (300 burn, `laserBig` +`hit`, beam), Sheila ignition (target destroyed, `laserBig` + `destroy`, beam), 2G Overshield live regression (Brute destroyed vs overshielded Marines, AI −1300, flag cleared), `animSpeed=0` disables VFX, settings migration v1→v2 + v2 OFF persists, foil OFF hides sheen/glare/tilt/shadows and rarity pills, face-down boss silent until flipped, face-up unique Array cue, Forge Mode AI activation unique banner, live AI turn smoke (`endTurn('player')`) with no page errors or stray modals.
* **2H.1 audit hardening (after independent review of the 2H diff):** `_diagQuiet` flag set by `runSelfCheck` makes `HaloSFX.play`, `HaloVFX` (`enabled/beam/pulse/banner`), `pulseCounterEl` and `announceNewFieldCards` no-ops during diagnostics (no boot banner flash, no queued sounds); AudioContext is only created/resumed from a real gesture (`applySettingsFromUI(true)` on the sound checkbox, `pointerdown`/`keydown` unlock), `resume().catch()` guarded, `play()` returns false unless the context is running; Wraith mortar and Sheila now fire equip-ignition beams (`activateEquipIgnition`) and weapon-equipped Drones fire on a swarm flyover; duplicate SFX removed (`ARRAY` callout owns the counter sound; `DIRECT ATTACK`/`IGNITION` callouts no longer add a second sound); `fireAttackLaserFx` plays its SFX before the DOM-rect check; foil OFF also clears hover/inspector glow and rarity pills.
* Known accepted limits: the laser rule is "Equip or boss/unique/rare", so a plain low-level monster with a built-in attack effect (not Equip-driven) fires no beam; the 2G sim matrix is not re-run (no card or rule changed in 2H).

### Pass 2I — Career Mode, Rewind/Replay, AI Tuning + Card Footer Fix (done)
Feedback doc §4 pass. **No card-stat or rule changes** — 2G balance, 2H VFX/foil/SFX and all prior diagnostics stay intact. (See 2I.1 audit hardening below for post-review fixes.)

* **Card footer fix (owner report: "Lv 3 + 800 ATK reads like 3800"):** `renderCardHTML` renders monster footers as `<span class="card-lv">LV 3</span><span class="card-stat">800/1400</span>` inside `.card-ftr.ftr-mon` (non-monsters keep `.card-type-tag` + `.card-stat` in `.ftr-other`). `.card-lv` is a filled gold chip with dark text (`#fde047` / `#111827`), `.card-stat` is right-aligned gold with `font-variant-numeric: tabular-nums`, a real `gap` and padding separate the two, shrunk desktop sizes (`7px` chip / `7.5px` stat, padding `2px 3px`) fit 4-digit stats on 78 px cards. On phones (`#app.phone-ui`) monster footers **stack** — level chip on top, ATK/DEF below (`6px`/`7px` board, `7px`/`9px` hand) — so `LV 3` and `800/1400` are always distinct and 4-digit stats (`3200/2600`) no longer clip on 58 px / 72 px cards; non-monster footers stay on one row with tightened `6px` (board) / `7px` (hand) text so "Quick-Play / Spell" fits.
* **Rewind & Replay (snapshot timeline):** `duelHistory` keeps up to `HISTORY_MAX = 40` snapshots `{stateJson, logJson, turn, active, phase, label, tag, gameOver, stable, at}`; `historyAfterRender()` is called at the end of `renderAll` (no-op during `_histSuspend`, `_diagQuiet` or `HaloReplay.active`; identical consecutive states only refresh the label/log). `stable` = active player, not game over, `!aiBusy`. Step label = newest log line at snapshot time (e.g. "You Summoned Sgt. Avery Johnson (1750/1500)."). HUD buttons `⏪ Rewind` (`historyRewind`) and `▶ Replay` (`replayOpen`) sit in `#center-strip`; `historySyncHud()` disables both while `aiBusy`, while AI is active, or during replay, and disables Rewind when no earlier stable snapshot exists. `historyRewind()` restores the previous `stable` snapshot and truncates the timeline (undo your last move, or — after the AI has finished — the whole AI turn). `replayOpen()` copies the timeline into `HaloReplay`, saves the live state/log, masks `#app` (body `replay-on`), shows `#replay-bar` (`⏮ ◀ ⏸/▶ ▶ ⏭ ✕ Live`, `#rb-info` = `Step n/N • Turn • YOU/AI • Phase — label`), auto-plays at `max(750, getAnimMs(950))` ms/step; `replayStep`, `replayPlayToggle`, `replayClose` (restores live state and re-opens the end modal if `state.gameOver`), `replayTeardown` (called from `historyReset` and `showMainMenu`). `aiBusy` is set at the top of `runAITurn` and cleared in a new `finally`; Rewind/Replay are blocked while it is true.
* **Career Mode & Progression:** `CAREER_KEY = "halo_tcg_v15_career_v1"`; career object `{v, packs:{UNSC,Covenant,Flood,Sentinel}, cards, special, completed, wins, losses, opened, lastPack}` (`defaultCareer/getCareer/saveCareer`; saves are no-ops under `_diagQuiet`). Main menu gains a **Career** button (`mmCareer` → `openCareerModal`). `CAREER_MISSIONS` (8, sequential via `careerMissionUnlocked`): c1 Boot Camp (UNSC, Easy) → c2 Elite Vanguard (Covenant, Normal) → c3 Flood Quarantine (Flood, Normal) → c4 Ring Custodians (Sentinel, Heroic) → c5 Spartan Ops (UNSC, Heroic) → c6 Sangheili Ascension (Covenant, Heroic) → c7 The Grave Mind (Flood, Legendary) → c8 Installation Finale (Sentinel, Legendary). Rewards: first clear = 1 pack of the mission's faction (c8 = 2 packs) + special card (`unsc_chief`, `cov_arbiter`, `fld_juggernaut`, `sen_spark`, `unsc_chief_cortana`, `cov_arbiter_rtas`, `fld_gravemind`, `sen_array`); replays = 1 pack. `careerStartMission(id)` saves/restores setup vars, forces the player's 60-card chest deck, AI packs/faction/difficulty from the mission, player first, sets `_careerLaunch` → `state.careerMission`; `endGame` calls `careerResolveDuel` and `openGameOverModal()` shows the Career result block + a Career button. `openCareerModal({pack})` renders mission rows, pack buttons, reveal panel and the collection chips (hover/click inspect); `careerOpenPackModal(faction)` → `careerDrawPack` = 5 cards from that faction's non-token/non-extra pool: slot 1 guaranteed rare+ (22% boss/ultra-rare, else rare), other slots 6% boss/ultra-rare / 26% rare / else common. `resetSavedDataConfirm` clears `CAREER_KEY` and `career = null`.
* **AI difficulty tuning (`AI_DIFFICULTIES`):** new fields `tier` (0–3), `startLp` (Legendary **9000**), `lethalPlan / smartBattle / smartSummon` (Heroic tier 2, Legendary tier 3), `firstTurnExtraDraw: 1` (Legendary), Heroic `spellCap 7`, Legendary `spellCap 9`, new subs (`"Sharp Combos + Lethal Lines"`, `"Death Awaits (6 Hand • 9000 LP)"`). `startMatch` uses `diffCfg.startLp || 8000` for AI LP and logs the Legendary bonuses; `startTurn` draws `+1` extra for the AI once per Duel on its first turn (`state.aiBonusDrawUsed`, log `Legendary AI Resolve`). `aiPlanLethal(side)` finds a lethal line (weakest winning attacker clears each blocker hardest-first; remaining attackers go direct; `{lethal, assigns, order, directDamage}`). Heroic+ use it in the battle loop; their attacks run in ascending-ATK order with threat scoring and Legendary face-down ambush targeting (1500 vs 1400 assumption); Heroic+ summon branch scores `worth/goDef` before summoning; Legendary also uses the lethal/combat logic in the AI trap-response branch of `openResponseWindow`.
* **Diagnostics:** 2I block at the end of `runSelfCheck` (inside the synthetic-state guard so `renderCardHTML` works): footer markup (`card-lv` "LV 3" + `card-stat` "800/1400", chip styling, gap), helper/DOM checks (`historyRewind`, `replayOpen`, `replayClose`, `replayTeardown`, `aiPlanLethal`, `mmCareer`, `careerStartMission`, `openCareerModal`, `careerOpenPackModal`, `replay-bar`, `btn-rewind`, `btn-replay`), career mission integrity (8 ids, valid factions/decks/difficulty/reward cards, sequential unlock), pure career win/lock/pack logic on a temporary career + seeded RNG (first clear packs/special, replay 1 pack, 5-card pack with rare+ in slot 1, pool purity), AI fields per tier and an `aiPlanLethal` synthetic test (ODST 1800 clears Marines 1650, Chief 2800 direct vs LP 2500 = lethal; vs LP 4500 = not lethal). Badge `v1.5-2I PASS ✓`; 2H and 2G diagnostics unchanged.

* **Browser live check (v1.5-2I, Playwright against local `index.html` at 432×900 phone and 1440×900 desktop):** badge `v1.5-2I PASS ✓`, `lastDiagIssues = []`, error banner hidden, no console errors/warnings. Probes passed: footer chips on real board/hand cards (`LV 10`/`3200/2600`, `LV 8`/`3000/2500`, `LV 6`/`2350/1950`, `LV 3`/`800/1400`) with no clipped stats and no footer overflow at phone (stacked, 58×64 board / 72×96 hand) and desktop (single row, 78×88 / 84×94); Career: c1 deploy (Easy, 60 vs 60, mission log, setup vars restored) → win → reward + modal Career block + Career button + saved career → c2 unlocked, pack button enabled → open UNSC pack (5 cards incl. BOSS Master Chief + RARE Linda-058, collection 6 cards, pack count 0, saved); Rewind ×2 (Set undone, then summon undone, buttons disabled at the first snapshot); Replay (opens at step 1, auto-play advances, pause/step/jump/first/last, labels match the summoned/set moves, `✕ Live` restores live board); Normal AI turn (Rewind/Replay disabled while `aiBusy`, turn completes, 8 AI snapshots replayable, close returns to live player turn 3); Legendary match (AI 9000 LP, 6 starting cards, log notes, `aiBonusDrawUsed` true after its turn, Rewind after the AI turn restores turn 1 with 9000 LP / 6-card hand / flag false); synthetic Heroic vs Normal lethal duel (Normal: Chief kills Marines + piercing 1150, ODST 1800 direct; Heroic: ODST 1800 clears Marines, Chief 2800 direct for exactly lethal).
* **2I.1 audit hardening (after independent review of the 2I diff):**
  * **Footer at 721–960 px:** `phoneUi` only covers ≤720 px, but `@media (max-width: 960px)` shrinks board cards to 66 px — every monster clipped its stats there (Cortana `LV 3` + `800/1…`). A `@media (max-width: 960px)` copy of the compact/stacked footer rules now applies to `#app .card-ftr` (phone-ui rules still win at ≤720 by specificity); verified 66×76 board cards and 84×94 hand cards at 721/768/900/960 px with zero clipped stats or overflow.
  * **Rewind is terminal after game over:** before the fix, closing the end modal after a Career win and pressing Rewind restored the pre-win state and allowed the same mission to be won again for extra Booster Packs (and erased losses). `historySyncHud()` now disables Rewind when `state.gameOver` (Replay stays enabled), and `historyRewind()` refuses with a toast; the 2I diagnostic block asserts both the disabled state and the refusal. Replay after game over still works and `replayClose()` re-opens the end modal with the Career block, without re-granting rewards.
  * **Lethal planner ambush threshold:** `aiPlanLethal` now derives the face-down assumption from the difficulty tier (1500 Legendary / 1400 Heroic) and the planned-attacker branch enforces the same threshold before hitting a face-down wall, so the plan cannot send a 1401–1500 ATK attacker into a wall it assumed away.
  * **Career tile click:** pack/collection tiles now call `careerPeekCard(id, el)` — opens the hover popout (z 160, above the z 100 modal) anchored to the tile, even when Hover is off, and dismisses on the next pointerdown; hovering still works as before.
  * **Career mission rows:** cleared missions now read "Cleared — Replay reward: 1× <Faction> Booster • Special card unlocked: <card>" instead of restating the first-clear reward.
  * **Stronger 2I diagnostics:** the block now checks computed chip styles on a real rendered card in a hidden probe inside `#app` (chip background fill, distinct dark chip text vs gold stat text, bold weights, non-zero gap, no overlap, no stat clipping), the Legendary 1450 ATK vs face-down wall planner case, and Rewind-disabled-after-game-over.
  * Re-verified live after hardening: boot `v1.5-2I PASS ✓` with `lastDiagIssues = []` at 432/721/768/900/960/1440 px (no error banner, no console errors); footer clipping/overflow clean at all six widths; c1 win → Rewind disabled, `historyRewind()` refused and packs stay 1, Replay → close re-opens VICTORY + Career block with packs still 1; Career modal shows the replay-payout row, pack open (5 cards incl. RARE Jorge-052), chip click → popout on top of the modal, pointerdown hides it; synthetic Heroic ODST 1450 attacks a face-down wall while Legendary ODST 1450 holds back.
* Known accepted limits: Rewind steps back to the previous *stable player* snapshot (it cannot step inside an AI turn or a resolved chain) and cannot be used once the duel is over; the timeline holds 40 states; Career decks are fixed 60-card premade chest decks; no sim matrix re-run (no card or rule changed in 2I); the AI lethal/smart logic is not mirrored in `tools/halo_sim_engine.js` (still the Normal-tier approximation); `career.lastPack` is stored for future use but not read yet.

### Pass 2J — Art Studio (IndexedDB + Local Folder Picker) + 9-Up 63×88mm Print-and-Play (done)
Feedback doc Phase 2 polish pass — the final two Phase 2 polish items. **No card, rule or balance changes** — 2G stays intact; 2I, 2H and earlier diagnostics stay intact.

* **Art Studio (`#art-studio`, main menu → Art Studio, Settings → 🎨 Art Studio):** full-screen overlay with a card grid (left filters: search, faction pills, art-status pills `All cards / Custom only / Default only`, storage status + import report), `Import Folder` / `Clear All` / `Close` in the header, and a right-hand editor (`#as-editor`) with a live `renderCardHTML` preview (scaled 2.56×, safe from the main menu via `artStudioPreviewCardHtml`), `Upload Image`, `Use URL`, `Use Default` and the folder-naming hint. On ≤960 px the editor becomes a master/detail view (`#art-studio.editing`, `← All cards` back button).
  * **Storage:** IndexedDB database `halo_tcg_art_studio`, object store `art` (keyPath `cardId`, record `{cardId, blob, name, size, type, at}`). On boot `artStudioInit()` loads every record into the synchronous blob cache (`artBlobUrls` / `artBlobMeta`). `getCardArtUrl` priority = **uploaded blob → URL override (`ART_OVERRIDE_KEY`) → default `d.url`**; `hasArtOverride` is true for blob or URL override. Max 8 MB per image (PNG, JPG, WebP, GIF, AVIF, SVG); if IndexedDB is unavailable, images ≤ 350 KB fall back to a data URL in the existing override map. Tiles show `CUSTOM` / `URL` badges; every surface uses the blob URL (arena hand/board, hover reader, inspector, deck lists, Print-and-Play). `clearCardArtOverride` / `clearAllArtOverrides` (inspector tools) also drop uploaded blobs; applying a URL from the inspector replaces an uploaded image; `resetSavedDataConfirm()` calls `artStudioWipeLocal()` which revokes blob URLs and clears the store.
  * **Local Folder Picker:** hidden `<input type="file" webkitdirectory multiple>` (`#as-folder-input`) → `artStudioImportFiles(files)`. Files are matched to cards by `artStudioBuildCardIndex` / `artStudioMatchFile`: card ID, card name, name without parentheses (exact keys) and the name before ` – ` / ` - ` (loose key), case/extension-insensitive, non-alphanumerics stripped, and a trailing copy suffix (`_2`, `-2`, `copy2`) ignored. **Ambiguous keys are never guessed:** names shared by two cards (e.g. `Delta Halo.png` — Covenant Field Spell and Sentinel Normal Spell; `Pure Form.png`) stay unmatched and are reported, while exact IDs (`cov_delta_halo.png`, `sen_delta.png`) and full names (`Pure Form — Stalker.png`) still match. One image per card (first match wins); non-images, files over 8 MB, unreadable images, unmatched names and failures are counted and reported in `#as-report`. Single-card upload uses `#as-file-input`.
  * **Image validation (`artStudioImageDecodes`):** every upload (single or folder) must be a non-empty file that really decodes — `createImageBitmap` (with an `Image` fallback) must report a non-zero width and height; SVG is accepted without a raster decode. Empty or corrupt files are rejected with a clear toast (`That image file is empty.` / `That file could not be read as an image.`) and are never stored or shown as `CUSTOM`.
* **Print-and-Play (`#print-studio`, main menu → Print & Play, Settings → 🖨 Print & Play):** 9-Up layout — `PNP_CARD_W_MM = 63`, `PNP_CARD_H_MM = 88`, 3 × 3 = 9 cards per A4 sheet (`PNP_PAGE_W_MM = 210`, `PNP_PAGE_H_MM = 297`), page padding 16.5 mm top/bottom and 10.5 mm left/right; page-number footer sits in the bottom margin. Sources (`pnpSources`): My custom decks, the 14 premade decks, and 5 faction sets (`faction:UNSC|Covenant|Flood|Sentinel|Neutral`, one of each non-token card sorted by type → level → name). Options: every copy / one of each different card (disabled for faction sets), include Extra Deck (default on), cut guides (default on; dashed cell borders).
  * **Print cards (`pnpCardHtml`):** white 63 × 88 mm card with faction-coloured header band (name + faction tag), type/level line + rarity label, 30 mm art box (`generateCardSVG` fallback + `<img class="card-img …">` using `getCardArtUrl`, so Art Studio art prints; `cycleAltImg` alts kept for overridden defaults), keyword pills (max 5), effect text via `formatEffectHtml`, footer band with `ATK x / DEF y` or spell/trap type + card ID.
  * **Preview & print:** on-screen preview `#pnp-pages-wrap` scales pages to the panel width via `--pnp-zoom` (`pnpUpdateZoom`, also called on window resize). Hidden print root `#pnp-print-root` receives the same pages (`pnpPagesHtml`); `pnpFitText()` shrinks each `.pnp-text` from 2.35 mm down to ≥1.55 mm when needed and copies the fitted sizes into the print root. `pnpPrintNow()` opens the studio if needed, waits for print-root images (4.5 s cap), sets `document.title` to `Halo TCG - <source> (Print and Play)`, calls `window.print()` and restores the title on `afterprint`. `pnpClose()` empties the print root (frees the card nodes and images); a window `beforeprint` listener builds the sheets on demand when the root is empty (so browser Ctrl+P / menu Print from anywhere prints the Print-and-Play sheets instead of a blank page), and `afterprint` clears the root again when the studio is closed. Source labels (`pnpSources`) count printable cards (`pnpPrintableCount`: known main + extra IDs), matching what is paginated.
  * **Print CSS:** `@page { size: A4 portrait; margin: 0; }`; `@media print` hides `body > *` except `#pnp-print-root` (white background, page breaks after every `.pnp-page` except the last, `print-color-adjust: exact`). **Important:** on screen `#pnp-print-root` is kept laid out off-screen (`position: absolute; left: -4000px; width: 210mm`) — never `display: none`. A `display: none → block` switch at print time made Chromium (headless `page.pdf` and potentially Save-as-PDF) collapse all 8 sheets onto one page; the off-screen layout paginates correctly (verified 5-page and 8-page A4 PDFs: MediaBox 595 × 842 pt).
* **Diagnostics:** 2J block at the end of `runSelfCheck`: 2J helpers + DOM present (incl. `webkitdirectory` folder input, `accept=image/*` file input, main-menu buttons), blob-priority / URL-override / default fallback for `getCardArtUrl`, folder-name matching (`art/unsc_chief.png`, `Master Chief.jpg`, `Cortana.PNG`, `unsc_chief_2.webp`, `Giving the Covenant Back Their Bomb.png` → `unsc_bomb`, exact IDs `cov_delta_halo.png` / `sen_delta.png`, full name `Pure Form — Stalker.png` → `fld_stalker`; ambiguous `Delta Halo.png`, unknown and `.txt` → null) + image-type detection + `artStudioImageDecodes` present, print geometry constants + safe-area fit, `pnpPageCount(0/9/10/54/60)`, `pnpPaginate(10) = [9, 1]`, source counts (14 premades, 5 faction sets), 60-card premade collect = main + extra, `includeExtra=false`, unique-copy dedupe, Covenant faction set purity/uniqueness/sort, `pnpCardHtml` for a monster (`unsc_cortana`: `pnp-card fac-UNSC`, `LV 3 • `, `ATK 800 / DEF 1400`, SVG layer) and a spell (`unsc_luck`: `SPELL • Quick-Play`), page wrapper (`pnp-page guides`, `page 1 / 1`) and guides-off, CSSOM checks for the A4 `@page` rule (Chromium serialises it as `size: a4`), the print rule for `#pnp-print-root` and its off-screen screen rule. Badge `v1.5-2J PASS ✓`.
* **Browser live check (v1.5-2J, Playwright against local `index.html` at 432×900 phone and 1440×900 desktop, rev 2J):** badge `v1.5-2J PASS ✓`, `lastDiagIssues = []`, error banner hidden, no console errors/warnings, no horizontal overflow at either width. Probes passed: Art Studio opens from main menu (grid 230 cards, 8 columns at 1440 / 3 at 432, faction + search + Custom-only filters), editor preview shows a real card, upload of a real PNG through `#as-file-input` writes the IndexedDB record (`unsc_cortana`, blob size matches), shows the `CUSTOM` badge, blob URL in tile + editor, live inspector + arena hand image use the blob URL, and survives a reload (record restored on boot); synthetic folder import (5 files) saved `Master Chief.jpg` → `unsc_chief`, `cov_grunts_2.png` → `cov_grunts`, `UNSC_marines.PNG` → `unsc_marines`, skipped `notes.txt`, reported `zzz_unknown.png` as unmatched; URL apply → `URL` badge, reset card → default + IndexedDB record removed; Clear All wipes IndexedDB, blobs and overrides; Reset Saved Data wipes IndexedDB; phone editor master/detail + `← All cards` back works. Print-and-Play: 19 sources in 3 groups, default 60-card premade → 61 cards / 7 sheets, Covenant set → 64 cards / 8 sheets, all 64 effect texts fit at 2.35 mm with no card overflow, faction set disables copy mode, unique mode 55 cards, Extra off 54 cards / 6 sheets, guides toggle; preview page 889 × 1257 px at desktop zoom 1.12 (real 794 × 1123 px layout), cell 238 × 333 px (63 × 88 mm at 96 dpi); print emulation shows only `#pnp-print-root` (pages static at 794 × 1123 px, zoom 1, `break-after: page`), PDF export 5 pages (Neutral, 40 cards) and 8 pages (Covenant, 64 cards) at A4 595 × 842 pt, 7 pages from the 432 px phone viewport; stubbed `window.print()` called once with title `Halo TCG - Covenant Armada set (Print and Play)` restored after `afterprint`; empty source shows the empty state. Screenshots reviewed: printed sheet (3 × 3 white cards, cut guides, page number), Art Studio desktop (3 panes) + phone (grid, editor), Print & Play desktop + phone.
* **2J.1 hardening (after independent review of the 2J diff):** empty/corrupt image files are now rejected before saving (`artStudioImageDecodes`; see above); folder matching no longer guesses on shared names (`artStudioBuildCardIndex` drops ambiguous keys and keeps exact IDs/full names); `pnpClose()` empties the print root and `beforeprint`/`afterprint` build and release it for browser Print outside the studio; source labels use printable counts (`pnpPrintableCount`); the Reset Saved Data confirm text mentions custom art; `applyInspectedArtOverride` drops an uploaded blob when a URL is applied; the handoff's earlier PDF-size and Safari claims were corrected. Re-verified live: badge `v1.5-2J PASS ✓`, `lastDiagIssues = []`; 0-byte `empty.png` → toast "That image file is empty." and corrupt `broken.png` → "That file could not be read as an image." (nothing stored); valid PNG upload stored and shown; folder import of 8 files saved 3 (incl. `cov_delta_halo.png`, `Pure Form — Stalker.png`), listed `empty.png`, `broken.png`, `Delta Halo.png`, `Pure Form.png` and `notes.txt` as skipped/unmatched; custom deck with unknown IDs shows the same count in the label and the page info (3 cards → 1 sheet); `pnpClose()` leaves the root empty; dispatching `beforeprint` from the main menu rebuilds 5 sheets and `page.pdf()` exports 5 pages; `afterprint` clears the root again.
* Known accepted limits: folder import uses the browser's directory picker (`webkitdirectory`); only desktop Chromium was tested (Safari/Firefox and mobile browsers were not verified) and it matches by file name only (one image per card; files inside nested folders are matched by their base name). Uploaded art lives in this browser's IndexedDB (not synced between devices, cleared by Reset Saved Data). **PDF size:** printed sheets embed the full-resolution card art (remote Halopedia images or uploads are not downscaled — cross-origin art cannot be canvas-exported), so an exported PDF is large: measured about **70 MB for 3 sheets (25 Sentinel cards)** and about **107 MB for 8 sheets (64 Covenant cards)** once all art has loaded, and a faster print before images finish gives a smaller PDF with vector fallback art. The print card is otherwise vector (SVG art, text, bands). The 2G sim matrix is not re-run (no card or rule changed in 2J); the real OS directory-picker dialog and the real browser print dialog were not automated (folder import was driven through the same `onchange` handler with `webkitRelativePath` files; printing was checked with `page.pdf()` and a stubbed `window.print`).

### Phase 2 polish (done)
1. All Phase 2 polish items are complete: Web Audio Tactical SFX, 3D Holographic Foil Inspector and Fullscreen Canvas Combat VFX (Pass 2H); Rewind/Replay (Pass 2I); IndexedDB Art Studio + Local Folder Picker and 9-Up 63×88mm Print-and-Play (Pass 2J). Career Mode (2I) and Tactics & Rank Up (2G) were delivered as bonuses beyond the feedback doc.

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