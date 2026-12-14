# Halo TCG — Battle City Duel Arena

A Halo-themed, Yu-Gi-Oh style 1v1 card duel in a single HTML file. Play **UNSC Tactical**, **Covenant Armada**, **Flood Infestation**, or **Sentinel Network**: pick a 60-card loadout from a faction core and selectable packs, then fight with monsters, weapon and vehicle equips, fusions, and an AI opponent on four difficulty tiers.

## Play locally

Open `index.html` in a browser. Nothing to install and no server required.

## Version

Current build: **v1.5-2D1 PASS** (UI polish + iPhone/PWA on top of 2C2 deck builder). Stacked on PR #12 — do not merge until owner OK.

## Changelog

- **v1.5-2D1** — General UI design system + main menu/settings; clearer duel HUD (phase CTA, playable/target highlights, LP hit flashes, toast log on phone); iPhone-first layout (safe-area, 44px targets, action sheet, long-press inspect); PWA (`manifest.webmanifest`, icons, service worker). No card/stat/rule changes. Headless Chrome + iPhone-emulated PASS.
- **v1.5-2C2** — Deck Builder UX redesign (Abraham feedback): guided My Decks → faction/size wizard → art-grid editor with slim Hearthstone-style deck list; reduced filters; Deck Chest My Decks/Premade tabs; mobile drawer. Presentation only — legality/save/export/diagnostics unchanged. Headless Chrome PASS.
- **v1.5-2C1** — Deck Builder tab (searchable/filterable pool, live legality 40/50/60 + maxCopies + faction purity, soft ~50/30/20 + curve, localStorage save/rename/duplicate/delete, premade seed, base64 export/import). Deck Chest at duel setup (Premade + Custom; illegal decks greyed; AI stays on premade pack decks). Diagnostics: all premades legal + export/import identity. No card-stat changes. Headless Chrome PASS.
- **v1.5-2B3** — Array alt-win hardening: centralized `tryFireHaloArray` rechecks early-20 holds as soon as turn ≥7 (Standby + turn boundaries + mid-turn advances); on-card/HUD counter with LOCK until Turn 7; mandatory Array victory modal; regression diags for human+AI tick/Index/early-hold/destroy. No ATK/DEF or Array rule changes. Headless Chrome PASS.
- **v1.5-2B2** — Red vs Blue Neutral 10-card pack (UNSC/Covenant/Flood only; Sentinel stays Forerunner-pure); deck size picker 60 Standard / 50 & 40 Quick Play; AI matches player size; Flood Legacy `neu_emp`→`neu_armor_lock` + Flood holds EMP/biomass until Array ≥8 vs Sen + softer Spark snipe + Sen Lockdown priority vs Flood. 1000@60 + 500@40/50 matrices in handoff. Diagnostics PASS (empty).
- **v1.5-2B1** — Skull: Famine self-destructs on controller's 3rd Standby (turn counter); 10-turn idle stalemate → DRAW; Respawn exactly 1× in each faction core (`maxCopies: 1`, removed from Flood pack); clickable GY viewer with art + inspect. Core swaps: UNSC `unsc_drop`→Respawn, Cov `cov_firebomb`→Respawn, Flood 1×`fld_floodgate`→Respawn, Sen `sen_pulse`→Respawn. 1000/matchup vs 2A9 in handoff. Diagnostics PASS (empty).
- **v1.5-2A9** — Elite Ranger keeps Lv4 2050/1600 with jetpack/EVA **cannot-attack-on-summon-turn** drawback (still below Spec Ops); Flood Spore/Biomass Continuous answers + EMP in Infection Swarm; Flood AI prioritizes Array pops. 1000/matchup: Flood vs Sen **51.4%** (was 41.3); Flood vs UNSC **53.5**; Cov vs Flood/Sen **49.6/46.5**. Diagnostics PASS (empty).
- **v1.5-2A8** — Covenant pack/effect tune: Elite Ranger restored (Lv4, vsFlood + Continuous ignition), EMP opp-Equips-only + seats in Vehicles/Support/Chaos, AI holds Glassing for Array (Flood purge still allowed). 1000/matchup: Cov vs Flood/Sen **46.8/46.8** (was 44.4/44.3). Diagnostics PASS (empty).
- **v1.5-2A7** — Restored 1C pack seats required by boot diagnostics (UNSC Armory, Jiralhanae Rage, chaos Skulls + Legendary/LASO) without loosening checks; kept 2A6 EMP/Delta/Laser anti-Array seats.
- **v1.5-2A6** — Soft-spot balance: UNSC anti-Array tech, Array T7 fire floor, first player draws on turn 1; 1000-game matrix re-run.
- **v1.5-2A5** — Maw +1, Array-up Index/Maw AI, Covenant Flood/stall tech.
- **v1.5-2A4** — Sentinel Array AI plan + defense pack tune.
- **v1.5-2A3** — Flood + Halo Array rebuilt to v1.4 archive on the balance branch.
- **v1.5-2A2** — Restored Desperate Measures / Two Scarabs / Glassing Protocol to selectable packs; visual art audit fixes for Flood, Sentinel, and gap cards (Halopedia CDN).
- **v1.5-2A** — Flood Infestation & Sentinel Network playable factions (30-core + 5 packs). Halo Array Activation alternate win. UNSC Blue Team / gap roster and Covenant Ultra ladder slot. Flood lore weakness vs Flamethrower, Shotgun, and Sentinels.
- **v1.5-1C2B-ART** — Audited default card art vs names; mismatched art swapped to Halopedia CDN images (or accurate icons). Live localStorage art overrides still win.
- **v1.5-1C2B** — Combat Skulls (Tilt, Catch, Cowbell, Famine, Black Eye, Mythic, Thunderstorm, Grunt Birthday Party), Legendary Quick-Play, and LASO Continuous Spell. Blind / Iron / IWHBYD excluded.
- **v1.5-1C2A** — Armory weapons (MA5B, SPNKR, S2 Sniper, Gravity Hammer, Hardlight Shield) and Multiplayer Chaos packs (Respawn, Splatter Spree, Skyjack, Armor Lock, and more).
- **v1.5-1C1B** — Covenant rites and finishers: Elite Coffins, Rite of Promotion, Mantle of the Arbiter, Pink Mist, Grunt Suicide Charge, Jiralhanae Rage, Swords of Sanghelios, Were It So Easy, Needler Supercombine.
- **v1.5-1C1A** — Alpha-Nine ODSTs, Keyes command, Chips Dubbo, Reach/Mombasa fields, and UNSC order spells/traps.
- **v1.5-1B3** — Covenant deck preview fix, Elite power ladder with Spec Ops Active Camo, Noble Six below Master Chief (Lone Wolf), live card-art overrides.

## Roadmap

Phase 1 through **1C-2b** and **Phase 2A** (Flood + Sentinel + gap cards) are implemented in this build. Optional Phase 2 polish (audio/VFX/print) remains in [docs/halo_tcg_v15_handoff.md](docs/halo_tcg_v15_handoff.md).
