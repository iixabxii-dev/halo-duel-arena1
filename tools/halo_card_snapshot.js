/* Auto-extracted from index.html — do not hand-edit. Regen: node tools/extract_for_sim.mjs */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.HALO_SIM_DATA = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const CARD_DB = {
  // --- UNSC EXTRA & MONSTERS ---
  unsc_chief_cortana: {
    id: "unsc_chief_cortana", name: "Master Chief & Cortana", faction: "UNSC", cardType: "Monster", subType: "Fusion",
    level: 10, atk: 3200, def: 2600, tags: ["UNSC", "Spartan", "Fusion"],
    isExtra: true, piercing: true, trapImmune: true, dualWield: true,
    url: "https://halo.wiki.gallery/images/d/d2/H2A-John%26Cortana.jpg",
    altUrls: ["https://www.halopedia.org/images/a/ad/H2A-CortanaAndJohn.jpg"], crop: "crop-watermark-trim",
    desc: "FUSION via Luck (Master Chief + Cortana from Hand or Field only). DUAL-WIELD (up to 2 Weapons + 1 Vehicle). TRAP-IMMUNE, PIERCING. 1/TURN Ignition: Destroy 1 opponent Spell/Trap.",
    quote: "\"Don't make a girl a promise if you know you can't keep it.\""
  },
  unsc_marines: {
    id: "unsc_marines", name: "UNSC Marine Squad", faction: "UNSC", cardType: "Monster", subType: "Human",
    level: 4, atk: 1650, def: 1300, tags: ["UNSC", "Human"], scavenger: true,
    url: "https://halo.wiki.gallery/images/9/97/HW2_Blitz_Marines.png",
    desc: "SCAVENGER: When an allied monster leaves the field, this unit can pick up its dropped WEAPON EQUIP directly if it has an open Weapon slot.",
    quote: "\"Oorah! Grab that gear!\""
  },
  unsc_odst: {
    id: "unsc_odst", name: "ODST Drop Squad", faction: "UNSC", cardType: "Monster", subType: "Human / ODST",
    level: 4, atk: 1800, def: 1400, tags: ["UNSC", "Human", "ODST"],
    url: "https://halo.wiki.gallery/images/9/9d/HW2-BlitzODSTs.jpg",
    altUrls: ["https://halo.wiki.gallery/images/9/98/Halo3_ODST-Rookie.jpg"],
    desc: "Elite orbital shock troopers deploying straight into the firefight.",
    quote: "\"Feet first into hell.\""
  },
  unsc_stacker: {
    id: "unsc_stacker", name: "Gunnery Sgt. Stacker", faction: "UNSC", cardType: "Monster", subType: "Human / Effect",
    level: 4, atk: 1600, def: 1400, tags: ["UNSC", "Human"], scavenger: true,
    url: "https://halo.wiki.gallery/images/b/b8/H3ODST_Stacker.jpg",
    desc: "SCAVENGER: Can pick up dropped WEAPON EQUIPS from fallen allies. Gains +200 ATK for each other face-up UNSC monster you control.",
    quote: "\"We're not giving up this ground!\""
  },
  unsc_recon: {
    id: "unsc_recon", name: "Spartan-III Recon", faction: "UNSC", cardType: "Monster", subType: "Spartan / Effect",
    level: 4, atk: 1850, def: 1300, tags: ["UNSC", "Spartan"],
    url: "https://halo.wiki.gallery/images/d/d0/McF_-_S3_AA_Spartan.jpg",
    desc: "1/TURN, cannot be destroyed by battle while equipped with a WEAPON EQUIP.",
    quote: "\"Silent approach, clean extraction.\""
  },
  unsc_foehammer: {
    id: "unsc_foehammer", name: "Foehammer (Echo 419)", faction: "UNSC", cardType: "Monster", subType: "Human / Effect",
    level: 4, atk: 1400, def: 1600, tags: ["UNSC", "Human"],
    url: "https://halo.wiki.gallery/images/9/98/Foehammer.jpg",
    desc: "When Normal Summoned: Add 1 VEHICLE EQUIP from your GY to your hand — OR Special Summon 1 Lv<=4 Human monster from your hand.",
    quote: "\"You know our motto: we deliver!\""
  },
  unsc_forge: {
    id: "unsc_forge", name: "Sgt. John Forge", faction: "UNSC", cardType: "Monster", subType: "Human / Effect",
    level: 5, atk: 2200, def: 1700, tags: ["UNSC", "Human"],
    url: "https://halo.wiki.gallery/images/c/c2/HWDE_Forge_LeaderProfile.jpg",
    desc: "1 Tribute. Gains +300 ATK when battling Elite or Brute monsters. When Tribute Summoned: Add 1 VEHICLE EQUIP from your GY to your hand.",
    quote: "\"Somebody's gotta stay behind and flip the switch.\""
  },
  unsc_johnson: {
    id: "unsc_johnson", name: "Sgt. Avery Johnson", faction: "UNSC", cardType: "Monster", subType: "Human / Effect",
    level: 4, atk: 1750, def: 1500, tags: ["UNSC", "Human"],
    url: "https://halo.wiki.gallery/images/7/75/HW2_Blitz_Sergeant_Johnson.jpg",
    desc: "All other face-up Human and Spartan monsters you control gain +300 ATK.",
    quote: "\"Dear humanity, we regret being alien bastards...\""
  },
  unsc_cortana: {
    id: "unsc_cortana", name: "Cortana", faction: "UNSC", cardType: "Monster", subType: "AI / Effect",
    level: 3, atk: 800, def: 1400, tags: ["UNSC", "AI"],
    url: "https://halo.wiki.gallery/images/f/fb/H2A_-_Cortana.png", crop: "crop-watermark-trim",
    desc: "Discard from hand during Main Phase: Add 1 UNSC Spell from your Deck to your hand. FUSION material for Master Chief & Cortana (Hand or Field only).",
    quote: "\"I am your shield. I am your sword.\""
  },
  // --- PASS 1B-2a: INDIVIDUAL NOBLE TEAM (UNSC COMMAND PACK) ---
  unsc_carter: {
    id: "unsc_carter", name: "Carter-A259 (Noble One)", faction: "UNSC", cardType: "Monster", subType: "Spartan / Effect",
    level: 6, atk: 2350, def: 1900, tags: ["UNSC", "Spartan", "Noble"],
    url: "https://halo.wiki.gallery/images/0/08/HTMCC-HR_Visegrad_Carter_1.png",
    altUrls: ["https://halo.wiki.gallery/images/d/d0/McF_-_S3_AA_Spartan.jpg"], crop: "crop-portrait",
    desc: "1 Tribute. All other face-up Spartan monsters you control gain +200 ATK/DEF. Once, while this card is face-up on the field: When another Spartan you control would be destroyed by a card effect, it is not destroyed.",
    quote: "\"Noble Team, we're moving out.\""
  },
  unsc_kat: {
    id: "unsc_kat", name: "Kat-B320 (Noble Two)", faction: "UNSC", cardType: "Monster", subType: "Spartan / Effect",
    level: 4, atk: 1600, def: 1800, tags: ["UNSC", "Spartan", "Noble"],
    url: "https://halo.wiki.gallery/images/7/74/HTMCC-HR_Visegrad_Kat_1.png",
    altUrls: ["https://halo.wiki.gallery/images/d/d0/McF_-_S3_AA_Spartan.jpg"], crop: "crop-portrait",
    desc: "1/TURN IGNITION: Destroy 1 face-up Equip, Field, or Continuous Spell your opponent controls (network hack — answers Halo Array / Forerunner Continuous stalls).",
    quote: "\"Give me a minute with their network.\""
  },
  unsc_jun: {
    id: "unsc_jun", name: "Jun-A266 (Noble Three)", faction: "UNSC", cardType: "Monster", subType: "Spartan / Effect",
    level: 4, atk: 1800, def: 1200, tags: ["UNSC", "Spartan", "Noble"],
    url: "https://halo.wiki.gallery/images/9/9c/HTMCC-HR_Jun%26Sniper.png",
    altUrls: ["https://halo.wiki.gallery/images/d/d0/McF_-_S3_AA_Spartan.jpg"], crop: "crop-portrait",
    desc: "1/TURN IGNITION: Deal 400 BURN damage to your opponent. During the Battle Phase, this card is UNTARGETABLE by your opponent's Traps.",
    quote: "\"One shot. Make it count.\""
  },
  unsc_emile: {
    id: "unsc_emile", name: "Emile-A239 (Noble Four)", faction: "UNSC", cardType: "Monster", subType: "Spartan / Effect",
    level: 5, atk: 2250, def: 1500, tags: ["UNSC", "Spartan", "Noble"], piercing: true,
    url: "https://halo.wiki.gallery/images/6/6c/HTMCC-HR_Visegrad_Emile_1.png",
    altUrls: ["https://halo.wiki.gallery/images/d/d0/McF_-_S3_AA_Spartan.jpg"], crop: "crop-portrait",
    desc: "1 Tribute. PIERCING. If this card is destroyed by battle: Destroy the opponent's monster that battled it (Kukri Retaliation).",
    quote: "\"Who's next?\""
  },
  unsc_jorge: {
    id: "unsc_jorge", name: "Jorge-052 (Noble Five)", faction: "UNSC", cardType: "Monster", subType: "Spartan / Effect",
    level: 6, atk: 2400, def: 2200, tags: ["UNSC", "Spartan", "Noble"],
    url: "https://halo.wiki.gallery/images/0/0d/HTMCC-HR_Visegrad_Jorge_2.png",
    altUrls: ["https://halo.wiki.gallery/images/d/d0/McF_-_S3_AA_Spartan.jpg"], crop: "crop-portrait",
    desc: "1 Tribute. 1/TURN, cannot be destroyed by card effects. IGNITION: Tribute this card to BANISH 1 Spell/Trap your opponent controls or 1 face-up Lv<=6 opponent monster.",
    quote: "\"Reach is my home too.\""
  },
  unsc_noble_six: {
    id: "unsc_noble_six", name: "Noble Six (Spartan-B312)", faction: "UNSC", cardType: "Monster", subType: "Spartan / Effect",
    level: 6, atk: 2350, def: 1950, tags: ["UNSC", "Spartan", "Noble"], dualWield: true, loneWolf: true,
    url: "https://halo.wiki.gallery/images/b/b7/HTMCC-HR_Visegrad_Six_1.png",
    altUrls: ["https://halo.wiki.gallery/images/d/d0/McF_-_S3_AA_Spartan.jpg"], crop: "crop-portrait",
    desc: "1 Tribute. DUAL-WIELD (up to 2 Weapons + 1 Vehicle). Slightly below Master Chief in raw power. LONE WOLF: Once, while this card is face-up on the field, if this card would be destroyed by battle, it is not destroyed. TRAP-IMMUNE during the Battle Phase: unaffected by your opponent's Traps.",
    quote: "\"Lone Wolf, reporting in.\""
  },
  unsc_chief: {
    id: "unsc_chief", name: "Master Chief (Spartan-117)", faction: "UNSC", cardType: "Monster", subType: "Spartan / Effect",
    level: 8, atk: 2800, def: 2400, tags: ["UNSC", "Spartan"], dualWield: true, vsFloodBonus: true, banishesFloodByBattle: true,
    url: "https://halo.wiki.gallery/images/0/08/H3_-_Concept_-_Master_chief.jpg", crop: "crop-portrait",
    desc: "2 Tributes. DUAL-WIELD (up to 2 Weapons + 1 Vehicle). 1/TURN, cannot be destroyed by card effects. +400 ATK when attacking Flood; Flood destroyed by this card's battle are banished (Spartan Flood purge). FUSION material for Master Chief & Cortana.",
    quote: "\"I need a weapon.\""
  },

  // --- UNSC SPELLS ---
  unsc_warthog: {
    id: "unsc_warthog", name: "M12 Warthog", faction: "UNSC", cardType: "Spell", subType: "Equip",
    tags: ["UNSC", "Equip", "Vehicle"],
    url: "https://halo.wiki.gallery/images/5/5b/HW2_Blitz_Warthog.png",
    desc: "VEHICLE EQUIP (max 1 Vehicle/monster): +400 ATK and DOUBLE ATTACK vs DEF monsters. BAIL OUT: Absorbs battle or effect destruction so the driver survives.",
    quote: "\"Looks more like a puma.\""
  },
  unsc_scorpion: {
    id: "unsc_scorpion", name: "M808B Scorpion Tank", faction: "UNSC", cardType: "Spell", subType: "Equip",
    tags: ["UNSC", "Equip", "Vehicle"], minEquipLevel: 4,
    url: "https://halo.wiki.gallery/images/f/f0/HW2_Blitz_Scorpion.png",
    altUrls: ["https://www.halopedia.org/images/0/09/HR_Scorpion_HiPoly_Render_1.jpg"],
    desc: "VEHICLE EQUIP (Lv4+ driver only, max 1 Vehicle/monster): +700 ATK, +700 DEF, and PIERCING. BAIL OUT: Absorbs battle or effect destruction so the driver survives.",
    quote: "\"Tank beats everything!\""
  },
  unsc_luck: {
    id: "unsc_luck", name: "Luck", faction: "UNSC", cardType: "Spell", subType: "Quick-Play",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/d/d8/HTMCC_H2A_Achievement_Don%27tMakeaGirlaPromise.png",
    altUrls: ["https://www.halopedia.org/images/a/ad/H2A-CortanaAndJohn.jpg"],
    desc: "QUICK-PLAY: FUSION Summon Master Chief & Cortana using Master Chief + Cortana from Hand or Field ONLY — OR target 1 face-up Human/Spartan for +500 ATK & indestructibility this turn.",
    quote: "\"They let me pick. Did I ever tell you that?\""
  },
  unsc_desperate: {
    id: "unsc_desperate", name: "We're the Desperate Measures", faction: "UNSC", cardType: "Spell", subType: "Normal",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/1/1c/H3ODST_DesperateMeasures_Buck.png",
    desc: "If you control 0 Spartans and fewer monsters than your opponent: Special Summon 1 Lv<=4 ODST/Human from Deck in face-up ATK + add 1 WEAPON EQUIP from Deck to hand.",
    quote: "\"We're the desperate measures.\""
  },
  unsc_mac: {
    id: "unsc_mac", name: "MAC Strike", faction: "UNSC", cardType: "Spell", subType: "Normal",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/0/08/HW2_Blitz_MAC_Blast.png",
    desc: "NON-TARGETING: Destroy all opponent monsters. You cannot attack directly this turn.",
    quote: "\"MAC rounds? In atmosphere?!\""
  },
  unsc_pelican: {
    id: "unsc_pelican", name: "Pelican Reinforcements", faction: "UNSC", cardType: "Spell", subType: "Normal",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/6/6b/HW2_Blitz_Pelican_Transport.png",
    altUrls: ["https://www.halopedia.org/images/b/bf/H2A_D77Pelican_HiPoly_Render_10.jpg"],
    desc: "Search 1 Lv<=4 Human/Spartan from your Deck to hand. Draw 1 card if you control an Equip Spell."
  },
  unsc_flamer: {
    id: "unsc_flamer", name: "M7057 Flamethrower", faction: "UNSC", cardType: "Spell", subType: "Equip",
    tags: ["UNSC", "Equip", "Weapon"],
    url: "https://halo.wiki.gallery/images/e/e5/Blitz_Hellbringers.png", crop: "crop-blitz-framed",
    desc: "WEAPON EQUIP: +400 ATK and BANISHES monsters destroyed by battle. If this Equip is destroyed and sent to GY: Draw 1 card."
  },
  unsc_sniper: {
    id: "unsc_sniper", name: "Overpowered Pocket Sniper", faction: "UNSC", cardType: "Spell", subType: "Equip",
    tags: ["UNSC", "Equip", "Weapon"],
    url: "https://halo.wiki.gallery/images/5/53/SRS99D_Sniper_Rifle.png",
    desc: "WEAPON EQUIP: +300 ATK, plus +700 extra ATK when battling a Lv5+ monster."
  },
  unsc_drop: {
    id: "unsc_drop", name: "Prepare to Drop", faction: "UNSC", cardType: "Spell", subType: "Normal",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/8/89/H3ODST_DropPod_Concept_2.jpg",
    desc: "Special Summon 1 Lv<=4 ODST/Human from your hand, then draw 1 card."
  },
  unsc_amber: {
    id: "unsc_amber", name: "In Amber Clad", faction: "UNSC", cardType: "Spell", subType: "Normal",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/6/69/In_Amber_Clad.jpg",
    desc: "Draw 2 cards, then discard 1 card from your hand."
  },
  unsc_autumn: {
    id: "unsc_autumn", name: "UNSC Pillar of Autumn", faction: "UNSC", cardType: "Spell", subType: "Field",
    tags: ["UNSC", "Field"],
    url: "https://halo.wiki.gallery/images/a/af/Reach-Concept-Autumn-Depart.jpg",
    desc: "Field Spell: All UNSC monsters gain +200 ATK/DEF. 1/TURN, draw 1 card when a UNSC monster is destroyed by battle."
  },
  unsc_kizingo: {
    id: "unsc_kizingo", name: "Kizingo Boulevard", faction: "UNSC", cardType: "Spell", subType: "Field",
    tags: ["UNSC", "Field"],
    url: "https://halo.wiki.gallery/images/1/1b/H3ODST-KizingoBoulevardScorpionFires.png", crop: "crop-portrait",
    desc: "Field Spell: Monsters equipped with a VEHICLE EQUIP gain +400 ATK/DEF & PIERCING. 1/TURN, draw 1 when a Vehicle Equip is destroyed."
  },
  unsc_frag: {
    id: "unsc_frag", name: "M9 Frag Grenade", faction: "UNSC", cardType: "Spell", subType: "Normal",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/b/b0/HCEA_Frag_Grenade.png",
    desc: "Destroy 1 face-up opponent monster with DEF <= 1600."
  },

  // --- UNSC & NEUTRAL TRAPS ---
  unsc_mia: {
    id: "unsc_mia", name: "Spartans Never Die", faction: "UNSC", cardType: "Trap", subType: "Normal",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/6/6b/Remember_Reach.jpg",
    altUrls: ["https://www.halopedia.org/images/2/26/HaloReach-GameCover.jpg"],
    desc: "When a Spartan you control would be destroyed: Move it to your MIA QUEUE instead, draw 1 card, and return it next Standby Phase with +300 permanent ATK.",
    quote: "\"Spartans never die. They're just missing in action.\""
  },
  neu_bubble: {
    id: "neu_bubble", name: "Bubble Shield", faction: "Neutral", cardType: "Trap", subType: "Normal",
    tags: ["Neutral"],
    url: "https://halo.wiki.gallery/images/3/30/H3-BubbleShield.png",
    desc: "When an opponent's monster declares an attack: NEGATE the attack and end the Battle Phase."
  },
  unsc_bomb: {
    id: "unsc_bomb", name: "Giving the Covenant Back Their Bomb", faction: "UNSC", cardType: "Trap", subType: "Counter",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/c/c7/H2A-JohnWithCovenantBomb.jpg",
    desc: "COUNTER Trap: When an opponent's 2000+ ATK monster attacks, destroy it and deal 800 burn damage.",
    quote: "\"Sir. Finishing this fight.\""
  },
  unsc_bloodgulch: {
    id: "unsc_bloodgulch", name: "Blood Gulch Ambush", faction: "UNSC", cardType: "Trap", subType: "Normal",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/2/2a/HTMCC-HCE-BloodGulch-Warthogs.png",
    desc: "When an opponent's monster declares an attack: Destroy the attacking monster."
  },

  // --- COVENANT EXTRA & MONSTERS (SIMPLER NAMES) ---
  cov_arbiter_rtas: {
    id: "cov_arbiter_rtas", name: "Arbiter & Shipmaster – Sangheili Vanguard", faction: "Covenant", cardType: "Monster", subType: "Fusion",
    level: 10, atk: 3100, def: 2500, tags: ["Covenant", "Elite", "Fusion"],
    isExtra: true, trapImmune: true, battleBanish: true, dualWield: true,
    url: "https://halo.wiki.gallery/images/0/04/H2A_Rtas_Concept.jpg",
    altUrls: ["https://halo.wiki.gallery/images/0/05/H2A_-_Inevitable_betrayal.jpg"], crop: "crop-watermark-trim",
    desc: "FUSION via The Great Schism (The Arbiter + Rtas 'Vadum from Hand or Field only). DUAL-WIELD (up to 2 Weapons + 1 Vehicle). TRAP-IMMUNE, BANISHES battle kills. 1/TURN Ignition: Pop 1 opp S/T or Token & deal 500 burn.",
    quote: "\"Then it is an even fight. Burn their mongrel hides!\""
  },
  cov_grunts: {
    id: "cov_grunts", name: "Grunt Squad", faction: "Covenant", cardType: "Monster", subType: "Covenant / Effect",
    level: 2, atk: 1100, def: 900, tags: ["Covenant", "Grunt"], scavenger: true,
    url: "https://halo.wiki.gallery/images/7/71/Blitz_Grunts.png", crop: "crop-blitz-framed",
    desc: "SCAVENGER: Can pick up dropped WEAPON EQUIPS from fallen allies. When destroyed by battle: Search 1 Lv<=4 Covenant monster from your Deck to hand.",
    quote: "\"Run away! Wait—grab his sword!\""
  },
  cov_jackal: {
    id: "cov_jackal", name: "Jackal Sniper", faction: "Covenant", cardType: "Monster", subType: "Covenant / Effect",
    level: 4, atk: 1700, def: 1100, tags: ["Covenant", "Jackal"],
    url: "https://halo.wiki.gallery/images/0/09/H3_Jackal_Sniper.jpg", crop: "crop-portrait",
    desc: "Gains +300 ATK when attacking."
  },
  cov_blue_elite: {
    id: "cov_blue_elite", name: "Blue Elite", faction: "Covenant", cardType: "Monster", subType: "Covenant / Elite",
    level: 4, atk: 1800, def: 1400, tags: ["Covenant", "Elite"],
    url: "https://halo.wiki.gallery/images/5/54/HW2_Blitz_Blue_Elites.png",
    desc: "Frontline Sangheili Minor — the baseline Elite rank of the Covenant ladder.",
    quote: "\"Wort, wort, wort!\""
  },
  cov_red_elite: {
    id: "cov_red_elite", name: "Red Elite", faction: "Covenant", cardType: "Monster", subType: "Covenant / Elite",
    level: 4, atk: 1950, def: 1600, tags: ["Covenant", "Elite"], vsFloodBonus: true, rankUp: { tag: "Elite" },
    url: "https://halo.wiki.gallery/images/2/20/RedEliteHale1.jpg", crop: "crop-blitz-framed",
    desc: "Sangheili Major — slightly stronger than Blue Elite on the Covenant power ladder. +400 ATK when attacking Flood. RANK UP (1/TURN): When this card destroys an opponent's monster by battle, you can Tribute it to Special Summon 1 Lv ≤ 6 Elite monster from your Deck with higher ATK (it cannot attack this turn)."
  },
  cov_brute: {
    id: "cov_brute", name: "Brute Captain", faction: "Covenant", cardType: "Monster", subType: "Covenant / Brute",
    level: 4, atk: 2000, def: 1300, tags: ["Covenant", "Brute"],
    url: "https://halo.wiki.gallery/images/c/cc/H2A_Brutes_Concept_1.jpg", crop: "crop-watermark-trim",
    desc: "Ferocious Jiralhanae shock commander."
  },
  cov_honorguard: {
    id: "cov_honorguard", name: "Honor Guard", faction: "Covenant", cardType: "Monster", subType: "Covenant / Elite",
    level: 6, atk: 2550, def: 2100, tags: ["Covenant", "Elite"], dualWield: true, vsFloodBonus: true,
    url: "https://halo.wiki.gallery/images/5/55/Blitz_Honor_Guard.png", crop: "crop-blitz-framed",
    desc: "1 Tribute. Strongest standard Elite (just below named characters & bosses). DUAL-WIELD (up to 2 Weapons + 1 Vehicle). All other face-up Elite monsters you control gain +300 ATK. Once per Duel: The first time this card would be destroyed by battle, it is not destroyed. +400 ATK when attacking Flood.",
    quote: "\"For the High Council!\""
  },
  cov_hunters: {
    id: "cov_hunters", name: "Hunter Pair", faction: "Covenant", cardType: "Monster", subType: "Covenant / Hunter",
    level: 6, atk: 2400, def: 2300, tags: ["Covenant", "Hunter"], piercing: true,
    url: "https://halo.wiki.gallery/images/b/b5/HW2_Blitz_Hunters.png",
    altUrls: ["https://www.halopedia.org/images/9/92/Concept-H2-Hunter.jpg"],
    desc: "1 Tribute. Inflicts PIERCING battle damage."
  },
  cov_rtas: {
    id: "cov_rtas", name: "Shipmaster Rtas 'Vadum", faction: "Covenant", cardType: "Monster", subType: "Covenant / Elite",
    level: 6, atk: 2350, def: 2100, tags: ["Covenant", "Elite"],
    url: "https://halo.wiki.gallery/images/0/04/H2A_Rtas_Concept.jpg", crop: "crop-watermark-trim",
    desc: "1 Tribute. FUSION material for Arbiter & Shipmaster (Hand or Field only)."
  },
  cov_arbiter: {
    id: "cov_arbiter", name: "The Arbiter", faction: "Covenant", cardType: "Monster", subType: "Covenant / Elite",
    level: 8, atk: 2800, def: 2300, tags: ["Covenant", "Elite"], dualWield: true, vsFloodBonus: true, banishesFloodByBattle: true,
    url: "https://halo.wiki.gallery/images/f/fc/Blitz_Arbiter.png", crop: "crop-blitz-framed",
    desc: "2 Tributes. DUAL-WIELD (up to 2 Weapons + 1 Vehicle). FUSION material for Arbiter & Shipmaster. +400 ATK vs Flood; Flood destroyed by this card's battle are banished (Delta Halo purge).",
    quote: "\"Were it so easy.\""
  },
  cov_scarab: {
    id: "cov_scarab", name: "Type-47 Scarab", faction: "Covenant", cardType: "Monster", subType: "Covenant / Boss",
    level: 8, atk: 3000, def: 2500, tags: ["Covenant", "Vehicle"], piercing: true,
    url: "https://halo.wiki.gallery/images/f/f0/1216050538_Scarab.jpg",
    altUrls: ["https://www.halopedia.org/images/9/95/Scarab_Walk.jpg"],
    desc: "2 Tributes. Walking fortress boss. Inflicts PIERCING battle damage."
  },
  // --- PASS 1B-2b: EXPANDED COVENANT RANKS & BRUTES ---
  cov_elite_specops: {
    id: "cov_elite_specops", name: "Elite Spec Ops", faction: "Covenant", cardType: "Monster", subType: "Covenant / Elite",
    level: 4, atk: 2100, def: 1650, tags: ["Covenant", "Elite"], dualWield: true, activeCamo: true, activeCamoOncePerSummon: true, vsFloodBonus: true,
    url: "https://halo.wiki.gallery/images/2/2a/H2A_SpecOps_Sangheili.png",
    altUrls: ["https://www.halopedia.org/images/c/c7/HTMCC-HR_SpecOps_Elite_Portrait.png"], crop: "crop-portrait",
    desc: "DUAL-WIELD (up to 2 Weapons + 1 Vehicle). ACTIVE CAMO: Once, while this card is face-up on the field, the first opponent's Spell/Trap that would target this card is negated, and that Spell/Trap is destroyed. +400 ATK when attacking Flood.",
    quote: "\"Leave no trace of them.\""
  },
  cov_elite_zealot: {
    id: "cov_elite_zealot", name: "Elite Zealot", faction: "Covenant", cardType: "Monster", subType: "Covenant / Elite",
    level: 6, atk: 2450, def: 1900, tags: ["Covenant", "Elite"], dualWield: true, piercing: true, vsFloodBonus: true, rankUp: { tag: "Elite" },
    url: "https://halo.wiki.gallery/images/5/54/HTMCC-HR_Zealot_BXR.png",
    altUrls: ["https://halo.wiki.gallery/images/0/00/HR_Sangheili_Zealot_Screenshot.jpg"], crop: "crop-portrait",
    desc: "1 Tribute. Mid-ladder Elite above Spec Ops. DUAL-WIELD (up to 2 Weapons + 1 Vehicle). Inflicts PIERCING battle damage. +400 ATK when attacking Flood. RANK UP (1/TURN): When this card destroys an opponent's monster by battle, you can Tribute it to Special Summon 1 Lv ≤ 6 Elite monster from your Deck with higher ATK (it cannot attack this turn).",
    quote: "\"For the glory of the Covenant!\""
  },
  cov_jackal_shield: {
    id: "cov_jackal_shield", name: "Jackal Shield", faction: "Covenant", cardType: "Monster", subType: "Covenant / Effect",
    level: 4, atk: 1300, def: 2000, tags: ["Covenant", "Jackal"], scavenger: true,
    url: "https://halo.wiki.gallery/images/4/4b/Jackal_Shield_Cover.jpg",
    altUrls: ["https://www.halopedia.org/images/4/44/HINF_Kig-Yar_Raider.png"], crop: "crop-portrait",
    desc: "SCAVENGER: Can pick up dropped WEAPON EQUIPS from fallen allies. 1/TURN: The first time this card would be destroyed by battle each turn, it is not destroyed (Point-Defense Gauntlet)."
  },
  cov_brute_minor: {
    id: "cov_brute_minor", name: "Brute Minor", faction: "Covenant", cardType: "Monster", subType: "Covenant / Brute",
    level: 4, atk: 1750, def: 1100, tags: ["Covenant", "Brute"],
    url: "https://halo.wiki.gallery/images/9/93/H2A_Jiralhanae.png",
    altUrls: ["https://halo.wiki.gallery/images/c/cc/H2A_Brutes_Concept_1.jpg"], crop: "crop-portrait",
    desc: "Gains +400 ATK while another Brute monster is in your GY (Pack Rage).",
    quote: "\"Your blood will stain my blade!\""
  },
  cov_brute_chieftain: {
    id: "cov_brute_chieftain", name: "Brute Chieftain", faction: "Covenant", cardType: "Monster", subType: "Covenant / Brute",
    level: 6, atk: 2400, def: 1800, tags: ["Covenant", "Brute"], piercing: true,
    url: "https://halo.wiki.gallery/images/a/a5/RegChieftain.png",
    altUrls: ["https://www.halopedia.org/images/2/29/HW2-Blitz-BruteGrenadier.jpg"], crop: "crop-portrait",
    desc: "1 Tribute. PIERCING. All other face-up Brute monsters you control gain +300 ATK.",
    quote: "\"The pack hunts as one!\""
  },
  cov_tartarus: {
    id: "cov_tartarus", name: "Tartarus – Chieftain of the Brutes", faction: "Covenant", cardType: "Monster", subType: "Covenant / Brute",
    level: 7, atk: 2600, def: 2000, tags: ["Covenant", "Brute"], piercing: true,
    url: "https://halo.wiki.gallery/images/0/0d/HTMCC-H2A_Tartarus%26FistOfRukt.png",
    altUrls: ["https://halo.wiki.gallery/images/c/cc/H2A_Brutes_Concept_1.jpg"], crop: "crop-portrait",
    desc: "2 Tributes. PIERCING. When Summoned: Add 1 Covenant WEAPON EQUIP from your Deck or GY to your hand.",
    quote: "\"The Fist of Rukt answers to no Elite.\""
  },
  cov_truth: {
    id: "cov_truth", name: "Prophet of Truth", faction: "Covenant", cardType: "Monster", subType: "Covenant / Prophet",
    level: 5, atk: 1400, def: 2100, tags: ["Covenant", "Prophet"],
    url: "https://halo.wiki.gallery/images/b/b5/HTMCC-H2A_Truth_3.png",
    altUrls: ["https://www.halopedia.org/images/e/ed/Truth_close.jpg"], crop: "crop-portrait",
    desc: "1 Tribute. 1/TURN IGNITION: Add 1 Covenant Spell or Trap from your Deck to your hand, OR destroy 1 face-up Continuous Spell your opponent controls (heresy against the Journey — hits Array stalls).",
    quote: "\"The Great Journey awaits the faithful.\""
  },
  cov_drones: {
    id: "cov_drones", name: "Drone Swarm", faction: "Covenant", cardType: "Monster", subType: "Covenant / Effect",
    level: 3, atk: 1200, def: 1000, tags: ["Covenant", "Drone"],
    url: "https://halo.wiki.gallery/images/d/d3/Waypoint_-_Yanme%27e.jpg",
    altUrls: ["https://www.halopedia.org/images/b/b5/H2A-Yanme%27eMinor-Render.png"],
    desc: "Gains +300 ATK while you control another face-up Covenant monster. SWARM FLYOVER: Can attack directly even while your opponent controls monsters, but that direct damage is halved."
  },
  cov_scarab_token: {
    id: "cov_scarab_token", name: "Scarab Token", faction: "Covenant", cardType: "Monster", subType: "Covenant / Token",
    level: 8, atk: 3000, def: 2500, tags: ["Covenant", "Token"], isToken: true, piercing: true,
    url: "https://halo.wiki.gallery/images/5/5f/Two_Scarabs.jpg",
    desc: "3000/2500 PIERCING Token deployed by I Count Two Scarabs! Vanishes at End Phase."
  },

  // --- COVENANT SPELLS ---
  cov_ghost: {
    id: "cov_ghost", name: "Type-32 Ghost", faction: "Covenant", cardType: "Spell", subType: "Equip",
    tags: ["Covenant", "Equip", "Vehicle"],
    url: "https://halo.wiki.gallery/images/1/1a/HW2_Blitz_Ghost.png",
    desc: "VEHICLE EQUIP (max 1 Vehicle/monster): +300 ATK and DOUBLE ATTACK on monsters. BAIL OUT: Absorbs destruction of the driver."
  },
  cov_banshee: {
    id: "cov_banshee", name: "Type-26 Banshee", faction: "Covenant", cardType: "Spell", subType: "Equip",
    tags: ["Covenant", "Equip", "Vehicle"],
    url: "https://halo.wiki.gallery/images/6/68/H2A_Banshee_Concept.png", crop: "crop-watermark-trim",
    desc: "VEHICLE EQUIP (max 1 Vehicle/monster): +500 ATK; Lv<=4 non-Vehicle monsters cannot attack the equipped driver. BAIL OUT: Absorbs destruction of the driver."
  },
  cov_chopper: {
    id: "cov_chopper", name: "Type-25 Brute Chopper", faction: "Covenant", cardType: "Spell", subType: "Equip",
    tags: ["Covenant", "Equip", "Vehicle"],
    url: "https://halo.wiki.gallery/images/0/0e/HW2_Blitz_Chopper.png",
    desc: "VEHICLE EQUIP (max 1 Vehicle/monster): +400 ATK and PIERCING. BAIL OUT: Absorbs destruction of the driver."
  },
  cov_wraith: {
    id: "cov_wraith", name: "Type-26 Wraith", faction: "Covenant", cardType: "Spell", subType: "Equip",
    tags: ["Covenant", "Equip", "Vehicle"],
    url: "https://halo.wiki.gallery/images/4/4f/HW2_Blitz_Wraith.png",
    altUrls: ["https://www.halopedia.org/images/1/13/HW_Wraith_Render.jpg"],
    desc: "VEHICLE EQUIP (max 1 Vehicle/monster): +700 ATK, +500 DEF and PIERCING. 1/TURN IGNITION: Fire a plasma mortar for 300 BURN damage. BAIL OUT: Absorbs destruction of the driver.",
    quote: "\"Wraith! Get to cover!\""
  },
  cov_carbine: {
    id: "cov_carbine", name: "Covenant Carbine", faction: "Covenant", cardType: "Spell", subType: "Equip",
    tags: ["Covenant", "Equip", "Weapon"],
    url: "https://halo.wiki.gallery/images/9/91/Covenant_Carbine_render.png",
    desc: "WEAPON EQUIP: +400 ATK, plus +400 extra ATK when battling a Human or Spartan monster."
  },
  cov_schism: {
    id: "cov_schism", name: "The Great Schism", faction: "Covenant", cardType: "Spell", subType: "Quick-Play",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/d/d0/H2A-Brutes_vs_Elites.jpg",
    desc: "QUICK-PLAY: FUSION Summon Arbiter & Shipmaster using The Arbiter + Rtas 'Vadum from Hand or Field ONLY — OR target Covenant monster gains +500 ATK & BANISHES battle kills this turn."
  },
  cov_twoscarabs: {
    id: "cov_twoscarabs", name: "I Count Two Scarabs!", faction: "Covenant", cardType: "Spell", subType: "Normal",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/5/5f/Two_Scarabs.jpg",
    desc: "Search Type-47 Scarab or Hunter Pair from Deck — OR Special Summon a 3000/2500 PIERCING Scarab Token until End Phase.",
    quote: "\"I count two Scarabs! Repeat, two Scarabs!\""
  },
  cov_glassing: {
    id: "cov_glassing", name: "Glassing Protocol", faction: "Covenant", cardType: "Spell", subType: "Normal",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/6/60/HW2_Blitz_Glassing_Beam.png",
    desc: "Destroy 1 opponent S/T (draw 1 if Field Spell) & BANISH up to 3 opponent GY monsters for 200 burn damage each."
  },
  cov_phantom: {
    id: "cov_phantom", name: "Phantom Drop Ship", faction: "Covenant", cardType: "Spell", subType: "Normal",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/f/f2/HW2-BlitzPhantom.jpg",
    desc: "Search 1 Lv<=4 Covenant monster from Deck to hand, or Special Summon it if your opponent controls more monsters."
  },
  cov_highcharity: {
    id: "cov_highcharity", name: "High Charity", faction: "Covenant", cardType: "Spell", subType: "Field",
    tags: ["Covenant", "Field"],
    url: "https://halo.wiki.gallery/images/8/87/H2_HighCharity_Concept_1.jpg",
    desc: "Field Spell: All Covenant monsters gain +300 ATK. 1/TURN, draw 1 card when you summon a Lv6+ Covenant monster."
  },
  cov_firebomb: {
    id: "cov_firebomb", name: "Type-3 Brute Firebomb", faction: "Covenant", cardType: "Spell", subType: "Quick-Play",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/e/e8/Firebomb_Halo_3.jpg",
    desc: "QUICK-PLAY: BANISH 1 face-up opponent monster with <=1800 DEF — OR destroy all Tokens for 300 burn damage each."
  },
  cov_sword: {
    id: "cov_sword", name: "Energy Sword", faction: "Covenant", cardType: "Spell", subType: "Equip",
    tags: ["Covenant", "Equip", "Weapon"],
    url: "https://halo.wiki.gallery/images/2/26/H2-EnergySword.jpg", crop: "crop-blitz-framed",
    desc: "WEAPON EQUIP: +500 ATK and PIERCING. Extra +400 ATK when battling Flood."
  },

  // --- COVENANT TRAPS ---
  cov_lockout: {
    id: "cov_lockout", name: "Lockout Ambush", faction: "Covenant", cardType: "Trap", subType: "Normal",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/0/03/H2_Lockout_Overview.png",
    desc: "When an opponent's monster declares an attack: Destroy the attacking monster and deal 400 burn damage."
  },
  cov_zanzibar: {
    id: "cov_zanzibar", name: "Zanzibar Defense Grid", faction: "Covenant", cardType: "Trap", subType: "Normal",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/b/b1/H2_Zanzibar_Overview.png",
    desc: "When an opponent's monster declares an attack: NEGATE the attack and your strongest face-up monster gains +300 permanent ATK."
  },
  // --- PASS 1C-1a: ALPHA-NINE, KEYES COMMAND & ORDERS ---
  unsc_buck: {
    id: "unsc_buck", name: "Gunnery Sgt. Edward Buck", faction: "UNSC", cardType: "Monster", subType: "Human / ODST",
    level: 4, atk: 1900, def: 1400, tags: ["UNSC", "Human", "ODST", "AlphaNine"],
    url: "https://halo.wiki.gallery/images/1/14/Halo3_ODST-Buck.jpg",
    altUrls: ["https://halo.wiki.gallery/images/9/98/Halo3_ODST-Rookie.jpg"], crop: "crop-portrait",
    desc: "Alpha-Nine squad lead. All other face-up ODST monsters you control gain +300 ATK.",
    quote: "\"Welcome to Alpha-Nine.\""
  },
  unsc_rookie: {
    id: "unsc_rookie", name: "The Rookie", faction: "UNSC", cardType: "Monster", subType: "Human / ODST",
    level: 3, atk: 1400, def: 1500, tags: ["UNSC", "Human", "ODST", "AlphaNine"], scavenger: true,
    url: "https://halo.wiki.gallery/images/9/98/Halo3_ODST-Rookie.jpg", crop: "crop-portrait",
    desc: "SCAVENGER: Can pick up dropped WEAPON EQUIPS from fallen allies. Quiet, deadly, and always listening.",
    quote: "\"...\""
  },
  unsc_romeo: {
    id: "unsc_romeo", name: "Romeo", faction: "UNSC", cardType: "Monster", subType: "Human / ODST",
    level: 4, atk: 1700, def: 1100, tags: ["UNSC", "Human", "ODST", "AlphaNine"],
    url: "https://halo.wiki.gallery/images/4/46/H3ODST_Romeo_Art.jpg", crop: "crop-portrait",
    desc: "1/TURN IGNITION: Deal 400 sniper BURN damage to your opponent.",
    quote: "\"One shot, one kill — mostly.\""
  },
  unsc_mickey: {
    id: "unsc_mickey", name: "Mickey", faction: "UNSC", cardType: "Monster", subType: "Human / ODST",
    level: 4, atk: 1600, def: 1600, tags: ["UNSC", "Human", "ODST", "AlphaNine"],
    url: "https://halo.wiki.gallery/images/d/da/Halo3_ODST-Mickey.jpg", crop: "crop-portrait",
    desc: "1/TURN IGNITION: Destroy 1 Set Spell/Trap your opponent controls.",
    quote: "\"I can fly anything.\""
  },
  unsc_dutch: {
    id: "unsc_dutch", name: "Dutch", faction: "UNSC", cardType: "Monster", subType: "Human / ODST",
    level: 4, atk: 1500, def: 2100, tags: ["UNSC", "Human", "ODST", "AlphaNine"],
    url: "https://halo.wiki.gallery/images/2/2f/Halo3_ODST-Dutch.jpg", crop: "crop-portrait",
    desc: "Heavy ordnance specialist. Once per Duel: The first time this card would be destroyed by battle, it is not destroyed.",
    quote: "\"I got your back, Rook.\""
  },
  unsc_jacob_keyes: {
    id: "unsc_jacob_keyes", name: "Captain Jacob Keyes", faction: "UNSC", cardType: "Monster", subType: "Human / Effect",
    level: 4, atk: 1600, def: 1900, tags: ["UNSC", "Human", "Keyes"],
    url: "https://halo.wiki.gallery/images/a/a3/Captain_Jacob_Keyes.png", crop: "crop-portrait",
    desc: "When Normal Summoned: Add 1 UNSC Spell/Trap from your Deck to your hand. All other face-up UNSC monsters you control gain +300 DEF.",
    quote: "\"Protocol is for those who need orders.\""
  },
  unsc_miranda_keyes: {
    id: "unsc_miranda_keyes", name: "Commander Miranda Keyes", faction: "UNSC", cardType: "Monster", subType: "Human / Effect",
    level: 5, atk: 1750, def: 1850, tags: ["UNSC", "Human", "Keyes"],
    url: "https://halo.wiki.gallery/images/8/87/H3_Commander_Miranda_Keyes.png", crop: "crop-portrait",
    desc: "1 Tribute. When Summoned: Add 1 UNSC Trap from your Deck to your hand. Other face-up ODST monsters you control gain +200 ATK.",
    quote: "\"I'm giving the orders now.\""
  },
  unsc_chips: {
    id: "unsc_chips", name: "PFC Chips Dubbo", faction: "UNSC", cardType: "Monster", subType: "Human / Effect",
    level: 4, atk: 1700, def: 1200, tags: ["UNSC", "Human"], scavenger: true,
    url: "https://halo.wiki.gallery/images/2/2f/HCE_ChipsDubbo.jpg", crop: "crop-portrait",
    desc: "SCAVENGER: Can pick up dropped WEAPON EQUIPS from fallen allies. Aussie marine with a knack for battlefield salvage.",
    quote: "\"Beauty, mate!\""
  },
  unsc_reach: {
    id: "unsc_reach", name: "Planet Reach – Fall of the Fortress", faction: "UNSC", cardType: "Spell", subType: "Field",
    tags: ["UNSC", "Field"],
    url: "https://halo.wiki.gallery/images/0/09/HR_NobleTeam_Concept_2.jpg",
    desc: "Field Spell: All UNSC monsters gain +200 ATK/DEF. 1/TURN, draw 1 card when a VEHICLE EQUIP you control is destroyed."
  },
  unsc_mombasa: {
    id: "unsc_mombasa", name: "Planet Earth – New Mombasa", faction: "UNSC", cardType: "Spell", subType: "Field",
    tags: ["UNSC", "Field"],
    url: "https://halo.wiki.gallery/images/b/bc/Mean_Streets_of_New_Mombasa.jpg",
    desc: "Field Spell: Face-up ODST and Human monsters you control gain +400 ATK. Opponent monsters equipped with a Vehicle lose 300 ATK."
  },
  unsc_armory: {
    id: "unsc_armory", name: "UNSC Armory", faction: "UNSC", cardType: "Spell", subType: "Normal",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/9/9f/HW2-Armory_Render.jpg",
    desc: "Add 1 WEAPON EQUIP or VEHICLE EQUIP from your Deck or GY to your hand."
  },
  unsc_warthog_run: {
    id: "unsc_warthog_run", name: "Warthog Run", faction: "UNSC", cardType: "Spell", subType: "Quick-Play",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/5/5b/HW2_Blitz_Warthog.png",
    desc: "QUICK-PLAY: Target 1 face-up monster you control equipped with a VEHICLE EQUIP; it cannot be destroyed by battle or card effects this turn. Draw 1 card during the End Phase."
  },
  unsc_objective_survive: {
    id: "unsc_objective_survive", name: "Objective: Survive", faction: "UNSC", cardType: "Spell", subType: "Normal",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/c/ce/HTMCC-HCEA-Campaign-Ring.png",
    desc: "UNSC monsters you control cannot be destroyed by battle during your opponent's next turn. If you control a Spartan: draw 1 card."
  },
  unsc_boom_headshot: {
    id: "unsc_boom_headshot", name: "Boom, Headshot", faction: "UNSC", cardType: "Spell", subType: "Normal",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/7/75/Headshot%21.png",
    desc: "Destroy 1 face-up opponent monster with DEF ≤ 1600, OR 1 face-up Sentinel/Forerunner with DEF ≤ 2000 (Monitor-hunting headshot — hits 343 Guilty Spark), then deal 400 BURN damage."
  },
  unsc_tip_spear: {
    id: "unsc_tip_spear", name: "Tip of the Spear", faction: "UNSC", cardType: "Spell", subType: "Normal",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/a/a8/HR_TipOfTheSpear_Concept.jpg",
    desc: "Special Summon 1 Lv ≤ 6 Spartan from your hand. It gains +500 ATK this turn."
  },
  unsc_archer: {
    id: "unsc_archer", name: "Archer Missile Salvo", faction: "UNSC", cardType: "Spell", subType: "Normal",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/5/53/FoR_-_Archer_missile.jpg",
    desc: "Deal 300 BURN damage for each face-up UNSC monster you control (max 1500). You may also destroy 1 Spell/Trap your opponent controls (prefer face-up Continuous — orbital answer to Array)."
  },
  unsc_wake_me: {
    id: "unsc_wake_me", name: "Wake Me, When You Need Me", faction: "UNSC", cardType: "Trap", subType: "Normal",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/b/bb/MasterChiefExitCryoPod.jpg", crop: "crop-portrait",
    desc: "When a UNSC monster you control is destroyed: Special Summon 1 Spartan monster from your GY."
  },
  unsc_im_ready: {
    id: "unsc_im_ready", name: "I'm Ready! How 'Bout You?!", faction: "UNSC", cardType: "Trap", subType: "Normal",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/6/60/Sgt_Avery_Junior_Johnson.png", crop: "crop-portrait",
    desc: "When an opponent's monster declares an attack: NEGATE the attack, and if that monster's ATK is ≤ 2000, destroy it."
  },
  unsc_send_bang: {
    id: "unsc_send_bang", name: "Send Me Out... With a Bang", faction: "UNSC", cardType: "Trap", subType: "Normal",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/9/95/HINF_OutWithABang_Screenshot.jpg",
    desc: "When a UNSC monster you control is destroyed by battle: Destroy the opposing monster that battled it, then deal 500 BURN damage."
  },
  unsc_dont_promise: {
    id: "unsc_dont_promise", name: "Don't Make a Girl a Promise...", faction: "UNSC", cardType: "Trap", subType: "Counter",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/d/d8/HTMCC_H2A_Achievement_Don%27tMakeaGirlaPromise.png", crop: "crop-watermark-trim",
    desc: "COUNTER: When your opponent activates a Spell Card: NEGATE the activation, and if you do, destroy that card."
  },
  unsc_winter: {
    id: "unsc_winter", name: "Winter Contingency", faction: "UNSC", cardType: "Trap", subType: "Normal",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/7/7b/HINF_Event_Winter_Contingency_Banner.jpg",
    desc: "When you take battle damage: Special Summon 1 Lv ≤ 4 UNSC monster from your Deck, then end the Battle Phase."
  },
  // --- PASS 1C-1b: REMAINING COVENANT SPELLS & TRAPS ---
  cov_elite_coffins: {
    id: "cov_elite_coffins", name: "Elite Coffins", faction: "Covenant", cardType: "Spell", subType: "Normal",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/c/c0/H4-DeadSangheiliStorm.png",
    desc: "Special Summon 1 Lv ≤ 4 Elite monster from your Deck in face-up Attack Position."
  },
  cov_rite_promotion: {
    id: "cov_rite_promotion", name: "Rite of Promotion", faction: "Covenant", cardType: "Spell", subType: "Normal",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/0/00/HR_Sangheili_Zealot_Screenshot.jpg",
    desc: "Tribute 1 face-up Elite you control; Special Summon 1 Elite from your Deck whose Level is exactly 1 or 2 higher than the Tributed monster."
  },
  cov_mantle_arbiter: {
    id: "cov_mantle_arbiter", name: "Mantle of the Arbiter", faction: "Covenant", cardType: "Spell", subType: "Normal",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/4/44/H2A_-_Arbiter_armor.jpg", crop: "crop-blitz-framed",
    desc: "Tribute 1 face-up Elite you control; Special Summon The Arbiter from your hand, Deck, or GY."
  },
  cov_pink_mist: {
    id: "cov_pink_mist", name: "Fear the Pink Mist", faction: "Covenant", cardType: "Spell", subType: "Normal",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/0/05/Needle_Kill%21.png",
    desc: "Destroy 1 face-up opponent monster with DEF ≤ 1800, then deal 300 BURN damage."
  },
  cov_grunt_suicide: {
    id: "cov_grunt_suicide", name: "Grunt Suicide Charge", faction: "Covenant", cardType: "Spell", subType: "Normal",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/3/3a/HReach_Suicide_Grunt.jpg",
    desc: "Tribute 1 face-up Grunt you control; destroy 1 face-up opponent monster with ATK ≤ 2500, then deal 400 BURN damage."
  },
  cov_jiralhanae_rage: {
    id: "cov_jiralhanae_rage", name: "Jiralhanae Rage", faction: "Covenant", cardType: "Spell", subType: "Quick-Play",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/8/8a/H3_Raging_Brute_chieftain.jpg",
    desc: "QUICK-PLAY: Target 1 face-up Brute you control; it gains +400 ATK this turn (+800 instead if you control another face-up Brute), also it is unaffected by your opponent's Traps this turn, and cannot be destroyed by battle this turn."
  },
  cov_swords_sanghelios: {
    id: "cov_swords_sanghelios", name: "Swords of Sanghelios", faction: "Covenant", cardType: "Spell", subType: "Normal",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/7/73/Swords_of_Sanghelios_symbol.png", crop: "crop-blitz-framed",
    desc: "Target 1 face-up Elite you control; it gains +500 ATK this turn, and if it does not have DUAL-WIELD, it can equip a 2nd Weapon Equip this turn as if it had DUAL-WIELD."
  },
  cov_were_it_so_easy: {
    id: "cov_were_it_so_easy", name: "Were It So Easy.", faction: "Covenant", cardType: "Trap", subType: "Normal",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/2/24/H2A_Terminals_-_Arbiter_kneeling.png", crop: "crop-blitz-framed",
    desc: "When an opponent's monster declares an attack while you control a face-up Elite: NEGATE the attack, and if you do, destroy the attacking monster."
  },
  cov_needler: {
    id: "cov_needler", name: "Needler Supercombine", faction: "Covenant", cardType: "Trap", subType: "Normal",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/0/06/Needler_Halo_3.png",
    desc: "When an opponent's monster declares an attack: Destroy the attacking monster if its ATK is ≤ 2500, then deal 300 BURN damage."
  },

  // --- PASS 1C-2a: ARMORY WEAPONS & MULTIPLAYER CHAOS ---
  unsc_ma5b: {
    id: "unsc_ma5b", name: "MA5B Assault Rifle", faction: "UNSC", cardType: "Spell", subType: "Equip",
    tags: ["UNSC", "Equip", "Weapon"],
    url: "https://halo.wiki.gallery/images/b/b2/HCEA_Assault_Rifle.png",
    desc: "WEAPON EQUIP: +350 ATK."
  },
  unsc_spnkr: {
    id: "unsc_spnkr", name: "M41 SPNKR Rocket Launcher", faction: "UNSC", cardType: "Spell", subType: "Equip",
    tags: ["UNSC", "Equip", "Weapon"],
    url: "https://halo.wiki.gallery/images/d/d5/Reach_Rocket_Launcher_Cropped.png",
    desc: "WEAPON EQUIP: +800 ATK and PIERCING. AMMO 2: After the equipped monster declares an attack, reduce ammo by 1; at 0, destroy this Equip."
  },
  unsc_s2_sniper: {
    id: "unsc_s2_sniper", name: "S2 AM Sniper Rifle", faction: "UNSC", cardType: "Spell", subType: "Equip",
    tags: ["UNSC", "Equip", "Weapon"],
    url: "https://halo.wiki.gallery/images/5/53/H3-SRS99D-S2AM-Profile.png",
    desc: "WEAPON EQUIP: +400 ATK, plus +600 extra ATK when battling a Lv5+ monster."
  },
  cov_grav_hammer: {
    id: "cov_grav_hammer", name: "Type-2 Gravity Hammer", faction: "Covenant", cardType: "Spell", subType: "Equip",
    tags: ["Covenant", "Equip", "Weapon"],
    url: "https://halo.wiki.gallery/images/4/4c/H3ODST_War_Chieftain_with_Gravity_Hammer.jpg",
    desc: "WEAPON EQUIP: +600 ATK. When the equipped monster declares an attack: Destroy 1 Set Spell/Trap your opponent controls (if any)."
  },
  neu_hardlight: {
    id: "neu_hardlight", name: "Forerunner Hardlight Shield", faction: "Neutral", cardType: "Spell", subType: "Equip",
    tags: ["Neutral", "Equip", "Shield"],
    url: "https://halo.wiki.gallery/images/7/7f/H4_-_Loadout_icon_-_Hardlight_Shield.png",
    desc: "SHIELD EQUIP: +0 ATK / +800 DEF. The first time the equipped monster would be destroyed by battle, it is not destroyed; then destroy this card (the shield shatters)."
  },
  neu_respawn: {
    id: "neu_respawn", name: "Respawn", faction: "Neutral", cardType: "Spell", subType: "Normal",
    tags: ["Neutral"],
    url: "https://halo.wiki.gallery/images/9/90/HumanSpawn.jpg",
    desc: "Special Summon 1 monster from your GY (prefer one destroyed this turn). Up to 3 copies per deck."
  },
  neu_forge_mode: {
    id: "neu_forge_mode", name: "Forge Mode", faction: "Neutral", cardType: "Spell", subType: "Normal",
    tags: ["Neutral", "Ultra"], maxCopies: 1,
    url: "https://halo.wiki.gallery/images/thumb/f/fd/H4_Forge_Island-1.jpg/1200px-H4_Forge_Island-1.jpg",
    desc: "ULTRA-RARE (max 1 copy per deck). Choose 1 card from ANY Graveyard — monster, Spell, or Trap. Special Summon a monster to your field, OR add a Spell/Trap to your hand."
  },
  neu_splatter: {
    id: "neu_splatter", name: "Splatter Spree!", faction: "Neutral", cardType: "Spell", subType: "Normal",
    tags: ["Neutral"],
    url: "https://halo.wiki.gallery/images/c/c4/H3_Medal_Splatter_Spree.png",
    desc: "Target 1 face-up monster you control equipped with a VEHICLE EQUIP: this Battle Phase it can attack all opponent monsters once each. Draw 2 cards."
  },
  neu_plasma_nade: {
    id: "neu_plasma_nade", name: "Type-1 Plasma Grenade", faction: "Neutral", cardType: "Spell", subType: "Normal",
    tags: ["Neutral"],
    url: "https://halo.wiki.gallery/images/4/45/HCEA_Plasma_Grenade.png",
    desc: "STICKY: Target 1 face-up opponent monster; during the End Phase, that side takes 500 BURN damage."
  },
  neu_armor_lock: {
    id: "neu_armor_lock", name: "Armor Lock", faction: "Neutral", cardType: "Trap", subType: "Normal",
    tags: ["Neutral"],
    url: "https://halo.wiki.gallery/images/e/e0/Armor_Lock_Device.jpg",
    desc: "When an opponent's monster declares an attack: NEGATE the attack, protect the attack target from destruction this turn, and destroy the attacker's VEHICLE EQUIP if any."
  },
  neu_skyjack: {
    id: "neu_skyjack", name: "Skyjack!", faction: "Neutral", cardType: "Spell", subType: "Normal",
    tags: ["Neutral"],
    url: "https://halo.wiki.gallery/images/5/55/H3_Medal_Skyjack.png",
    desc: "Steal 1 VEHICLE EQUIP your opponent controls and equip it to 1 face-up monster you control that can receive it."
  },
  neu_assassination: {
    id: "neu_assassination", name: "Assassination", faction: "Neutral", cardType: "Spell", subType: "Normal",
    tags: ["Neutral"],
    url: "https://halo.wiki.gallery/images/1/1c/H5G-Elite-Assassination.png",
    desc: "Destroy 1 face-down Defense Position monster OR 1 face-up monster with ATK ≤ 1500 your opponent controls."
  },
  neu_betrayal: {
    id: "neu_betrayal", name: "Betrayal!", faction: "Neutral", cardType: "Trap", subType: "Normal",
    tags: ["Neutral"],
    url: "https://halo.wiki.gallery/images/0/05/H2A_-_Inevitable_betrayal.jpg",
    desc: "When an opponent's monster declares an attack while they control 2+ monsters: NEGATE that attack and force the attacker to battle 1 of their other monsters instead."
  },
  neu_from_grave: {
    id: "neu_from_grave", name: "From the Grave", faction: "Neutral", cardType: "Spell", subType: "Normal",
    tags: ["Neutral"],
    url: "https://halo.wiki.gallery/images/5/5b/H5G_Medal_From_the_Grave.png",
    desc: "Add 1 monster from your GY to your hand."
  },
  neu_killtacular: {
    id: "neu_killtacular", name: "Killtacular!", faction: "Neutral", cardType: "Spell", subType: "Normal",
    tags: ["Neutral"],
    url: "https://halo.wiki.gallery/images/e/eb/HINF_Medal_Killtacular.png",
    desc: "If you destroyed 3 or more monsters this turn: Draw 2 cards and deal 800 BURN damage to your opponent."
  },
  neu_active_camo: {
    id: "neu_active_camo", name: "Active Camouflage", faction: "Neutral", cardType: "Spell", subType: "Quick-Play",
    tags: ["Neutral"],
    url: "https://halo.wiki.gallery/images/e/e1/HReach_Active_Camouflage.jpg",
    desc: "QUICK-PLAY: Target 1 face-up monster you control; it gains ACTIVE CAMO for the rest of this turn (1/turn negate first opposing targeting Spell/Trap)."
  },
  neu_plasma_overload: {
    id: "neu_plasma_overload", name: "Plasma Pistol Overload", faction: "Neutral", cardType: "Spell", subType: "Normal",
    tags: ["Neutral"],
    url: "https://halo.wiki.gallery/images/c/c7/HO-Plasma_Pistol.png",
    desc: "Destroy 1 face-up Equip Spell on the field, OR deal 600 BURN damage to your opponent."
  },
  neu_emp: {
    id: "neu_emp", name: "Overcharged EMP", faction: "Neutral", cardType: "Spell", subType: "Normal",
    tags: ["Neutral"],
    url: "https://halo.wiki.gallery/images/c/cd/EMP_Pulse.jpg",
    desc: "Destroy all face-up Equip Spells your opponent controls. Then destroy 1 face-up Continuous Spell your opponent controls (EMP scramble vs hardlight / Array constructs)."
  },

  // --- PASS 1C-2b: COMBAT SKULLS, LEGENDARY & LASO ---
  neu_skull_tilt: {
    id: "neu_skull_tilt", name: "Skull: Tilt", faction: "Neutral", cardType: "Spell", subType: "Continuous",
    tags: ["Neutral", "Skull", "Continuous"],
    url: "https://halo.wiki.gallery/images/e/e0/Halo_3_Tilt_Skull.png", crop: "crop-skull",
    desc: "CONTINUOUS SPELL (SKULL — TILT): While face-up, opponent monsters lose 300 ATK/DEF."
  },
  neu_skull_catch: {
    id: "neu_skull_catch", name: "Skull: Catch", faction: "Neutral", cardType: "Spell", subType: "Continuous",
    tags: ["Neutral", "Skull", "Continuous"],
    url: "https://halo.wiki.gallery/images/b/b0/Halo_3_Catch_Skull.png", crop: "crop-skull",
    desc: "CONTINUOUS SPELL (SKULL — CATCH): When a monster is destroyed by battle, inflict 300 BURN to its controller."
  },
  neu_skull_cowbell: {
    id: "neu_skull_cowbell", name: "Skull: Cowbell", faction: "Neutral", cardType: "Spell", subType: "Continuous",
    tags: ["Neutral", "Skull", "Continuous"],
    url: "https://halo.wiki.gallery/images/1/11/Halo_3_Cowbell_Skull.png", crop: "crop-skull",
    desc: "CONTINUOUS SPELL (SKULL — COWBELL): While face-up, VEHICLE EQUIP bonuses grant an extra +300 ATK."
  },
  neu_skull_famine: {
    id: "neu_skull_famine", name: "Skull: Famine", faction: "Neutral", cardType: "Spell", subType: "Continuous",
    tags: ["Neutral", "Skull", "Continuous"],
    url: "https://halo.wiki.gallery/images/c/c1/Halo_3_Famine_Skull.png", crop: "crop-skull",
    desc: "CONTINUOUS SPELL (SKULL — FAMINE): While face-up, both players draw 1 fewer card during their Draw Phase (minimum 0). During your 3rd Standby Phase after activation, destroy this card (turn counter shown on the card)."
  },
  neu_skull_blackeye: {
    id: "neu_skull_blackeye", name: "Skull: Black Eye", faction: "Neutral", cardType: "Spell", subType: "Continuous",
    tags: ["Neutral", "Skull", "Continuous"],
    url: "https://halo.wiki.gallery/images/4/49/Halo_3_Black_Eye_Skull.png", crop: "crop-skull",
    desc: "CONTINUOUS SPELL (SKULL — BLACK EYE): When you take battle damage, 1 of your face-up monsters gains +500 ATK until the End Phase (auto)."
  },
  neu_skull_mythic: {
    id: "neu_skull_mythic", name: "Skull: Mythic", faction: "Neutral", cardType: "Spell", subType: "Continuous",
    tags: ["Neutral", "Skull", "Continuous"],
    url: "https://halo.wiki.gallery/images/f/fa/Halo_3_Mythic_Skull.png", crop: "crop-skull",
    desc: "CONTINUOUS SPELL (SKULL — MYTHIC): While face-up, all face-up monsters lose 400 ATK."
  },
  neu_skull_thunderstorm: {
    id: "neu_skull_thunderstorm", name: "Skull: Thunderstorm", faction: "Neutral", cardType: "Spell", subType: "Continuous",
    tags: ["Neutral", "Skull", "Continuous"],
    url: "https://halo.wiki.gallery/images/c/c4/Halo_3_Thunderstorm_Skull.png", crop: "crop-skull",
    desc: "CONTINUOUS SPELL (SKULL — THUNDERSTORM): During each End Phase: Destroy 1 face-up Equip Spell on the field (controller chooses; AI auto)."
  },
  neu_skull_grunt_bday: {
    id: "neu_skull_grunt_bday", name: "Skull: Grunt Birthday Party", faction: "Neutral", cardType: "Spell", subType: "Continuous",
    tags: ["Neutral", "Skull", "Continuous"],
    url: "https://halo.wiki.gallery/images/f/f8/Halo_3_Grunt_Birthday_Party_Skull.png", crop: "crop-skull",
    desc: "CONTINUOUS SPELL (SKULL — GRUNT BIRTHDAY PARTY): When a Grunt is destroyed by battle, inflict 500 BURN to your opponent."
  },
  neu_legendary: {
    id: "neu_legendary", name: "Legendary", faction: "Neutral", cardType: "Spell", subType: "Quick-Play",
    tags: ["Neutral"],
    url: "https://halo.wiki.gallery/images/a/a8/Halo_3_-_Legendary_Symbol.png",
    desc: "QUICK-PLAY (NON-TARGETING): Halve the ATK of your opponent's strongest face-up monster until the End Phase, then draw 1 card."
  },
  neu_laso: {
    id: "neu_laso", name: "LASO (All Skulls On)", faction: "Neutral", cardType: "Spell", subType: "Continuous",
    tags: ["Neutral", "Skull", "Continuous", "LASO"],
    url: "https://halo.wiki.gallery/images/4/4f/MCC_-_Mythic_-_LASO_symbol.png",
    desc: "CONTINUOUS SPELL (LASO): On activation — Halves both players' current LP, doubles the original ATK of all monsters on the field, and prevents direct attacks on the turn it is activated."
  },

// --- PHASE 2A / v1.4 ARCHIVE: FLOOD + FORERUNNER (SENTINEL) & GAP CARDS ---

  // --- v1.4 ARCHIVE FLOOD + FORERUNNER (Sentinel) ---

  fld_infection_token: {
    id: "fld_infection_token", name: "Infection Form Token", faction: "Flood", cardType: "Monster", subType: "Flood / Token",
    level: 1, atk: 0, def: 0, tags: ["Flood", "Infection", "Token"], isToken: true, fragileBiomass: true,
    url: "https://halo.wiki.gallery/images/9/90/H2A_-_Flood_infection_form_model.jpg",
    desc: "Token (0/0). FRAGILE BIOMASS: opposing monsters inflict full piercing battle damage against this card."
  },
  fld_infection: {
    id: "fld_infection", name: "Flood Infection Form", faction: "Flood", cardType: "Monster", subType: "Flood / Infection",
    level: 1, atk: 400, def: 300, tags: ["Flood", "Infection"],
    url: "https://halo.wiki.gallery/images/9/90/H2A_-_Flood_infection_form_model.jpg",
    desc: "1/TURN Ignition: Special Summon 1 monster with ATK ≤ 1600 from either GY in Defense Position. That monster is banished when it leaves the field."
  },
  fld_human_combat: {
    id: "fld_human_combat", name: "Human Combat Form", faction: "Flood", cardType: "Monster", subType: "Flood / Combat",
    level: 4, atk: 1700, def: 1400, tags: ["Flood", "Combat"],
    url: "https://halo.wiki.gallery/images/b/bd/H2_Human_Flood_Combat_Form.png",
    desc: "Infected human host Combat Form."
  },
  fld_elite_combat: {
    id: "fld_elite_combat", name: "Elite Combat Form", faction: "Flood", cardType: "Monster", subType: "Flood / Combat",
    level: 4, atk: 1800, def: 1500, tags: ["Flood", "Combat", "Elite"],
    url: "https://halo.wiki.gallery/images/4/46/H3_-_Sangheili_Major_combat_form.jpg",
    desc: "Infected Sangheili Combat Form."
  },
  fld_carrier: {
    id: "fld_carrier", name: "Flood Carrier Form", faction: "Flood", cardType: "Monster", subType: "Flood / Carrier",
    level: 3, atk: 1100, def: 1600, tags: ["Flood", "Carrier"],
    url: "https://halo.wiki.gallery/images/5/5f/Flood_Carrier_Form.png",
    desc: "When destroyed by battle and sent to the GY: Special Summon 2 Infection Form Tokens (0/0) in Defense Position."
  },
  fld_stalker: {
    id: "fld_stalker", name: "Pure Form — Stalker", faction: "Flood", cardType: "Monster", subType: "Flood / Pure",
    level: 4, atk: 1750, def: 1300, tags: ["Flood", "Pure"], mutate: true,
    url: "https://halo.wiki.gallery/images/d/d0/HTMCC_Avatar_StalkerForm.png",
    desc: "MUTATE (1/TURN): Swap this card with a different Pure Form in your Hand or GY (never Deck)."
  },
  fld_ranged: {
    id: "fld_ranged", name: "Pure Form — Ranged", faction: "Flood", cardType: "Monster", subType: "Flood / Pure",
    level: 4, atk: 1750, def: 1300, tags: ["Flood", "Pure"], mutate: true,
    url: "https://halo.wiki.gallery/images/a/a2/H3_FloodRangedForms.jpg",
    desc: "1/TURN: Inflict 400 burn. MUTATE: Swap with a different Pure Form in Hand or GY."
  },
  fld_tank: {
    id: "fld_tank", name: "Pure Form — Tank", faction: "Flood", cardType: "Monster", subType: "Flood / Pure",
    level: 6, atk: 2450, def: 2100, tags: ["Flood", "Pure"], piercing: true, mutate: true,
    url: "https://halo.wiki.gallery/images/1/1a/H3_Flood_Tank_Form_profile.jpg",
    desc: "1 Tribute. PIERCING. MUTATE: Swap with a different Pure Form in Hand or GY."
  },
  fld_proto_keyes: {
    id: "fld_proto_keyes", name: "Proto-Gravemind", faction: "Flood", cardType: "Monster", subType: "Flood / Boss",
    level: 6, atk: 2200, def: 1800, tags: ["Flood", "Boss"], hiveMindCollapse: true, specialSummonOnly: true,
    url: "https://halo.wiki.gallery/images/b/b7/HCEV_Keyes_ProtoGravemind_8.png",
    desc: "Cannot be Normal Summoned. Special Summon from hand by Tributing 1 Flood and banishing 2 Flood from your GY. HIVE-MIND COLLAPSE: If this leaves the field, destroy all your Infection Form Tokens and take 800 damage."
  },
  fld_gravemind: {
    id: "fld_gravemind", name: "The Gravemind", faction: "Flood", cardType: "Monster", subType: "Flood / Boss",
    level: 10, atk: 3500, def: 3500, tags: ["Flood", "Boss"], hiveMindCollapse: true,
    untargetableByEffects: true, trapImmune: true, apexException: true,
    url: "https://halo.wiki.gallery/images/6/6f/H2A_Gravemind_Render.jpg",
    desc: "2 Tributes (or via Monument). Untargetable by card effects; Trap-immune; can be destroyed by battle. 1/TURN: Banish 1 card from your GY; Special Summon 1 Lv ≤ 6 Flood from your GY (banished when it leaves). HIVE-MIND COLLAPSE on leave.",
    quote: "\"I am a monument to all your sins.\""
  },
  fld_juggernaut: {
    id: "fld_juggernaut", name: "Flood Juggernaut", faction: "Flood", cardType: "Monster", subType: "Flood / Boss",
    level: 8, atk: 2700, def: 2200, tags: ["Flood", "Boss"], piercing: true,
    url: "https://halo.wiki.gallery/images/f/f9/Flood_Juggernaut_High_Charity.jpg",
    desc: "2 Tributes. Halo 2 Juggernaut. Inflicts PIERCING battle damage."
  },
  fld_rocket: {
    id: "fld_rocket", name: "Rocket Flood", faction: "Flood", cardType: "Monster", subType: "Flood / Flip",
    level: 4, atk: 1700, def: 1300, tags: ["Flood", "Flip"],
    url: "https://halo.wiki.gallery/images/1/1b/H3_FloodCombatForm_Trio.jpg",
    desc: "FLIP: Destroy the opponent's face-up monster with the highest ATK (non-targeting), then destroy this card and both players take 400 damage."
  },
  fld_brute_combat: {
    id: "fld_brute_combat", name: "Flood Combat Form — Brute", faction: "Flood", cardType: "Monster", subType: "Flood / Combat",
    level: 5, atk: 2200, def: 1500, tags: ["Flood", "Combat", "Brute"], piercing: true,
    url: "https://halo.wiki.gallery/images/f/f9/Flood_Juggernaut_High_Charity.jpg",
    desc: "1 Tribute OR free Special Summon from hand if you control a Flood and opponent controls a Lv ≥ 5 monster. PIERCING. If it destroys by battle: mill 1 Flood from your Deck."
  },
  fld_library: {
    id: "fld_library", name: "The Library", faction: "Flood", cardType: "Spell", subType: "Field",
    tags: ["Flood"],
    url: "https://halo.wiki.gallery/images/f/f8/H1_Library_assault.jpg",
    desc: "FIELD: Flood monsters gain +300 ATK. 1/TURN: If you control 0 Infection Form Tokens, pay 500 LP; Special Summon 1 Infection Form Token in Defense Position."
  },
  fld_monument: {
    id: "fld_monument", name: "A Monument to All Your Sins", faction: "Flood", cardType: "Spell", subType: "Normal",
    tags: ["Flood"],
    url: "https://halo.wiki.gallery/images/4/49/HTMCC-H2A_AMonumentToAllYourSins.png",
    desc: "Tribute 1 Proto-Gravemind OR 2 Flood monsters; Special Summon The Gravemind from your Hand, Deck, or GY."
  },
  fld_floodgate: {
    id: "fld_floodgate", name: "Floodgate — Live Infection", faction: "Flood", cardType: "Spell", subType: "Normal",
    tags: ["Flood"],
    url: "https://halo.wiki.gallery/images/8/86/Anniversary%2C_flood_outbreak.jpg",
    desc: "Mill the top 2 cards of your Deck, then add 1 Lv ≤ 4 Flood monster from your Deck or GY to your hand."
  },
  fld_dispersal: {
    id: "fld_dispersal", name: "Flood Dispersal Pod", faction: "Flood", cardType: "Spell", subType: "Normal",
    tags: ["Flood"],
    url: "https://halo.wiki.gallery/images/2/22/H3_Flood_dispersal_pod_opening.jpg",
    desc: "Send 1 Lv ≤ 4 Flood from Deck to GY, then Special Summon 1 Lv ≤ 4 Flood from hand or GY. It cannot be Tributed this turn."
  },
  fld_infestation: {
    id: "fld_infestation", name: "Infestation", faction: "Flood", cardType: "Spell", subType: "Normal",
    tags: ["Flood"],
    url: "https://halo.wiki.gallery/images/8/86/Anniversary%2C_flood_outbreak.jpg",
    desc: "Take control of 1 monster in either GY that was destroyed this turn; Special Summon it to your field. It is treated as Flood and is banished when it leaves the field."
  },
  fld_spore: {
    id: "fld_spore", name: "Spore Burst", faction: "Flood", cardType: "Spell", subType: "Normal",
    tags: ["Flood"],
    url: "https://halo.wiki.gallery/images/c/cf/H3_Voi_Infested.jpg",
    desc: "Destroy 1 face-up opponent monster with ATK ≤ 1800, OR destroy 1 face-up Continuous Spell your opponent controls (prefer Halo Array). Then Special Summon 1 Infection Form Token if able."
  },
  fld_infested_hc: {
    id: "fld_infested_hc", name: "Infested High Charity", faction: "Flood", cardType: "Spell", subType: "Field",
    tags: ["Flood"],
    url: "https://halo.wiki.gallery/images/8/82/High_Charity_Infested.jpg",
    desc: "FIELD: Flood monsters gain +200 ATK. Non-Flood monsters lose 200 ATK."
  },
  fld_spore_ambush: {
    id: "fld_spore_ambush", name: "Spore Cloud Ambush", faction: "Flood", cardType: "Trap", subType: "Normal",
    tags: ["Flood"],
    url: "https://halo.wiki.gallery/images/4/4c/Halo_Wars_Flood.jpg",
    desc: "Special Summon 1 Lv ≤ 4 Flood from your GY in Attack Position. It is banished when it leaves the field."
  },
  fld_jenkins: {
    id: "fld_jenkins", name: "Jenkins' Helmet Cam", faction: "Flood", cardType: "Trap", subType: "Normal",
    tags: ["Flood"],
    url: "https://halo.wiki.gallery/images/b/bd/H2_Human_Flood_Combat_Form.png",
    desc: "When opponent adds a card from Deck to hand outside Draw Phase, or Sets a card: peek their hand; Special Summon 2 Infection Form Tokens in Defense Position."
  },

  sen_token: {
    id: "sen_token", name: "Sentinel Token", faction: "Sentinel", cardType: "Monster", subType: "Forerunner / Token",
    level: 3, atk: 1000, def: 1000, tags: ["Sentinel", "Forerunner", "Token"], isToken: true,
    url: "https://halo.wiki.gallery/images/2/2b/HCEA_Sentinel.png",
    desc: "Token. Deployed by Installation 00 — The Ark. Chump blocker / shield wall."
  },
  sen_spark: {
    id: "sen_spark", name: "343 Guilty Spark", faction: "Sentinel", cardType: "Monster", subType: "Forerunner / Monitor",
    level: 4, atk: 1200, def: 1900, tags: ["Sentinel", "Forerunner", "Monitor"],
    url: "https://halo.wiki.gallery/images/7/71/GuiltySparkAnniversary.png",
    desc: "1/TURN Ignition: Add Halo Array — Firing Sequence or The Activation Index from Deck to hand, OR advance your active Array +1. \"Protocol dictates action!\"",
    quote: "\"Protocol dictates action.\""
  },
  sen_aggressor: {
    id: "sen_aggressor", name: "Aggressor Sentinel", faction: "Sentinel", cardType: "Monster", subType: "Forerunner / Sentinel",
    level: 4, atk: 1650, def: 1700, tags: ["Sentinel", "Forerunner"], banishesFloodByBattle: true, vsFloodBonus: true,
    url: "https://halo.wiki.gallery/images/2/2b/HCEA_Sentinel.png",
    desc: "Any Flood monster this card destroys by battle is banished. Gains +400 ATK when attacking Flood."
  },
  sen_enforcer: {
    id: "sen_enforcer", name: "Sentinel Enforcer", faction: "Sentinel", cardType: "Monster", subType: "Forerunner / Heavy",
    level: 6, atk: 2300, def: 2400, tags: ["Sentinel", "Forerunner"], enforcerShield: true, spellDestructionImmune: true,
    url: "https://halo.wiki.gallery/images/8/83/HMCC-H2A-Enforcer-Render.jpg",
    desc: "1 Tribute. +400 DEF while you control a Field Spell. Cannot be destroyed by Spell effects. Frontal shield: once per Duel, the first battle destruction is negated."
  },
  sen_constructor: {
    id: "sen_constructor", name: "Constructor Sentinel", faction: "Sentinel", cardType: "Monster", subType: "Forerunner / Support",
    level: 2, atk: 600, def: 1600, tags: ["Sentinel", "Forerunner"], healAlly: true,
    url: "https://halo.wiki.gallery/images/b/bf/H3-SentinelConstructor.png",
    desc: "1/TURN Ignition: Target 1 other face-up Sentinel; it gains +500 DEF until End Phase, and you gain 400 LP."
  },
  sen_protector: {
    id: "sen_protector", name: "Protector Sentinel", faction: "Sentinel", cardType: "Monster", subType: "Forerunner / Effect",
    level: 4, atk: 1400, def: 1800, tags: ["Sentinel", "Forerunner"],
    url: "https://halo.wiki.gallery/images/f/f8/Blitz_Protector.png",
    desc: "1/TURN: the first time another Sentinel you control would be destroyed by battle, it is not. Gains +300 DEF while you control Spark."
  },
  sen_major: {
    id: "sen_major", name: "Sentinel Major", faction: "Sentinel", cardType: "Monster", subType: "Forerunner / Effect",
    level: 5, atk: 1800, def: 2100, tags: ["Sentinel", "Forerunner"], vsFloodBonus: true,
    url: "https://halo.wiki.gallery/images/2/28/H2-SentinelAggressor-Gold.png",
    desc: "1 Tribute. +500 DEF vs Flood. Gains +400 ATK when attacking Flood."
  },
  sen_watcher: {
    id: "sen_watcher", name: "Watcher Sentinel", faction: "Sentinel", cardType: "Monster", subType: "Forerunner / Effect",
    level: 3, atk: 1000, def: 1600, tags: ["Sentinel", "Forerunner"],
    url: "https://halo.wiki.gallery/images/f/ff/H4_Watcher_3D.jpg",
    desc: "While face-up, opponent's first Trap each turn resolves with effects negated (1/TURN)."
  },
  sen_super: {
    id: "sen_super", name: "Super Sentinel", faction: "Sentinel", cardType: "Monster", subType: "Forerunner / Effect",
    level: 6, atk: 2000, def: 2300, tags: ["Sentinel", "Forerunner"], vsFloodBonus: true,
    url: "https://halo.wiki.gallery/images/c/c1/HW_SuperSentinelCloseup.png",
    desc: "1 Tribute. Heavy chassis. +500 DEF. +400 ATK vs Flood."
  },
  sen_array: {
    id: "sen_array", name: "Halo Array — Firing Sequence", faction: "Sentinel", cardType: "Spell", subType: "Continuous",
    tags: ["Sentinel", "Forerunner", "Array"],
    url: "https://halo.wiki.gallery/images/c/ce/HTMCC-HCEA-Campaign-Ring.png",
    desc: "CONTINUOUS: Place 1 Array Counter during each player's Standby Phase while face-up. At 20 counters, you win the Duel immediately (Installation cannot fire before turn 7)."
  },
  sen_ark: {
    id: "sen_ark", name: "Installation 00 — The Ark", faction: "Sentinel", cardType: "Spell", subType: "Field",
    tags: ["Sentinel", "Forerunner"],
    url: "https://halo.wiki.gallery/images/c/ce/HTMCC-HCEA-Campaign-Ring.png",
    desc: "FIELD: Forerunner/Sentinel monsters gain +400 DEF. 1/TURN: Add 1 Halo Array — Firing Sequence (if you control none), 343 Guilty Spark, The Activation Index, or Aggressor Sentinel from Deck to hand OR Special Summon 1 Sentinel Token."
  },
  sen_index: {
    id: "sen_index", name: "The Activation Index", faction: "Sentinel", cardType: "Spell", subType: "Normal",
    tags: ["Sentinel", "Forerunner", "Array"], banishesOnResolve: true,
    url: "https://halo.wiki.gallery/images/7/73/Miranda_and_the_Index.png",
    desc: "While you control Halo Array — Firing Sequence: advance YOUR Array +4, draw 1. Banish this card on resolution (anti-recursion)."
  },
  sen_quarantine: {
    id: "sen_quarantine", name: "Quarantine Zone", faction: "Sentinel", cardType: "Spell", subType: "Continuous",
    tags: ["Sentinel", "Forerunner"],
    url: "https://halo.wiki.gallery/images/a/a1/HTMCC-H2A_Quarantine_Zone.jpg",
    desc: "CONTINUOUS: Each player can Special Summon from GY at most once per turn. 1/TURN: the first monster destroyed by battle is banished instead."
  },
  sen_maw: {
    id: "sen_maw", name: "The Maw", faction: "Sentinel", cardType: "Spell", subType: "Quick-Play",
    tags: ["Sentinel", "Forerunner", "Array"], banishesOnResolve: true,
    url: "https://halo.wiki.gallery/images/7/74/H2A-In_Amber_Clad_Quarantine_Zone.png",
    desc: "Quick-Play: Advance YOUR Array +1 OR destroy 1 face-up opponent monster. Banish on resolution. (Delay mode: +2 Delay Counters on opponent's Array if any.) [A/B: was +2]"
  },
  sen_delta: {
    id: "sen_delta", name: "Delta Halo", faction: "Sentinel", cardType: "Spell", subType: "Normal",
    tags: ["Sentinel", "Forerunner"],
    url: "https://halo.wiki.gallery/images/7/74/H2A-In_Amber_Clad_Quarantine_Zone.png",
    desc: "Draw 2 cards, then discard 1."
  },
  sen_beam: {
    id: "sen_beam", name: "Sentinel Beam", faction: "Sentinel", cardType: "Spell", subType: "Equip",
    tags: ["Sentinel", "Forerunner", "Equip", "Weapon"],
    url: "https://halo.wiki.gallery/images/a/ae/HINF_Aggressor_Beam.png",
    desc: "WEAPON EQUIP: +300 ATK / +400 DEF. Extra +600 ATK vs Flood during damage calculation."
  },
  sen_lure: {
    id: "sen_lure", name: "Containment Lure", faction: "Sentinel", cardType: "Spell", subType: "Equip",
    tags: ["Sentinel", "Forerunner", "Equip"], tauntEquip: true,
    url: "https://halo.wiki.gallery/images/8/83/HMCC-H2A-Enforcer-Render.jpg",
    desc: "EQUIP to a Sentinel: opponent's monsters must attack the equipped monster if able (Ring of Magnetism). Equipped monster gains +300 DEF."
  },
  sen_monitor_ward: {
    id: "sen_monitor_ward", name: "Monitor Safeguard", faction: "Sentinel", cardType: "Spell", subType: "Quick-Play",
    tags: ["Sentinel", "Forerunner"],
    url: "https://halo.wiki.gallery/images/7/71/GuiltySparkAnniversary.png",
    desc: "Quick-Play: Target 343 Guilty Spark you control; until End Phase it cannot be targeted or destroyed by card effects."
  },
  sen_containment: {
    id: "sen_containment", name: "Containment Protocol", faction: "Sentinel", cardType: "Spell", subType: "Normal",
    tags: ["Sentinel", "Forerunner"],
    url: "https://halo.wiki.gallery/images/a/aa/ConservationCEA.jpg",
    desc: "Destroy 1 face-up Flood monster, or destroy 1 face-up monster with ATK ≤ 1900."
  },
  sen_protocol: {
    id: "sen_protocol", name: "Protocol Dictates Action", faction: "Sentinel", cardType: "Trap", subType: "Counter",
    tags: ["Sentinel", "Forerunner"],
    url: "https://halo.wiki.gallery/images/7/73/H2A_SpecOpsVsSentinel.png",
    desc: "COUNTER: When opponent Normal/Special Summons: negate and destroy if Flood OR Lv ≥ 6. If you control Spark, also advance your Array +1."
  },
  sen_valhalla: {
    id: "sen_valhalla", name: "Valhalla — Orbital Defense", faction: "Sentinel", cardType: "Trap", subType: "Normal",
    tags: ["Sentinel", "Forerunner"],
    url: "https://halo.wiki.gallery/images/a/a6/H2_-_Quarantine_Zone_door_1.png",
    desc: "When an opponent's monster declares an attack: negate the attack and end the Battle Phase."
  },
  sen_sandtrap: {
    id: "sen_sandtrap", name: "Sandtrap — Elephant Siege", faction: "Sentinel", cardType: "Trap", subType: "Normal",
    tags: ["Sentinel", "Forerunner"],
    url: "https://halo.wiki.gallery/images/8/82/H3_Elephant_Battle.jpg",
    desc: "When an opponent's monster declares an attack: destroy the attacking monster."
  },
  sen_guardian: {
    id: "sen_guardian", name: "Guardian — Forest Ambush", faction: "Sentinel", cardType: "Trap", subType: "Normal",
    tags: ["Sentinel", "Forerunner"],
    url: "https://halo.wiki.gallery/images/d/d5/Origins_H3_Sentinels.png",
    desc: "When an opponent's monster declares an attack: that monster loses half its ATK (non-targeting), then draw 1."
  },

  // Draft/legacy Flood & Sentinel cards retained for pack flexibility
  fld_swarmer: {
    id: "fld_swarmer", name: "Flood Swarmer Pod", faction: "Flood", cardType: "Monster", subType: "Flood / Infection",
    level: 2, atk: 900, def: 500, tags: ["Flood", "Infection"],
    url: "https://halo.wiki.gallery/images/d/dd/HW_FloodSwarm_Render.jpg",
    desc: "Immature Flood pod. If destroyed by battle: Special Summon 1 Infection Form Token if able."
  },
  fld_captive: {
    id: "fld_captive", name: "Flood Captive Host", faction: "Flood", cardType: "Monster", subType: "Flood / Combat",
    level: 3, atk: 1400, def: 1000, tags: ["Flood", "Combat"],
    url: "https://halo.wiki.gallery/images/b/bd/H2_Human_Flood_Combat_Form.png",
    desc: "Partially infected host. Gains +300 ATK while you control a Carrier Form."
  },
  fld_biomass: {
    id: "fld_biomass", name: "Flood Biomass", faction: "Flood", cardType: "Spell", subType: "Continuous",
    tags: ["Flood"],
    url: "https://halo.wiki.gallery/images/8/86/Anniversary%2C_flood_outbreak.jpg",
    desc: "Continuous: Face-up Flood monsters you control gain +200 ATK. Ignition (Once per Duel): destroy 1 face-up Continuous Spell your opponent controls (biomass shorts Array lattices / Continuous stalls)."
  },
  fld_bloom: {
    id: "fld_bloom", name: "Outbreak Bloom", faction: "Flood", cardType: "Trap", subType: "Normal",
    tags: ["Flood"],
    url: "https://halo.wiki.gallery/images/4/4c/Halo_Wars_Flood.jpg",
    desc: "When a Flood monster you control is destroyed: Special Summon 1 Infection Form Token and draw 1."
  },
  sen_assembler: {
    id: "sen_assembler", name: "Assembler Code", faction: "Sentinel", cardType: "Spell", subType: "Normal",
    tags: ["Sentinel", "Forerunner"],
    url: "https://halo.wiki.gallery/images/d/d5/Origins_H3_Sentinels.png",
    desc: "Special Summon 1 Lv≤4 Sentinel from your Deck in Defense Position, then shuffle."
  },
  sen_pulse: {
    id: "sen_pulse", name: "Suppression Pulse", faction: "Sentinel", cardType: "Spell", subType: "Normal",
    tags: ["Sentinel", "Forerunner"],
    url: "https://halo.wiki.gallery/images/4/45/H2A_FirinMahLazer.png",
    desc: "All face-up Flood monsters lose 500 ATK until End Phase. Draw 1 card."
  },
  sen_lockdown: {
    id: "sen_lockdown", name: "Facility Lockdown", faction: "Sentinel", cardType: "Trap", subType: "Normal",
    tags: ["Sentinel", "Forerunner"],
    url: "https://halo.wiki.gallery/images/a/a6/H2_-_Quarantine_Zone_door_1.png",
    desc: "When an opponent's monster declares an attack: negate the attack. If it is Flood, destroy it."
  },

  unsc_rifleman: {
    id: "unsc_rifleman", name: "Marine Rifleman", faction: "UNSC", cardType: "Monster", subType: "UNSC / Human",
    level: 2, atk: 1200, def: 1000, tags: ["UNSC", "Human", "Marine"],
    url: "https://halo.wiki.gallery/images/9/97/HW2_Blitz_Marines.png",
    desc: "Standard UNSC Marine infantry."
  },
  unsc_army: {
    id: "unsc_army", name: "Army Trooper", faction: "UNSC", cardType: "Monster", subType: "UNSC / Human",
    level: 2, atk: 1100, def: 1100, tags: ["UNSC", "Human"],
    url: "https://halo.wiki.gallery/images/1/10/UNSC_Army_Trooper.jpg",
    desc: "UNSC Army line trooper \u2014 steady under fire."
  },
  unsc_mongoose: {
    id: "unsc_mongoose", name: "Mongoose Scout", faction: "UNSC", cardType: "Monster", subType: "UNSC / Scout",
    level: 3, atk: 1300, def: 700, tags: ["UNSC", "Human", "Vehicle"],
    url: "https://halo.wiki.gallery/images/9/9e/H3ODST-Rookie%26Mongoose.png",
    desc: "Fast recon buggy crew. Can attack directly if the opponent controls no Vehicles."
  },
  unsc_hornet: {
    id: "unsc_hornet", name: "Hornet Pilot", faction: "UNSC", cardType: "Monster", subType: "UNSC / Pilot",
    level: 3, atk: 1500, def: 1000, tags: ["UNSC", "Human"],
    url: "https://halo.wiki.gallery/images/f/fe/HW2_Blitz_Hornet.png",
    desc: "AV-14 Hornet pilot. Gains +300 ATK if you control a Vehicle Equip."
  },
  unsc_hood: {
    id: "unsc_hood", name: "Lord Terrence Hood", faction: "UNSC", cardType: "Monster", subType: "UNSC / Commander",
    level: 6, atk: 2200, def: 2000, tags: ["UNSC", "Human"],
    url: "https://halo.wiki.gallery/images/d/dd/Hood.jpg",
    desc: "1 Tribute. Fleet Admiral. All other face-up UNSC monsters gain +200 ATK. Below Master Chief in raw power."
  },
  unsc_halsey: {
    id: "unsc_halsey", name: "Dr. Catherine Halsey", faction: "UNSC", cardType: "Monster", subType: "UNSC / Support",
    level: 4, atk: 1400, def: 1800, tags: ["UNSC", "Human"],
    url: "https://halo.wiki.gallery/images/4/42/Halsey_ID_badge.png",
    desc: "1/TURN Ignition: Reveal top 2 of Deck; add 1 Spartan or Spell, place the rest on bottom."
  },
  unsc_fred: {
    id: "unsc_fred", name: "Fred-104", faction: "UNSC", cardType: "Monster", subType: "Spartan / Effect",
    level: 6, atk: 2400, def: 2050, tags: ["UNSC", "Spartan", "BlueTeam"], dualWield: true, vsFloodBonus: true,
    url: "https://halo.wiki.gallery/images/7/74/Fred-104_ThePackage.jpg",
    desc: "1 Tribute. Blue Team leader under Chief. DUAL-WIELD. +400 ATK when attacking Flood. Must remain below Master Chief (2800/2400)."
  },
  unsc_kelly: {
    id: "unsc_kelly", name: "Kelly-087", faction: "UNSC", cardType: "Monster", subType: "Spartan / Effect",
    level: 6, atk: 2350, def: 1750, tags: ["UNSC", "Spartan", "BlueTeam"], dualWield: true, vsFloodBonus: true,
    url: "https://halo.wiki.gallery/images/0/00/Kelly-087_ThePackage.jpg",
    desc: "1 Tribute. Fastest Spartan. DUAL-WIELD. Can attack twice if she destroys a monster by battle (once per turn). +400 ATK when attacking Flood. Below Master Chief."
  },
  unsc_linda: {
    id: "unsc_linda", name: "Linda-058", faction: "UNSC", cardType: "Monster", subType: "Spartan / Effect",
    level: 6, atk: 2300, def: 1900, tags: ["UNSC", "Spartan", "BlueTeam"], dualWield: true, piercing: true, vsFloodBonus: true,
    url: "https://halo.wiki.gallery/images/8/86/H5G-Linda%26ARC920.png",
    desc: "1 Tribute. Blue Team sniper. DUAL-WIELD + PIERCING. +400 ATK when attacking Flood. Below Master Chief."
  },
  unsc_br55: {
    id: "unsc_br55", name: "BR55 Battle Rifle", faction: "UNSC", cardType: "Spell", subType: "Equip",
    tags: ["UNSC", "Equip", "Weapon"],
    url: "https://halo.wiki.gallery/images/c/cf/H2A_BR55_Mag.jpg",
    desc: "WEAPON EQUIP: +400 ATK. If equipped to a Spartan, gains an extra +200 ATK."
  },
  unsc_m6d: {
    id: "unsc_m6d", name: "M6D Magnum", faction: "UNSC", cardType: "Spell", subType: "Equip",
    tags: ["UNSC", "Equip", "Weapon"],
    url: "https://halo.wiki.gallery/images/8/89/M6d_wip.jpg",
    desc: "WEAPON EQUIP: +300 ATK. When this card is sent to GY from the field: draw 1 card."
  },
  unsc_m90: {
    id: "unsc_m90", name: "M90 Shotgun", faction: "UNSC", cardType: "Spell", subType: "Equip",
    tags: ["UNSC", "Equip", "Weapon"], vsFloodBonus: true,
    url: "https://halo.wiki.gallery/images/9/9f/M90_Shotgun.png",
    desc: "WEAPON EQUIP: +350 ATK. vs Flood: +700 ATK during damage calculation (lore weakness)."
  },
  unsc_spartan_laser: {
    id: "unsc_spartan_laser", name: "Spartan Laser", faction: "UNSC", cardType: "Spell", subType: "Equip",
    tags: ["UNSC", "Equip", "Weapon"], piercing: true, minEquipLevel: 4,
    url: "https://halo.wiki.gallery/images/3/3a/Halo_Reach_-_Model_8_SP_Laser.png",
    desc: "WEAPON EQUIP (Lv4+): +900 ATK and PIERCING. When this card is equipped: you may destroy 1 face-up Continuous Spell your opponent controls (Sentinel-hunting charge vs Array hardlight)."
  },
  unsc_falcon: {
    id: "unsc_falcon", name: "UH-144 Falcon", faction: "UNSC", cardType: "Spell", subType: "Equip",
    tags: ["UNSC", "Equip", "Vehicle"], minEquipLevel: 3,
    url: "https://halo.wiki.gallery/images/7/7c/HR_UH-144Falcon_Concept_2.jpg",
    desc: "VEHICLE EQUIP: +500 ATK. BAIL OUT: Absorbs destruction so the driver survives."
  },
  unsc_elephant: {
    id: "unsc_elephant", name: "M313 Elephant", faction: "UNSC", cardType: "Spell", subType: "Equip",
    tags: ["UNSC", "Equip", "Vehicle"], minEquipLevel: 4,
    url: "https://halo.wiki.gallery/images/8/82/H3_Elephant_Battle.jpg",
    desc: "VEHICLE EQUIP: +600 ATK / +500 DEF. BAIL OUT. Once per turn while equipped: Special Summon 1 Lv\u22644 UNSC Human from hand."
  },
  cov_grunt_heavy: {
    id: "cov_grunt_heavy", name: "Grunt Heavy", faction: "Covenant", cardType: "Monster", subType: "Covenant / Grunt",
    level: 3, atk: 1400, def: 900, tags: ["Covenant", "Grunt"],
    url: "https://halo.wiki.gallery/images/0/07/GruntHeavyCutout.png",
    desc: "Heavy weapons Unggoy. Gains +300 ATK if you control another Grunt."
  },
  cov_skirmisher: {
    id: "cov_skirmisher", name: "Jackal Skirmisher", faction: "Covenant", cardType: "Monster", subType: "Covenant / Jackal",
    level: 3, atk: 1500, def: 800, tags: ["Covenant", "Jackal"], scavenger: true,
    url: "https://halo.wiki.gallery/images/d/d1/SkirmisherAssassination.jpg",
    desc: "T'vaoan skirmisher. SCAVENGER. Can attack directly if opponent controls only Defense Position monsters."
  },
  cov_drone_leader: {
    id: "cov_drone_leader", name: "Yanme'e Drone Leader", faction: "Covenant", cardType: "Monster", subType: "Covenant / Drone",
    level: 4, atk: 1600, def: 1200, tags: ["Covenant", "Drone"],
    url: "https://halo.wiki.gallery/images/d/d9/HR_Yanme%27eMajor_Render.png",
    desc: "Drone Major. Other Drone monsters you control gain +300 ATK."
  },
  cov_engineer: {
    id: "cov_engineer", name: "Engineer (Huragok)", faction: "Covenant", cardType: "Monster", subType: "Covenant / Support",
    level: 3, atk: 500, def: 1800, tags: ["Covenant", "Engineer"],
    url: "https://halo.wiki.gallery/images/9/9f/HW_Engineer_Render.jpg",
    desc: "Support unit. All other face-up monsters you control gain +300 DEF. 1/TURN Ignition: gain 500 LP."
  },
  cov_regret: {
    id: "cov_regret", name: "Prophet of Regret", faction: "Covenant", cardType: "Monster", subType: "Covenant / Prophet",
    level: 7, atk: 2400, def: 2000, tags: ["Covenant", "Prophet", "Boss"],
    url: "https://halo.wiki.gallery/images/6/67/X_prophet_regret_holo.jpg",
    desc: "1 Tribute. Hierarch. Once per turn (Ignition): Special Summon 1 Honor Guard or Elite from your hand in Defense Position."
  },
  cov_mercy: {
    id: "cov_mercy", name: "Prophet of Mercy", faction: "Covenant", cardType: "Monster", subType: "Covenant / Prophet",
    level: 6, atk: 2100, def: 2200, tags: ["Covenant", "Prophet", "Boss"],
    url: "https://halo.wiki.gallery/images/9/93/X_prophet_mercy.jpg",
    desc: "1 Tribute. Hierarch. Face-up Covenant monsters cannot be destroyed by the first card effect each turn (1/TURN global)."
  },
  cov_elite_ranger: {
    id: "cov_elite_ranger", name: "Elite Ranger", faction: "Covenant", cardType: "Monster", subType: "Covenant / Elite",
    level: 4, atk: 1650, def: 1300, tags: ["Covenant", "Elite"], dualWield: true, vsFloodBonus: true, rangerEvade: true,
    url: "https://halo.wiki.gallery/images/8/84/H2A-SangheiliRanger.jpg",
    desc: "Aerial Sangheili Ranger (Lv4). EVASION (1/TURN): When this card is targeted for an attack, you can negate the attack (jetpack dodge). DUAL-WIELD (up to 2 Weapons + 1 Vehicle). +400 ATK when attacking Flood. Ignition: destroy 1 face-up Continuous Spell (prefer Array)."
  },
  cov_elite_ultra: {
    id: "cov_elite_ultra", name: "Elite Ultra", faction: "Covenant", cardType: "Monster", subType: "Covenant / Elite",
    level: 5, atk: 2275, def: 1800, tags: ["Covenant", "Elite"], dualWield: true, vsFloodBonus: true, rankUp: { tag: "Elite" },
    url: "https://halo.wiki.gallery/images/7/73/H2A_Sangheili_Ultra_2.png",
    desc: "1 Tribute. Between Spec Ops and Zealot on the Elite ladder (Blue < Red < Spec Ops < Ultra < Zealot < Honor Guard). DUAL-WIELD. +400 ATK when attacking Flood. RANK UP (1/TURN): When this card destroys an opponent's monster by battle, you can Tribute it to Special Summon 1 Lv ≤ 6 Elite monster from your Deck with higher ATK (it cannot attack this turn)."
  },
  cov_jump_brute: {
    id: "cov_jump_brute", name: "Jump Pack Brute", faction: "Covenant", cardType: "Monster", subType: "Covenant / Brute",
    level: 5, atk: 2000, def: 1100, tags: ["Covenant", "Brute"], piercing: true,
    url: "https://halo.wiki.gallery/images/0/07/HW2_Blitz_Jump_Pack_Brute.png",
    desc: "1 Tribute. Can attack directly once per turn if opponent controls a Spell/Trap."
  },
  cov_brute_stalker: {
    id: "cov_brute_stalker", name: "Brute Stalker", faction: "Covenant", cardType: "Monster", subType: "Covenant / Brute",
    level: 4, atk: 1750, def: 1000, tags: ["Covenant", "Brute"], activeCamo: true,
    url: "https://halo.wiki.gallery/images/2/28/BruteStalkerActionFigure.jpg",
    desc: "ACTIVE CAMO: Once per turn, the first opponent Spell/Trap that would target this card is negated and destroyed."
  },
  cov_plasma_rifle: {
    id: "cov_plasma_rifle", name: "Plasma Rifle", faction: "Covenant", cardType: "Spell", subType: "Equip",
    tags: ["Covenant", "Equip", "Weapon"], vsFloodBonus: true,
    url: "https://halo.wiki.gallery/images/9/91/HCEA_Plasma_Rifle.png",
    desc: "WEAPON EQUIP: +350 ATK. Extra +500 ATK when battling Flood (cauterizing plasma)."
  },
  cov_fuel_rod: {
    id: "cov_fuel_rod", name: "Fuel Rod Gun", faction: "Covenant", cardType: "Spell", subType: "Equip",
    tags: ["Covenant", "Equip", "Weapon"], piercing: true,
    url: "https://halo.wiki.gallery/images/8/82/H3_Orange_Elite_with_fuel_rod_gun.png",
    desc: "WEAPON EQUIP: +700 ATK and PIERCING."
  },
  cov_brute_shot: {
    id: "cov_brute_shot", name: "Brute Shot", faction: "Covenant", cardType: "Spell", subType: "Equip",
    tags: ["Covenant", "Equip", "Weapon"],
    url: "https://halo.wiki.gallery/images/3/3d/H2_T25GL_BruteShot.png",
    desc: "WEAPON EQUIP: +500 ATK. If equipped to a Brute, gains +200 ATK."
  },
  cov_beam_rifle: {
    id: "cov_beam_rifle", name: "Beam Rifle", faction: "Covenant", cardType: "Spell", subType: "Equip",
    tags: ["Covenant", "Equip", "Weapon"],
    url: "https://halo.wiki.gallery/images/a/a4/HW_BeamRifle_Render.jpg",
    desc: "WEAPON EQUIP: +450 ATK. +600 ATK if battling a Lv5+ monster."
  },
  cov_spiker: {
    id: "cov_spiker", name: "Spiker", faction: "Covenant", cardType: "Spell", subType: "Equip",
    tags: ["Covenant", "Equip", "Weapon"],
    url: "https://halo.wiki.gallery/images/a/ab/Lydus_Spiker.png",
    desc: "WEAPON EQUIP: +300 ATK. When this equipped monster destroys by battle: deal 200 burn."
  },
  cov_spectre: {
    id: "cov_spectre", name: "Type-46 Spectre", faction: "Covenant", cardType: "Spell", subType: "Equip",
    tags: ["Covenant", "Equip", "Vehicle"],
    url: "https://halo.wiki.gallery/images/d/d7/H2A_Spectre.png",
    desc: "VEHICLE EQUIP: +450 ATK. BAIL OUT."
  },
  cov_shade: {
    id: "cov_shade", name: "Shade Turret", faction: "Covenant", cardType: "Spell", subType: "Equip",
    tags: ["Covenant", "Equip", "Vehicle"],
    url: "https://halo.wiki.gallery/images/4/4a/Shade_turret_3.jpg",
    desc: "VEHICLE EQUIP: +200 ATK / +700 DEF. BAIL OUT. Equipped monster cannot attack if changed to Defense by this card's arrival (stays ATK unless you choose)."
  },
  cov_delta_halo: {
    id: "cov_delta_halo", name: "Delta Halo", faction: "Covenant", cardType: "Spell", subType: "Field",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/7/74/H2A-In_Amber_Clad_Quarantine_Zone.png",
    desc: "FIELD: Covenant monsters gain +300 ATK. Flood monsters lose 300 ATK (Quarantine Zone pressure)."
  },
  cov_sanghelios: {
    id: "cov_sanghelios", name: "Sanghelios", faction: "Covenant", cardType: "Spell", subType: "Field",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/d/d8/H5G_Sanghelios_Concept_1.jpg",
    desc: "FIELD: Elite monsters gain +300 ATK/DEF."
  },

  // --- PASS 2B2: RED VS BLUE BOOSTER (Neutral; UNSC/Cov/Flood only) ---
  neu_rvb_puma: {
    id: "neu_rvb_puma", name: "Looks More Like a Puma", faction: "Neutral", cardType: "Spell", subType: "Normal",
    tags: ["Neutral", "RvB"],
    url: "https://halo.wiki.gallery/images/5/5b/HW2_Blitz_Warthog.png",
    desc: "Add 1 Warthog or other VEHICLE EQUIP from your Deck or GY to your hand; you may immediately equip it to 1 face-up monster you control. That monster gains +300 ATK until the End Phase.",
    quote: "\"I think it looks more like a puma.\""
  },
  neu_rvb_worst_throw: {
    id: "neu_rvb_worst_throw", name: "Worst Throw Ever. Of All Time.", faction: "Neutral", cardType: "Spell", subType: "Normal",
    tags: ["Neutral", "RvB"],
    url: "https://halo.wiki.gallery/images/c/c4/H3_Medal_Splatter_Spree.png",
    desc: "Target 1 Set card on the field; destroy it. If it was a Trap, it cannot be activated in response. You take 300 damage.",
    quote: "\"That was the worst throw ever. Of all time.\""
  },
  neu_rvb_church_rifle: {
    id: "neu_rvb_church_rifle", name: "Church's Sniper Rifle", faction: "Neutral", cardType: "Spell", subType: "Equip",
    tags: ["Neutral", "RvB", "Equip", "Weapon", "Curse"],
    curseEquip: true, equipToOpponent: true,
    url: "https://halo.wiki.gallery/images/5/53/SRS99D_Sniper_Rifle.png",
    desc: "CURSE EQUIP: Equip only to an opponent's face-up monster. It cannot declare attacks. During each of its controller's Standby Phases, they may pay 500 LP to destroy this card."
  },
  neu_rvb_church: {
    id: "neu_rvb_church", name: "Church – Alpha Ghost", faction: "Neutral", cardType: "Spell", subType: "Normal",
    tags: ["Neutral", "RvB", "Blue"],
    url: "https://halo.wiki.gallery/images/9/9d/HW2-BlitzODSTs.jpg",
    desc: "I AM A GHOST: Target 1 face-up opponent monster; take control of it until the End Phase (needs a free Monster Zone). It cannot attack directly this turn. Negatable like any Spell.",
    quote: "\"I am a motherfucking ghost!\""
  },
  neu_rvb_caboose: {
    id: "neu_rvb_caboose", name: "Caboose – Friendly Fire", faction: "Neutral", cardType: "Monster", subType: "Simulation / Effect",
    level: 4, atk: 1900, def: 1000, tags: ["Neutral", "RvB", "Blue"],
    url: "https://halo.wiki.gallery/images/b/b8/H3ODST_Stacker.jpg", crop: "crop-portrait",
    desc: "If this card destroys an opponent's monster by battle: you must also destroy 1 other face-up monster you control (if any).",
    quote: "\"My name is Michael J. Caboose, and I hate turtles.\""
  },
  neu_rvb_tucker_sword: {
    id: "neu_rvb_tucker_sword", name: "Tucker's Energy Sword", faction: "Neutral", cardType: "Spell", subType: "Equip",
    tags: ["Neutral", "RvB", "Equip", "Weapon"], piercing: true, returnFromGyStandby: true,
    url: "https://halo.wiki.gallery/images/2/26/H2-EnergySword.jpg", crop: "crop-blitz-framed",
    desc: "WEAPON EQUIP: +500 ATK and PIERCING. If this card is sent to the GY while equipped: return it to your hand during your next Standby Phase.",
    quote: "\"Bow chicka bow wow.\""
  },
  neu_rvb_sheila: {
    id: "neu_rvb_sheila", name: "Sheila (M808V Tank)", faction: "Neutral", cardType: "Spell", subType: "Equip",
    tags: ["Neutral", "RvB", "Equip", "Vehicle"], minEquipLevel: 4, oncePerDuelDestroy: true,
    url: "https://halo.wiki.gallery/images/f/f0/HW2_Blitz_Scorpion.png",
    desc: "VEHICLE EQUIP (Lv4+ only): +500 ATK. BAIL OUT. ONCE PER DUEL Ignition: Destroy 1 face-up monster on the field; if you control Caboose – Friendly Fire, you must target one of your own monsters if able.",
    quote: "\"Please state the nature of the medical emergency.\""
  },
  neu_rvb_tex: {
    id: "neu_rvb_tex", name: "Agent Texas (Tex)", faction: "Neutral", cardType: "Monster", subType: "Freelancer / Effect",
    level: 6, atk: 2450, def: 2000, tags: ["Neutral", "RvB", "Blue", "Freelancer"],
    multiAttackAll: true, trapImmuneInBP: true,
    url: "https://halo.wiki.gallery/images/d/d0/McF_-_S3_AA_Spartan.jpg", crop: "crop-portrait",
    desc: "1 Tribute. Can attack each opponent monster once each. After doing so, she loses 500 ATK until the end of your next turn. Cannot be targeted by Traps during the Battle Phase. (Below Master Chief.)",
    quote: "\"I always finish the mission.\""
  },
  neu_rvb_why_here: {
    id: "neu_rvb_why_here", name: "Why Are We Here?", faction: "Neutral", cardType: "Trap", subType: "Continuous",
    tags: ["Neutral", "RvB"],
    url: "https://halo.wiki.gallery/images/2/2a/HTMCC-HCE-BloodGulch-Warthogs.png",
    desc: "CONTINUOUS TRAP: Activate only during your opponent's Battle Phase. Neither player can declare attacks until your next End Phase, then destroy this card.",
    quote: "\"Why are we here?\""
  },
  neu_rvb_grifball: {
    id: "neu_rvb_grifball", name: "Grifball", faction: "Neutral", cardType: "Spell", subType: "Equip",
    tags: ["Neutral", "RvB", "Equip"], tauntEquip: true, grifball: true,
    url: "https://halo.wiki.gallery/images/e/eb/HINF_Medal_Killtacular.png",
    desc: "Equip to 1 face-up monster you control: it is treated as named Grif, gains +400 ATK, and opponent's monsters must attack it if able. If it inflicts direct battle damage: destroy the equipped monster and inflict 1200 damage. If the equipped monster is destroyed by battle, your opponent may equip this card to 1 of their face-up monsters.",
    quote: "\"Best game since Grifball!\""
  },

  // --- PASS 2G: NEW CARDS — backrow/face-down targeting, utility Traps, Luminary, Overshield, RANK UP, battle-trigger disruption ---
  unsc_spartan_iv: {
    id: "unsc_spartan_iv", name: "Spartan-IV Recruit", faction: "UNSC", cardType: "Monster", subType: "Spartan / Effect",
    level: 4, atk: 1750, def: 1300, tags: ["UNSC", "Human", "Spartan"], rankUp: { tag: "Spartan" },
    url: "https://halo.wiki.gallery/images/d/d0/McF_-_S3_AA_Spartan.jpg", crop: "crop-portrait",
    desc: "RANK UP (1/TURN): When this card destroys an opponent's monster by battle, you can Tribute it to Special Summon 1 Lv ≤ 6 Spartan monster from your Deck with higher ATK (it cannot attack this turn)."
  },
  unsc_spartan_iii: {
    id: "unsc_spartan_iii", name: "Spartan-III Headhunter", faction: "UNSC", cardType: "Monster", subType: "Spartan / Effect",
    level: 5, atk: 2150, def: 1700, tags: ["UNSC", "Human", "Spartan"], battleTrigger: "backrow",
    url: "https://halo.wiki.gallery/images/b/b7/HTMCC-HR_Visegrad_Six_1.png", crop: "crop-portrait",
    desc: "1 Tribute. When this card destroys an opponent's monster by battle: destroy 1 face-down card your opponent controls (Set Spell/Trap first)."
  },
  unsc_field_commission: {
    id: "unsc_field_commission", name: "Field Commission", faction: "UNSC", cardType: "Spell", subType: "Normal",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/d/d0/McF_-_S3_AA_Spartan.jpg", crop: "crop-portrait",
    desc: "Tribute 1 face-up Spartan you control; Special Summon 1 Lv ≤ 6 Spartan monster from your Deck with higher ATK than the Tributed monster (it cannot attack this turn)."
  },
  unsc_high_ground: {
    id: "unsc_high_ground", name: "High Ground", faction: "UNSC", cardType: "Trap", subType: "Normal",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/9/9d/HW2-BlitzODSTs.jpg",
    desc: "When an opponent's monster declares an attack: NEGATE the attack, change that monster to Defense Position, and it cannot change its battle position while face-up on the field."
  },
  unsc_oni_counter: {
    id: "unsc_oni_counter", name: "ONI Section III", faction: "UNSC", cardType: "Trap", subType: "Counter",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/7/75/HW2_Blitz_Sergeant_Johnson.jpg",
    desc: "COUNTER: When your opponent activates a monster's IGNITION effect: NEGATE that effect."
  },
  cov_elite_marshal: {
    id: "cov_elite_marshal", name: "Elite Field Marshal", faction: "Covenant", cardType: "Monster", subType: "Covenant / Elite",
    level: 6, atk: 2500, def: 2000, tags: ["Covenant", "Elite"], battleTrigger: "discard", vsFloodBonus: true,
    url: "https://halo.wiki.gallery/images/5/54/HTMCC-HR_Zealot_BXR.png",
    desc: "1 Tribute. Halo: Reach Field Marshal. When this card destroys an opponent's monster by battle: your opponent discards 1 random card from their hand."
  },
  cov_bodyguard: {
    id: "cov_bodyguard", name: "Sangheili Bodyguard", faction: "Covenant", cardType: "Trap", subType: "Normal",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/5/55/Blitz_Honor_Guard.png",
    desc: "When an opponent's monster declares an attack on a face-up monster you control: redirect the attack to another face-up monster you control."
  },
  neu_overshield: {
    id: "neu_overshield", name: "Overshield", faction: "Neutral", cardType: "Trap", subType: "Normal",
    tags: ["Neutral"],
    url: "https://halo.wiki.gallery/images/3/30/H3-BubbleShield.png",
    desc: "When an opponent's monster declares an attack on a face-up monster you control: that monster's ATK and DEF are DOUBLED for this battle (only while it is being attacked)."
  },
  neu_luminary: {
    id: "neu_luminary", name: "Luminary", faction: "Neutral", cardType: "Spell", subType: "Continuous",
    tags: ["Neutral"],
    url: "https://halo.wiki.gallery/images/c/ce/HTMCC-HCEA-Campaign-Ring.png",
    desc: "CONTINUOUS SPELL: When activated, reveal all face-down cards on the field until your next turn. While face-up, your opponent cannot declare an attack. Destroy this card at your 3rd Standby Phase after activation."
  },
  neu_breach_charge: {
    id: "neu_breach_charge", name: "Breach Charge", faction: "Neutral", cardType: "Spell", subType: "Normal",
    tags: ["Neutral"],
    url: "https://halo.wiki.gallery/images/b/b0/HCEA_Frag_Grenade.png",
    desc: "Target 1 Spell/Trap your opponent controls (face-down allowed); banish it."
  },
  neu_snowbound: {
    id: "neu_snowbound", name: "Snowbound", faction: "Neutral", cardType: "Trap", subType: "Normal",
    tags: ["Neutral"],
    url: "https://halo.wiki.gallery/images/e/e0/Armor_Lock_Device.jpg",
    desc: "When an opponent's monster declares an attack: halve the attacking monster's ATK for this battle (the attack still resolves)."
  },
  neu_the_pit: {
    id: "neu_the_pit", name: "The Pit", faction: "Neutral", cardType: "Trap", subType: "Normal",
    tags: ["Neutral"],
    url: "https://halo.wiki.gallery/images/e/eb/HINF_Medal_Killtacular.png",
    desc: "When an opponent's monster declares an attack: NEGATE the attack, then your opponent discards 1 random card from their hand."
  },

};
  const FACTION_CORES = {
  UNSC: {
    name: "UNSC Tactical", faction: "UNSC",
    main: [
      "unsc_marines","unsc_marines",
      "unsc_odst","unsc_odst",
      "unsc_rifleman","unsc_army",
      "unsc_johnson","unsc_johnson",
      "unsc_cortana","unsc_cortana",
      "unsc_fred","unsc_kelly","unsc_linda",
      "unsc_chief","unsc_chief",
      "unsc_luck","unsc_pelican",
      "unsc_falcon","unsc_elephant",
      "unsc_mac","neu_forge_mode","unsc_autumn","neu_respawn","unsc_warthog","unsc_flamer","unsc_sniper",
      "neu_bubble","unsc_bomb","unsc_bloodgulch","unsc_bloodgulch"
    ],
    extra: ["unsc_chief_cortana"],
    quick: [
      "unsc_marines","unsc_marines","unsc_odst","unsc_odst","unsc_rifleman","unsc_army",
      "unsc_johnson","unsc_cortana","unsc_fred","unsc_chief",
      "unsc_luck","unsc_pelican","unsc_mac","neu_respawn","unsc_warthog","unsc_flamer",
      "neu_bubble","unsc_bomb","neu_forge_mode","unsc_bloodgulch"
    ]
  },
  Covenant: {
    name: "Covenant Armada", faction: "Covenant",
    main: [
      "cov_grunts","cov_grunts","cov_jackal","cov_jackal",
      "cov_blue_elite","cov_blue_elite","cov_red_elite","cov_red_elite",
      "cov_brute","cov_honorguard","cov_hunters",
      "cov_rtas","cov_rtas","cov_arbiter","cov_scarab",
      "cov_schism","cov_schism","cov_phantom","neu_forge_mode",
      "cov_highcharity","neu_respawn","cov_sword","cov_carbine",
      "cov_beam_rifle","cov_spiker","cov_brute_shot",
      "cov_lockout","cov_sanghelios","cov_delta_halo","neu_bubble"
    ],
    extra: ["cov_arbiter_rtas"],
    quick: [
      "cov_grunts","cov_grunts","cov_jackal","cov_blue_elite","cov_blue_elite","cov_red_elite",
      "cov_brute","cov_honorguard","cov_rtas","cov_arbiter",
      "cov_schism","cov_phantom","neu_respawn","cov_sword","cov_carbine","cov_beam_rifle",
      "cov_lockout","cov_delta_halo","neu_forge_mode","neu_bubble"
    ]
  },
  Flood: {
    name: "Flood Infestation", faction: "Flood",
    main: ["fld_infection", "fld_infection", "fld_infection", "fld_human_combat", "fld_human_combat", "fld_human_combat", "fld_elite_combat", "fld_elite_combat", "fld_elite_combat", "fld_carrier", "fld_carrier", "fld_carrier", "fld_stalker", "fld_stalker", "fld_ranged", "fld_ranged", "fld_tank", "fld_tank", "fld_proto_keyes", "fld_gravemind", "fld_library", "fld_library", "fld_monument", "fld_monument", "neu_forge_mode", "neu_respawn", "fld_spore_ambush", "fld_spore_ambush", "neu_bubble", "neu_bubble"],
    extra: [],
    quick: [
      "fld_infection","fld_infection","fld_human_combat","fld_human_combat","fld_elite_combat","fld_elite_combat",
      "fld_carrier","fld_carrier","fld_stalker","fld_ranged","fld_tank","fld_gravemind",
      "fld_library","fld_monument","neu_forge_mode","neu_respawn",
      "fld_spore_ambush","fld_spore_ambush","neu_bubble","neu_bubble"
    ]
  },
  Sentinel: {
    name: "Halo Array (Forerunner)", faction: "Sentinel",
    // v1.5 defense pass: 1 Enforcer / 1 Valhalla in core (pack headroom); Mythic + Respawn (Neutral) fill seats
    main: ["sen_spark", "sen_spark", "sen_spark", "sen_aggressor", "sen_aggressor", "sen_aggressor", "sen_enforcer", "sen_array", "sen_array", "sen_ark", "sen_ark", "sen_index", "sen_index", "sen_quarantine", "sen_quarantine", "sen_maw", "sen_maw", "sen_delta", "sen_delta", "sen_valhalla", "sen_constructor", "sen_protector", "sen_lure", "neu_forge_mode", "neu_bubble", "neu_hardlight", "sen_beam", "sen_watcher", "neu_skull_mythic", "neu_respawn"],
    extra: [],
    quick: [
      "sen_spark","sen_spark","sen_aggressor","sen_aggressor","sen_enforcer",
      "sen_array","sen_array","sen_ark","sen_index","sen_index","sen_quarantine","sen_maw",
      "sen_delta","sen_valhalla","sen_protector","neu_forge_mode",
      "neu_bubble","neu_hardlight","sen_beam","neu_respawn"
    ]
  }
};
  const FACTION_PACKS = {
  UNSC: [
    {
      id: "unsc_vehicles", short: "VEH", icon: "🚙", name: "Vehicles Pack",
      desc: "Armor, Reach/Mombasa, Warthog Run, Armory, Overcharged EMP, Archer & Desperate Measures",
      cards: ["unsc_foehammer","unsc_forge","unsc_desperate","unsc_scorpion","unsc_armory","unsc_reach","unsc_mombasa","unsc_warthog_run","neu_emp","unsc_archer"]
    },
    {
      id: "unsc_weapons", short: "WPN", icon: "🔫", name: "Weapons Pack",
      desc: "Alpha-Nine, BR55, M90 Shotgun, Frags & Boom Headshot",
      cards: ["unsc_buck","unsc_rookie","unsc_romeo","unsc_mickey","unsc_dutch","unsc_recon","unsc_frag","unsc_boom_headshot","unsc_br55","unsc_m90"]
    },
    {
      id: "unsc_command", short: "CMD", icon: "★", name: "Command Pack",
      desc: "Noble Team, Keyes Command, Chips Dubbo & Tip of the Spear",
      cards: ["unsc_carter","unsc_kat","unsc_jun","unsc_emile","unsc_jorge","unsc_noble_six","unsc_jacob_keyes","unsc_miranda_keyes","unsc_chips","unsc_tip_spear"]
    },
    {
      id: "unsc_support", short: "SUP", icon: "🛡", name: "Support Pack",
      desc: "Hood, Halsey, Mongoose/Hornet, Orders & Winter Contingency",
      cards: ["unsc_hood","unsc_halsey","unsc_mongoose","unsc_hornet","unsc_objective_survive","unsc_wake_me","unsc_im_ready","unsc_send_bang","unsc_dont_promise","unsc_winter"]
    },
    {
      id: "unsc_chaos", short: "ARM", icon: "💥", name: "Armory & Chaos",
      desc: "MA5B/SPNKR/S2, Spartan Laser, EMP, Tilt/Catch/Famine Skulls, Legendary & LASO",
      cards: ["unsc_ma5b","unsc_spnkr","unsc_s2_sniper","unsc_spartan_laser","neu_emp","neu_legendary","neu_laso","neu_skull_tilt","neu_skull_catch","neu_skull_famine"]
    },
    {
      id: "unsc_spartan_ops", short: "RANK", icon: "🎖", name: "Spartan Ops — Rank Up",
      desc: "Spartan-IV Recruit & Headhunter (RANK UP), Fred/Kelly/Recon, Field Commission, Breach Charge, High Ground, ONI Section III & Snowbound",
      cards: ["unsc_spartan_iv","unsc_spartan_iii","unsc_recon","unsc_fred","unsc_kelly","unsc_field_commission","neu_breach_charge","unsc_high_ground","unsc_oni_counter","neu_snowbound"]
    }
  ],
  Covenant: [
    {
      id: "cov_vehicles", short: "VEH", icon: "🛸", name: "Vehicles Pack",
      desc: "Brute Minor, Two Scarabs, vehicles, Grunt Heavy, Drone Leader & EMP",
      cards: ["cov_brute_minor","cov_twoscarabs","cov_scarab","cov_ghost","cov_banshee","cov_chopper","cov_wraith","cov_grunt_heavy","cov_drone_leader","neu_emp"]
    },
    {
      id: "cov_weapons", short: "WPN", icon: "⚔", name: "Weapons Pack",
      desc: "Spec Ops, Ultra, Zealot, Jackal Shield, Tartarus, Coffins, Rite, Plasma, Fuel Rod & Needler",
      cards: ["cov_elite_specops","cov_elite_ultra","cov_elite_zealot","cov_jackal_shield","cov_tartarus","cov_elite_coffins","cov_rite_promotion","cov_plasma_rifle","cov_fuel_rod","cov_needler"]
    },
    {
      id: "cov_command", short: "CMD", icon: "★", name: "Command Pack",
      desc: "Prophets, Chieftain, Mantle, Glassing Protocol, Sanghelios rites & Delta Halo",
      cards: ["cov_arbiter","cov_rtas","cov_brute_chieftain","cov_truth","cov_regret","cov_mercy","cov_glassing","cov_mantle_arbiter","cov_swords_sanghelios","cov_delta_halo"]
    },
    {
      id: "cov_support", short: "SUP", icon: "🛡", name: "Support Pack",
      desc: "Drones, Elite Ranger (Array beam / Flood cauterize), finishers, Camo, EMP, Killtacular & Gravity Hammer",
      cards: ["cov_drones","cov_elite_ranger","cov_pink_mist","cov_grunt_suicide","cov_jiralhanae_rage","cov_were_it_so_easy","cov_grav_hammer","neu_active_camo","neu_killtacular","neu_emp"]
    },
    {
      id: "cov_chaos", short: "ARM", icon: "💥", name: "Armory & Chaos",
      desc: "Legendary + LASO, Cowbell/Black Eye/Mythic/Thunderstorm/Grunt Birthday Skulls, EMP, Glassing & Delta Halo",
      cards: ["neu_legendary","neu_laso","neu_skull_cowbell","neu_skull_blackeye","neu_skull_mythic","neu_skull_thunderstorm","neu_skull_grunt_bday","neu_emp","cov_glassing","cov_delta_halo"]
    },
    {
      id: "cov_elite_ascension", short: "RANK", icon: "🎖", name: "Elite Ascension — Rank Up",
      desc: "Elite ladder (Red/Ultra/Zealot/Honor Guard, RANK UP), Field Marshal (hand discard), Rite of Promotion, Luminary, Sangheili Bodyguard, Overshield & The Pit",
      cards: ["cov_red_elite","cov_elite_ultra","cov_elite_zealot","cov_honorguard","cov_elite_marshal","cov_rite_promotion","neu_luminary","cov_bodyguard","neu_overshield","neu_the_pit"]
    }
  ],
  Flood: [
    {
      id: "fld_swarm", short: "SWM", icon: "🦠", name: "Infection Swarm",
      desc: "Carrier/Tokens engine, Spore (Array corrosion), EMP & infection tools",
      cards: ["fld_jenkins", "fld_jenkins", "fld_jenkins", "fld_spore", "fld_infestation", "fld_spore_ambush", "neu_skull_famine", "neu_emp", "fld_captive", "fld_swarmer"]
    },
    {
      id: "fld_pure", short: "PUR", icon: "🧬", name: "Pure Forms",
      desc: "Stalker / Ranged / Tank + Dispersal Pod",
      cards: ["fld_dispersal", "fld_dispersal", "fld_dispersal", "fld_rocket", "fld_rocket", "fld_rocket", "fld_proto_keyes", "neu_splatter", "neu_plasma_nade", "neu_armor_lock"]
    },
    {
      id: "fld_ambush", short: "AMB", icon: "💀", name: "Ambush Forms",
      desc: "Rocket Flood, Brute Combat Form & Skull tools",
      cards: ["fld_brute_combat", "fld_brute_combat", "fld_brute_combat", "neu_skull_famine", "neu_skull_blackeye", "neu_skull_catch", "neu_skull_tilt", "neu_skyjack", "neu_betrayal", "neu_assassination"]
    },
    {
      id: "fld_apex", short: "APX", icon: "🧠", name: "Apex Gravemind",
      desc: "Extra Gravemind / Monument / Library pressure",
      cards: ["fld_gravemind", "fld_monument", "fld_library", "fld_proto_keyes", "fld_tank", "fld_floodgate", "fld_juggernaut", "fld_infested_hc", "fld_ranged", "fld_stalker"]
    },
    {
      id: "fld_legacy", short: "LEG", icon: "🏚", name: "Infestation Legacy",
      desc: "Juggernaut, Infested High Charity, Spore Burst & Infestation",
      cards: ["fld_juggernaut", "fld_juggernaut", "fld_infested_hc", "fld_spore", "fld_infestation", "neu_armor_lock", "neu_plasma_overload", "neu_from_grave", "fld_biomass", "fld_biomass"]
    }
  ],
  Sentinel: [
    {
      id: "sen_defense", short: "DEF", icon: "🛡", name: "Sentinel Defense",
      desc: "Enforcers, Hardlight Shield, Containment Lure & Tokens",
      cards: ["sen_enforcer", "sen_lure", "neu_hardlight", "sen_protector", "sen_constructor", "sen_major", "sen_super", "sen_watcher", "sen_beam", "sen_assembler"]
    },
    {
      id: "sen_accel", short: "ARY", icon: "⭕", name: "Array Acceleration",
      desc: "Extra Index / Maw / Ark (Array core×2; fire speed via Spark/Ark→Index + T7 floor)",
      cards: ["sen_index", "sen_maw", "sen_delta", "sen_ark", "sen_monitor_ward", "sen_quarantine", "sen_containment", "sen_pulse", "sen_lockdown", "sen_assembler"]
    },
    {
      id: "sen_skulls", short: "SKL", icon: "💀", name: "Forerunner Skulls",
      desc: "Enforcer/Lure/Mythic/Hardlight/Bubble over Neutral Skull seats",
      cards: ["sen_enforcer", "neu_skull_mythic", "neu_hardlight", "neu_bubble", "neu_skull_thunderstorm", "neu_legendary", "neu_laso", "neu_skull_tilt", "neu_skull_catch", "neu_skull_famine"]
    },
    {
      id: "sen_fortress", short: "FRT", icon: "🏰", name: "Fortress Protocols",
      desc: "Valhalla, Sandtrap, Guardian, Bubble Shield & Luminary (3-turn attack lock + reveal)",
      cards: ["sen_valhalla", "sen_sandtrap", "sen_guardian", "neu_bubble", "sen_protocol", "sen_lockdown", "sen_containment", "sen_pulse", "sen_assembler", "neu_luminary"]
    },
    {
      id: "sen_patrol", short: "PTR", icon: "🔷", name: "Patrol Network",
      desc: "Constructor, Protector, Major, Watcher, Super, Beam & Containment",
      cards: ["sen_constructor", "sen_protector", "sen_major", "sen_major", "sen_super", "sen_super", "sen_beam", "sen_containment", "sen_protocol", "sen_assembler"]
    }
  ]
};
  const AI_DIFFICULTIES = {
  Easy:      { name: "Easy",      sub: "Highlight Reel",                 startHand: 5, spellCap: 2, setCap: 1, trapSkipRate: 0.40, tier: 0, startLp: 8000 },
  Normal:    { name: "Normal",    sub: "Standard Tactical",              startHand: 5, spellCap: 4, setCap: 2, trapSkipRate: 0.00, tier: 1, startLp: 8000 },
  Heroic:    { name: "Heroic",    sub: "Sharp Combos + Lethal Lines",    startHand: 5, spellCap: 7, setCap: 3, trapSkipRate: 0.00, tier: 2, startLp: 8000, lethalPlan: true, smartBattle: true, smartSummon: true },
  Legendary: { name: "Legendary", sub: "Death Awaits (6 Hand • 9000 LP)", startHand: 6, spellCap: 9, setCap: 4, trapSkipRate: 0.00, tier: 3, startLp: 9000, lethalPlan: true, smartBattle: true, smartSummon: true, firstTurnExtraDraw: 1 }
};
  const DECK_SIZE_PRESETS = {
  60: { label: "Standard (60)", packs: 3, coreKey: "main", coreLen: 30 },
  50: { label: "Quick Play (50)", packs: 2, coreKey: "main", coreLen: 30 },
  40: { label: "Quick Play (40)", packs: 2, coreKey: "quick", coreLen: 20 }
};
  const RVB_PACK = {
  id: "neu_rvb", short: "RVB", icon: "🔴", name: "Red vs Blue",
  desc: "Blood Gulch classics — Neutral draftable by UNSC / Covenant / Flood (not Sentinel)",
  neutral: true,
  cards: ["neu_rvb_puma","neu_rvb_worst_throw","neu_rvb_church_rifle","neu_rvb_church","neu_rvb_caboose","neu_rvb_tucker_sword","neu_rvb_sheila","neu_rvb_tex","neu_rvb_why_here","neu_rvb_grifball"]
};
  function getFactionPackList(faction) {
    const base = (FACTION_PACKS[faction] || []).slice();
    if (faction !== "Sentinel" && !base.some(p => p.id === "neu_rvb")) base.push(RVB_PACK);
    return base;
  }
  return { CARD_DB, FACTION_CORES, FACTION_PACKS, AI_DIFFICULTIES, DECK_SIZE_PRESETS, RVB_PACK, getFactionPackList, extractedFrom: 'index.html', badgeHint: 'v1.5-2I' };
});
