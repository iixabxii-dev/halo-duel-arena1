/* Auto-extracted from index.html — do not hand-edit. Regen via tools/extract_for_sim.mjs */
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
    desc: "1 Tribute. All other face-up Spartan monsters you control gain +300 ATK/DEF. 1/TURN: When another Spartan you control would be destroyed by a card effect, it is not destroyed.",
    quote: "\"Noble Team, we're moving out.\""
  },
  unsc_kat: {
    id: "unsc_kat", name: "Kat-B320 (Noble Two)", faction: "UNSC", cardType: "Monster", subType: "Spartan / Effect",
    level: 4, atk: 1600, def: 1800, tags: ["UNSC", "Spartan", "Noble"],
    url: "https://halo.wiki.gallery/images/7/74/HTMCC-HR_Visegrad_Kat_1.png",
    altUrls: ["https://halo.wiki.gallery/images/d/d0/McF_-_S3_AA_Spartan.jpg"], crop: "crop-portrait",
    desc: "1/TURN IGNITION: Destroy 1 face-up Equip Spell or Field Spell your opponent controls (its effect is negated as it leaves the field).",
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
    desc: "1 Tribute. DUAL-WIELD (up to 2 Weapons + 1 Vehicle). Slightly below Master Chief in raw power. LONE WOLF: Once per turn, if this card would be destroyed by battle, it is not destroyed. TRAP-IMMUNE during the Battle Phase: unaffected by your opponent's Traps.",
    quote: "\"Lone Wolf, reporting in.\""
  },
  unsc_chief: {
    id: "unsc_chief", name: "Master Chief (Spartan-117)", faction: "UNSC", cardType: "Monster", subType: "Spartan / Effect",
    level: 8, atk: 2800, def: 2400, tags: ["UNSC", "Spartan"], dualWield: true,
    url: "https://halo.wiki.gallery/images/0/08/H3_-_Concept_-_Master_chief.jpg", crop: "crop-portrait",
    desc: "2 Tributes. DUAL-WIELD (up to 2 Weapons + 1 Vehicle). 1/TURN, cannot be destroyed by card effects. FUSION material for Master Chief & Cortana.",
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
    desc: "Destroy 1 face-up opponent monster with <=1800 ATK."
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
    level: 2, atk: 1000, def: 800, tags: ["Covenant", "Grunt"], scavenger: true,
    url: "https://halo.wiki.gallery/images/7/71/Blitz_Grunts.png", crop: "crop-blitz-framed",
    desc: "SCAVENGER: Can pick up dropped WEAPON EQUIPS from fallen allies. When destroyed by battle: Search 1 Lv<=4 Covenant monster from your Deck to hand.",
    quote: "\"Run away! Wait—grab his sword!\""
  },
  cov_jackal: {
    id: "cov_jackal", name: "Jackal Sniper", faction: "Covenant", cardType: "Monster", subType: "Covenant / Effect",
    level: 4, atk: 1600, def: 900, tags: ["Covenant", "Jackal"],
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
    level: 4, atk: 1950, def: 1600, tags: ["Covenant", "Elite"],
    url: "https://halo.wiki.gallery/images/2/20/RedEliteHale1.jpg", crop: "crop-blitz-framed",
    desc: "Sangheili Major — slightly stronger than Blue Elite on the Covenant power ladder."
  },
  cov_brute: {
    id: "cov_brute", name: "Brute Captain", faction: "Covenant", cardType: "Monster", subType: "Covenant / Brute",
    level: 4, atk: 1900, def: 1200, tags: ["Covenant", "Brute"],
    url: "https://halo.wiki.gallery/images/c/cc/H2A_Brutes_Concept_1.jpg", crop: "crop-watermark-trim",
    desc: "Ferocious Jiralhanae shock commander."
  },
  cov_honorguard: {
    id: "cov_honorguard", name: "Honor Guard", faction: "Covenant", cardType: "Monster", subType: "Covenant / Elite",
    level: 6, atk: 2550, def: 2100, tags: ["Covenant", "Elite"], dualWield: true,
    url: "https://halo.wiki.gallery/images/5/55/Blitz_Honor_Guard.png", crop: "crop-blitz-framed",
    desc: "1 Tribute. Strongest standard Elite (just below named characters & bosses). DUAL-WIELD (up to 2 Weapons + 1 Vehicle). All other face-up Elite monsters you control gain +300 ATK. 1/TURN: If this card would be destroyed by battle, it is not destroyed.",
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
    level: 6, atk: 2350, def: 1900, tags: ["Covenant", "Elite"],
    url: "https://halo.wiki.gallery/images/0/04/H2A_Rtas_Concept.jpg", crop: "crop-watermark-trim",
    desc: "1 Tribute. FUSION material for Arbiter & Shipmaster (Hand or Field only)."
  },
  cov_arbiter: {
    id: "cov_arbiter", name: "The Arbiter", faction: "Covenant", cardType: "Monster", subType: "Covenant / Elite",
    level: 8, atk: 2800, def: 2300, tags: ["Covenant", "Elite"], dualWield: true,
    url: "https://halo.wiki.gallery/images/f/fc/Blitz_Arbiter.png", crop: "crop-blitz-framed",
    desc: "2 Tributes. DUAL-WIELD (up to 2 Weapons + 1 Vehicle). FUSION material for Arbiter & Shipmaster.",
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
    level: 4, atk: 2100, def: 1650, tags: ["Covenant", "Elite"], dualWield: true, activeCamo: true,
    url: "https://halo.wiki.gallery/images/2/2a/H2A_SpecOps_Sangheili.png",
    altUrls: ["https://www.halopedia.org/images/c/c7/HTMCC-HR_SpecOps_Elite_Portrait.png"], crop: "crop-portrait",
    desc: "DUAL-WIELD (up to 2 Weapons + 1 Vehicle). ACTIVE CAMO: Once per turn, the first opponent's Spell/Trap that would target this card is negated, and that Spell/Trap is destroyed.",
    quote: "\"Leave no trace of them.\""
  },
  cov_elite_zealot: {
    id: "cov_elite_zealot", name: "Elite Zealot", faction: "Covenant", cardType: "Monster", subType: "Covenant / Elite",
    level: 6, atk: 2450, def: 1900, tags: ["Covenant", "Elite"], dualWield: true, piercing: true,
    url: "https://halo.wiki.gallery/images/5/54/HTMCC-HR_Zealot_BXR.png",
    altUrls: ["https://halo.wiki.gallery/images/0/00/HR_Sangheili_Zealot_Screenshot.jpg"], crop: "crop-portrait",
    desc: "1 Tribute. Mid-ladder Elite above Spec Ops. DUAL-WIELD (up to 2 Weapons + 1 Vehicle). Inflicts PIERCING battle damage.",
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
    desc: "1 Tribute. 1/TURN IGNITION: Add 1 Covenant Spell or Trap from your Deck to your hand.",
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
    desc: "WEAPON EQUIP: +500 ATK and PIERCING."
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
    desc: "Heavy ordnance specialist. 1/TURN: The first time this card would be destroyed by battle each turn, it is not destroyed.",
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
    desc: "Until the End Phase, face-up UNSC monsters you control cannot be destroyed by battle. If you control a Spartan: draw 1 card."
  },
  unsc_boom_headshot: {
    id: "unsc_boom_headshot", name: "Boom, Headshot", faction: "UNSC", cardType: "Spell", subType: "Normal",
    tags: ["UNSC"],
    url: "https://halo.wiki.gallery/images/7/75/Headshot%21.png",
    desc: "Destroy 1 face-up opponent monster with DEF ≤ 1600, then deal 400 BURN damage."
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
    desc: "Deal 300 BURN damage for each face-up UNSC monster you control (max 1500). You may also destroy 1 Spell/Trap your opponent controls."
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
    desc: "Destroy 1 face-up opponent monster with DEF ≤ 1500, then deal 300 BURN damage."
  },
  cov_grunt_suicide: {
    id: "cov_grunt_suicide", name: "Grunt Suicide Charge", faction: "Covenant", cardType: "Spell", subType: "Normal",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/3/3a/HReach_Suicide_Grunt.jpg",
    desc: "Tribute 1 face-up Grunt you control; destroy 1 face-up opponent monster with ATK ≤ 2000, then deal 400 BURN damage."
  },
  cov_jiralhanae_rage: {
    id: "cov_jiralhanae_rage", name: "Jiralhanae Rage", faction: "Covenant", cardType: "Spell", subType: "Quick-Play",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/8/8a/H3_Raging_Brute_chieftain.jpg",
    desc: "QUICK-PLAY: Target 1 face-up Brute you control; it gains +800 ATK this turn."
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
    desc: "When an opponent's monster declares an attack: Destroy the attacking monster if its ATK is ≤ 2000, then deal 300 BURN damage."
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
    desc: "SHIELD EQUIP: +0 ATK / +800 DEF. 1/TURN: The equipped monster cannot be destroyed by battle."
  },
  neu_respawn: {
    id: "neu_respawn", name: "Respawn", faction: "Neutral", cardType: "Spell", subType: "Normal",
    tags: ["Neutral"],
    url: "https://halo.wiki.gallery/images/9/90/HumanSpawn.jpg",
    desc: "Special Summon 1 monster from your GY that was destroyed this turn (or any monster from your GY)."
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
    desc: "Destroy all face-up Equip Spells on the field."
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
    desc: "CONTINUOUS SPELL (SKULL — FAMINE): While face-up, both players draw 1 fewer card during their Draw Phase (minimum 0)."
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

// --- PHASE 2A: FLOOD, SENTINEL & GAP CARDS ---

  fld_swarmer: {
    id: "fld_swarmer", name: "Flood Swarmer Pod", faction: "Flood", cardType: "Monster", subType: "Flood / Infection",
    level: 2, atk: 1000, def: 600, tags: ["Flood", "Infection"],
    url: "https://halo.wiki.gallery/images/d/dd/HW_FloodSwarm_Render.jpg",
    desc: "Immature Flood pod. If sent to GY by battle: Special Summon 1 Infection Form Token if able."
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
    desc: "Continuous: Face-up Flood monsters you control gain +200 ATK. If this card is sent to GY: Special Summon 1 Infection Form Token."
  },
  fld_dispersal: {
    id: "fld_dispersal", name: "Flood Dispersal Pod", faction: "Flood", cardType: "Spell", subType: "Normal",
    tags: ["Flood"],
    url: "https://halo.wiki.gallery/images/2/22/H3_Flood_dispersal_pod_opening.jpg",
    desc: "Special Summon up to 2 Infection Form Tokens. You cannot Normal Summon the turn you activate this card."
  },
  fld_bloom: {
    id: "fld_bloom", name: "Outbreak Bloom", faction: "Flood", cardType: "Trap", subType: "Normal",
    tags: ["Flood"],
    url: "https://halo.wiki.gallery/images/4/4c/Halo_Wars_Flood.jpg",
    desc: "When a Flood monster you control is destroyed: Special Summon 1 Infection Form Token and draw 1 card."
  },
  sen_watcher: {
    id: "sen_watcher", name: "Watcher Sentinel", faction: "Sentinel", cardType: "Monster", subType: "Sentinel / Effect",
    level: 3, atk: 1100, def: 1400, tags: ["Sentinel"],
    url: "https://halo.wiki.gallery/images/f/ff/H4_Watcher_3D.jpg",
    desc: "Light Sentinel. While face-up, your opponent's first Trap each turn resolves with its effects negated (1/TURN)."
  },
  sen_super: {
    id: "sen_super", name: "Super Sentinel", faction: "Sentinel", cardType: "Monster", subType: "Sentinel / Effect",
    level: 6, atk: 2200, def: 2000, tags: ["Sentinel"], piercing: true,
    url: "https://halo.wiki.gallery/images/c/c1/HW_SuperSentinelCloseup.png",
    desc: "1 Tribute. Heavy Aggressor chassis. +500 ATK vs Flood. Inflicts PIERCING battle damage."
  },
  sen_assembler: {
    id: "sen_assembler", name: "Assembler Code", faction: "Sentinel", cardType: "Spell", subType: "Normal",
    tags: ["Sentinel"],
    url: "https://halo.wiki.gallery/images/d/d5/Origins_H3_Sentinels.png",
    desc: "Special Summon 1 Lv≤4 Sentinel from your Deck in Defense Position, then shuffle."
  },
  sen_pulse: {
    id: "sen_pulse", name: "Suppression Pulse", faction: "Sentinel", cardType: "Spell", subType: "Normal",
    tags: ["Sentinel"],
    url: "https://halo.wiki.gallery/images/4/45/H2A_FirinMahLazer.png",
    desc: "All face-up Flood monsters lose 500 ATK until End Phase. Draw 1 card."
  },
  sen_lockdown: {
    id: "sen_lockdown", name: "Facility Lockdown", faction: "Sentinel", cardType: "Trap", subType: "Normal",
    tags: ["Sentinel"],
    url: "https://halo.wiki.gallery/images/a/a6/H2_-_Quarantine_Zone_door_1.png",
    desc: "When an opponent's monster declares an attack: negate the attack. If it is Flood, destroy it."
  },

  fld_infection_token: {
    id: "fld_infection_token", name: "Infection Form (Token)", faction: "Flood", cardType: "Monster", subType: "Flood / Token",
    level: 1, atk: 500, def: 200, tags: ["Flood", "Infection", "Token"], isToken: true,
    url: "https://halo.wiki.gallery/images/9/90/H2A_-_Flood_infection_form_model.jpg",
    desc: "Token. Spawned by Carrier Form. Cannot be Normal Summoned from Deck."
  },
  fld_infection: {
    id: "fld_infection", name: "Infection Form Swarm", faction: "Flood", cardType: "Monster", subType: "Flood / Infection",
    level: 1, atk: 800, def: 400, tags: ["Flood", "Infection"],
    url: "https://halo.wiki.gallery/images/9/90/H2A_-_Flood_infection_form_model.jpg",
    desc: "Swarm parasites. If you control another Flood monster, this card can attack directly for half damage.",
    quote: "\"We hunger!\""
  },
  fld_human_combat: {
    id: "fld_human_combat", name: "Human Combat Form", faction: "Flood", cardType: "Monster", subType: "Flood / Combat",
    level: 4, atk: 1700, def: 1200, tags: ["Flood", "Combat"],
    url: "https://halo.wiki.gallery/images/b/bd/H2_Human_Flood_Combat_Form.png",
    desc: "Infected human host. Gains +200 ATK for each Infection monster you control."
  },
  fld_elite_combat: {
    id: "fld_elite_combat", name: "Elite Combat Form", faction: "Flood", cardType: "Monster", subType: "Flood / Combat",
    level: 5, atk: 2000, def: 1500, tags: ["Flood", "Combat", "Elite"],
    url: "https://halo.wiki.gallery/images/4/46/H3_-_Sangheili_Major_combat_form.jpg",
    desc: "1 Tribute. Infected Sangheili host \u2014 stronger Combat Form."
  },
  fld_carrier: {
    id: "fld_carrier", name: "Carrier Form", faction: "Flood", cardType: "Monster", subType: "Flood / Carrier",
    level: 4, atk: 1400, def: 1600, tags: ["Flood", "Carrier"],
    url: "https://halo.wiki.gallery/images/5/5f/Flood_Carrier_Form.png",
    desc: "When destroyed: Special Summon up to 2 Infection Form Tokens to your Monster Zones."
  },
  fld_stalker: {
    id: "fld_stalker", name: "Pure Form \u2014 Stalker", faction: "Flood", cardType: "Monster", subType: "Flood / Pure",
    level: 4, atk: 1600, def: 900, tags: ["Flood", "Pure"],
    url: "https://halo.wiki.gallery/images/d/d0/HTMCC_Avatar_StalkerForm.png",
    desc: "Can attack Set monsters with piercing damage."
  },
  fld_ranged: {
    id: "fld_ranged", name: "Pure Form \u2014 Ranged", faction: "Flood", cardType: "Monster", subType: "Flood / Pure",
    level: 5, atk: 1850, def: 1100, tags: ["Flood", "Pure"], piercing: true,
    url: "https://halo.wiki.gallery/images/a/a2/H3_FloodRangedForms.jpg",
    desc: "1 Tribute. Inflicts PIERCING battle damage."
  },
  fld_tank: {
    id: "fld_tank", name: "Pure Form \u2014 Tank", faction: "Flood", cardType: "Monster", subType: "Flood / Pure",
    level: 6, atk: 2400, def: 2100, tags: ["Flood", "Pure"], piercing: true,
    url: "https://halo.wiki.gallery/images/1/1a/H3_Flood_Tank_Form_profile.jpg",
    desc: "1 Tribute. Heavy Pure Form. Inflicts PIERCING battle damage."
  },
  fld_juggernaut: {
    id: "fld_juggernaut", name: "Flood Juggernaut", faction: "Flood", cardType: "Monster", subType: "Flood / Boss",
    level: 8, atk: 2700, def: 2200, tags: ["Flood", "Boss"], piercing: true,
    url: "https://halo.wiki.gallery/images/f/f9/Flood_Juggernaut_High_Charity.jpg",
    desc: "2 Tributes. Halo 2 juggernaut abomination. Inflicts PIERCING battle damage.",
    quote: "\"This is not your grave... but you are welcome in it.\""
  },
  fld_proto_keyes: {
    id: "fld_proto_keyes", name: "Proto-Gravemind Keyes", faction: "Flood", cardType: "Monster", subType: "Flood / Boss",
    level: 7, atk: 2500, def: 2300, tags: ["Flood", "Boss"],
    url: "https://halo.wiki.gallery/images/b/b7/HCEV_Keyes_ProtoGravemind_8.png",
    desc: "1 Tribute. Captured Captain Keyes as Proto-Gravemind. Once per turn: look at top 3 of your Deck; add 1 Flood card, shuffle the rest."
  },
  fld_gravemind: {
    id: "fld_gravemind", name: "The Gravemind", faction: "Flood", cardType: "Monster", subType: "Flood / Boss",
    level: 10, atk: 3200, def: 2800, tags: ["Flood", "Boss"], dualWield: true,
    url: "https://halo.wiki.gallery/images/6/6f/H2A_Gravemind_Render.jpg",
    desc: "2 Tributes. Flood hive-mind boss. All other Flood monsters you control gain +400 ATK. 1/TURN: cannot be destroyed by card effects.",
    quote: "\"I am a monument to all your sins.\""
  },
  fld_infestation: {
    id: "fld_infestation", name: "Infestation", faction: "Flood", cardType: "Spell", subType: "Normal",
    tags: ["Flood"],
    url: "https://halo.wiki.gallery/images/8/86/Anniversary%2C_flood_outbreak.jpg",
    desc: "Target 1 monster that was destroyed this turn in either GY: Special Summon it to your field as a Flood Combat Form proxy (+0 ATK, gains Flood tag) if you have a Monster Zone."
  },
  fld_library: {
    id: "fld_library", name: "The Library", faction: "Flood", cardType: "Spell", subType: "Field",
    tags: ["Flood"],
    url: "https://halo.wiki.gallery/images/f/f8/H1_Library_assault.jpg",
    desc: "FIELD: All Flood monsters gain +300 ATK. Once per turn, when a Flood monster you control is destroyed by battle: draw 1 card."
  },
  fld_infested_hc: {
    id: "fld_infested_hc", name: "Infested High Charity", faction: "Flood", cardType: "Spell", subType: "Field",
    tags: ["Flood"],
    url: "https://halo.wiki.gallery/images/8/82/High_Charity_Infested.jpg",
    desc: "FIELD: Flood monsters gain +200 ATK. Non-Flood monsters lose 200 ATK."
  },
  fld_spore: {
    id: "fld_spore", name: "Spore Burst", faction: "Flood", cardType: "Spell", subType: "Normal",
    tags: ["Flood"],
    url: "https://halo.wiki.gallery/images/c/cf/H3_Voi_Infested.jpg",
    desc: "Destroy 1 face-up opponent monster with ATK \u2264 1800. Then, if able, Special Summon 1 Infection Form Token."
  },
  fld_monument: {
    id: "fld_monument", name: "I Am a Monument to All Your Sins", faction: "Flood", cardType: "Trap", subType: "Normal",
    tags: ["Flood"],
    url: "https://halo.wiki.gallery/images/4/49/HTMCC-H2A_AMonumentToAllYourSins.png",
    desc: "When an opponent's monster declares an attack: negate the attack, and if that monster has ATK \u2264 2200, destroy it."
  },
  sen_aggressor: {
    id: "sen_aggressor", name: "Aggressor Sentinel", faction: "Sentinel", cardType: "Monster", subType: "Sentinel / Swarm",
    level: 2, atk: 1200, def: 1000, tags: ["Sentinel"], vsFloodBonus: true,
    url: "https://halo.wiki.gallery/images/2/2b/HCEA_Sentinel.png",
    desc: "Forerunner patrol drone. Gains +400 ATK when attacking a Flood monster."
  },
  sen_constructor: {
    id: "sen_constructor", name: "Constructor Sentinel", faction: "Sentinel", cardType: "Monster", subType: "Sentinel / Support",
    level: 2, atk: 700, def: 1500, tags: ["Sentinel"], healAlly: true,
    url: "https://halo.wiki.gallery/images/b/bf/H3-SentinelConstructor.png",
    desc: "1/TURN Ignition: Target 1 other face-up Sentinel you control; it gains +400 DEF until End Phase, and you gain 400 LP."
  },
  sen_protector: {
    id: "sen_protector", name: "Protector Sentinel", faction: "Sentinel", cardType: "Monster", subType: "Sentinel / Effect",
    level: 4, atk: 1600, def: 1700, tags: ["Sentinel"], vsFloodBonus: true,
    url: "https://halo.wiki.gallery/images/f/f8/Blitz_Protector.png",
    desc: "Halo 3 Protector. Gains +400 ATK vs Flood. 1/TURN: the first time another Sentinel you control would be destroyed by battle, it is not."
  },
  sen_major: {
    id: "sen_major", name: "Sentinel Major", faction: "Sentinel", cardType: "Monster", subType: "Sentinel / Effect",
    level: 5, atk: 1950, def: 1750, tags: ["Sentinel"], piercing: true, vsFloodBonus: true,
    url: "https://halo.wiki.gallery/images/2/28/H2-SentinelAggressor-Gold.png",
    desc: "1 Tribute. Elite Aggressor. +500 ATK vs Flood. Inflicts PIERCING battle damage."
  },
  sen_enforcer: {
    id: "sen_enforcer", name: "Sentinel Enforcer", faction: "Sentinel", cardType: "Monster", subType: "Sentinel / Heavy",
    level: 7, atk: 2400, def: 2500, tags: ["Sentinel"], enforcerShield: true, vsFloodBonus: true,
    url: "https://halo.wiki.gallery/images/8/83/HMCC-H2A-Enforcer-Render.jpg",
    desc: "1 Tribute. Frontal shield: 1/TURN, the first battle that would destroy this card is negated (crushing claws hold the line). +600 ATK vs Flood."
  },
  sen_spark: {
    id: "sen_spark", name: "343 Guilty Spark", faction: "Sentinel", cardType: "Monster", subType: "Sentinel / Boss",
    level: 8, atk: 2600, def: 2200, tags: ["Sentinel", "Boss", "Monitor"],
    url: "https://halo.wiki.gallery/images/7/71/GuiltySparkAnniversary.png",
    desc: "2 Tributes. Installation Monitor. All other Sentinels you control gain +300 ATK. 1/TURN: look at opponent's hand.",
    quote: "\"Protocol dictates action.\""
  },
  sen_beam: {
    id: "sen_beam", name: "Sentinel Beam", faction: "Sentinel", cardType: "Spell", subType: "Equip",
    tags: ["Sentinel", "Equip", "Weapon"],
    url: "https://halo.wiki.gallery/images/a/ae/HINF_Aggressor_Beam.png",
    desc: "WEAPON EQUIP: +400 ATK. If equipped monster battles a Flood monster, it gains an extra +600 ATK during damage calculation."
  },
  sen_containment: {
    id: "sen_containment", name: "Containment Protocol", faction: "Sentinel", cardType: "Spell", subType: "Normal",
    tags: ["Sentinel"],
    url: "https://halo.wiki.gallery/images/a/aa/ConservationCEA.jpg",
    desc: "Destroy 1 face-up Flood monster on the field, or destroy 1 face-up monster with ATK \u2264 1900."
  },
  sen_index: {
    id: "sen_index", name: "The Index", faction: "Sentinel", cardType: "Spell", subType: "Continuous",
    tags: ["Sentinel"],
    url: "https://halo.wiki.gallery/images/7/73/Miranda_and_the_Index.png",
    desc: "Continuous: Face-up Sentinel monsters you control gain +300 ATK. Once per turn, if a Flood monster is destroyed: draw 1 card."
  },
  sen_quarantine: {
    id: "sen_quarantine", name: "Quarantine Zone", faction: "Sentinel", cardType: "Spell", subType: "Field",
    tags: ["Sentinel"],
    url: "https://halo.wiki.gallery/images/a/a1/HTMCC-H2A_Quarantine_Zone.jpg",
    desc: "FIELD: Sentinel monsters gain +200 ATK/DEF. Flood monsters lose 300 ATK."
  },
  sen_protocol: {
    id: "sen_protocol", name: "Protocol Dictates Action", faction: "Sentinel", cardType: "Trap", subType: "Counter",
    tags: ["Sentinel"],
    url: "https://halo.wiki.gallery/images/7/73/H2A_SpecOpsVsSentinel.png",
    desc: "COUNTER: When your opponent Normal or Special Summons a monster: negate the summon and destroy that monster if it is Flood OR Level \u2265 6."
  },
  sen_array: {
    id: "sen_array", name: "Halo Array Activation", faction: "Sentinel", cardType: "Spell", subType: "Field",
    tags: ["Sentinel"],
    url: "https://halo.wiki.gallery/images/c/ce/HTMCC-HCEA-Campaign-Ring.png",
    desc: "FIELD (Alternate Win): At the start of each of your turns, place 1 Array Counter on this card. When it has 20 counters, you win the Duel. Sentinels you control gain +100 ATK per 5 counters."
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
    level: 6, atk: 2400, def: 2050, tags: ["UNSC", "Spartan", "BlueTeam"], dualWield: true,
    url: "https://halo.wiki.gallery/images/7/74/Fred-104_ThePackage.jpg",
    desc: "1 Tribute. Blue Team leader under Chief. DUAL-WIELD. Must remain below Master Chief (2800/2400)."
  },
  unsc_kelly: {
    id: "unsc_kelly", name: "Kelly-087", faction: "UNSC", cardType: "Monster", subType: "Spartan / Effect",
    level: 6, atk: 2350, def: 1750, tags: ["UNSC", "Spartan", "BlueTeam"], dualWield: true,
    url: "https://halo.wiki.gallery/images/0/00/Kelly-087_ThePackage.jpg",
    desc: "1 Tribute. Fastest Spartan. DUAL-WIELD. Can attack twice if she destroys a monster by battle (once per turn). Below Master Chief."
  },
  unsc_linda: {
    id: "unsc_linda", name: "Linda-058", faction: "UNSC", cardType: "Monster", subType: "Spartan / Effect",
    level: 6, atk: 2300, def: 1900, tags: ["UNSC", "Spartan", "BlueTeam"], dualWield: true, piercing: true,
    url: "https://halo.wiki.gallery/images/8/86/H5G-Linda%26ARC920.png",
    desc: "1 Tribute. Blue Team sniper. DUAL-WIELD + PIERCING. Below Master Chief."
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
    desc: "WEAPON EQUIP (Lv4+): +900 ATK and PIERCING."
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
    desc: "1 Tribute. Hierarch. Once per turn: Special Summon 1 Honor Guard or Elite from hand in Defense Position."
  },
  cov_mercy: {
    id: "cov_mercy", name: "Prophet of Mercy", faction: "Covenant", cardType: "Monster", subType: "Covenant / Prophet",
    level: 6, atk: 2100, def: 2200, tags: ["Covenant", "Prophet", "Boss"],
    url: "https://halo.wiki.gallery/images/9/93/X_prophet_mercy.jpg",
    desc: "1 Tribute. Hierarch. Face-up Covenant monsters cannot be destroyed by the first card effect each turn (1/TURN global)."
  },
  cov_elite_ranger: {
    id: "cov_elite_ranger", name: "Elite Ranger", faction: "Covenant", cardType: "Monster", subType: "Covenant / Elite",
    level: 5, atk: 2050, def: 1600, tags: ["Covenant", "Elite"], dualWield: true,
    url: "https://halo.wiki.gallery/images/8/84/H2A-SangheiliRanger.jpg",
    desc: "1 Tribute. Aerial Sangheili Ranger. DUAL-WIELD. Below Ultra / Zealot on the Elite ladder."
  },
  cov_elite_ultra: {
    id: "cov_elite_ultra", name: "Elite Ultra", faction: "Covenant", cardType: "Monster", subType: "Covenant / Elite",
    level: 5, atk: 2275, def: 1800, tags: ["Covenant", "Elite"], dualWield: true,
    url: "https://halo.wiki.gallery/images/7/73/H2A_Sangheili_Ultra_2.png",
    desc: "1 Tribute. Between Spec Ops and Zealot on the Elite ladder (Blue < Red < Spec Ops < Ultra < Zealot < Honor Guard). DUAL-WIELD."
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
    tags: ["Covenant", "Equip", "Weapon"],
    url: "https://halo.wiki.gallery/images/9/91/HCEA_Plasma_Rifle.png",
    desc: "WEAPON EQUIP: +350 ATK."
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
    desc: "FIELD: Covenant monsters gain +200 ATK. Flood monsters lose 200 ATK."
  },
  cov_sanghelios: {
    id: "cov_sanghelios", name: "Sanghelios", faction: "Covenant", cardType: "Spell", subType: "Field",
    tags: ["Covenant"],
    url: "https://halo.wiki.gallery/images/d/d8/H5G_Sanghelios_Concept_1.jpg",
    desc: "FIELD: Elite monsters gain +300 ATK/DEF."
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
      "unsc_mac","unsc_amber","unsc_autumn","unsc_drop","unsc_warthog","unsc_flamer","unsc_sniper",
      "neu_bubble","unsc_bomb","unsc_bloodgulch","unsc_bloodgulch"
    ],
    extra: ["unsc_chief_cortana"]
  },
  Covenant: {
    name: "Covenant Armada", faction: "Covenant",
    main: [
      "cov_grunts","cov_grunts","cov_jackal","cov_jackal",
      "cov_blue_elite","cov_blue_elite","cov_red_elite","cov_red_elite",
      "cov_brute","cov_honorguard","cov_hunters",
      "cov_rtas","cov_rtas","cov_arbiter","cov_scarab",
      "cov_schism","cov_schism","cov_phantom","cov_phantom",
      "cov_highcharity","cov_firebomb","cov_sword","cov_carbine",
      "cov_beam_rifle","cov_spiker","cov_brute_shot",
      "cov_lockout","cov_sanghelios","cov_delta_halo","neu_bubble"
    ],
    extra: ["cov_arbiter_rtas"]
  },
  Flood: {
    name: "Flood Infestation", faction: "Flood",
    main: ["fld_infection","fld_swarmer","fld_human_combat","fld_captive","fld_elite_combat","fld_carrier","fld_stalker","fld_ranged","fld_tank","fld_juggernaut","fld_proto_keyes","fld_gravemind","fld_infestation","fld_spore","fld_biomass","fld_dispersal","fld_library","fld_infested_hc","fld_monument","fld_bloom","neu_bubble","fld_infection","fld_swarmer","fld_human_combat","fld_captive","fld_carrier","fld_spore","fld_infestation","fld_monument","fld_biomass"],
    extra: []
  },
  Sentinel: {
    name: "Sentinel Network", faction: "Sentinel",
    main: ["sen_aggressor","sen_watcher","sen_constructor","sen_protector","sen_major","sen_super","sen_enforcer","sen_spark","sen_beam","sen_containment","sen_index","sen_quarantine","sen_array","sen_protocol","sen_assembler","sen_pulse","sen_lockdown","neu_bubble","sen_aggressor","sen_watcher","sen_constructor","sen_protector","sen_major","sen_beam","sen_containment","sen_protocol","sen_assembler","sen_pulse","sen_lockdown","sen_index"],
    extra: []
  }
};
  const FACTION_PACKS = {
  UNSC: [
    {
      id: "unsc_vehicles", short: "VEH", icon: "🚙", name: "Vehicles Pack",
      desc: "Armor, Reach/Mombasa, Warthog Run, Armory, Archer & Desperate Measures",
      cards: ["unsc_foehammer","unsc_forge","unsc_desperate","unsc_scorpion","unsc_kizingo","unsc_reach","unsc_mombasa","unsc_warthog_run","unsc_armory","unsc_archer"]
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
      desc: "Magnum, Spartan Laser, Combat Skulls, Legendary & LASO",
      cards: ["unsc_ma5b","unsc_spnkr","unsc_s2_sniper","unsc_m6d","unsc_spartan_laser","neu_legendary","neu_laso","neu_skull_tilt","neu_skull_catch","neu_skull_famine"]
    }
  ],
  Covenant: [
    {
      id: "cov_vehicles", short: "VEH", icon: "🛸", name: "Vehicles Pack",
      desc: "Brute Minor, Two Scarabs, Spectre/Shade, Jump Pack Brute & vehicles",
      cards: ["cov_brute_minor","cov_twoscarabs","cov_scarab","cov_ghost","cov_banshee","cov_chopper","cov_wraith","cov_spectre","cov_shade","cov_jump_brute"]
    },
    {
      id: "cov_weapons", short: "WPN", icon: "⚔", name: "Weapons Pack",
      desc: "Spec Ops, Ultra, Zealot, Tartarus, Coffins, Rite, Plasma & Needler",
      cards: ["cov_elite_specops","cov_elite_ultra","cov_elite_zealot","cov_jackal_shield","cov_tartarus","cov_elite_coffins","cov_rite_promotion","cov_plasma_rifle","cov_fuel_rod","cov_needler"]
    },
    {
      id: "cov_command", short: "CMD", icon: "★", name: "Command Pack",
      desc: "Prophets, Chieftain, Mantle, Glassing Protocol & Sanghelios rites",
      cards: ["cov_arbiter","cov_rtas","cov_brute_chieftain","cov_truth","cov_regret","cov_mercy","cov_glassing","cov_mantle_arbiter","cov_swords_sanghelios","cov_jiralhanae_rage"]
    },
    {
      id: "cov_support", short: "SUP", icon: "🛡", name: "Support Pack",
      desc: "Drones, Engineer, Skirmisher, Ranger, Stalker & finishers",
      cards: ["cov_drones","cov_skirmisher","cov_engineer","cov_drone_leader","cov_grunt_heavy","cov_brute_stalker","cov_elite_ranger","cov_pink_mist","cov_grunt_suicide","cov_were_it_so_easy"]
    },
    {
      id: "cov_chaos", short: "ARM", icon: "💥", name: "Armory & Chaos",
      desc: "Gravity Hammer, Skulls, Legendary, LASO & Active Camo",
      cards: ["cov_grav_hammer","neu_active_camo","neu_legendary","neu_laso","neu_skull_cowbell","neu_skull_blackeye","neu_skull_mythic","neu_skull_thunderstorm","neu_skull_grunt_bday","neu_killtacular"]
    }
  ],
  Flood: [
    {
      id: "fld_swarm", short: "SWM", icon: "🦠", name: "Infection Swarm",
      desc: "Infection Forms, Combat Forms & Spore Burst",
      cards: ["fld_infection","fld_swarmer","fld_human_combat","fld_captive","fld_carrier","fld_spore","fld_dispersal","fld_bloom","fld_biomass","fld_infestation"]
    },
    {
      id: "fld_pure", short: "PUR", icon: "🧬", name: "Pure Forms",
      desc: "Stalker, Ranged, Tank Pure Forms & Chaos tools",
      cards: ["fld_stalker","fld_ranged","fld_tank","fld_elite_combat","fld_juggernaut","fld_proto_keyes","neu_splatter","neu_plasma_nade","neu_armor_lock","neu_skyjack"]
    },
    {
      id: "fld_bosses", short: "BOS", icon: "🧠", name: "Gravemind Ascendant",
      desc: "Juggernaut, Proto-Keyes, Gravemind & Monument trap",
      cards: ["fld_juggernaut","fld_proto_keyes","fld_gravemind","fld_monument","fld_tank","fld_elite_combat","fld_library","fld_infested_hc","fld_bloom","fld_ranged"]
    },
    {
      id: "fld_fields", short: "FLD", icon: "🏚", name: "Outbreak Fields",
      desc: "The Library, Infested High Charity & Multiplayer Chaos",
      cards: ["fld_library","fld_infested_hc","fld_stalker","neu_betrayal","neu_assassination","neu_plasma_overload","neu_emp","neu_from_grave","neu_hardlight","neu_respawn"]
    },
    {
      id: "fld_chaos", short: "CHS", icon: "💥", name: "Parasite Chaos",
      desc: "Combat Skulls, Legendary, LASO & Killtacular",
      cards: ["neu_legendary","neu_laso","neu_skull_tilt","neu_skull_famine","neu_skull_mythic","neu_skull_cowbell","neu_skull_blackeye","neu_skull_thunderstorm","neu_skull_catch","neu_killtacular"]
    }
  ],
  Sentinel: [
    {
      id: "sen_patrol", short: "PTR", icon: "🔷", name: "Patrol Swarm",
      desc: "Aggressors, Constructors & Protectors",
      cards: ["sen_aggressor","sen_watcher","sen_constructor","sen_protector","sen_beam","sen_assembler","sen_pulse","sen_lockdown","sen_containment","sen_protocol"]
    },
    {
      id: "sen_heavy", short: "HVY", icon: "🛡", name: "Enforcer Guard",
      desc: "Majors, Enforcer, Spark & Index",
      cards: ["sen_major","sen_super","sen_enforcer","sen_spark","sen_index","neu_legendary","neu_laso","neu_skull_tilt","neu_skull_famine","neu_skull_mythic"]
    },
    {
      id: "sen_array_pack", short: "ARY", icon: "⭕", name: "Array Control",
      desc: "Halo Array Activation, Quarantine Zone & Monitor tools",
      cards: ["sen_array","sen_quarantine","sen_spark","sen_super","sen_enforcer","neu_skull_cowbell","neu_skull_blackeye","neu_skull_thunderstorm","neu_hardlight","neu_respawn"]
    },
    {
      id: "sen_protocol_pack", short: "PRT", icon: "⚙", name: "Protocol Suite",
      desc: "Array tools plus Multiplayer Chaos tech",
      cards: ["sen_quarantine","sen_array","neu_splatter","neu_plasma_nade","neu_armor_lock","neu_skyjack","neu_betrayal","neu_assassination","neu_plasma_overload","neu_emp"]
    },
    {
      id: "sen_chaos", short: "CHS", icon: "💥", name: "Monitor Chaos",
      desc: "Combat Skulls, Legendary, LASO & From the Grave",
      cards: ["neu_legendary","neu_laso","neu_skull_tilt","neu_skull_famine","neu_skull_mythic","neu_skull_cowbell","neu_skull_blackeye","neu_skull_thunderstorm","neu_from_grave","neu_respawn"]
    }
  ]
};
  const AI_DIFFICULTIES = {
  Easy:      { name: "Easy",      sub: "Highlight Reel",       startHand: 5, spellCap: 2, setCap: 1, trapSkipRate: 0.40 },
  Normal:    { name: "Normal",    sub: "Standard Tactical",    startHand: 5, spellCap: 4, setCap: 2, trapSkipRate: 0.00 },
  Heroic:    { name: "Heroic",    sub: "Sharp Combos",         startHand: 5, spellCap: 6, setCap: 3, trapSkipRate: 0.00 },
  Legendary: { name: "Legendary", sub: "Death Awaits (6 Hand)",startHand: 6, spellCap: 8, setCap: 4, trapSkipRate: 0.00 }
};
  return { CARD_DB, FACTION_CORES, FACTION_PACKS, AI_DIFFICULTIES, extractedFrom: 'index.html', badgeHint: 'v1.5-2A2' };
});
