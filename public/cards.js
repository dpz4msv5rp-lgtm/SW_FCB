    const CARDS = [
        // ═══════════════════════════════════════════
        // HQ CARDS
        // ═══════════════════════════════════════════
        {
            id:"hq1", set:"new-hope", name:"Massassi Temple", faction:"rebel", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🏛️",
            dur:26, cost:0,
            factionBonus:"All Rebel units gain +1 HP.",
            passive:"At the start of your turn, if you have 3 or fewer units on the Front Line, draw 1 extra card.",
            active:"Cost 3 — Seek: search your deck for any Rebel Infantry or Elite unit and add it to your hand.",
            lore:"Hidden in the jungles of Yavin 4, the ancient Massassi Temple became the beating heart of the Rebellion's desperate gamble against the Empire."
        },
        {
            id:"hq2", set:"new-hope", name:"Tantive IV", faction:"rebel", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🚀",
            dur:22, cost:0,
            factionBonus:"All Rebel units gain +1 HP.",
            passive:"At the start of your turn, if you have a Hero unit on the field, draw 1 extra card.",
            active:"Cost 3 — Diplomatic Immunity: negate the next instance of damage dealt to this HQ this turn. All enemy units are Suppressed until your next turn (the crew broadcasts a distress signal).",
            lore:"The Corellian corvette that carried Leia Organa, two droids, and the hope of the Rebellion — intercepted above Tatooine, but never truly stopped."
        },
        {
            id:"hq3", set:"new-hope", name:"Death Star Command Deck", faction:"empire", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"💀",
            dur:30, cost:0,
            factionBonus:"All Empire units gain +1 ATK.",
            passive:"Once per turn, when an Empire unit destroys an enemy unit, gain 1 Force.",
            active:"Cost 6 — Fortify: reduce all incoming damage to this HQ this turn to 0. Once per game.",
            keywords:["Legendary"],
            lore:"The Death Star — a moon-sized battle station capable of destroying entire planets. For the Emperor, it was not merely a weapon, but a statement of absolute dominion."
        },
        {
            id:"hq4", set:"new-hope", name:"Star Destroyer Bridge", faction:"empire", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"⚔️",
            dur:22, cost:0,
            factionBonus:"All Empire units gain +1 ATK.",
            passive:"At the start of each of your turns, if you have 4 units on your Front Line, gain +2 Force instead of +1.",
            active:"Cost 3 — Intel: look at the top 4 cards of your opponent's deck. You may rearrange them in any order.",
            lore:"From the bridge of an Imperial Star Destroyer, Grand Moff Tarkin ruled not through negotiation but through the demonstration of overwhelming, crushing force."
        },
        
        // ═══════════════════════════════════════════
        // REBEL ALLIANCE — UNITS (Heroes/Villains)
        // ═══════════════════════════════════════════
        {
            id:"r1", set:"new-hope", name:"Luke Skywalker", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"⚔️",
            hp:6, atk:4, fs:1, range:"Melee", slots:2, cost:6,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] Once per turn, after Luke destroys a unit in combat, he may immediately attack again. [Passive] Beginner's Luck: once per game, Luke may use one Force Power requiring FS 2 as if he met the requirement — his instincts briefly exceed his training.",
            lore:"A farm boy from Tatooine who had never heard of the Force a week ago — and somehow keeps surviving anyway."
        },
        {
            id:"r2", set:"new-hope", name:"Princess Leia Organa", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"👑",
            hp:5, atk:3, fs:1, range:"Ranged", slots:2, cost:6,
            keywords:["Legendary"],
            effect:"[Passive] All Rebel units within 1 slot of Leia gain +1 ATK. [Active — Cost 2] Rally: give all Rebel units +1 HP until end of opponent's next turn.",
            lore:"Diplomat, spy, general. Leia Organa carried the Rebellion in her heart long before she carried its plans in an R2 unit."
        },
        {
            id:"r3", set:"new-hope", name:"Han Solo", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🔫",
            hp:6, atk:5, fs:0, range:"Ranged", slots:2, cost:7,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] Han always shoots first — if this unit is targeted by an Attack timing Force Power, Han deals 2 damage to the targeting unit before the effect resolves. [Active — Cost 2] Scoundrel's Luck: negate the next instance of damage dealt to Han this turn.",
            lore:"'Never tell me the odds.' Han Solo proved that sometimes the most dangerous man in the room is the one with nothing to lose."
        },
        {
            id:"r4", set:"new-hope", name:"Obi-Wan Kenobi", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🧙",
            hp:5, atk:3, fs:3, range:"Melee", slots:2, cost:7,
            keywords:["Legendary"],
            effect:"[Passive] Friendly units adjacent to Obi-Wan gain Immunity to Stun. [On Destroy] When Obi-Wan is destroyed, place him in the Force Pool. All Rebel units gain +1 ATK and +1 FS until end of your next turn. He cannot be re-deployed.",
            lore:"If you strike me down, I shall become more powerful than you can possibly imagine."
        },
        {
            id:"r5", set:"new-hope", name:"Chewbacca", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🦁",
            hp:9, atk:4, fs:0, range:"Melee", slots:2, cost:7,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] Chewbacca cannot be Disarmed or Suppressed. [Reactive] When Han Solo would be destroyed, Chewie may step in — redirect the killing blow to himself instead (Chewie takes the damage, Han survives at 1 HP).",
            lore:"The Wookiee co-pilot of the Millennium Falcon. Loyal, fierce, and perfectly capable of ripping arms from their sockets."
        },
        {
            id:"r6", set:"new-hope", name:"R2-D2", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🤖",
            hp:3, atk:1, fs:0, range:"Melee", slots:1, cost:3,
            keywords:["Legendary","Droid"],
            effect:"[Passive] R2 cannot be targeted by Force Powers. [Active — Cost 1] Interface: search your deck for one Equipment card and add it to your hand. [Active — Cost 2] Holo-Transmit: look at the top 3 cards of your deck; keep 1, return the rest in any order.",
            lore:"A little astromech who held the fate of the Rebellion in his dome-shaped head."
        },
        {
            id:"r7", set:"new-hope", name:"C-3PO", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🤖",
            hp:2, atk:0, fs:0, range:"Melee", slots:1, cost:2,
            keywords:["Legendary","Droid"],
            effect:"[Passive] Droids on your side of the field deal 1 less damage from attacks. [Passive] When C-3PO is on the field, you may look at the top card of your deck at any time. [Reactive] Once per turn, when a Droid ally would be destroyed, Threepio warns them — that Droid survives at 1 HP instead.",
            lore:"Fluent in over six million forms of communication. Mostly uses this to explain why everything is going to go horribly wrong."
        },
        
        // ═══════════════════════════════════════════
        // REBEL — ELITE UNITS
        // ═══════════════════════════════════════════
        {
            id:"r8", set:"new-hope", name:"Wedge Antilles", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"✈️",
            hp:5, atk:4, fs:1, range:"Ranged", slots:2, cost:6,
            keywords:["Is Pilot"],
            effect:"[Passive] When piloting a Flying Vehicle, Wedge gains +2 ATK. [Passive] Vehicle Hunter — doubles ATK when attacking Vehicles.",
            lore:"The best pilot the Rebellion never officially had — Wedge Antilles survived the Death Star trench run and lived to fight another day."
        },
        {
            id:"r9", set:"new-hope", name:"Biggs Darklighter", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"✈️",
            hp:4, atk:3, fs:1, range:"Ranged", slots:2, cost:5,
            keywords:["Is Pilot"],
            effect:"[Passive] While Biggs is on the field, Luke Skywalker cannot be targeted by Ranged attacks (enemies must attack Biggs first if possible). [On Deploy] Draw 1 card.",
            lore:"Luke's childhood friend who joined the Rebellion and gave everything to shield his wingman at Yavin."
        },
        {
            id:"r10", set:"new-hope", name:"Gold Leader (Jon \"Dutch\" Vander)", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"✈️",
            hp:5, atk:3, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Is Pilot"],
            effect:"[Passive] All Y-Wing Vehicle cards cost 1 less Force to deploy. [Active — Cost 2] Attack Run: this unit may attack twice this turn, but cannot move or block.",
            lore:"Gold Leader coordinated the first trench run assault on the Death Star — a Y-Wing pilot who knew the mission was a long shot and flew it anyway."
        },
        {
            id:"r11", set:"new-hope", name:"Mon Mothma", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"👩‍💼",
            hp:3, atk:1, fs:1, range:"Melee", slots:2, cost:4,
            keywords:[],
            effect:"[Passive] At the start of your turn, if Mon Mothma is on the field, gain +1 additional Force. [Active — Cost 3] Many Bothans Died: Seek a Location card from your deck and play it immediately without paying its Force cost.",
            lore:"The quiet, unshakeable voice of the Alliance Senate — Mon Mothma turned words into warriors and sacrifice into strategy."
        },
        
        // ═══════════════════════════════════════════
        // REBEL — INFANTRY UNITS
        // ═══════════════════════════════════════════
        {
            id:"r12", set:"new-hope", name:"Rebel Trooper", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🪖",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:[],
            effect:"[Passive] When 3 or more Rebel Troopers are on the Front Line simultaneously, they each gain +1 ATK.",
            lore:"Ordinary men and women who chose to fight for something bigger than themselves."
        },
        {
            id:"r13", set:"new-hope", name:"Rebel Commando", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🪖",
            hp:3, atk:3, fs:0, range:"Ranged", slots:1, cost:4,
            keywords:[],
            effect:"[On Deploy] Choose one: Stun an enemy unit for 1 turn, OR deal 2 damage to an enemy Location.",
            lore:"Specially trained for infiltration and sabotage. They strike fast, hit hard, and vanish before the Empire can respond."
        },
        {
            id:"r14", set:"new-hope", name:"Rebel Scout", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🔭",
            hp:2, atk:2, fs:0, range:"Ranged", slots:1, cost:2,
            keywords:[],
            effect:"[On Deploy] Look at your opponent's hand. [Passive] This unit's attacks cannot be intercepted by Flying units.",
            lore:"Speed and information are a rebel's best weapons. Scouts move ahead of the fleet and send back what the Empire least wants known."
        },
        {
            id:"r15", set:"new-hope", name:"Alliance Medic", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"⚕️",
            hp:2, atk:1, fs:1, range:"Melee", slots:1, cost:3,
            keywords:[],
            effect:"[Active — Cost 1] Field Triage: restore 2 HP to a friendly unit (up to its base max). [Passive] When a Rebel unit adjacent to this medic would be destroyed, it instead survives at 1 HP once per turn.",
            lore:"The unsung heroes of the Rebel Alliance — those who put the wounded back on their feet to fight again."
        },
        {
            id:"r16", set:"new-hope", name:"Rebel Pilot", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"✈️",
            hp:3, atk:2, fs:1, range:"Ranged", slots:1, cost:3,
            keywords:["Is Pilot"],
            effect:"[Passive] When piloting a Vehicle, this unit gains +1 ATK and +1 HP on top of the Vehicle's stats.",
            lore:"Every pilot in Red or Gold Squadron earned their wings through courage rather than breeding."
        },
        {
            id:"r17", set:"new-hope", name:"Alderaanian Guard", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🛡️",
            hp:4, atk:2, fs:0, range:"Melee", slots:1, cost:3,
            keywords:[],
            effect:"[Passive] This unit cannot be Disarmed. [Reactive] When Princess Leia Organa would take damage, redirect up to 3 of that damage to this unit instead.",
            lore:"The honor guard of Alderaan — soldiers who swore an oath to a planet that no longer exists."
        },
        {
            id:"r18", set:"new-hope", name:"Bothan Spy", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🕵️",
            hp:2, atk:2, fs:0, range:"Melee", slots:1, cost:3,
            keywords:[],
            effect:"[On Deploy] Intel: look at the top 3 cards of your opponent's deck. You may discard 1 of them. [Passive] This unit cannot be targeted by Force Powers with Influence type.",
            lore:"Many Bothans died to bring the Alliance this information."
        },
        {
            id:"r19", set:"new-hope", name:"Yavin Ground Crew", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🔧",
            hp:2, atk:1, fs:0, range:"Melee", slots:1, cost:2,
            keywords:[],
            effect:"[Active — Cost 1] Emergency Refit: attach an Equipment card from your hand to a friendly unit without spending additional Force. [Passive] Vehicle cards cost 1 less Force to deploy while this unit is on the field.",
            lore:"The ground crew who kept X-Wings flying on baling wire, prayer, and an intimate knowledge of fusion reactors."
        },
        {
            id:"r20", set:"new-hope", name:"Mon Cal Technician", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🐟",
            hp:2, atk:1, fs:0, range:"Melee", slots:1, cost:2,
            keywords:[],
            effect:"[Active — Cost 1] Repair: restore 3 HP to a friendly Vehicle (the Vehicle's unit card, up to its base HP). [Passive] Flying Vehicles on your side gain +1 HP.",
            lore:"The Mon Calamari built starships for peace. When the Empire came, they built them for war."
        },
        
        // ═══════════════════════════════════════════
        // REBEL — DROIDS
        // ═══════════════════════════════════════════
        {
            id:"r21", set:"new-hope", name:"Astromech Droid (R5-D4)", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🤖",
            hp:2, atk:0, fs:0, range:"Melee", slots:1, cost:2,
            keywords:["Droid"],
            effect:"[Active — Cost 1] Patch Run: restore 2 HP to a friendly Vehicle. [On Destroy] When this unit is destroyed, the closest friendly Pilot unit gains +1 ATK for the remainder of the game (permanent).",
            lore:"A bad motivator and a moment of bad luck — or perhaps a quiet act of fate."
        },
        {
            id:"r22", set:"new-hope", name:"Rebel Battle Droid (Protocol Override)", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🤖",
            hp:3, atk:2, fs:0, range:"Melee", slots:1, cost:3,
            keywords:["Droid"],
            effect:"[Passive] When this unit destroys an enemy Droid unit, gain 1 Force. [Passive] Immune to all status effects.",
            lore:"Reprogrammed and repurposed — a reminder that loyalty is software, not hardware."
        },
        
        // ═══════════════════════════════════════════
        // REBEL — LOCATIONS
        // ═══════════════════════════════════════════
        {
            id:"r23", set:"new-hope", name:"Yavin 4 Jungle Base", faction:"rebel", type:"Location", subtype:"Location",
            art:"art-rebel-location", icon:"🌴",
            dur:10, cost:3,
            effect:"[Passive] At the start of your turn, if this location is standing, gain +1 Force. [Spawn] Rebel Troopers and Rebel Pilots can be deployed from this location for 1 less Force. [Triggered] When a Rebel unit is destroyed, draw 1 card.",
            lore:"The jungle world of Yavin 4 hid the Rebellion's greatest secret and bore witness to its greatest victory."
        },
        {
            id:"r24", set:"new-hope", name:"Rebel Hangar Bay", faction:"rebel", type:"Location", subtype:"Location",
            art:"art-rebel-location", icon:"🏭",
            dur:8, cost:3,
            effect:"[Passive] All Rebel Vehicle cards cost 1 less Force. [Active — Cost 2] Emergency Launch: deploy a Vehicle card from your hand to a Pilot unit immediately, without spending the Vehicle's Force cost (once per turn).",
            lore:"The hangar bays of Alliance frigates were never quiet — always another ship to repair, rearm, or mourn."
        },
        {
            id:"r25", set:"new-hope", name:"Rebel War Room", faction:"rebel", type:"Location", subtype:"Location",
            art:"art-rebel-location", icon:"🗺️",
            dur:7, cost:2,
            effect:"[Passive] During your Deploy phase, you may look at the top 2 cards of your deck. You may put one in your hand (discard the other). [Active — Cost 3] Battle Plan: draw 3 cards. This destroys the War Room immediately after.",
            lore:"The holographic table at the center of every Rebel command room — the place where desperate odds were turned into desperate plans."
        },
        {
            id:"r26", set:"new-hope", name:"Mos Eisley Cantina", faction:"rebel", type:"Location", subtype:"Location",
            art:"art-rebel-location", icon:"🍺",
            dur:6, cost:2,
            effect:"[Passive] Once per turn, you may deploy a Bounty Hunter unit as if it were a Rebel unit (it gains the Rebel tag and benefits from Rebel HQ bonuses). [Active — Cost 2] You're Not From Around Here: Disarm target enemy unit for 1 turn.",
            lore:"A wretched hive of scum and villainy — and the place where the Rebellion found its most unlikely heroes."
        },
        {
            id:"r27", set:"new-hope", name:"Echo Base (Hoth)", faction:"rebel", type:"Location", subtype:"Location",
            art:"art-rebel-location", icon:"🧊",
            dur:12, cost:4,
            effect:"[Passive] All Rebel units gain +1 HP. [Passive] Empire units that enter your Front Line are Immobilized for 1 turn. [Active — Cost 3] Evacuation Protocol: return up to 2 friendly units from the field to your hand.",
            lore:"Cut into the glaciers of Hoth, Echo Base became both sanctuary and battleground — a bolt hole that could not hold forever."
        },
        {
            id:"r28", set:"new-hope", name:"Rebel Medical Frigate", faction:"rebel", type:"Location", subtype:"Location",
            art:"art-rebel-location", icon:"🚑",
            dur:8, cost:3,
            effect:"[Passive] At the end of your turn, restore 1 HP to every damaged Rebel unit on the field. [Active — Cost 3] Emergency Surgery: fully restore 1 friendly unit to its base HP. That unit cannot attack next turn.",
            lore:"The battered ships that followed the fleet, receiving the wounded and returning them — sometimes — to the fight."
        },
        {
            id:"r29", set:"new-hope", name:"Jedi Archive Ruins", faction:"rebel", type:"Location", subtype:"Location",
            art:"art-rebel-location", icon:"📚",
            dur:6, cost:2,
            effect:"[Passive] Once per game, you may retrieve a Force Power card from your discard pile and add it to your hand. [Active — Cost 2] Ancient Knowledge: give a friendly unit with FS 1+ a permanent +1 FS (max 3).",
            lore:"Scattered remnants of the old Order — enough to teach a student to feel the Force, but not nearly enough to master it."
        },
        
        // ═══════════════════════════════════════════
        // REBEL — VEHICLES
        // ═══════════════════════════════════════════
        {
            id:"r30", set:"new-hope", name:"X-Wing Starfighter", faction:"rebel", type:"Vehicle", subtype:"Vehicle",
            art:"art-rebel-vehicle", icon:"✈️",
            hp:5, atk:4, range:"Ranged", cost:5,
            keywords:["Flying"],
            effect:"[Passive] While piloted by a unit with FS 1+, this Vehicle gains +1 ATK. [Eject 2] Pilot survives at 2 HP when destroyed.",
            lore:"The workhorse of the Rebel fleet — four laser cannons, proton torpedoes, and an astromech socket for the droid who'd get you home."
        },
        {
            id:"r31", set:"new-hope", name:"Y-Wing Starfighter", faction:"rebel", type:"Vehicle", subtype:"Vehicle",
            art:"art-rebel-vehicle", icon:"✈️",
            hp:6, atk:3, range:"Ranged", cost:5,
            keywords:["Flying"],
            effect:"[Passive] This Vehicle's attacks ignore Protect effects. [Active — Cost 2] Ion Cannon: deal 3 damage to target Location or HQ, ignoring any damage reduction. [Eject 1]",
            lore:"Old, slow, and built like a flying tank — the Y-Wing lacked grace, but it didn't need grace to deliver a proton bomb."
        },
        {
            id:"r32", set:"new-hope", name:"Millennium Falcon", faction:"rebel", type:"Vehicle", subtype:"Vehicle",
            art:"art-rebel-vehicle", icon:"🚀",
            hp:8, atk:5, range:"Ranged", cost:8,
            keywords:["Flying","Legendary"],
            effect:"[Passive] The Falcon can only be piloted by Han Solo or Chewbacca. While piloted by Han Solo, it gains +2 ATK and 'Han Shoots First' — if targeted by an Attack timing reaction, deal 3 damage to the targeting unit first. [Eject 3 — Han only]",
            lore:"She may not look like much, but she's got it where it counts."
        },
        {
            id:"r33", set:"new-hope", name:"Snowspeeder", faction:"rebel", type:"Vehicle", subtype:"Vehicle",
            art:"art-rebel-vehicle", icon:"🚁",
            hp:3, atk:3, range:"Ranged", cost:3,
            keywords:["Flying"],
            effect:"[Passive] Vehicle Hunter — doubles ATK when attacking Vehicles. [Active — Cost 2] Tow Cable: Immobilize and deal 4 damage to target Ground Vehicle. [Bound] Pilot is destroyed with vehicle; −1 Force Cost.",
            lore:"Converted civilian airspeeders were never meant to fight AT-ATs. The pilots who tried it anyway became legends."
        },
        {
            id:"r34", set:"new-hope", name:"T-16 Skyhopper", faction:"rebel", type:"Vehicle", subtype:"Vehicle",
            art:"art-rebel-vehicle", icon:"🛩️",
            hp:3, atk:2, range:"Ranged", cost:3,
            keywords:["Flying"],
            effect:"[Passive] The piloting unit may reposition twice per turn while mounted in this vehicle. [On Deploy] Draw 1 card.",
            lore:"Luke spent his teenage years bull's-eyeing womp rats in one of these. Two meters wide. Hard to miss — if you knew the target."
        },
        
        // ═══════════════════════════════════════════
        // REBEL — EQUIPMENT
        // ═══════════════════════════════════════════
        {
            id:"r35", set:"new-hope", name:"DL-44 Heavy Blaster", faction:"rebel", type:"Equipment", subtype:"Equipment",
            art:"art-rebel-unit", icon:"🔫",
            cost:2,
            effect:"[Equip — 1 slot] +2 ATK. [Passive] Once per turn, after this unit attacks, it may attack again for 1 Force. If equipped on Han Solo, the extra attack costs 0 Force.",
            lore:"Han Solo's signature sidearm — a blaster that fired first, fired fast, and asked questions never."
        },
        {
            id:"r36", set:"new-hope", name:"Rebel Flak Jacket", faction:"rebel", type:"Equipment", subtype:"Equipment",
            art:"art-rebel-unit", icon:"🛡️",
            cost:1,
            effect:"[Equip — 1 slot] +2 HP. [Passive] The first time this unit takes damage each turn, reduce that damage by 1.",
            lore:"It won't stop a lightsaber. It might stop a stormtrooper's blaster bolt — and that's good enough."
        },
        {
            id:"r37", set:"new-hope", name:"Macrobinoculars", faction:"rebel", type:"Equipment", subtype:"Equipment",
            art:"art-rebel-unit", icon:"🔭",
            cost:1,
            effect:"[Equip — 1 slot] [Passive] This unit gains Ranged range if it had Melee. [Active — Cost 1] Scan: look at the top 2 cards of your opponent's deck.",
            lore:"Standard Alliance field kit — knowing what's coming over the ridge is half the battle."
        },
        {
            id:"r38", set:"new-hope", name:"Proton Torpedo Pack", faction:"rebel", type:"Equipment", subtype:"Equipment",
            art:"art-rebel-unit", icon:"💥",
            cost:3,
            effect:"[Equip — 1 slot — Is Pilot only] [Active — Cost 2, Once per game] Fire Torpedoes: deal 6 damage to target Location or HQ, ignoring all damage reduction. If targeted at the Death Star HQ, deal 10 damage instead.",
            lore:"Two meters wide. Use the Force."
        },
        {
            id:"r39", set:"new-hope", name:"Lightsaber (Blue)", faction:"rebel", type:"Equipment", subtype:"Equipment",
            art:"art-rebel-unit", icon:"💙",
            cost:3,
            effect:"[Equip — 1 slot — FS 1+ only] +3 ATK. [Passive] Attacks from this unit bypass Protect effects. [Passive] This unit is immune to Disarm.",
            lore:"Anakin Skywalker's lightsaber — lost on Bespin, found again, and destined for a new hand."
        },
        {
            id:"r40", set:"new-hope", name:"Thermal Detonator", faction:"rebel", type:"Equipment", subtype:"Equipment",
            art:"art-rebel-unit", icon:"💣",
            cost:2,
            effect:"[Equip — 1 slot] [Active — Cost 0, Once per game, On Destroy] Detonate: when the equipped unit is destroyed, deal 3 damage to all adjacent enemy units and the unit that destroyed them.",
            lore:"A small, silver ball with a very large opinion about personal space."
        },
        {
            id:"r41", set:"new-hope", name:"Stormtrooper Disguise", faction:"rebel", type:"Equipment", subtype:"Equipment",
            art:"art-rebel-unit", icon:"🪖",
            cost:2,
            effect:"[Equip — 1 slot] [Passive] Enemy Force Powers with type Influence cannot target this unit. [Active — Cost 0, Once] Reveal: remove disguise and deal 2 damage to target enemy unit (shock from the deception). Draw 1 card.",
            lore:"Someone had to volunteer to put on the white armor. It was a terrible idea. It worked perfectly."
        },
        
        // ═══════════════════════════════════════════
        // GALACTIC EMPIRE — HEROES/VILLAINS
        // ═══════════════════════════════════════════
        {
            id:"e1", set:"new-hope", name:"Darth Vader", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"😈",
            hp:8, atk:6, fs:3, range:"Melee", slots:2, cost:9,
            keywords:["Legendary","Is Pilot","Redeemable"],
            effect:"[Passive] Vader cannot be targeted by Force Powers with FS lower than 3. [Passive] When Vader destroys a unit, all enemy units are Suppressed until start of opponent's next turn. [Active — Cost 2] Force Choke: deal 3 damage to target unit; it cannot attack next turn.",
            lore:"'I find your lack of faith disturbing.' The Dark Lord of the Sith — servant of the Emperor, fallen father, and the galaxy's most terrifying instrument of will."
        },
        {
            id:"e2", set:"new-hope", name:"Grand Moff Tarkin", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🎖️",
            hp:4, atk:2, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Legendary"],
            effect:"[Passive] While Tarkin is on the field, Empire units gain +1 ATK. [Passive] The Death Star HQ's Active ability costs 2 less Force. [Active — Cost 3] Terminate with Extreme Prejudice: destroy target enemy Location immediately.",
            lore:"'Evacuate? In our moment of triumph?' Grand Moff Tarkin preferred power to safety, and the galaxy paid for his certainty."
        },
        {
            id:"e3", set:"new-hope", name:"General Tagge", faction:"empire", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"🎖️",
            hp:3, atk:2, fs:0, range:"Ranged", slots:2, cost:4,
            keywords:[],
            effect:"[Passive] Once per turn, when an Empire unit would take damage, reduce that damage by 1. [Active — Cost 2] Tactical Regroup: reposition up to 2 friendly units simultaneously (counts as both units' repositions for the turn).",
            lore:"One of the few Imperial commanders cautious enough to survive. His warnings went unheeded — and he was right."
        },
        
        // ═══════════════════════════════════════════
        // EMPIRE — ELITE / INFANTRY UNITS
        // ═══════════════════════════════════════════
        {
            id:"e4", set:"new-hope", name:"Imperial TIE Ace", faction:"empire", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"✈️",
            hp:4, atk:4, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Is Pilot"],
            effect:"[Passive] When piloting a Flying Vehicle, this unit gains +1 ATK. Vehicle Hunter — doubles ATK vs Vehicles.",
            lore:"The Empire's best pilots flew without shields, trading survival odds for raw speed and aggression."
        },
        {
            id:"e5", set:"new-hope", name:"Stormtrooper Squad", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🪖",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:[],
            effect:"[Passive] When 3 or more Stormtrooper units are on the field, they each gain +1 HP. [On Deploy — Cost 1] Fire Discipline: Stun target enemy unit for 1 turn.",
            lore:"Precision training. Standard-issue armour. An inexplicably poor hit rate. They more than compensate in numbers."
        },
        {
            id:"e6", set:"new-hope", name:"Imperial Officer", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🎖️",
            hp:2, atk:1, fs:0, range:"Melee", slots:1, cost:2,
            keywords:[],
            effect:"[Passive] All Empire Infantry units on the field gain +1 ATK. [On Deploy] Gain 1 Force.",
            lore:"The men who kept the machine running — terrified of failure and just as terrified of success that outshone a superior."
        },
        {
            id:"e7", set:"new-hope", name:"Imperial Navy Trooper", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🪖",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:[],
            effect:"[Passive] This unit deals +1 damage to Rebel units. [Passive] Cannot be Disarmed.",
            lore:"Stationed aboard capital ships and battle stations — trained to repel boarders and believe in the Empire's invincibility."
        },
        {
            id:"e8", set:"new-hope", name:"Death Star Trooper", faction:"empire", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"⬛",
            hp:4, atk:3, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:[],
            effect:"[Passive] While this unit shares the Front Line with an Empire Location, it gains +1 ATK and +1 HP (fighting on home ground). [Passive] When an enemy unit attacks your HQ, this unit may intercept the attack once per turn, taking the damage instead.",
            lore:"The black-uniformed troopers who manned the Death Star's corridors, gun batteries and control rooms — the disciplined operators behind the Empire's ultimate weapon."
        },
        {
            id:"e9", set:"new-hope", name:"Imperial Spy", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🕵️",
            hp:2, atk:1, fs:0, range:"Melee", slots:1, cost:3,
            keywords:[],
            effect:"[On Deploy] Intel: look at your opponent's entire hand. [Passive] This unit cannot be targeted by enemy Force Powers or abilities while any other friendly unit occupies the Front Line (cover identity). [Active — Cost 2] Exposed: reveal one card from your opponent's hand to both players — that card costs 1 more Force to play this turn.",
            lore:"The Empire's eyes on every planet — merchants, bureaucrats, dock workers. They reported everything, and were never seen doing it."
        },
        {
            id:"e10", set:"new-hope", name:"Imperial Gunner", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🎯",
            hp:3, atk:3, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:["Is Pilot"],
            effect:"[Passive] While this unit is stationed on a Location, it gains +1 ATK (manning fixed batteries). [Passive] This unit's attacks can target Locations even when the Front Line is not empty. [Active — Cost 1] Precision Fire: this attack deals +2 damage but this unit cannot attack again this turn.",
            lore:"The black-helmeted specialists who manned the Death Star's turbolaser towers — trained to hit targets moving at starfighter speeds."
        },
        
        // ═══════════════════════════════════════════
        // EMPIRE — LOCATIONS
        // ═══════════════════════════════════════════
        {
            id:"e11", set:"new-hope", name:"Death Star Superlaser Control", faction:"empire", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"💀",
            dur:10, cost:5,
            keywords:["Legendary"],
            effect:"[Passive] While this location stands, all Empire units gain +1 ATK. [Active — Cost 6, Once per game] FIRE: destroy target enemy Location immediately and deal 5 damage to the enemy HQ. You must have Tarkin or Vader on the field to activate this ability.",
            lore:"The overbridge where the Death Star's superlaser was aimed and fired. A room that smelled of fear and imperial certainty."
        },
        {
            id:"e12", set:"new-hope", name:"Imperial Detention Block AA-23", faction:"empire", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"🔒",
            dur:8, cost:3,
            effect:"[Passive] At the start of your turn, Suppress one enemy unit of your choice for 1 turn. [Active — Cost 3] Interrogation: deal 2 damage to target enemy unit and look at your opponent's hand.",
            lore:"Level five. Detention block AA-23. The place that held a Princess, a hope, and a rescue mission that nearly fell apart at every step."
        },
        {
            id:"e13", set:"new-hope", name:"Star Destroyer Hangar Bay", faction:"empire", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"🏭",
            dur:9, cost:3,
            effect:"[Passive] TIE Fighter and TIE Interceptor cards cost 1 less Force. [Active — Cost 2] Launch Fighters: deploy one TIE Fighter from your deck or hand to the field immediately.",
            lore:"The echoing steel bays of Imperial Star Destroyers launched wings of TIE fighters with clockwork Imperial efficiency."
        },
        {
            id:"e14", set:"new-hope", name:"Imperial Intelligence Outpost", faction:"empire", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"📡",
            dur:7, cost:2,
            effect:"[Passive] At the start of each of your turns, look at the top card of your opponent's deck (revealed to both players). [Active — Cost 2] Counter-Intel: discard the top 2 cards of your opponent's deck.",
            lore:"The Empire's intelligence network was vast, efficient, and not above seeding disinformation into Rebel channels."
        },
        
        // ═══════════════════════════════════════════
        // EMPIRE — VEHICLES
        // ═══════════════════════════════════════════
        {
            id:"e15", set:"new-hope", name:"TIE Fighter", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🔳",
            hp:3, atk:3, range:"Ranged", cost:4,
            keywords:["Flying","Bound"],
            effect:"[Passive] This vehicle costs 1 less Force (Bound discount). [Passive] Vehicle Hunter — doubles ATK vs Rebel Flying Vehicles. [Bound] Pilot destroyed with vehicle.",
            lore:"Fast, fragile, and terrifyingly numerous — the TIE Fighter was the Empire's answer to the question of how to fill a sky with menace."
        },
        {
            id:"e16", set:"new-hope", name:"TIE Advanced x1", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🔳",
            hp:5, atk:5, range:"Ranged", cost:7,
            keywords:["Flying","Legendary"],
            effect:"[Passive] Can only be piloted by Darth Vader. Vader gains an additional +2 ATK and FS abilities while in this vehicle. [Passive] Vehicle Hunter. [Eject 3 — Vader only] Vader survives at 3 HP.",
            lore:"Vader's personal craft — more dangerous, more shielded, and more feared than anything else in the sky over Yavin."
        },
        {
            id:"e17", set:"new-hope", name:"Imperial Troop Carrier", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🚌",
            hp:5, atk:3, range:"Ranged", cost:4,
            keywords:["Ground"],
            effect:"[On Deploy] Deploy one Empire Infantry unit from your hand directly to the Front Line at no Force cost (the carrier delivers its troops). [Passive] When this vehicle is destroyed, all embarked Infantry units survive in any open Front Line slots.",
            lore:"The workhorse of Imperial ground deployment — armoured transports that rolled stormtroopers from landing zones straight into position."
        },
        {
            id:"e18", set:"new-hope", name:"Devastator (Imperial Star Destroyer)", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"⛵",
            hp:9, atk:5, range:"Ranged", cost:8,
            keywords:["Flying","Legendary"],
            effect:"[Passive] Can only be piloted by Darth Vader or an Imperial Officer. [Passive] At the start of your turn, Suppress one enemy unit of your choice (the Devastator's guns train on whoever moves). [Passive] When the Devastator enters play, draw 1 card and gain 2 Force (blockade established). [Eject 2]",
            lore:"The first thing the crew of the Tantive IV saw was a shadow blotting out the stars — and then the hull began to buckle."
        },
        
        // ═══════════════════════════════════════════
        // EMPIRE — EQUIPMENT
        // ═══════════════════════════════════════════
        {
            id:"e19", set:"new-hope", name:"E-11 Blaster Rifle", faction:"empire", type:"Equipment", subtype:"Equipment",
            art:"art-empire-unit", icon:"🔫",
            cost:2,
            effect:"[Equip — 1 slot] +2 ATK, range becomes Ranged. [Passive] When this unit attacks, it may target any Front Line unit (ignoring adjacency rules for Melee).",
            lore:"Standard-issue Imperial blaster. Accurate enough in theory. In practice, rebels seemed inexplicably immune."
        },
        {
            id:"e20", set:"new-hope", name:"Stormtrooper Armor", faction:"empire", type:"Equipment", subtype:"Equipment",
            art:"art-empire-unit", icon:"🪖",
            cost:1,
            effect:"[Equip — 1 slot] +2 HP. [Passive] This unit is immune to Stun. [Passive] Expose effects have no extra damage bonus on this unit.",
            lore:"Instantly recognisable, surprisingly durable against everything except the story's protagonists."
        },
        {
            id:"e21", set:"new-hope", name:"Lightsaber (Red)", faction:"empire", type:"Equipment", subtype:"Equipment",
            art:"art-empire-unit", icon:"❤️",
            cost:3,
            effect:"[Equip — 1 slot — FS 2+ only] +3 ATK. [Passive] Attacks pierce Protect effects. [Passive] When this unit destroys an enemy unit, gain 1 Force.",
            lore:"The crimson blade — forged through a ritual of pain and domination, a weapon that bends the kyber crystal to its user's will."
        },
        {
            id:"e22", set:"new-hope", name:"Imperial Restraining Bolt", faction:"empire", type:"Equipment", subtype:"Equipment",
            art:"art-empire-unit", icon:"⚙️",
            cost:2,
            effect:"[Equip on ENEMY Droid unit — 1 slot] Target enemy Droid unit is Suppressed and Immobilized permanently until this equipment is removed. You control when that unit attacks (Influence effect).",
            lore:"A small disc. Absolute compliance. The Empire's simplest solution to the problem of machine autonomy."
        },
        
        // ═══════════════════════════════════════════
        // FORCE POWERS (Neutral / Light / Dark)
        // ═══════════════════════════════════════════
        {
            id:"f1", set:"new-hope", name:"Use the Force", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"✨",
            fs:2, cost:3,
            timing:"Prep", targeting:"Self",
            keywords:["One-Use"],
            effect:"The channelling unit gains +3 ATK and +2 HP until end of your next turn. If the channeller is Luke Skywalker, also draw 2 cards.",
            lore:"'Let go, Luke. Trust me.' The moment a farm boy became something the galaxy hadn't seen in a generation."
        },
        {
            id:"f2", set:"new-hope", name:"Mind Trick", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🌀",
            fs:2, cost:3,
            timing:"Prep", targeting:"Influence",
            keywords:["One-Use"],
            effect:"Target enemy unit with FS 0 or 1 is placed under your control for 1 turn. It attacks a target of your choosing. It returns to its owner's control at end of the turn.",
            lore:"'These aren't the droids you're looking for.' The weak-minded never knew what had happened to them."
        },
        {
            id:"f3", set:"new-hope", name:"Force Push", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"💨",
            fs:1, cost:2,
            timing:"Attack", targeting:"Influence",
            keywords:["One-Use","Reactive"],
            effect:"Deal 2 damage to target unit and Immobilize it for 1 turn. If used as a reaction to an incoming attack, also negate that attack entirely.",
            lore:"A wave of invisible force, raw and sudden — enough to send a soldier across the room and leave him wondering what hit him."
        },
        {
            id:"f4", set:"new-hope", name:"Force Heal", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"💚",
            fs:1, cost:2,
            timing:"Prep", targeting:"Channel",
            keywords:["Reusable"],
            effect:"Restore 4 HP to target friendly unit (up to its base max). If channelled by a unit with FS 3, restore to full HP instead.",
            lore:"The light side of the Force nurtures as much as it protects — a rare gift in a war that preferred weapons."
        },
        {
            id:"f5", set:"new-hope", name:"Force Lightning", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"⚡",
            fs:3, cost:4,
            timing:"Attack", targeting:"Influence",
            keywords:["One-Use","Reactive"],
            effect:"Deal 4 damage to target unit. If the target has FS 2 or lower, also apply Corrupt for 2 turns. Can be used as a reaction to block an incoming attack — the attack is negated and the attacking unit takes 4 damage.",
            lore:"The Emperor's most intimate expression of power — electricity generated not by machines, but by malice given form."
        },
        {
            id:"f6", set:"new-hope", name:"Battle Meditation", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🧘",
            fs:2, cost:4,
            timing:"Prep", targeting:"Channel",
            keywords:["Reusable"],
            effect:"All friendly units gain +1 ATK and +1 HP until end of your next turn. All enemy units are Suppressed until end of your current turn.",
            lore:"Through the Force, a master could turn the tide of battle — not with a blade, but with clarity poured into a hundred soldiers at once."
        },
        {
            id:"f7", set:"new-hope", name:"Saber Throw", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🌀",
            fs:2, cost:3,
            timing:"Attack", targeting:"Influence",
            keywords:["One-Use"],
            effect:"Deal ATK damage to target unit (uses the channelling unit's ATK value). This attack bypasses Flying interception and Protect effects. The channelling unit cannot attack this turn.",
            lore:"A lightsaber thrown with the Force — spinning through the air like a disc of light, impossible to intercept."
        },
        {
            id:"f8", set:"new-hope", name:"Disrupt", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🚫",
            fs:1, cost:2,
            timing:"Attack", targeting:"Influence",
            keywords:["One-Use","Reactive"],
            effect:"Cancel an opponent's Force Power mid-resolution. The cancelled Force Power is discarded. Draw 1 card.",
            lore:"The Force can be turned against itself — a current redirected, a wave blocked. Every action has a counter-move."
        },
        // ═══════════════════════════════════════════
        // SHADOWS OF THE EMPIRE — HQ CARDS
        // ═══════════════════════════════════════════
        {
            id:"s_hq1", set:"shadows", name:"Temple of Pomojema (Mimban)", faction:"rebel", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🏚️",
            dur:24, cost:0,
            factionBonus:"All Rebel units with FS 1+ gain +1 FS (max 3).",
            passive:"While the Kaiburr Crystal is anywhere on your field, all your Force Powers cost 1 less Force (minimum 1).",
            active:"Cost 3 — Seek: search your deck for any Force Power card or the Kaiburr Crystal and add it to your hand.",
            source:"Splinter of the Mind's Eye (Alan Dean Foster, Del Rey, Feb 1978) — the ruined jungle temple on Mimban housing the Kaiburr Crystal.",
            lore:"Buried in the swamp-jungles of Mimban, the forgotten temple held a shard of pure Force — and became the stage for Luke's first true duel with the Dark Lord."
        },
        {
            id:"s_hq2", set:"shadows", name:"Executrix (Vader's Star Destroyer)", faction:"empire", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"⚓",
            dur:28, cost:0,
            factionBonus:"All Empire units gain +1 ATK.",
            passive:"Once per turn, when an Empire unit is destroyed, you may deal 1 damage to any enemy unit (the Dark Lord does not tolerate failure).",
            active:"Cost 4 — Hunt the Rebels: Seek any Bounty Hunter or Villain unit from your deck and reduce its deploy cost by 2 this turn.",
            source:"Marvel Star Wars (1977) — the Executrix served as Darth Vader's flagship in the early comic continuity.",
            lore:"From the bridge of the Executrix, Darth Vader pursued the Rebels who had humiliated the Empire above Yavin — relentless, patient, and utterly without mercy."
        },
        
        // ═══════════════════════════════════════════
        // SHADOWS — REBEL HEROES / UNITS
        // ═══════════════════════════════════════════
        {
            id:"s1", set:"shadows", name:"Halla", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🔮",
            hp:3, atk:1, fs:2, range:"Melee", slots:2, cost:5,
            keywords:["Legendary"],
            effect:"[Passive] All friendly units gain +1 FS while Halla is on the field (max 3). [Active — Cost 2] Crystal Sense: Seek the Kaiburr Crystal or any Force Power from your deck and add it to your hand.",
            source:"Splinter of the Mind's Eye (1978) — Halla, the old, marginally Force-sensitive woman who guides Luke and Leia to the Kaiburr Crystal.",
            lore:"A wandering old woman with just a splinter of the Force in her — enough to feel the Kaiburr Crystal calling, and enough to know its danger."
        },
        {
            id:"s2", set:"shadows", name:"Luke Skywalker (Mimban)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"⚔️",
            hp:6, atk:4, fs:2, range:"Melee", slots:2, cost:7,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] While the Kaiburr Crystal is on your field, Luke gains +1 FS and +2 ATK. [Reactive] When Luke duels (attacks or is attacked by) Darth Vader, Luke deals +2 damage and ignores Vader's damage reduction.",
            source:"Splinter of the Mind's Eye (1978) — Luke, his Force ability awakening on Mimban, dueling Vader in the temple.",
            lore:"On Mimban, Luke felt the Force grow in him for the first time since Obi-Wan's death — and raised his father's blade against the Dark Lord."
        },
        {
            id:"s3", set:"shadows", name:"Leia Organa (Mimban)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"👑",
            hp:5, atk:3, fs:1, range:"Melee", slots:2, cost:6,
            keywords:["Legendary"],
            effect:"[Passive] When Leia holds the Kaiburr Crystal (Equipment), she may channel Force Powers requiring FS 2. [Active — Cost 2] Defiance: a friendly unit gains +2 ATK and immunity to Stun until end of turn.",
            source:"Splinter of the Mind's Eye (1978) — Leia fights at Luke's side on Mimban and briefly wields the Force through the crystal.",
            lore:"Hardened by Alderaan and the Death Star, Leia met the swamps of Mimban with a blaster in hand and steel in her spine."
        },
        {
            id:"s4", set:"shadows", name:"Jaxxon", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🐰",
            hp:4, atk:4, fs:0, range:"Melee", slots:2, cost:5,
            keywords:[],
            effect:"[Passive] Jaxxon may reposition twice per turn (he's absurdly fast). [Passive] When Jaxxon attacks an adjacent unit, he may also deal 1 damage to a second adjacent enemy unit.",
            source:"Marvel Star Wars (1977) #8 'Eight for Aduba-3' — Jaxxon, the green Lepi gunslinger Han recruits.",
            lore:"A six-foot green rabbit with a blaster, an attitude, and a mean streak a parsec wide. Don't call him cute."
        },
        {
            id:"s5", set:"shadows", name:"Don-Wan Kihotay", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🛡️",
            hp:3, atk:3, fs:1, range:"Melee", slots:2, cost:4,
            keywords:[],
            effect:"[Passive] Don-Wan may equip a Lightsaber regardless of his FS requirement (he believes, and belief is enough). [On Deploy] If you control a Lightsaber, attach it to Don-Wan for free.",
            source:"Marvel Star Wars (1977) #8 — Don-Wan Kihotay, the deluded old man convinced he is a true Jedi Knight.",
            lore:"An old man in dented armor, certain beyond all reason that he is a Jedi Knight. Remarkably, his certainty sometimes makes it true."
        },
        {
            id:"s6", set:"shadows", name:"Amaiza Foxtrain", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🔫",
            hp:4, atk:4, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Is Pilot"],
            effect:"[Passive] When Amaiza shares the Front Line with Han Solo, both gain +1 ATK (old partners). [Active — Cost 1] Twin Blasters: this turn, Amaiza's attack hits two adjacent enemy units.",
            source:"Marvel Star Wars (1977) #8 — Amaiza Foxtrain, gunslinger and former member of the Black Hole Gang.",
            lore:"A former pirate with a past she'd rather forget and a pair of blasters she'll never put down."
        },
        {
            id:"s7", set:"shadows", name:"Coway Warrior", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🪓",
            hp:4, atk:3, fs:0, range:"Melee", slots:1, cost:3,
            keywords:[],
            effect:"[Passive] On your home Location terrain, this unit gains +1 HP. [Passive] When 2+ Coway are on the field, each gains +1 ATK (pack tactics).",
            source:"Splinter of the Mind's Eye (1978) — the Coway, subterranean natives of Mimban who ally with Luke and Leia.",
            lore:"Fierce, fur-covered dwellers of Mimban's underground caverns — primitive in weaponry, deadly in number."
        },
        {
            id:"s8", set:"shadows", name:"Rebel Underground Agent", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🕵️",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:[],
            effect:"[On Deploy] Look at the opponent's hand and Force Pool. [Passive] This unit cannot be targeted while an enemy Location stands (it hides among the population).",
            source:"Splinter of the Mind's Eye (1978) — the Circarpous Rebel Underground that Leia's mission sought to recruit.",
            lore:"Across a thousand Imperial worlds, ordinary people passed messages, hid fugitives, and waited for the spark of open rebellion."
        },
        
        // ═══════════════════════════════════════════
        // SHADOWS — REBEL LOCATIONS
        // ═══════════════════════════════════════════
        {
            id:"s9", set:"shadows", name:"Mimban Swamp", faction:"rebel", type:"Location", subtype:"Location",
            art:"art-rebel-location", icon:"🌫️",
            dur:9, cost:3,
            effect:"[Passive] Enemy Flying units lose the Flying keyword while attacking your field (the fog grounds them). [Passive] Coway units cost 1 less Force. [Triggered] When an enemy unit enters your Front Line, Immobilize it for 1 turn (sucking mud).",
            source:"Splinter of the Mind's Eye (1978) — the rain-soaked swamp world of Mimban where Luke and Leia crash-land.",
            lore:"A perpetually rain-soaked world of mist, mud, and ruins — where starfighters fall from the sky and ancient powers sleep beneath the muck."
        },
        {
            id:"s10", set:"shadows", name:"Aduba-3 Frontier Town", faction:"rebel", type:"Location", subtype:"Location",
            art:"art-rebel-location", icon:"🏜️",
            dur:8, cost:3,
            effect:"[Spawn] You may deploy Bounty Hunter and 'misfit' units (Jaxxon, Amaiza, Don-Wan Kihotay) from here for 1 less Force, and they gain the Rebel tag. [Active — Cost 2] Hire Guns: Seek any Elite unit from your deck to your hand.",
            source:"Marvel Star Wars (1977) #8-10 'The Star-Hoppers of Aduba-3' — the frontier world where Han assembles his band of misfits.",
            lore:"A dusty frontier world at the edge of nowhere, where desperate farmers hired desperate gunslingers to fight off raiders."
        },
        
        // ═══════════════════════════════════════════
        // SHADOWS — REBEL VEHICLES / EQUIPMENT
        // ═══════════════════════════════════════════
        {
            id:"s11", set:"shadows", name:"The Hound (Jaxxon's Speeder)", faction:"rebel", type:"Vehicle", subtype:"Vehicle",
            art:"art-rebel-vehicle", icon:"🛻",
            hp:4, atk:3, range:"Ranged", cost:4,
            keywords:["Ground"],
            effect:"[Passive] The piloting unit repositions twice per turn. [Passive] Vehicle Hunter — doubles ATK vs Vehicles. [Eject 2]",
            source:"Marvel Star Wars (1977) era — the rough-and-ready ground craft of Han's Aduba-3 misfits.",
            lore:"Battered, ill-tempered, and faster than it has any right to be — much like its usual driver."
        },
        {
            id:"s12", set:"shadows", name:"Kaiburr Crystal", faction:"rebel", type:"Equipment", subtype:"Equipment",
            art:"art-rebel-unit", icon:"💎",
            cost:4,
            keywords:["Legendary"],
            effect:"[Equip — 1 slot — FS 1+ only] +1 FS (max 3) and +2 to all Force Power effects channelled by this unit. [Passive] Force Heal and Force Powers used by this unit restore/deal double. [Passive] If this unit is destroyed, return the Kaiburr Crystal to your hand instead of discarding.",
            source:"Splinter of the Mind's Eye (1978) — the Kaiburr Crystal, a red gem on Mimban that vastly amplifies Force ability.",
            lore:"A shard of crystallized Force, blood-red and ancient. In the right hands it makes a novice formidable — and a master nearly a god."
        },
        {
            id:"s13", set:"shadows", name:"Vibro-Axe", faction:"rebel", type:"Equipment", subtype:"Equipment",
            art:"art-rebel-unit", icon:"🪓",
            cost:2,
            effect:"[Equip — 1 slot] +2 ATK. [Passive] Attacks from this unit cannot be reduced by enemy damage-reduction effects. Particularly favored by Coway warriors.",
            source:"Splinter of the Mind's Eye (1978) — vibro-weaponry used in the close-quarters fighting on Mimban.",
            lore:"A humming blade of pure kinetic menace — crude, brutal, and devastatingly effective in the close dark of Mimban's tunnels."
        },
        
        // ═══════════════════════════════════════════
        // SHADOWS — EMPIRE UNITS / VILLAINS
        // ═══════════════════════════════════════════
        {
            id:"s14", set:"shadows", name:"Darth Vader (Crystal Hunter)", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"😈",
            hp:8, atk:6, fs:3, range:"Melee", slots:2, cost:9,
            keywords:["Legendary","Is Pilot","Redeemable"],
            effect:"[Passive] While any Kaiburr Crystal is in play (either side), Vader gains +2 ATK and +1 FS. [Passive] When Vader destroys a unit holding the Kaiburr Crystal, he seizes it — attach the crystal to Vader. [Active — Cost 2] Force Choke: deal 3 damage to target unit; it cannot attack next turn.",
            source:"Splinter of the Mind's Eye (1978) — Vader races Luke and Leia to claim the Kaiburr Crystal's power on Mimban.",
            lore:"Vader sensed the crystal's power across the stars and came for it — for with the Kaiburr Crystal, the Dark Lord could become unstoppable."
        },
        {
            id:"s15", set:"shadows", name:"Captain-Supervisor Grammel", faction:"empire", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"🎖️",
            hp:4, atk:3, fs:0, range:"Ranged", slots:2, cost:4,
            keywords:[],
            effect:"[Passive] At the start of your turn, Suppress one enemy unit (interrogation). [Active — Cost 2] Extort: look at the opponent's hand and discard 1 card of your choice from it.",
            source:"Splinter of the Mind's Eye (1978) — Captain-Supervisor Grammel, the corrupt Imperial governor of the Mimban mining outpost.",
            lore:"A petty, greedy Imperial officer running a mining colony — cruel enough to torture, foolish enough to underestimate his prisoners."
        },
        {
            id:"s16", set:"shadows", name:"Beilert Valance", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🤖",
            hp:6, atk:5, fs:0, range:"Ranged", slots:2, cost:6,
            keywords:["Legendary","Vehicle Hunter"],
            effect:"[Passive] Valance deals +2 damage to Droid units and Pilot units (he hates the living that love machines). [Passive] Cyborg — immune to Corrupt and Force Powers requiring FS lower than 3. [Active — Cost 2] Bounty: if Valance destroys a Legendary unit, draw 2 cards.",
            source:"Marvel Star Wars (1977) #16 'The Hunter!' (July 1978) — Beilert Valance, the cyborg bounty hunter hunting Luke Skywalker.",
            lore:"A bounty hunter who loathes droids with a passion — and hides beneath his flesh the very cybernetics he despises."
        },
        {
            id:"s17", set:"shadows", name:"Imperial Mimban Stormtrooper", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🪖",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:[],
            effect:"[Passive] On swamp/jungle terrain (enemy or your Mimban Location), this unit gains +1 ATK (jungle-trained). [On Deploy — Cost 1] Sweep: Stun target enemy unit for 1 turn.",
            source:"Splinter of the Mind's Eye (1978) — the Imperial garrison stormtroopers stationed on Mimban.",
            lore:"Stationed on a miserable mudball at the edge of the galaxy, these troopers learned to fight in fog, muck, and perpetual rain."
        },
        
        // ═══════════════════════════════════════════
        // SHADOWS — EMPIRE LOCATION / VEHICLE
        // ═══════════════════════════════════════════
        {
            id:"s18", set:"shadows", name:"Mimban Mining Outpost", faction:"empire", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"⛏️",
            dur:9, cost:3,
            effect:"[Passive] At the start of your turn, gain +1 Force (greel-wood and ore profits). [Active — Cost 3] Forced Labor: deal 2 damage to an enemy unit and gain 1 Force. [Triggered] When an enemy unit is destroyed on your Front Line, gain 1 Force.",
            source:"Splinter of the Mind's Eye (1978) — the secret Imperial energy-mining colony on Mimban run by Grammel.",
            lore:"A clandestine Imperial mining colony, stripping a forgotten world of its riches under a haze of rain and secrecy."
        },
        {
            id:"s19", set:"shadows", name:"Crimson Jack's Pirate Cruiser", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🏴‍☠️",
            hp:9, atk:5, range:"Ranged", cost:7,
            keywords:["Flying"],
            effect:"[Passive] When this vehicle destroys an enemy unit, steal 2 Force from your opponent's next turn (mark it; they gain 2 less). [Passive] Cannot be intercepted by Flying units. [Bound]",
            source:"Marvel Star Wars (1977) #7-11 — Crimson Jack, the red-bearded space pirate who steals Han's Death Star reward.",
            lore:"A captured Imperial cruiser turned pirate flagship — crewed by cutthroats and commanded by a man with a beard as red as spilled blood."
        },
        {
            id:"s20", set:"shadows", name:"TIE Bomber", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"💣",
            hp:5, atk:4, range:"Ranged", cost:5,
            keywords:["Flying"],
            effect:"[Passive] This vehicle's attacks deal +2 damage to Locations and HQs. [Active — Cost 2] Carpet Bomb: deal 2 damage to all enemy Front Line units. [Bound]",
            source:"Marvel Star Wars (1977) era Imperial fleet — heavy ordnance TIE variant from the early comics.",
            lore:"Slow, ungainly, and laden with proton bombs — the TIE Bomber turned trenches, bases, and rebel hideouts into smoking craters."
        },
        
        // ═══════════════════════════════════════════
        // SHADOWS — FORCE POWERS
        // ═══════════════════════════════════════════
        {
            id:"s_f1", set:"shadows", name:"Crystal Resonance", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"💎",
            fs:2, cost:3,
            timing:"Prep", targeting:"Channel",
            keywords:["Reusable"],
            effect:"Target friendly unit gains +2 FS (max 3) and +2 ATK until end of your next turn. If the channeller holds the Kaiburr Crystal, the boost is permanent.",
            source:"Splinter of the Mind's Eye (1978) — the Kaiburr Crystal's power to amplify Force ability.",
            lore:"Near the Kaiburr Crystal, the Force does not whisper — it sings, and those attuned to it ring like struck glass."
        },
        {
            id:"s_f2", set:"shadows", name:"Dark Communion", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🩸",
            fs:3, cost:4,
            timing:"Attack", targeting:"Influence",
            keywords:["One-Use"],
            effect:"Deal 5 damage to target unit. If that unit is destroyed, the channeller heals 3 HP and gains +1 ATK permanently. Cannot be channelled by Luke Skywalker (the dark path is not yet his).",
            source:"Splinter of the Mind's Eye (1978) — Vader's dark-side power, fed by the Kaiburr Crystal.",
            lore:"The dark side gives, but always takes more in return — strength bought with a sliver of the soul."
        },
        // ═══════════════════════════════════════════
        // POWER OF THE FORCE — HQ CARDS
        // ═══════════════════════════════════════════
        {
            id:"p_hq1", set:"power", name:"Wookiee Tree Home (Kashyyyk)", faction:"rebel", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🌳",
            dur:25, cost:0,
            factionBonus:"All Wookiee units gain +1 ATK and +1 HP. All other Rebel units gain +1 HP.",
            passive:"Life Day spirit — at the start of your turn, restore 1 HP to one damaged friendly unit.",
            active:"Cost 3 — Family Calls: Seek any Wookiee unit or Chewbacca from your deck and add it to your hand, reducing its cost by 1 this turn.",
            source:"The Star Wars Holiday Special (CBS, November 17, 1978) — Chewbacca's family treehouse on Kashyyyk, where Malla, Itchy and Lumpy await his return for Life Day.",
            lore:"High in the wroshyr trees of Kashyyyk, a family waits for a father racing home through an Imperial blockade — because some things matter more than war."
        },
        {
            id:"p_hq2", set:"power", name:"The Wheel", faction:"empire", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🎰",
            dur:26, cost:0,
            factionBonus:"All Empire units cost 1 less Force to deploy (the house always profits).",
            passive:"Casino revenue — at the start of your turn, gain +1 additional Force.",
            active:"Cost 3 — House Rules: once per turn, Suppress one enemy unit AND look at your opponent's hand (security knows everything that happens on the Wheel).",
            source:"Marvel Star Wars (1977) #18 'The Empire Strikes!' (September 26, 1978) — the Wheel, the infamous casino space station administered by former Senator Simon Greyshade.",
            lore:"A glittering wheel of vice spinning in neutral space — where fortunes are won, lives are lost, and the Empire watches everything from the shadows."
        },
        
        // ═══════════════════════════════════════════
        // POWER — EMPIRE VILLAINS / UNITS
        // ═══════════════════════════════════════════
        {
            id:"p1", set:"power", name:"Boba Fett", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🪖",
            hp:6, atk:5, fs:0, range:"Ranged", slots:2, cost:7,
            keywords:["Legendary","Is Pilot"],
            effect:"[On Deploy] False Friend: Boba Fett enters play disguised — he cannot be attacked or targeted by the opponent until he attacks or uses an ability. [Passive] Bounty: when Boba Fett destroys a Hero unit, draw 2 cards and gain 2 Force. [Passive] His attacks deliberately miss nothing — they cannot be negated by Protect effects.",
            source:"The Star Wars Holiday Special (Nov 17, 1978), animated segment 'The Story of the Faithful Wookiee' — Boba Fett's first appearance anywhere, posing as an ally while secretly serving Darth Vader.",
            lore:"He rode out of the mist on a great beast and saved Luke's life — the perfect friend, until the droids intercepted his transmission to Darth Vader."
        },
        {
            id:"p2", set:"power", name:"Senator Simon Greyshade", faction:"empire", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"🤵",
            hp:3, atk:1, fs:0, range:"Melee", slots:2, cost:4,
            keywords:[],
            effect:"[Passive] While Greyshade is on the field, your HQ's Active ability costs 1 less Force. [Active — Cost 2] Sweeten the Pot: gain 2 Force. [Triggered] If Princess Leia Organa is on the enemy field, Greyshade will not attack her, and she will not attack him (an inconvenient infatuation).",
            source:"Marvel Star Wars (1977) #18 (Sept 1978) — Simon Greyshade, former Imperial Senator and administrator of the Wheel, whose crush on Leia complicates his loyalties.",
            lore:"A man who traded his Senate seat for a casino empire — charming, corrupt, and dangerously capable of growing a conscience at the worst possible moment."
        },
        {
            id:"p3", set:"power", name:"Commander Strom", faction:"empire", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"🎖️",
            hp:4, atk:3, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:[],
            effect:"[On Deploy] False Flag: choose an enemy Location — it cannot use its abilities next turn (framed for treachery). [Passive] Empire Infantry you deploy adjacent to Strom may attack the turn they are deployed.",
            source:"Marvel Star Wars (1977) #18 (Sept 1978) — Commander Strom, the Imperial officer who stages a false-flag attack to seize control of the Wheel.",
            lore:"Strom understood the Empire's favorite weapon was never the turbolaser — it was the lie that justified firing it."
        },
        {
            id:"p4", set:"power", name:"Governor Quarg", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"⚓",
            hp:5, atk:3, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:[],
            effect:"[Passive] While Quarg is on the field, your Sonic Jammer equipment and Hydra Craft vehicles cost 1 less Force. [Active — Cost 2] Press-Gang: take control of an enemy Infantry unit with 2 or less HP until end of turn.",
            source:"Marvel Star Wars (1977) #12-15 (1978), the Drexel saga — Governor Quarg, tyrant of the city-ship on the water world Drexel, wager of war on the Dragon Lords.",
            lore:"Heir to exiled pirates, lord of a city that sails an endless ocean — Quarg ruled by the sonic jammer that dragged starships from the sky."
        },
        {
            id:"p5", set:"power", name:"Jolli", faction:"empire", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"✈️",
            hp:4, atk:4, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Is Pilot"],
            effect:"[Passive] When piloting a Flying vehicle, Jolli gains +2 ATK and her attacks cannot be intercepted. [Triggered] Jolli will not attack Han Solo unless he attacks her first (a complicated heart).",
            source:"Marvel Star Wars (1977) #11-15 (1978) — Jolli, Crimson Jack's fierce first mate and ace pilot, who duels the Millennium Falcon in her Y-wing.",
            lore:"Crimson Jack's deadliest pilot, raised among pirates and trusting no one — until a smuggler's rough kindness cracked something she'd sealed away."
        },
        {
            id:"p6", set:"power", name:"Imperial Search Squad", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🔦",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:[],
            effect:"[On Deploy] Ransack: look at your opponent's hand. You may force them to discard 1 Equipment or Location card from it. [Passive] +1 ATK while an enemy Location stands (they tear it apart looking for rebels).",
            source:"The Star Wars Holiday Special (1978) — the stormtrooper squad that invades and searches Chewbacca's family home on Kashyyyk.",
            lore:"They turned a family's Life Day home upside down hunting for rebels — and were undone by a child's toy transmitter and a Wookiee's patience."
        },
        {
            id:"p7", set:"power", name:"Wheel Security Droid", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🤖",
            hp:3, atk:2, fs:0, range:"Melee", slots:1, cost:3,
            keywords:["Droid"],
            effect:"[Passive] Immune to all status effects. [Triggered] When an enemy unit attacks your HQ, this droid may immediately move to intercept, taking the damage instead (house security responds).",
            source:"Marvel Star Wars (1977) #18 (Sept 1978) — the security forces of the Wheel, coordinated by the station's master computer, Master-Com.",
            lore:"On the Wheel, the house enforces its own rules — with polished chrome chassis and entirely unpolished methods."
        },
        
        // ═══════════════════════════════════════════
        // POWER — REBEL UNITS
        // ═══════════════════════════════════════════
        {
            id:"p8", set:"power", name:"Chewbacca's Family (Malla, Itchy & Lumpy)", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-hero", icon:"👪",
            hp:5, atk:2, fs:0, range:"Melee", slots:1, cost:4,
            keywords:[],
            effect:"[Passive] While this unit is on the field, Chewbacca gains +2 ATK and cannot be Stunned (he fights for family). [Active — Cost 1] Lumpy's Distraction: Suppress one enemy Infantry unit for 1 turn (a clever recording fools the troopers). [Triggered] When this unit is attacked, draw 1 card (Malla calls for help).",
            source:"The Star Wars Holiday Special (1978) — Chewbacca's wife Malla, father Itchy, and son Lumpy, who hold the treehouse together while the Empire searches it.",
            lore:"They cooked, they waited, they outwitted stormtroopers in their own living room — and when Chewbacca finally came home, the galaxy felt briefly whole."
        },
        {
            id:"p9", set:"power", name:"Saun Dann", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🎁",
            hp:3, atk:1, fs:0, range:"Melee", slots:2, cost:3,
            keywords:[],
            effect:"[Passive] Trader's Cover: enemy units will not attack Saun Dann while another friendly unit stands on your Front Line (just a harmless merchant). [Active — Cost 1] Smuggled Goods: Seek any Equipment card from your deck and add it to your hand. [On Deploy] Draw 1 card.",
            source:"The Star Wars Holiday Special (1978) — Saun Dann, the genial trader (played by Art Carney) who is secretly a Rebel agent supplying Chewbacca's family.",
            lore:"A cheerful trader with a gift for every occasion — and beneath the salesman's patter, a Rebel operative hiding contraband in plain sight."
        },
        {
            id:"p10", set:"power", name:"Wookiee Warrior", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🦁",
            hp:5, atk:3, fs:0, range:"Melee", slots:1, cost:4,
            keywords:[],
            effect:"[Passive] Wookiee Rage: when this unit takes damage and survives, it gains +1 ATK permanently. [Passive] Cannot be Disarmed.",
            source:"The Star Wars Holiday Special (1978) — the Wookiees of Kashyyyk, living under Imperial blockade yet unbroken.",
            lore:"The Empire blockaded their world and patrolled their forests — but a Wookiee's strength was never something the Empire could occupy."
        },
        {
            id:"p11", set:"power", name:"Dragon Lord", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🔱",
            hp:4, atk:3, fs:1, range:"Melee", slots:2, cost:5,
            keywords:["Is Pilot"],
            effect:"[Passive] When piloting a Sea-Dragon, this unit gains +1 ATK and +2 HP (symbiotic bond). [Passive] FS 1 — the Dragon Lords' empathic link with their dragons brushes the edge of the Force.",
            source:"Marvel Star Wars (1977) #12-15 (1978) — the Dragon Lords of Drexel, exiles who forged a symbiotic bond with the native sea-dragons to war against Governor Quarg.",
            lore:"Cast out of the city-ship, they did not drown — they learned to speak with the leviathans of the deep, and rode them back to war."
        },
        
        // ═══════════════════════════════════════════
        // POWER — LOCATIONS
        // ═══════════════════════════════════════════
        {
            id:"p12", set:"power", name:"Tree of Life", faction:"rebel", type:"Location", subtype:"Location",
            art:"art-rebel-location", icon:"✨",
            dur:8, cost:3,
            effect:"[Passive] At the end of your turn, restore 1 HP to all damaged friendly units (Life Day's renewal). [Active — Cost 3] Life Day Gathering: all friendly units gain +1 HP permanently (up to +2 over base). Once per game. [Triggered] When a friendly unit is destroyed, the nearest friendly unit gains +1 ATK (their memory endures).",
            source:"The Star Wars Holiday Special (1978) — the Tree of Life, the sacred heart of the Wookiee Life Day ceremony.",
            lore:"Once a year the Wookiees don crimson robes and walk into the light of the great tree — to remember that life, in the end, outlasts every empire."
        },
        {
            id:"p13", set:"power", name:"Panna City (Occupied)", faction:"empire", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"🏙️",
            dur:9, cost:3,
            effect:"[Passive] Enemy units on their own Front Line cannot use Active abilities while you have more units on the field than your opponent (the occupation suffocates resistance). [Spawn] Imperial Search Squads deploy from here for 1 less Force.",
            source:"The Star Wars Holiday Special (1978), animated segment — Panna City, the Imperial-occupied city where Boba Fett fetches the serum while secretly contacting Vader.",
            lore:"Under Imperial occupation, every street had eyes, every merchant had a price, and every act of kindness might be a trap."
        },
        {
            id:"p14", set:"power", name:"Drexel City-Ship", faction:"empire", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"🚢",
            dur:12, cost:4,
            effect:"[Passive] This Location can attack! During your Action phase, the city-ship's cannons may deal 2 damage to one enemy Front Line unit. [Passive] Your Hydra Craft vehicles gain +1 HP. [Triggered] When this Location is destroyed, all your pirate units (Quarg, Hydra Craft crews) lose 1 HP (their home sinks).",
            source:"Marvel Star Wars (1977) #12-15 (1978) — the great city-ship of Drexel, a mobile pirate civilization sailing an endless ocean, ruled by Governor Quarg.",
            lore:"A wooden leviathan of decks and cannons, home to generations of exiled pirates — a city that has never once dropped anchor."
        },
        
        // ═══════════════════════════════════════════
        // POWER — VEHICLES (CREATURE MOUNTS & CRAFT)
        // ═══════════════════════════════════════════
        {
            id:"p15", set:"power", name:"Sea-Dragon Mount", faction:"rebel", type:"Vehicle", subtype:"Vehicle",
            art:"art-rebel-vehicle", icon:"🐉",
            hp:7, atk:4, range:"Melee", cost:5,
            keywords:["Ground"],
            effect:"[Passive] A living mount — at the start of your turn, this vehicle regenerates 1 HP. [Passive] Can only be piloted by Dragon Lords or units with FS 1+ (the bond requires empathy). [Eject 2] The rider is thrown clear, surviving at 2 HP.",
            source:"Marvel Star Wars (1977) #12-15 (1978) — the sea-dragons of Drexel, giant leviathans who willingly carry the Dragon Lords into battle.",
            lore:"They were never tamed — they chose their riders, and woe to the sonic jammer that drove the great dragons mad with pain."
        },
        {
            id:"p16", set:"power", name:"Boba Fett's Beast", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🦕",
            hp:5, atk:3, range:"Melee", cost:4,
            keywords:["Ground"],
            effect:"[Passive] While Boba Fett pilots this beast, he keeps his False Friend disguise even after the beast attacks (the beast strikes; the rider smiles). [Passive] This mount ignores Immobilize effects (it wades through anything). [Eject 1]",
            source:"The Star Wars Holiday Special (1978), animated segment — the great serpentine beast Boba Fett rides out of the mists of Panna's moon.",
            lore:"It loomed out of the fog like a nightmare, and on its back sat a man offering help — the most dangerous kind of rescue."
        },
        {
            id:"p17", set:"power", name:"Hydra Craft", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🛥️",
            hp:4, atk:3, range:"Ranged", cost:3,
            keywords:["Ground"],
            effect:"[Passive] Vehicle Hunter vs Sea-Dragons — doubles ATK when attacking a Sea-Dragon Mount. [Bound] The crew goes down with the craft; −1 Force cost.",
            source:"Marvel Star Wars (1977) #12-14 (1978) — Governor Quarg's hydra craft, the fast attack skimmers his men pilot against the Dragon Lords.",
            lore:"Quarg's skimmers swarmed the waves like hornets — fast, vicious, and built for exactly one war."
        },
        
        // ═══════════════════════════════════════════
        // POWER — EQUIPMENT
        // ═══════════════════════════════════════════
        {
            id:"p18", set:"power", name:"The Talisman", faction:"force", type:"Equipment", subtype:"Equipment",
            art:"art-force", icon:"🔮",
            cost:3,
            keywords:["Legendary"],
            effect:"[Equip — 1 slot — any unit] +1 FS (max 3). [Triggered — Curse] At the start of each of your turns, roll the fates: if you have fewer cards in hand than your opponent, the equipped unit is Stunned this turn (the sleeping virus stirs). [Passive] If equipped on a Droid, no curse — droids cannot fall asleep.",
            source:"The Star Wars Holiday Special (1978), animated segment 'The Story of the Faithful Wookiee' — the mystical talisman that carries a sleeping virus, bait in Boba Fett's trap.",
            lore:"A relic humming with promise — and laced with a dormant plague. The Force flows through it, but so does the trap."
        },
        {
            id:"p19", set:"power", name:"Sonic Jammer", faction:"empire", type:"Equipment", subtype:"Equipment",
            art:"art-empire-unit", icon:"📢",
            cost:3,
            effect:"[Equip — 1 slot — on a Location] The equipped Location gains: [Active — Cost 2] Jam: target enemy Flying unit loses Flying until your next turn and takes 2 damage (dragged from the sky). Enemy Sea-Dragon Mounts on the field take 1 damage at the start of each of your turns (the sound drives them mad).",
            source:"Marvel Star Wars (1977) #12-15 (1978) — Governor Quarg's sonic jammer, the weapon that downed starships and tormented Drexel's sea-dragons.",
            lore:"A scream beneath the ocean that no ear could ignore — it pulled ships from orbit and drove the great dragons to madness."
        },
        {
            id:"p20", set:"power", name:"Life Day Robes & Orb", faction:"rebel", type:"Equipment", subtype:"Equipment",
            art:"art-rebel-unit", icon:"🔴",
            cost:2,
            effect:"[Equip — 1 slot] +2 HP. [Passive] The equipped unit heals 1 additional HP from all healing effects. [Triggered] When the equipped unit would be destroyed, it survives at 1 HP instead — then this equipment is discarded (life endures, once).",
            source:"The Star Wars Holiday Special (1978) — the crimson robes and glowing orbs carried by Wookiees in the Life Day ceremony.",
            lore:"A red robe, a globe of light, and a walk among the stars — the Wookiee promise that no darkness is ever final."
        },
        
        // ═══════════════════════════════════════════
        // POWER — FORCE POWERS
        // ═══════════════════════════════════════════
        {
            id:"p_f1", set:"power", name:"Power of the Force", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🌟",
            fs:3, cost:5,
            timing:"Prep", targeting:"Channel",
            keywords:["Legendary","One-Use"],
            effect:"Choose one friendly unit: it gains +3 ATK, +3 HP, and +1 FS (max 3) permanently, and immediately removes all status effects from itself. If the channeller is a different unit than the target, both gain Protect (negate the next damage or destruction).",
            source:"Original signature card of the booster, inspired by the era's growing Force lore across the 1978 novels, comics, and the Holiday Special.",
            lore:"Not a trick, not a weapon — the Force is the current beneath all things, and in rare moments it rises whole through a single living soul."
        },
        {
            id:"p_f2", set:"power", name:"Force Trance", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"😴",
            fs:1, cost:2,
            timing:"Prep", targeting:"Self",
            keywords:["Reusable"],
            effect:"The channelling unit cannot attack this turn. In exchange: look at the top 4 cards of your deck, add 1 to your hand, and the channeller heals 2 HP. If the channeller is Luke Skywalker, also gain +1 FS until end of your next turn (visions stir his potential).",
            source:"Marvel Star Wars (1977) #18 (Sept 1978) — Luke falls into a deep, mysterious Force trance aboard the Millennium Falcon, glimpsing things beyond his training.",
            lore:"His eyes were open, but Luke was elsewhere — adrift in currents of the Force no one aboard could follow or wake him from."
        },
        {
            id:"p_f3", set:"power", name:"Life Day Communion", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"💗",
            fs:1, cost:3,
            timing:"Prep", targeting:"Channel",
            keywords:["One-Use"],
            effect:"Restore 3 HP to ALL friendly units (up to base max) and remove all status effects from them. If the Tree of Life is on your field, also draw 1 card for each unit fully healed this way (max 3).",
            source:"The Star Wars Holiday Special (1978) — the Life Day ceremony, the Wookiee celebration of life's endurance and renewal.",
            lore:"For one day the war went quiet, and beings across the galaxy lit their orbs and remembered why any of it was worth fighting for."
        },
        {
            id:"p_f4", set:"power", name:"Beast Bond", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🐾",
            fs:1, cost:2,
            timing:"Prep", targeting:"Influence",
            keywords:["Reusable"],
            effect:"Target creature-mount Vehicle (Sea-Dragon Mount, Boba Fett's Beast): take control of it until end of your next turn if it has no pilot, OR if it has a pilot, Stun it for 1 turn (the beast hesitates, hearing another voice).",
            source:"Marvel Star Wars (1977) #12-15 (1978) — the Dragon Lords' empathic communion with the sea-dragons of Drexel.",
            lore:"The Dragon Lords never gave orders — they asked. And the great beasts of the deep, hearing themselves understood at last, answered."
        },
        
        // ═══════════════════════════════════════════
        // ESB PROMOTIONAL DECK EXCLUSIVE CARDS
        // ═══════════════════════════════════════════
        {
            id:"esb1", set:"deck-exclusive", deckExclusive:"empire-strikes-back",
            name:"Luke Skywalker (Jedi in Training)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"⚔️",
            hp:6, atk:4, fs:2, range:"Melee", slots:2, cost:7,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] Luke has grown — FS 2 reflects his training in progress. [Passive] Once per turn, after Luke destroys a unit in combat, he may immediately attack again. [Active — Cost 2] Disciplined Strike: this attack bypasses Protect effects and deals +2 damage.",
            source:"The Empire Strikes Back teaser trailer (1979) — concept art by Ralph McQuarrie showing Luke mid-training, the swamp scene, a small ancient teacher silhouetted on his back.",
            lore:"Somewhere in a dark and dripping swamp, a student is learning what a lightsaber is really for — and a very old, very patient teacher is watching."
        },
        {
            id:"esb2", set:"deck-exclusive", deckExclusive:"empire-strikes-back",
            name:"Darth Vader (The Pursuit)", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"😈",
            hp:9, atk:7, fs:3, range:"Melee", slots:2, cost:10,
            keywords:["Legendary","Is Pilot","Redeemable"],
            effect:"[Passive] Vader cannot be targeted by Force Powers with FS lower than 3. [Passive] Relentless — Vader may attack twice per turn, but the second attack costs 2 Force. [Active — Cost 2] Force Choke: deal 3 damage to target unit; it cannot attack next turn. [Active — Cost 3] I Will Find Them: Seek any unit from your deck and add it to your hand.",
            source:"The Empire Strikes Back teaser trailer (1979) — Vader's silhouette dominates the concept art, the Star Destroyers blockading Hoth, the personal pursuit made manifest.",
            lore:"The Star Destroyers came for them personally. No proxy. No intermediary. The Emperor's will made flesh and armour, hunting across the stars."
        },
        {
            id:"esb3", set:"deck-exclusive", deckExclusive:"empire-strikes-back",
            name:"Hoth Rebel Soldier", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🧊",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:[],
            effect:"[Passive] Cold-Weather Gear: this unit takes 1 less damage from all sources while a Rebel Location stands on your field. [Passive] When 3 or more Hoth Rebel Soldiers are on the field simultaneously, each gains +1 ATK (defensive line). [On Deploy] If Echo Base is on your field, this unit deploys for free.",
            source:"The Empire Strikes Back Kenner pre-production (1979) — the Hoth Rebel Soldier was one of the first ESB figures shown at Toy Fair 1979, in full cold-weather white gear.",
            lore:"The galaxy's coldest posting — white armour against white snow, defending a base that the Empire hadn't found yet."
        },
        {
            id:"esb4", set:"deck-exclusive", deckExclusive:"empire-strikes-back",
            name:"Imperial Probe Droid", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🔭",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:["Droid"],
            effect:"[On Deploy] Reconnaissance: look at your opponent's entire hand AND the top 3 cards of their deck. [Passive] Intel Feed: at the start of each of your turns, look at the top card of your opponent's deck. [Active — Cost 2] Self-Destruct: destroy this unit and deal 4 damage to all adjacent enemy units.",
            source:"The Empire Strikes Back teaser trailer (1979) — a probe droid clearly shown in the concept art scanning Hoth's surface, one of thousands scattered by the Empire across the galaxy.",
            lore:"One of thousands launched into the void — silent, patient, and carrying a message back to a Star Destroyer: we found them."
        },
        {
            id:"esb5", set:"deck-exclusive", deckExclusive:"empire-strikes-back",
            name:"AT-AT Walker (Assault Configuration)", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🦖",
            hp:12, atk:7, range:"Ranged", cost:9,
            keywords:["Ground"],
            effect:"[Passive] Cannot be targeted by Melee attacks. [Passive] At the start of your turn, deal 2 damage to all enemy Front Line units (the ground shakes). [Passive] Vehicle Hunter — doubles ATK vs other Vehicles. [Passive] Imposing Presence: enemy units must attack this unit before any other if it is on the field (they cannot ignore it). [Bound] −1 Force cost.",
            source:"The Empire Strikes Back teaser trailer and Kenner Toy Fair prototype (1979) — the AT-AT Walker concept art was clearly visible in the teaser and a prototype was shown to Kenner in 1979.",
            lore:"Four legs. Armour no snowspeeder gun could scratch. Walking fortresses that made the ground itself feel like a weapon."
        },
        {
            id:"esb6", set:"deck-exclusive", deckExclusive:"empire-strikes-back",
            name:"The Empire Strikes Back", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🌑",
            fs:0, cost:0,
            timing:"Prep", targeting:"Channel",
            keywords:["Legendary","One-Use"],
            effect:"[Special — FS 0, Cost 0] This card requires no channeller and costs no Force. Play at the start of your turn, once per game: the Empire player draws 3 cards, gains 3 Force, and all Empire units gain +1 ATK until end of their next turn. If played as the Rebel player: all Rebel units gain Protect and +1 HP until end of your next turn. The galaxy always tips — but never stays tipped.",
            source:"Promotional card for the Empire Strikes Back starter deck (late 1979) — inspired by the film's title and the teaser's promise that the Empire was coming back harder.",
            lore:"They had won a battle. The Empire had lost a space station. These were not the same thing."
        },

// ═══════════════════════════════════════════
// BOOSTER #004 — FORCE TRAINING
// Episode V: The Empire Strikes Back (1980)
// ═══════════════════════════════════════════

// ── HQ CARDS ──────────────────────────────
        {
            id:"ft_hq1", set:"force-training", name:"Echo Base (Hoth)", faction:"rebel", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🧊",
            dur:24, cost:0,
            factionBonus:"All Rebel units gain +1 HP.",
            passive:"At the start of your turn, if you have any Hoth Rebel Soldiers or Infantry units on the field, gain +1 Force (the base is operational).",
            active:"Cost 3 — Evacuation Protocol: return up to 2 friendly units from the Front Line to your hand. They may be redeployed next turn.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Echo Base, the Rebel Alliance's secret installation carved into the glaciers of Hoth.",
            lore:"Cut into the ice of a frozen world at the edge of nothing — the base the Empire spent years looking for, and found."
        },
        {
            id:"ft_hq2", set:"force-training", name:"Cloud City", faction:"empire", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🌤️",
            dur:26, cost:0,
            factionBonus:"All Empire units gain +1 ATK.",
            passive:"Tibanna gas profits — at the start of your turn, gain +1 additional Force.",
            active:"Cost 3 — Lando's Betrayal: choose one enemy unit; it is Stunned and Suppressed until your next turn (they walked into a trap). Cannot target Heroes with FS 2+.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Cloud City, the tibanna gas mining colony above Bespin, governed by Lando Calrissian.",
            lore:"It was supposed to be a simple visit. Then the doors opened and the wrong people were sitting at the table."
        },

// ── REBEL HEROES ──────────────────────────
        {
            id:"ft1", set:"force-training", name:"Luke Skywalker (Jedi in Training)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"⚔️",
            hp:6, atk:4, fs:2, range:"Melee", slots:2, cost:7,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] Luke has grown — FS 2 reflects his training under Yoda. [Passive] Once per turn, after Luke destroys a unit in combat, he may immediately attack again. [Active — Cost 2] Disciplined Strike: this attack bypasses Protect effects and deals +2 damage. [Triggered] If Yoda is on your field, Luke gains +1 FS (max 3) and his Force Powers deal +1.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Luke training with Yoda on Dagobah, his Force sensitivity growing through discipline and failure.",
            lore:"He ran the swamp. He lifted rocks. He failed, and tried again, and failed better — until the day he didn't fail at all."
        },
        {
            id:"ft2", set:"force-training", name:"Yoda", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🧑‍🦳",
            hp:4, atk:2, fs:3, range:"Melee", slots:1, cost:6,
            keywords:["Legendary"],
            effect:"[Passive] Master's Presence: all friendly units with FS 1+ gain +1 FS while Yoda is on the field (max 3). [Passive] Yoda cannot be targeted by Force Powers with FS lower than 3. [Active — Cost 2] Do or Do Not: choose a friendly unit — it may attempt any Force Power in your hand regardless of its FS, but if it fails (the card has no effect due to game state), that unit is Stunned for 1 turn (there is no try). [Passive] When Yoda is destroyed, all friendly Force Powers in your Force Pool are returned to your hand.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Yoda, the centuries-old Jedi Master, self-exiled on Dagobah.",
            lore:"Judge me by my size, do you? Hmm. And well you should not."
        },
        {
            id:"ft3", set:"force-training", name:"Lando Calrissian", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🎩",
            hp:5, atk:3, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] Double Agent: Lando may be deployed in an Empire deck as an Empire unit, or a Rebel deck as a Rebel unit. [Active — Cost 2] Baron Administrator: look at your opponent's hand and choose 1 card — they cannot play it this turn. [Triggered] When Lando switches sides (is affected by a Mind Trick or Influence power), he retains all his abilities and gains +1 ATK instead of being controlled.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Lando Calrissian, Baron Administrator of Cloud City, whose betrayal and subsequent redemption define his arc.",
            lore:"He had no choice — and then, when the moment came, he made one anyway."
        },
        {
            id:"ft4", set:"force-training", name:"Han Solo (Carbonite)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🔫",
            hp:6, atk:5, fs:0, range:"Ranged", slots:2, cost:6,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] Han always shoots first. [Active — Cost 2] Scoundrel's Luck: negate the next damage dealt to Han this turn. [On Destroy — Special] Carbon Freeze: instead of being discarded when destroyed, Han is placed face-down in Carbonite (set him aside). He can be retrieved by a friendly unit using 3 Force as an action. If not retrieved by the end of the game, he counts as destroyed.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Han Solo frozen in carbonite on Cloud City — the film's agonising cliffhanger.",
            lore:"'I know.' Then darkness. Then silence. Then nothing."
        },
        {
            id:"ft5", set:"force-training", name:"Obi-Wan Kenobi (Force Spirit)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"👻",
            hp:3, atk:0, fs:3, range:"Melee", slots:1, cost:4,
            keywords:["Legendary"],
            effect:"[Passive] Force Spirit: this unit cannot be attacked or targeted by any enemy effect (you cannot strike a ghost). [Passive] Guidance: once per turn, a friendly unit may use a Force Power as if it had Obi-Wan's FS of 3. [Passive] Obi-Wan cannot attack, but his presence grants all friendly units Immunity to Stun. [Active — Cost 2] Hear Me, Luke: the next Force Power played by a friendly unit this turn costs 0 Force.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Obi-Wan's Force spirit appears to Luke on Hoth and later on Dagobah, guiding him toward Yoda.",
            lore:"More powerful than you can possibly imagine — and considerably less helpful about specifics."
        },

// ── REBEL ELITES / INFANTRY ───────────────
        {
            id:"ft6", set:"force-training", name:"Luke Skywalker (Hoth)", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🧊",
            hp:5, atk:3, fs:1, range:"Melee", slots:2, cost:5,
            keywords:["Is Pilot"],
            effect:"[Passive] Cold Survival: this unit takes 1 less damage from all sources. [Active — Cost 1] Wampa Escape: move this unit to any open slot and deal 1 damage to each adjacent enemy unit (lightsaber slash as he breaks free). [On Deploy] If Echo Base HQ is in play, draw 1 card.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Luke on Hoth, surviving the wampa attack and the bitter cold before Han finds him.",
            lore:"He had been hanging upside down in a cave, half-frozen, with a monster. He cut his way free and walked out into a blizzard. That was the easy part of his day."
        },
        {
            id:"ft7", set:"force-training", name:"General Rieekan", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🎖️",
            hp:3, atk:1, fs:0, range:"Ranged", slots:2, cost:4,
            keywords:[],
            effect:"[Passive] Tactical Commander: all Rebel Infantry units on your field gain +1 ATK. [Active — Cost 2] Order the Evacuation: return 1 friendly unit with 2 or less HP to your hand before it is destroyed — it arrives next turn at full HP (orderly withdrawal). [On Deploy] Draw 1 card.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). General Carlist Rieekan, commander of Echo Base, who ordered the evacuation of Hoth.",
            lore:"He had served long enough to know when a position was untenable — and wise enough to pull back before it became a grave."
        },
        {
            id:"ft8", set:"force-training", name:"Hoth Rebel Soldier", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🧊",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:[],
            effect:"[Passive] Cold-Weather Gear: this unit takes 1 less damage from all sources while a Rebel Location is on your field. [Passive] When 3 or more Hoth Rebel Soldiers are on the field simultaneously, each gains +1 ATK. [On Deploy] If Echo Base HQ is in play, this unit deploys for free.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The Rebel troopers in white cold-weather gear defending Echo Base on Hoth.",
            lore:"The galaxy's coldest posting — white armour against white snow, holding a line against walking fortresses."
        },
        {
            id:"ft9", set:"force-training", name:"Rebel Snow Speeder Pilot", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🛩️",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:["Is Pilot"],
            effect:"[Passive] When piloting a Snowspeeder, this unit gains +2 ATK and Vehicle Hunter (tow cable tactics). [On Deploy] If a Snowspeeder is on your field, attach this unit to it immediately at no extra cost.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The Rebel pilots of Rogue Squadron flying T-47 airspeeders against the AT-AT assault.",
            lore:"Their guns couldn't scratch the armour. Their cables could. It was the oldest trick in the book — if the book had been written by someone very desperate."
        },
        {
            id:"ft10", set:"force-training", name:"Lobot", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🦾",
            hp:3, atk:2, fs:0, range:"Melee", slots:2, cost:3,
            keywords:["Droid"],
            effect:"[Passive] Cyborg Interface: once per turn, Lobot may copy the Active ability of any friendly Location and use it for free (he patches directly into the city systems). [Active — Cost 1] City Override: Suppress one enemy unit for 1 turn (locking down a corridor). [Triggered] When Lando Calrissian is on your field, Lobot costs 0 to deploy.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Lobot, Lando's silent cyborg aide, who ultimately helps coordinate the escape from Cloud City.",
            lore:"He never said a word. He didn't need to. The city did whatever he asked."
        },

// ── REBEL LOCATIONS ───────────────────────
        {
            id:"ft11", set:"force-training", name:"Dagobah Swamp", faction:"rebel", type:"Location", subtype:"Location",
            art:"art-rebel-location", icon:"🌿",
            dur:9, cost:3,
            effect:"[Passive] Force Amplifier: all Force Powers played while this Location stands deal +1 effect (damage, healing, or duration). [Passive] All friendly units with FS 1+ gain +1 FS (max 3). [Active — Cost 2] Ancient Wisdom: look at the top 4 cards of your deck; take 1 Force Power into your hand, return the rest in any order.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Dagobah, the remote swamp world where Yoda has hidden for decades, strong with the living Force.",
            lore:"A dead-end world reeking of mud and mystery — and the most Force-saturated place in the galaxy."
        },
        {
            id:"ft12", set:"force-training", name:"Bespin Mining Platform", faction:"rebel", type:"Location", subtype:"Location",
            art:"art-rebel-location", icon:"⛅",
            dur:7, cost:2,
            effect:"[Passive] Tibanna gas wealth: at the start of your turn, gain +1 Force. [Triggered] When an enemy unit enters your Front Line, you may pay 1 Force to reveal a card from your opponent's hand (the platform's sensors scan everything). [Spawn] Lando Calrissian and Lobot cost 1 less Force while this Location stands.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The gas mining platforms of Bespin, suspended in the clouds above the gas giant.",
            lore:"Billions of credits of tibanna gas, floating above a world that never touched the ground — and a city that kept its head down and hoped nobody important noticed."
        },
        {
            id:"ft13", set:"force-training", name:"Rebel Transport (GR-75)", faction:"rebel", type:"Location", subtype:"Location",
            art:"art-rebel-location", icon:"🚢",
            dur:8, cost:3,
            effect:"[Passive] Evacuation Ship: at the start of your turn, you may move one friendly unit from the Front Line to your hand (loaded aboard). [Active — Cost 2] Emergency Launch: deploy one Infantry or Elite unit from your hand for free. [Triggered] When this Location would be destroyed, all units currently aboard (in hand via this effect) are safely returned to play at 1 HP.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The GR-75 medium transport used to evacuate Echo Base under fire from Imperial forces.",
            lore:"Under fire from Star Destroyers, they ran the blockade. Most made it."
        },

// ── REBEL VEHICLES ────────────────────────
        {
            id:"ft14", set:"force-training", name:"Snowspeeder (T-47)", faction:"rebel", type:"Vehicle", subtype:"Vehicle",
            art:"art-rebel-vehicle", icon:"✈️",
            hp:4, atk:3, range:"Ranged", cost:4,
            keywords:["Flying"],
            effect:"[Passive] Vehicle Hunter — doubles ATK when attacking Ground Vehicles (tow cable). [Active — Cost 2] Tow Cable Run: Immobilize a target Ground Vehicle for 2 turns and deal 4 damage to it. [Eject 2]",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The T-47 airspeeder converted by the Rebels on Hoth to combat AT-AT walkers.",
            lore:"Their laser cannons couldn't scratch Imperial armour. Their tow cables could bring a giant to its knees."
        },
        {
            id:"ft15", set:"force-training", name:"Tauntaun", faction:"rebel", type:"Vehicle", subtype:"Vehicle",
            art:"art-rebel-vehicle", icon:"🦌",
            hp:4, atk:2, range:"Melee", cost:2,
            keywords:["Ground"],
            effect:"[Passive] Living Mount: at the start of your turn, restore 1 HP to this vehicle (it keeps warm on its own). [On Destroy] When the Tauntaun is destroyed, the pilot is placed in any friendly slot at 1 HP, wrapped in warmth — they survive with the Insulated status, taking 1 less damage for 2 turns. [Bound] −1 Force cost.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The native Hoth mounts used by the Rebels for patrols across the frozen tundra.",
            lore:"They smelled terrible. In a blizzard, with the temperature dropping and no shelter in sight, Han Solo cut one open and called it a sleeping bag."
        },
        {
            id:"ft16", set:"force-training", name:"AT-AT Walker", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🦖",
            hp:12, atk:7, range:"Ranged", cost:9,
            keywords:["Ground","Legendary"],
            effect:"[Passive] Cannot be targeted by Melee attacks. [Passive] Imposing Presence: enemy units must target this before any other Ground unit. [Passive] At start of your turn, deal 2 damage to all enemy Front Line units. [Passive] Vehicle Hunter — doubles ATK vs other Vehicles. [Bound] −1 Force cost.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The All Terrain Armored Transport, the Empire's walking siege engine used in the Battle of Hoth.",
            lore:"Four legs. Armour no speeder gun could scratch. Neck craned like a predator. The ground shook before you saw them."
        },

// ── REBEL EQUIPMENT ───────────────────────
        {
            id:"ft17", set:"force-training", name:"Lightsaber (Green)", faction:"rebel", type:"Equipment", subtype:"Equipment",
            art:"art-rebel-unit", icon:"💚",
            cost:4,
            keywords:["Legendary"],
            effect:"[Equip — 1 slot — FS 2+ only] +3 ATK. [Passive] Attacks from this unit bypass Protect effects and deal +1 damage to units with FS 3 (cutting through the dark side). [Passive] The equipped unit is immune to Disarm and Corrupt. [Passive] While Luke Skywalker equips this, he gains +1 FS (max 3).",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980) / Return of the Jedi (1983). Luke's self-constructed green lightsaber, the mark of a completed Jedi.",
            lore:"He built it himself. That was the point — not the blade, but the discipline it took to make one."
        },
        {
            id:"ft18", set:"force-training", name:"Bacta Tank", faction:"rebel", type:"Equipment", subtype:"Equipment",
            art:"art-rebel-unit", icon:"🏥",
            cost:2,
            effect:"[Equip — on a Location, not a Unit] The equipped Location gains: at the end of each of your turns, restore 2 HP to the most damaged friendly unit on the field. [Active — Cost 3] Emergency Immersion: fully restore 1 friendly unit to base HP. That unit cannot attack next turn.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The bacta tank at Echo Base where Luke recovers from the wampa attack.",
            lore:"Floating in warm pink fluid, the injuries knitting themselves back together — the closest thing a battlefield had to a miracle."
        },
        {
            id:"ft19", set:"force-training", name:"Hoth Survival Gear", faction:"rebel", type:"Equipment", subtype:"Equipment",
            art:"art-rebel-unit", icon:"🧥",
            cost:1,
            effect:"[Equip — 1 slot] +2 HP. [Passive] The equipped unit takes 1 less damage from all sources (insulated). [Passive] This unit cannot be Immobilized by cold-environment effects. [Triggered] If this unit would die from a single hit leaving it at exactly 0 HP, it survives at 1 HP instead (the gear absorbs the worst of it — once per game per unit).",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The insulated cold-weather gear worn by all Rebel personnel on Hoth.",
            lore:"Not glamorous. Not powerful. The difference between dying on the way to the hangar and making it."
        },

// ── EMPIRE VILLAINS / UNITS ───────────────
        {
            id:"ft20", set:"force-training", name:"Darth Vader (Bespin)", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"😈",
            hp:9, atk:7, fs:3, range:"Melee", slots:2, cost:10,
            keywords:["Legendary","Is Pilot","Redeemable"],
            effect:"[Passive] Cannot be targeted by Force Powers with FS lower than 3. [Passive] Relentless — Vader may attack twice per turn; the second attack costs 2 Force. [Active — Cost 2] Force Choke: deal 3 damage to target unit; it cannot attack next turn. [Active — Cost 3] I Am Your Father: target enemy unit with FS 1+ is Stunned and Suppressed for 2 turns (the revelation is paralyzing). Cannot target the same unit twice per game.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Vader on Bespin — the duel, the revelation, the outstretched hand.",
            lore:"He did not need to lie. The truth was worse."
        },
        {
            id:"ft21", set:"force-training", name:"Boba Fett (Slave I)", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🪖",
            hp:6, atk:5, fs:0, range:"Ranged", slots:2, cost:7,
            keywords:["Legendary","Is Pilot"],
            effect:"[On Deploy] False Friend: Boba Fett cannot be attacked until he attacks or uses an ability. [Passive] Bounty: when Boba destroys a Hero unit, draw 2 cards and gain 2 Force. [Passive] No disintegrations — Boba's attacks cannot be negated by Protect. [Triggered] If Han Solo is destroyed while Boba is on your field, Han is placed in Carbonite (set aside) instead of discarded — Boba collected his bounty.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Boba Fett tracking the Millennium Falcon to Bespin in Slave I, collecting Han Solo for Jabba.",
            lore:"He did not hunt. He waited. He watched. He let them think they had escaped — and then he was already there when they arrived."
        },
        {
            id:"ft22", set:"force-training", name:"Admiral Piett", faction:"empire", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"🎖️",
            hp:3, atk:2, fs:0, range:"Ranged", slots:2, cost:4,
            keywords:[],
            effect:"[On Deploy] Promoted Under Pressure: Piett enters play with +1 ATK permanently (Ozzel's failure was his opportunity). [Passive] While Piett is on the field, all Empire Flying Vehicles gain +1 ATK. [Active — Cost 2] Tighten the Net: target enemy Flying unit cannot move or reposition next turn (the Star Destroyers close in).",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Firmus Piett, promoted from Captain to Admiral by Vader after Admiral Ozzel's catastrophic error at Hoth.",
            lore:"He watched his superior make a mistake and said nothing. He watched Vader kill him for it and said less. He learned quickly."
        },
        {
            id:"ft23", set:"force-training", name:"Admiral Ozzel", faction:"empire", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"🎖️",
            hp:2, atk:1, fs:0, range:"Ranged", slots:2, cost:2,
            keywords:[],
            effect:"[On Deploy — Triggered] As clumsy as he is stupid: when Ozzel enters play, the opponent may immediately deploy 1 unit from their hand for free (his blunder alerts them). [On Destroy] When Ozzel is destroyed by a friendly effect (Force Choke, friendly attack), replace him immediately with Admiral Piett from your deck at no cost — if Piett is in your deck.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Admiral Ozzel, killed by Vader via Force choke for emerging from hyperspace too close to Hoth.",
            lore:"He came out of hyperspace too close to the system. He gave them time to raise the shield. Vader demonstrated his displeasure from across a room."
        },
        {
            id:"ft24", set:"force-training", name:"Bounty Hunter — Bossk", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🦎",
            hp:5, atk:4, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:[],
            effect:"[Passive] Trandoshan Hunter: Bossk deals +2 damage to Wookiee units (ancient predator-prey instinct). [Passive] Bounty: when Bossk destroys a Hero unit, gain 2 Force. [Active — Cost 2] Tracking Shot: deal 3 damage to target unit — if that unit has been damaged this turn already, deal 4 instead.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Bossk, the Trandoshan bounty hunter, the first of Vader's assembled hunters shown on the Star Destroyer.",
            lore:"A hunter's hunter — old hatreds made professional, patience made reptilian."
        },
        {
            id:"ft25", set:"force-training", name:"Bounty Hunter — IG-88", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🤖",
            hp:5, atk:5, fs:0, range:"Ranged", slots:2, cost:6,
            keywords:["Droid"],
            effect:"[Passive] Assassin Protocol: IG-88 may attack twice per turn, but both attacks must target the same unit. [Passive] Immune to all status effects and Force Powers. [Passive] Bounty: when IG-88 destroys a Hero unit, gain 2 Force and draw 1 card.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). IG-88, the assassin droid bounty hunter, one of Vader's assembled hunters aboard the Executor.",
            lore:"It did not want the bounty. It wanted the hunt. The credits were irrelevant — the target was everything."
        },
        {
            id:"ft26", set:"force-training", name:"AT-AT Driver", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🦖",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:["Is Pilot"],
            effect:"[Passive] AT-AT Walkers cost 1 less Force to deploy. [Passive] While piloting an AT-AT, this unit gains +1 ATK. [Triggered] When the AT-AT this unit pilots is destroyed, this unit survives at 1 HP in the nearest open slot (emergency ejection).",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The Imperial AT-AT pilots in their distinctive helmets, driving the assault on Echo Base.",
            lore:"Inside the walker they were invincible. Outside it they were just another stormtrooper in the snow."
        },
        {
            id:"ft27", set:"force-training", name:"Imperial Probe Droid", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🔭",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:["Droid"],
            effect:"[On Deploy] Reconnaissance: look at your opponent's entire hand AND the top 3 cards of their deck. [Passive] Intel Feed: at the start of each of your turns, look at the top card of your opponent's deck. [Active — Cost 2] Self-Destruct: destroy this unit and deal 4 damage to all adjacent enemy units.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Viper probe droids launched across the galaxy; one found Echo Base on Hoth.",
            lore:"One of thousands launched into the void — silent, patient, and carrying a message back to a Star Destroyer: we found them."
        },
        {
            id:"ft28", set:"force-training", name:"Snowtrooper", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🌨️",
            hp:3, atk:3, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:[],
            effect:"[Passive] Blizzard Assault: when this unit attacks, if 2 or more Snowtroopers are on the field, each attacking Snowtrooper deals +1 damage. [On Deploy] If echo Base is the active HQ, this unit deploys for 1 less Force (they trained for exactly this).",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Imperial cold-assault troops, specially equipped for the Battle of Hoth.",
            lore:"They trained in cold-weather combat. They drilled for zero-visibility assaults. They were very good at their jobs. It didn't help that their walkers kept getting tangled in rope."
        },

// ── EMPIRE LOCATIONS ──────────────────────
        {
            id:"ft29", set:"force-training", name:"Executor (Super Star Destroyer)", faction:"empire", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"🛸",
            dur:14, cost:5,
            keywords:["Legendary"],
            effect:"[Passive] While the Executor stands, all Empire units gain +1 ATK. [Passive] At the start of your turn, gain +2 Force (the flag of the fleet). [Active — Cost 4] The Fleet Closes In: Immobilize all enemy Flying units for 1 turn. [Triggered] When an Empire unit is destroyed while the Executor stands, gain 1 Force (the fleet redoubles its efforts).",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The Executor, Darth Vader's personal Super Star Destroyer — the largest ship in the Imperial fleet.",
            lore:"It blotted out the stars behind the fleet — a black dagger eighteen kilometres long, the Empire's declaration of intent made metal."
        },
        {
            id:"ft30", set:"force-training", name:"Carbon-Freeze Chamber", faction:"empire", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"🧊",
            dur:9, cost:4,
            effect:"[Active — Cost 4] Carbon Freeze: target one enemy unit — instead of destroying it, freeze it. The unit is set aside in Carbonite. It cannot return to play unless a friendly unit spends 3 Force as an action to retrieve it. [Passive] While this Location stands, the frozen unit counts as destroyed for victory conditions. Once per game.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The tibanna gas carbon-freeze facility on Cloud City, repurposed by Vader to freeze Han Solo.",
            lore:"Designed for gas. Tested on a man. The screaming stopped, and what came out was a perfect statue wearing someone's face."
        },
        {
            id:"ft31", set:"force-training", name:"Hoth Tundra", faction:"empire", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"❄️",
            dur:8, cost:2,
            effect:"[Passive] All non-Imperial units without cold-weather gear (Hoth Survival Gear) on the field take 1 damage at the start of your turn (the cold is merciless). [Passive] Empire Snowtroopers gain +1 ATK while this Location stands. [Spawn] AT-AT Drivers and Snowtroopers can be deployed from here for 1 less Force.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The frozen surface of Hoth, where the Empire's cold-assault forces engaged the Rebel defenders.",
            lore:"A world so cold it made the equipment fail and the soldiers hesitate — unless they had trained for it."
        },

// ── EMPIRE VEHICLES ───────────────────────
        {
            id:"ft32", set:"force-training", name:"AT-ST Scout Walker", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🦕",
            hp:6, atk:4, range:"Ranged", cost:5,
            keywords:["Ground"],
            effect:"[Passive] Scout Walker: this vehicle may reposition once per turn in addition to attacking (agile on its two legs). [Passive] Vehicle Hunter — doubles ATK vs Snowspeeders and light vehicles. [Eject 2]",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The All Terrain Scout Transport, the Empire's lighter two-legged walker seen at the Battle of Hoth.",
            lore:"Smaller than its four-legged cousin, faster, and considerably harder to trip — the AT-ST was the Empire's answer to tight terrain and fast targets."
        },
        {
            id:"ft33", set:"force-training", name:"Slave I", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🚀",
            hp:7, atk:5, range:"Ranged", cost:7,
            keywords:["Flying","Legendary"],
            effect:"[Passive] Can only be piloted by Boba Fett. While Boba Fett pilots Slave I, he gains +2 ATK and his False Friend passive remains active even after attacking. [Passive] Seismic Charge: once per turn, deal 1 damage to all enemy Flying units (the concussion mines clear the asteroid field). [Eject 3 — Boba only]",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Slave I, Boba Fett's distinctive Firespray-31 patrol craft, used to track the Falcon through the asteroid field.",
            lore:"It sat still in the debris like a piece of wreckage — and then it followed them all the way to Bespin."
        },

// ── EMPIRE EQUIPMENT ──────────────────────
        {
            id:"ft34", set:"force-training", name:"Wrist Rocket (Boba Fett)", faction:"empire", type:"Equipment", subtype:"Equipment",
            art:"art-empire-unit", icon:"🎯",
            cost:2,
            effect:"[Equip — 1 slot — Boba Fett or Bounty Hunter only] +2 ATK. [Active — Cost 1] Wrist Rocket: deal 3 damage to target unit. This attack cannot be negated. [Passive] When the equipped unit attacks a unit with Protect, the Protect is removed and then the attack resolves normally.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Boba Fett's wrist-mounted weaponry, part of his Mandalorian armour arsenal.",
            lore:"He had flamethrowers, grappling wires, a jetpack, and a rifle. The wrist rockets were almost a courtesy."
        },
        {
            id:"ft35", set:"force-training", name:"Carbonite Slab", faction:"empire", type:"Equipment", subtype:"Equipment",
            art:"art-empire-unit", icon:"🖼️",
            cost:3,
            effect:"[Equip — on a frozen unit in Carbonite] The frozen unit cannot be retrieved by the opponent even by spending Force — the slab is delivered to the buyer. [Passive] While this is in play, draw 1 card at the start of each of your turns (Jabba paid well). [Triggered] When this equipment is removed (the target is retrieved), deal 2 damage to the retrieving unit (defrosting is a shock to the system).",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Han Solo sealed in the carbonite slab, delivered to Boba Fett for transport to Jabba the Hutt.",
            lore:"A perfect statue. Perfectly preserved. Perfectly helpless. It would hang on Jabba's wall until someone came for it."
        },

// ── FORCE POWERS ──────────────────────────
        {
            id:"ft_f1", set:"force-training", name:"Jedi Training", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🌿",
            fs:1, cost:2,
            timing:"Prep", targeting:"Channel",
            keywords:["Reusable"],
            effect:"The channelling unit gains +1 FS permanently (max 3) and +1 ATK until end of your next turn. If channelled by Luke Skywalker, he also heals 2 HP (the exertion rebuilds him). This power returns to your Force Pool after use.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Luke's training with Yoda on Dagobah — running, levitating rocks, handstands, learning to open himself to the Force.",
            lore:"It wasn't about the rocks. Yoda knew that. The rocks were just something for Luke to focus on while the real lesson happened underneath."
        },
        {
            id:"ft_f2", set:"force-training", name:"Force Levitation", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🪨",
            fs:2, cost:3,
            timing:"Attack", targeting:"Influence",
            keywords:["One-Use","Reactive"],
            effect:"Lift one target unit or Vehicle off the field — it cannot attack or be attacked for 1 turn (suspended in mid-air). If used as a Reactive, it may intercept and suspend an incoming attack before it resolves. Against the AT-AT Walker, this power costs 1 extra Force (it is very, very heavy).",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Luke levitating rocks on Dagobah, Yoda floating objects with ease — the Force as telekinesis made manifest.",
            lore:"Size matters not. The X-Wing was thirty-odd tons. The swamp didn't care."
        },
        {
            id:"ft_f3", set:"force-training", name:"Dark Side Cave", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🕳️",
            fs:2, cost:3,
            timing:"Prep", targeting:"Self",
            keywords:["One-Use"],
            effect:"The channelling unit confronts their darkest fear: deal 3 damage to the channeller AND give them +2 ATK and +1 FS permanently (what you face cannot control you). If channelled by Luke Skywalker, the damage is reduced to 1 — he faces it clearly. If channelled by a unit with FS 0, the damage is 5 — they are not ready.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The cave strong with the dark side on Dagobah — Luke enters and sees his own face behind Vader's mask.",
            lore:"What you brought in with you, you found inside. Yoda asked what was in there. Luke said he wasn't sure. Yoda knew that was the wrong answer."
        },
        {
            id:"ft_f4", set:"force-training", name:"I Am Your Father", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"⚫",
            fs:3, cost:5,
            timing:"Attack", targeting:"Influence",
            keywords:["Legendary","One-Use"],
            effect:"Target one enemy unit with FS 1+: it is Stunned and Suppressed for 2 turns and cannot attack (the revelation is paralyzing). If targeted at Luke Skywalker specifically, he loses 2 HP and is moved to any open slot (he falls). This power cannot be negated by Disrupt. Can only be channelled by Darth Vader.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The revelation on Bespin — the most famous line in the saga, reframed as a game-ending moment of psychological dominance.",
            lore:"No, I am your father. The galaxy stopped. Everything changed. The hand reached out."
        },
        {
            id:"ft_f5", set:"force-training", name:"Force Vision", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🔮",
            fs:1, cost:2,
            timing:"Prep", targeting:"Channel",
            keywords:["Reusable"],
            effect:"Look at the top 5 cards of your deck and arrange them in any order. Then look at the top 3 cards of your opponent's deck (you may not rearrange them — visions are imperfect). Draw 1 card.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Luke's Force visions of his friends in pain on Bespin — imperfect, urgent, costly.",
            lore:"He saw Leia. He saw Han. He couldn't tell if it was the future or a trap. Yoda told him it was both. He left anyway."
        },
        {
            id:"ft_f6", set:"force-training", name:"Asteroid Field Survival", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"☄️",
            fs:0, cost:2,
            timing:"Attack", targeting:"Self",
            keywords:["One-Use","Reactive"],
            effect:"Play as a Reactive when a friendly Flying unit is targeted by an attack: that unit takes 0 damage this turn and repositions to any open slot (it threads the rocks). If played on the Millennium Falcon specifically, also Stun the attacking unit for 1 turn (they couldn't follow).",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Han flying the Falcon through the Hoth asteroid field, losing the Imperial pursuers through pure reckless instinct.",
            lore:"Never tell me the odds. He flew through a rock field at full speed with a malfunctioning hyperdrive. He was right not to want them."
        },
        
        // ═══════════════════════════════════════════
        // BOOSTER #005 — MOST WANTED (1982)
        // Brand-new cards from Episodes IV & V
        // 85 cards + 3 HQ · introduces the Bounty Hunter faction
        // ═══════════════════════════════════════════
        
        // ── HQ CARDS (3) ──────────────────────────
        {
            id:"mw_hq1", set:"most-wanted", name:"Yavin Command Center", faction:"rebel", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"📡",
            dur:25, cost:0,
            factionBonus:"All Rebel units gain +1 HP.",
            passive:"At the start of your turn, if you have 2 or more Hero units on the field, draw 1 extra card.",
            active:"Cost 3 — Coordinate the Fleet: all friendly Flying units gain +1 ATK until end of your turn, and you may reposition one of them for free.",
            source:"Star Wars: Episode IV — A New Hope (1977). The Rebel command center at the Great Temple on Yavin 4, where the Death Star assault was planned and tracked.",
            lore:"The room where they watched the dot crawl toward Yavin, and counted the minutes, and dared to hope."
        },
        {
            id:"mw_hq2", set:"most-wanted", name:"Imperial Command (Executor)", faction:"empire", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"⬛",
            dur:28, cost:0,
            factionBonus:"All Empire units gain +1 ATK.",
            passive:"Once per turn, when an Empire unit destroys an enemy unit, gain 1 Force.",
            active:"Cost 4 — Summon the Hunters: Seek any Bounty Hunter faction unit from your deck, add it to your hand, and reduce its deploy cost by 2 this turn.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The command bridge of Vader's flagship Executor, where the bounty hunters were assembled and dispatched.",
            lore:"Bring me the passengers alive. I want them alive. No disintegrations. The hunters nodded, and the galaxy grew smaller for Han Solo."
        },
        {
            id:"mw_hq3", set:"most-wanted", name:"Bounty Guild Outpost", faction:"bounty-hunter", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"💰",
            dur:24, cost:0,
            factionBonus:"All Bounty Hunter units reduce their deploy cost by 1 (minimum 1).",
            passive:"Collect the Bounty: whenever a friendly Bounty Hunter unit destroys an enemy Hero or Legendary unit, gain 2 Force and draw 1 card.",
            active:"Cost 3 — Post a Contract: choose one enemy unit. The next time a friendly Bounty Hunter attacks it, that attack deals +3 damage (the price is on its head).",
            source:"Star Wars (1977–1980). The bounty hunter underworld of the original trilogy — the guilds, syndicates and freelancers who answered to credits, not flags.",
            lore:"They flew no banner and swore no oath. They had one loyalty, and it was numbered in a bank account."
        },
        
        // ═══════════════════════════════════════════
        // BOUNTY HUNTER FACTION (10 cards)
        // ═══════════════════════════════════════════
        {
            id:"mw1", set:"most-wanted", name:"Boba Fett (Most Wanted)", faction:"bounty-hunter", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🎯",
            hp:6, atk:5, fs:0, range:"Ranged", slots:2, cost:7,
            keywords:["Legendary","Is Pilot"],
            effect:"[On Deploy] No Disintegrations: Boba marks one enemy Hero — his attacks against that unit deal +3 damage. [Passive] Cannot be intercepted by Flying units. [Passive] Bounty: when Boba destroys his marked target, draw 2 cards and gain 3 Force. [Passive] Boba's attacks cannot be negated by Protect.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Boba Fett, the galaxy's most feared bounty hunter, hired by Vader and successful where all others failed.",
            lore:"He said almost nothing. He needed to. The armour, the dented helmet, the quiet patience — that was the whole conversation."
        },
        {
            id:"mw2", set:"most-wanted", name:"Bossk", faction:"bounty-hunter", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🦎",
            hp:6, atk:4, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Legendary"],
            effect:"[Passive] Trandoshan Hunter: Bossk deals +3 damage to Wookiee units and regenerates 1 HP at the start of each turn (reptilian regeneration). [Passive] Bounty: when Bossk destroys any enemy unit, gain 1 Force. [Active — Cost 2] Relentless Pursuit: deal 3 damage to a target that has already taken damage this turn.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Bossk, the Trandoshan bounty hunter who flew the Hound's Tooth and relished hunting Wookiees.",
            lore:"A lizard man with a gun, towering over Imperial officers who suddenly remembered urgent business elsewhere."
        },
        {
            id:"mw3", set:"most-wanted", name:"IG-88", faction:"bounty-hunter", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🤖",
            hp:5, atk:5, fs:0, range:"Ranged", slots:2, cost:6,
            keywords:["Legendary","Droid"],
            effect:"[Passive] Assassin Protocol: IG-88 may attack twice per turn, but both attacks must hit the same target. [Passive] Immune to all status effects and to Force Powers. [Passive] Bounty: when IG-88 destroys a Hero, gain 2 Force and draw 1 card.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). IG-88, the rogue assassin droid that killed its makers on activation and hunted for the joy of it.",
            lore:"It did not want the money. It wanted the work. A machine built to end lives, doing exactly and only what it was built for."
        },
        {
            id:"mw4", set:"most-wanted", name:"Dengar", faction:"bounty-hunter", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"🩹",
            hp:6, atk:4, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:[],
            effect:"[Passive] Grudge: Dengar gains +1 ATK for each friendly Bounty Hunter unit that has been destroyed this game (his rage compounds). [Passive] Pain Tolerance: Dengar ignores the first 2 damage from any single attack. [Active — Cost 1] Suppressing Fire: Stun target enemy unit for 1 turn.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Dengar, the bandage-wrapped Corellian bounty hunter, hardened and scarred by a lifetime of violence.",
            lore:"The bandages weren't a costume. Everything under them had a story, and none of the stories ended well for the other guy."
        },
        {
            id:"mw5", set:"most-wanted", name:"Zuckuss", faction:"bounty-hunter", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"😷",
            hp:4, atk:3, fs:1, range:"Ranged", slots:2, cost:4,
            keywords:[],
            effect:"[Passive] Findsman Intuition: Zuckuss has FS 1 — he uses ritual insight, not the Jedi arts. [On Deploy] Foresee: look at the top 3 cards of your opponent's deck and the top 3 of yours; rearrange your own. [Passive] While 4-LOM is on your field, both gain +1 ATK (partners).",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Zuckuss, the insectoid Gand findsman whose ritual intuition guided his hunts, often partnered with 4-LOM.",
            lore:"A Gand findsman who breathed an atmosphere no one else could and saw paths through the future no one else would."
        },
        {
            id:"mw6", set:"most-wanted", name:"4-LOM", faction:"bounty-hunter", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"🦗",
            hp:4, atk:4, fs:0, range:"Ranged", slots:2, cost:4,
            keywords:["Droid"],
            effect:"[Passive] Overridden Programming: 4-LOM is immune to status effects. [Passive] Calculated: when attacking a unit whose ATK is lower than 4-LOM's, deal +1 damage. [Passive] While Zuckuss is on your field, both gain +1 ATK (partners). [On Deploy] Look at the opponent's hand.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). 4-LOM, the protocol droid that overrode its own programming to become a thief and bounty hunter, partner to Zuckuss.",
            lore:"A protocol droid built for etiquette and translation, which calculated one day that crime paid considerably better than manners."
        },
        {
            id:"mw7", set:"most-wanted", name:"Greedo", faction:"bounty-hunter", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"👽",
            hp:3, atk:3, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:[],
            effect:"[On Deploy] The Cantina Standoff: if an enemy Han Solo is on the field, Greedo must attack him this turn — but Han always shoots first, so Greedo takes Han's ATK before dealing his own (a famously bad bet). [Passive] Bounty: if Greedo destroys a Hero, gain 2 Force.",
            source:"Star Wars: Episode IV — A New Hope (1977). Greedo, the Rodian bounty hunter who confronted Han Solo in the Mos Eisley cantina — and lost the exchange.",
            lore:"He had Han at gunpoint, talking, gloating, savoring it. He should have led with the trigger."
        },
        {
            id:"mw8", set:"most-wanted", name:"Bounty Hunter's Quarry", faction:"bounty-hunter", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🎯",
            fs:0, cost:2,
            timing:"Attack", targeting:"Influence",
            keywords:["One-Use"],
            effect:"[No FS required] Mark target enemy unit as Quarry for the rest of the game: all friendly Bounty Hunter units deal +2 damage to it, and it cannot be returned to its owner's hand (no escape). Only one unit may be Quarry at a time.",
            source:"Star Wars (1977–1980). The bounty hunter's craft — the relentless marking, tracking and cornering of a target across the galaxy.",
            lore:"Once your name was on the board, distance was just a delay. They would come. They always came."
        },
        {
            id:"mw9", set:"most-wanted", name:"Carbonite Cargo", faction:"bounty-hunter", type:"Equipment", subtype:"Equipment",
            art:"art-empire-unit", icon:"📦",
            cost:2,
            effect:"[Equip — Bounty Hunter unit only — 1 slot] +1 ATK. [Passive] When the equipped Bounty Hunter destroys an enemy Hero, that Hero is set aside as 'Cargo' instead of discarded — at the end of the game each Cargo Hero is worth a bonus, and the opponent cannot retrieve it. [Active — Cost 1] Deliver: discard a held Cargo to draw 2 cards and gain 2 Force (paid on delivery).",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The carbonite-frozen Han Solo, delivered as cargo to Jabba the Hutt by Boba Fett.",
            lore:"The target stopped being a person the moment the contract was signed. After that it was just freight."
        },
        {
            id:"mw10", set:"most-wanted", name:"Skiff Guild Mercenary", faction:"bounty-hunter", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🔫",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:2,
            keywords:[],
            effect:"[Passive] For Hire: this unit may be deployed in any deck regardless of faction, and benefits from any HQ's faction bonus as if it matched. [Passive] When 2 or more Bounty Hunter units are on your field, this unit gains +1 ATK (safety in numbers, paid in advance).",
            source:"Star Wars (1977–1980). The countless freelance mercenaries and guild guns-for-hire who filled the galaxy's underworld.",
            lore:"No name worth remembering, no cause worth dying for — just a blaster, a price, and a willingness to point one at whoever matched the other."
        },
        
        // ═══════════════════════════════════════════
        // MOST WANTED — REBEL ALLIANCE (28 cards)
        // ═══════════════════════════════════════════
        
        // ── Heroes / named ──
        {
            id:"mw11", set:"most-wanted", name:"Luke Skywalker (Red Five)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"✈️",
            hp:5, atk:4, fs:1, range:"Ranged", slots:2, cost:6,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] When piloting an X-Wing, Luke gains +2 ATK and his attacks against Locations and HQs deal +2 damage (the trench run). [Active — Cost 1] Use the Force: this turn, Luke's next attack cannot miss and ignores all damage reduction (he switches off the targeting computer).",
            source:"Star Wars: Episode IV — A New Hope (1977). Luke as Red Five, making the trench run on the Death Star with the Force as his guide.",
            lore:"He switched off the computer everyone told him he needed, listened to a dead man's voice, and fired."
        },
        {
            id:"mw12", set:"most-wanted", name:"Princess Leia (Hoth Command)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"👑",
            hp:5, atk:3, fs:1, range:"Ranged", slots:2, cost:6,
            keywords:["Legendary"],
            effect:"[Passive] Field Command: all friendly Infantry and Elite units gain +1 ATK. [Active — Cost 2] Hold the Line: all friendly units gain +2 HP until end of your opponent's next turn (defending the evacuation). [On Deploy] Draw 1 card.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Leia directing the defense and evacuation of Echo Base under Imperial assault.",
            lore:"She gave the orders calmly while the ceiling shook and the walls cracked — the last one to leave, as always."
        },
        {
            id:"mw13", set:"most-wanted", name:"Han Solo (Hoth)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🧥",
            hp:6, atk:5, fs:0, range:"Ranged", slots:2, cost:6,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] Han always shoots first. [Passive] Never Tell Me the Odds: when Han is the only friendly unit on the Front Line, he gains +2 ATK and Protect. [Active — Cost 1] Rescue: move a friendly unit with 1 HP to an open slot and restore it to 3 HP (he came back for them).",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Han braving the Hoth night to rescue Luke, then running the Imperial blockade in the Falcon.",
            lore:"He was leaving. He had his reasons, debts, a price on his head. Then Luke didn't come back, and Han rode out into a deadly night without a second thought."
        },
        {
            id:"mw14", set:"most-wanted", name:"Wedge Antilles (Rogue Leader)", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"✈️",
            hp:5, atk:4, fs:0, range:"Ranged", slots:2, cost:6,
            keywords:["Is Pilot"],
            effect:"[Passive] Veteran Ace: when piloting any Flying vehicle, Wedge gains +2 ATK and Vehicle Hunter. [Passive] First Kill at Hoth: Wedge's tow-cable attacks against Walkers deal double damage. [Active — Cost 2] Rogue Lead: another friendly Flying unit may attack immediately.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Wedge Antilles, the only pilot to survive both Death Star runs, who scored the first AT-AT kill at Hoth.",
            lore:"He bagged the first walker at Hoth with a tow cable and a steady nerve — then lined up for the next one."
        },
        {
            id:"mw15", set:"most-wanted", name:"Dak Ralter", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🛩️",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:["Is Pilot"],
            effect:"[Passive] Gunner: when this unit is the second crew aboard a friendly Vehicle (gunner seat), that Vehicle gains +2 ATK. [On Deploy] Feeling Like I Could Take On the Whole Empire: this unit gains +1 ATK permanently but loses 1 HP (reckless enthusiasm).",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Dak Ralter, Luke's eager gunner in the Battle of Hoth.",
            lore:"Right now I feel like I could take on the whole Empire myself. He didn't get the chance to."
        },
        {
            id:"mw16", set:"most-wanted", name:"Zev Senesca", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🛩️",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:["Is Pilot"],
            effect:"[On Deploy] Rogue Two Found Them: return a friendly unit with 1 HP from the field to safety — restore it to full HP at the start of your next turn (search and rescue). [Passive] When piloting a Snowspeeder, +1 ATK.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Zev Senesca, Rogue Two, who located Luke and Han on the frozen Hoth wastes.",
            lore:"Echo Three to Echo Seven. Han, old buddy, do you read me? The sweetest words Han Solo ever heard."
        },
        
        // ── Rebel infantry / specialists ──
        {
            id:"mw17", set:"most-wanted", name:"Rebel Honor Guard", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🎖️",
            hp:4, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:[],
            effect:"[Passive] Ceremonial Discipline: friendly Hero units adjacent to this guard take 1 less damage from all sources. [Passive] When defending the HQ, this unit gains +2 ATK.",
            source:"Star Wars: Episode IV — A New Hope (1977). The Rebel honor guard at the Yavin medal ceremony.",
            lore:"They stood at attention while heroes received medals — and would have died on the spot to protect them."
        },
        {
            id:"mw18", set:"most-wanted", name:"Rebel Fleet Trooper", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🪖",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:2,
            keywords:[],
            effect:"[Passive] Corridor Defense: when this unit is on the Front Line and an enemy attacks your HQ, it may intercept once per turn. [Passive] When 3 or more Fleet Troopers are on the field, each gains +1 HP.",
            source:"Star Wars: Episode IV — A New Hope (1977). The blue-uniformed Rebel troopers defending the Tantive IV against Vader's boarding party.",
            lore:"They held a corridor against Darth Vader's stormtroopers. They lost. But they held it long enough."
        },
        {
            id:"mw19", set:"most-wanted", name:"Ion Cannon Crew", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🔵",
            hp:2, atk:1, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:[],
            effect:"[Active — Cost 2] Ion Blast: deal 0 damage but Stun and Disarm a target enemy Vehicle or Flying unit for 2 turns (a clean shot to the systems). [Passive] This unit's Ion abilities ignore all damage reduction.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The v-150 Planet Defender ion cannon crew at Echo Base, who cleared a path for the fleeing transports.",
            lore:"One shot from the ground knocked a Star Destroyer sideways and opened a hole in the blockade. The transports ran for it."
        },
        {
            id:"mw20", set:"most-wanted", name:"Bothan Infiltrator", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🕵️",
            hp:2, atk:2, fs:0, range:"Melee", slots:1, cost:3,
            keywords:[],
            effect:"[On Deploy] Steal Intel: look at your opponent's hand and the top 2 cards of their deck; you may move 1 of those deck cards to the bottom. [Passive] Cannot be targeted by enemy Force Powers.",
            source:"Star Wars (1977–1983). The Bothan spy network whose intelligence gathering aided the Rebellion at great cost.",
            lore:"They traded in secrets, and the currency was often their lives."
        },
        
        // ── Rebel locations ──
        {
            id:"mw21", set:"most-wanted", name:"Death Star Trench", faction:"rebel", type:"Location", subtype:"Location",
            art:"art-rebel-location", icon:"🛰️",
            dur:7, cost:3,
            effect:"[Passive] The Trench Run: friendly Flying units attacking the enemy HQ deal +2 damage while this Location stands. [Passive] Enemy units cannot intercept your Flying units' attacks on the HQ (you're committed to the run). [Triggered] When a friendly Flying unit is destroyed here, draw 1 card (stay on target).",
            source:"Star Wars: Episode IV — A New Hope (1977). The Death Star's meridian trench, the gauntlet the Rebel fighters flew to reach the exhaust port.",
            lore:"Two meters wide, walls of turbolaser fire, and a target the size of a womp rat. Stay on target."
        },
        {
            id:"mw22", set:"most-wanted", name:"Rebel Briefing Hall", faction:"rebel", type:"Location", subtype:"Location",
            art:"art-rebel-location", icon:"🗣️",
            dur:8, cost:3,
            effect:"[Passive] At the start of your turn, look at the top card of your deck; you may move it to the bottom. [Active — Cost 2] Final Briefing: all friendly Pilot units gain +1 ATK permanently (the mission is explained). [Triggered] When you deploy a Hero, draw 1 card.",
            source:"Star Wars: Episode IV — A New Hope (1977). The Rebel briefing room at Yavin where the Death Star attack plan was laid out to the pilots.",
            lore:"The Death Star plans showed a weakness. A small thermal exhaust port. The room went very quiet."
        },
        {
            id:"mw23", set:"most-wanted", name:"Hoth Trenches", faction:"rebel", type:"Location", subtype:"Location",
            art:"art-rebel-location", icon:"❄️",
            dur:9, cost:3,
            effect:"[Passive] Dug In: all friendly Infantry units on the Front Line take 1 less damage from Ranged attacks (entrenched). [Passive] Enemy Ground units attacking your Front Line have their ATK reduced by 1 (uphill assault). [Active — Cost 2] Concentrate Fire: two friendly Infantry may combine their attacks on one target this turn.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The Rebel defensive trenches dug into the snow before the AT-AT assault on Hoth.",
            lore:"Power shovels and frozen ground. They dug in and waited for walking mountains to come over the ridge."
        },
        
        // ── Rebel vehicles ──
        {
            id:"mw24", set:"most-wanted", name:"X-Wing (Red Squadron)", faction:"rebel", type:"Vehicle", subtype:"Vehicle",
            art:"art-rebel-vehicle", icon:"✈️",
            hp:5, atk:4, range:"Ranged", cost:5,
            keywords:["Flying"],
            effect:"[Passive] S-Foils Locked: while piloted by a unit with FS 1+, this vehicle gains +1 ATK and its attacks on the HQ deal +1 damage. [Active — Cost 2] Proton Torpedoes: deal 5 damage to a target Location or HQ, ignoring damage reduction. Once per game. [Eject 2]",
            source:"Star Wars: Episode IV — A New Hope (1977). The T-65 X-wings of Red Squadron that made the Death Star attack run.",
            lore:"Red Five standing by. The workhorse of the Rebellion, four cannons and a prayer, threading a trench at attack speed."
        },
        {
            id:"mw25", set:"most-wanted", name:"Rebel Transport (Bright Hope)", faction:"rebel", type:"Vehicle", subtype:"Vehicle",
            art:"art-rebel-vehicle", icon:"🚀",
            hp:7, atk:1, range:"Ranged", cost:4,
            keywords:["Flying"],
            effect:"[Passive] Evacuation Run: this vehicle cannot attack, but at the start of your turn you may load a friendly Front Line unit aboard (move it to your hand). [Passive] While this vehicle stands, loaded units cost 1 less to redeploy. [On Destroy] Loaded units return to play at 1 HP.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The GR-75 medium transports evacuating Echo Base personnel through the Imperial blockade.",
            lore:"Slow, fat, unarmed, and carrying everyone who mattered. The fighters bought it time with their lives."
        },
        {
            id:"mw26", set:"most-wanted", name:"Y-Wing (Gold Squadron)", faction:"rebel", type:"Vehicle", subtype:"Vehicle",
            art:"art-rebel-vehicle", icon:"✈️",
            hp:6, atk:3, range:"Ranged", cost:5,
            keywords:["Flying"],
            effect:"[Passive] Durable Bomber: this vehicle ignores the first 2 damage from any single attack. [Active — Cost 2] Ion Bombs: deal 3 damage to a Location or HQ and Disarm any unit defending it for 1 turn. [Eject 1]",
            source:"Star Wars: Episode IV — A New Hope (1977). The BTL Y-wings of Gold Squadron, the rugged bombers of the Death Star assault.",
            lore:"Old, slow, and armoured like a flying brick — the Y-wing soaked up punishment the sleeker fighters couldn't."
        },
        
        // ── Rebel equipment ──
        {
            id:"mw27", set:"most-wanted", name:"Targeting Computer", faction:"rebel", type:"Equipment", subtype:"Equipment",
            art:"art-rebel-unit", icon:"🎯",
            cost:1,
            effect:"[Equip — Pilot unit only — 1 slot] [Passive] This unit's attacks against Locations and HQs deal +2 damage. [Active — Cost 0] Switch It Off: discard this equipment — the unit gains +1 FS until end of turn and its next attack cannot miss (trusting the Force instead).",
            source:"Star Wars: Episode IV — A New Hope (1977). The X-wing targeting computer Luke famously switched off during the trench run.",
            lore:"The machine told him where to aim. A ghost told him to stop listening to the machine. He listened to the ghost."
        },
        {
            id:"mw28", set:"most-wanted", name:"Rebel Comlink", faction:"rebel", type:"Equipment", subtype:"Equipment",
            art:"art-rebel-unit", icon:"📻",
            cost:1,
            effect:"[Equip — 1 slot] [Passive] At the start of your turn, look at the top card of your deck. [Active — Cost 1] Coordinate: another friendly unit may reposition for free (relayed orders).",
            source:"Star Wars (1977–1980). The handheld comlinks used across the Rebel Alliance for field coordination.",
            lore:"A crackle of static, a clipped order, and a dozen fighters changed course as one."
        },
        {
            id:"mw29", set:"most-wanted", name:"Medal of Yavin", faction:"rebel", type:"Equipment", subtype:"Equipment",
            art:"art-rebel-unit", icon:"🏅",
            cost:2,
            keywords:["Legendary"],
            effect:"[Equip — Hero unit only — 1 slot] +1 ATK and +2 HP. [Passive] Inspiration: all other friendly units gain +1 ATK while this Hero stands. [Triggered] When the equipped Hero destroys an enemy unit, all friendly units heal 1 HP (morale soars).",
            source:"Star Wars: Episode IV — A New Hope (1977). The medals awarded to Luke and Han at the Yavin ceremony after the Death Star's destruction.",
            lore:"Ribbon and metal and the cheers of a thousand survivors — proof that the impossible had just been done."
        },
        
        // ── Rebel droids ──
        {
            id:"mw30", set:"most-wanted", name:"R5 Astromech", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🤖",
            hp:2, atk:0, fs:0, range:"Melee", slots:1, cost:2,
            keywords:["Droid"],
            effect:"[Active — Cost 1] Repair: restore 3 HP to a friendly Vehicle. [Passive] When socketed in a friendly Flying Vehicle (deployed adjacent), that Vehicle gains +1 HP and may reroll its first failed ability each turn.",
            source:"Star Wars (1977–1980). The astromech droids that rode in starfighter sockets, managing repairs and navigation mid-battle.",
            lore:"A dome, a body, and an attitude — the difference between limping home and not coming home at all."
        },
        {
            id:"mw31", set:"most-wanted", name:"Medical Droid (2-1B)", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🩺",
            hp:2, atk:0, fs:0, range:"Melee", slots:1, cost:3,
            keywords:["Droid"],
            effect:"[Active — Cost 1] Surgical Repair: restore 3 HP to a friendly unit (up to base max). [Passive] At the end of your turn, restore 1 HP to each friendly Hero. [Triggered] When a friendly Hero would be destroyed, once per game, 2-1B stabilizes them — they survive at 2 HP.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). 2-1B, the medical droid who treated Luke after the wampa attack and fitted his prosthetic hand.",
            lore:"It rebuilt a Jedi's hand and asked for nothing. Precise, gentle, untiring — the quiet mercy of a war machine repurposed for healing."
        },
        
        // ── More rebel units to round out ──
        {
            id:"mw32", set:"most-wanted", name:"Renegade Smuggler", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"💼",
            hp:4, atk:3, fs:0, range:"Ranged", slots:2, cost:4,
            keywords:["Is Pilot"],
            effect:"[On Deploy] Contraband: Seek any Equipment card from your deck and add it to your hand. [Passive] This unit may carry a third Equipment card (smuggler's compartments).",
            source:"Star Wars (1977–1980). The smugglers and freelancers, like Han Solo, whom the Rebellion relied upon for supplies and transport.",
            lore:"They worked for money, mostly. But some of them, when it counted, worked for something more."
        },
        {
            id:"mw33", set:"most-wanted", name:"Alliance Pathfinder", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🧭",
            hp:4, atk:3, fs:0, range:"Ranged", slots:2, cost:4,
            keywords:[],
            effect:"[On Deploy] Scout Ahead: look at the top 3 cards of your opponent's deck; discard 1. [Passive] This unit's attacks cannot be intercepted (it flanks). [Passive] When deployed to an empty Front Line, gains +1 ATK (first in).",
            source:"Star Wars (1977–1983). The Rebel pathfinders and special forces who scouted and secured ground for the Alliance.",
            lore:"First in, last out, and never on the map. They went where the army couldn't and came back with the way through."
        },
        {
            id:"mw34", set:"most-wanted", name:"Echo Base Technician", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🔧",
            hp:2, atk:1, fs:0, range:"Melee", slots:1, cost:2,
            keywords:[],
            effect:"[Active — Cost 1] Field Repair: restore 2 HP to a friendly Vehicle or 3 Durability to a friendly Location. [Passive] Friendly Vehicles cost 1 less Force while this unit stands.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The technicians keeping Echo Base and its vehicles operational in brutal cold.",
            lore:"Frozen fingers, failing equipment, and a list of repairs longer than the war itself. They kept everything running anyway."
        },
        {
            id:"mw35", set:"most-wanted", name:"Massassi Group Pilot", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"✈️",
            hp:3, atk:3, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:["Is Pilot"],
            effect:"[Passive] When piloting a Flying Vehicle, +1 ATK. [On Deploy] If you control a Rebel Location, this unit deploys with +1 HP (scrambled from a defended base).",
            source:"Star Wars: Episode IV — A New Hope (1977). The pilots of the Massassi Group flying from the Yavin 4 base in the Death Star assault.",
            lore:"Thirty fighters launched from a jungle moon against a battle station the size of a small world. Most did not return."
        },
        {
            id:"mw36", set:"most-wanted", name:"Leia's Resolve", faction:"rebel", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"✊",
            fs:0, cost:2,
            timing:"Prep", targeting:"Channel",
            keywords:["One-Use"],
            effect:"[No FS required] All friendly Rebel units gain +1 ATK and Protect until end of your next turn. If you control a Rebel HQ, also draw 1 card. The will to resist needs no lightsaber.",
            source:"Star Wars (1977–1983). Leia Organa's unbreakable resolve, the moral spine of the Rebel Alliance.",
            lore:"You can imprison her, threaten her, destroy her homeworld in front of her. She will look you in the eye and tell you nothing."
        },
        {
            id:"mw37", set:"most-wanted", name:"Rogue Squadron", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"✈️",
            hp:5, atk:4, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Is Pilot"],
            effect:"[Passive] Squadron Tactics: when another friendly Flying unit is on the field, Rogue Squadron gains +1 ATK and Vehicle Hunter. [Active — Cost 2] Coordinated Run: all friendly Flying units gain +1 ATK until end of turn.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Rogue Squadron, the elite Rebel starfighter unit formed after Yavin and bloodied at Hoth.",
            lore:"The best the Alliance had, flying the hardest missions — named for the strays and renegades who founded it."
        },
        {
            id:"mw38", set:"most-wanted", name:"Hoth Evacuation", faction:"rebel", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🏃",
            fs:0, cost:3,
            timing:"Attack", targeting:"Channel",
            keywords:["One-Use","Reactive"],
            effect:"[No FS required] Return up to 3 friendly units from the Front Line to your hand. They cost 1 less Force to redeploy next turn. If played as a Reactive when a friendly unit would be destroyed, that unit is saved (returned to hand instead).",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The desperate, orderly evacuation of Echo Base as the Empire closed in.",
            lore:"Give the evacuation code signal. And get to your transports! Sometimes the bravest order is the one to run."
        },
        
        // ═══════════════════════════════════════════
        // MOST WANTED — GALACTIC EMPIRE (32 cards)
        // ═══════════════════════════════════════════
        
        // ── Villains / named ──
        {
            id:"mw39", set:"most-wanted", name:"Darth Vader (Hoth Assault)", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"😈",
            hp:9, atk:6, fs:3, range:"Melee", slots:2, cost:9,
            keywords:["Legendary","Is Pilot","Redeemable"],
            effect:"[Passive] Cannot be targeted by Force Powers with FS lower than 3. [Passive] No Tolerance for Failure: once per turn, you may destroy a friendly Empire Infantry unit to give Vader +2 ATK this turn (Force choke for failure). [Active — Cost 2] Force Choke: deal 3 damage to a target; it cannot attack next turn.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Vader directing the ground assault on Hoth and the relentless pursuit that followed.",
            lore:"Apology accepted, Captain Needa. He did not raise his voice. He never had to."
        },
        {
            id:"mw40", set:"most-wanted", name:"Grand Moff Tarkin (Death Star)", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🎖️",
            hp:4, atk:2, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Legendary"],
            effect:"[Passive] Cold Authority: all Empire units gain +1 ATK while Tarkin stands. [Active — Cost 3] Fire When Ready: deal 6 damage to a target enemy Location, ignoring all damage reduction (the superlaser speaks). Once per game. [Passive] Tarkin will not retreat — he cannot be returned to hand.",
            source:"Star Wars: Episode IV — A New Hope (1977). Grand Moff Tarkin, commander of the Death Star, who destroyed Alderaan to demonstrate its power.",
            lore:"Fear will keep the local systems in line. Fear of this battle station. He believed it right up until the end."
        },
        {
            id:"mw41", set:"most-wanted", name:"Captain Needa", faction:"empire", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"⚓",
            hp:3, atk:2, fs:0, range:"Ranged", slots:2, cost:3,
            keywords:[],
            effect:"[Passive] Pursuit Commander: friendly Flying Vehicles gain +1 ATK. [On Destroy] Apology Accepted: when Needa is destroyed, the next Empire unit you deploy costs 2 less Force (a vacancy opens in the chain of command).",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Captain Lorth Needa of the Avenger, who lost the Millennium Falcon and paid Vader's price.",
            lore:"He took personal responsibility for losing the Falcon and went to apologize. It was the last decision he ever made."
        },
        {
            id:"mw42", set:"most-wanted", name:"Admiral Motti", faction:"empire", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"🎖️",
            hp:3, atk:2, fs:0, range:"Ranged", slots:2, cost:3,
            keywords:[],
            effect:"[Passive] Overconfidence: Motti gains +2 ATK, but he cannot be adjacent to Darth Vader (their feud) — if Vader is deployed adjacent, Motti is Stunned for 1 turn (lack of faith, disturbing). [Active — Cost 1] Technological Terror: a friendly Location's next Active ability costs 1 less.",
            source:"Star Wars: Episode IV — A New Hope (1977). Admiral Motti, who mocked the Force aboard the Death Star and was Force-choked by Vader for it.",
            lore:"Don't try to frighten us with your sorcerer's ways, Lord Vader. He found his lack of air quite frightening indeed."
        },
        {
            id:"mw43", set:"most-wanted", name:"General Veers", faction:"empire", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"🎖️",
            hp:4, atk:3, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Is Pilot"],
            effect:"[Passive] Walker Commander: AT-AT and AT-ST vehicles cost 1 less Force and gain +1 ATK while Veers stands. [Active — Cost 2] Maximum Firepower: a friendly Walker may attack a Location or HQ this turn even if the Front Line is not empty (target the generators).",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). General Maximilian Veers, who led the AT-AT assault that breached Echo Base's shield generator.",
            lore:"He rode the lead walker personally, calm and precise, and put a turbolaser through the shield generator on schedule."
        },
        
        // ── Empire infantry ──
        {
            id:"mw44", set:"most-wanted", name:"Sandtrooper", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🏜️",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:[],
            effect:"[On Deploy] These Are the Droids: look at your opponent's hand; if it contains a Droid unit, the opponent reveals it and it costs 1 more Force this turn (checkpoint search). [Passive] +1 ATK when an enemy Droid is on the field (hunting droids).",
            source:"Star Wars: Episode IV — A New Hope (1977). The Imperial sandtroopers searching Tatooine for the escaped droids.",
            lore:"They were looking for two droids. They rode dewbacks through Mos Eisley, stopped a battered landspeeder, and almost found them."
        },
        {
            id:"mw45", set:"most-wanted", name:"Imperial Scout Trooper", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🏍️",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:["Is Pilot"],
            effect:"[Passive] Recon: at the start of your turn, look at the top card of your opponent's deck. [Passive] When piloting a Speeder Bike, this unit may reposition twice per turn and gains +1 ATK.",
            source:"Star Wars (1977–1983). The Imperial scout troopers in light armour, the Empire's fast reconnaissance specialists.",
            lore:"Lighter armour, faster bikes, eyes on the perimeter — the first to find you and the first to call it in."
        },
        {
            id:"mw46", set:"most-wanted", name:"Death Star Gunner", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🎯",
            hp:3, atk:3, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:[],
            effect:"[Passive] Battery Crew: when stationed on a Location, this unit's attacks may target enemy Locations and HQs even when the Front Line is not empty. [Active — Cost 1] Precision Fire: +2 damage on this attack, but cannot attack next turn.",
            source:"Star Wars: Episode IV — A New Hope (1977). The black-helmeted gunners who operated the Death Star's turbolaser batteries and the superlaser itself.",
            lore:"They aimed weapons that could crack a planet, and never once saw the faces of the worlds they ended."
        },
        {
            id:"mw47", set:"most-wanted", name:"Imperial Stormtrooper Sergeant", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🪖",
            hp:4, atk:3, fs:0, range:"Ranged", slots:1, cost:4,
            keywords:[],
            effect:"[Passive] Squad Leader: all friendly Stormtrooper Squad units gain +1 ATK. [On Deploy] Set for Stun: choose one — Stun an enemy unit for 1 turn, OR deploy a Stormtrooper Squad from your hand for 1 less Force.",
            source:"Star Wars: Episode IV — A New Hope (1977). The stormtrooper squad leaders coordinating the Death Star's garrison and boarding parties.",
            lore:"Set for stun. We want them alive. The order that doomed the boarding party — and saved a Princess for later."
        },
        {
            id:"mw48", set:"most-wanted", name:"Imperial Dewback Patrol", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🦎",
            hp:4, atk:2, fs:0, range:"Melee", slots:1, cost:3,
            keywords:[],
            effect:"[Passive] Desert Mount: this unit takes 1 less damage from all sources (the dewback shields its rider). [Passive] On a desert/tundra Location, +1 ATK.",
            source:"Star Wars: Episode IV — A New Hope (1977). The dewback-mounted sandtroopers patrolling the Tatooine desert.",
            lore:"Great lumbering reptiles plodding across the dunes, sandtroopers swaying on their backs, searching the wastes for droids."
        },
        
        // ── Empire locations ──
        {
            id:"mw49", set:"most-wanted", name:"Death Star Detention Level", faction:"empire", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"🔒",
            dur:9, cost:3,
            effect:"[Passive] At the start of your turn, you may pay 1 Force to Suppress an enemy unit for 1 turn (lockdown). [Active — Cost 3] Interrogation: deal 2 damage to an enemy Hero and look at your opponent's hand. [Triggered] When an enemy unit is destroyed on your Front Line, gain 1 Force.",
            source:"Star Wars: Episode IV — A New Hope (1977). The Death Star's detention block, where Leia was held and interrogated.",
            lore:"Cold steel cells deep in the battle station, where the Empire kept its prisoners and its secrets."
        },
        {
            id:"mw50", set:"most-wanted", name:"Imperial Garrison", faction:"empire", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"🏰",
            dur:10, cost:4,
            effect:"[Passive] Reinforcements: Empire Infantry units cost 1 less Force to deploy. [Spawn] Stormtroopers, Sandtroopers and Scout Troopers may deploy from here. [Active — Cost 2] Lockdown: all enemy units lose 1 ATK until your next turn (martial law).",
            source:"Star Wars: Episode IV — A New Hope (1977). The Imperial garrison occupying Tatooine and worlds like it across the galaxy.",
            lore:"The boot on the neck of a thousand worlds — barracks, checkpoints, and the casual certainty of absolute power."
        },
        {
            id:"mw51", set:"most-wanted", name:"Tractor Beam Control", faction:"empire", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"🧲",
            dur:7, cost:3,
            effect:"[Active — Cost 2] Tractor Beam: pull an enemy Flying unit to the ground (it loses Flying) and Immobilize it for 1 turn. [Passive] Enemy Flying units cannot bypass your Front Line to attack your HQ while this Location stands.",
            source:"Star Wars: Episode IV — A New Hope (1977). The Death Star tractor beam that pulled the Millennium Falcon into the station's hangar.",
            lore:"There's no escape for our ship. They locked the Falcon in a beam of pure force and reeled it in like a fish."
        },
        
        // ── Empire vehicles ──
        {
            id:"mw52", set:"most-wanted", name:"TIE Interceptor", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🔳",
            hp:3, atk:4, range:"Ranged", cost:4,
            keywords:["Flying","Bound"],
            effect:"[Passive] Lightning Fast: this vehicle attacks before non-Flying units in combat (first strike) and may reposition once per turn in addition to attacking. [Passive] Vehicle Hunter vs Rebel Flying. [Bound] −1 Force cost.",
            source:"Star Wars (1977–1983). The TIE Interceptor, a faster, deadlier evolution of the standard TIE fighter.",
            lore:"Bent-wing silhouette, four laser cannons, and a closing speed that turned a dogfight into an execution."
        },
        {
            id:"mw53", set:"most-wanted", name:"Speeder Bike (74-Z)", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🏍️",
            hp:2, atk:3, range:"Ranged", cost:3,
            keywords:["Ground"],
            effect:"[Passive] Reckless Speed: the pilot may reposition twice per turn. [Passive] First Strike: this vehicle attacks before slower Ground units. [Bound] −1 Force cost.",
            source:"Star Wars (1977–1983). The 74-Z speeder bikes used by Imperial scouts for rapid reconnaissance and pursuit.",
            lore:"Faster than was safe, with nothing between the rider and the trees but reflexes and nerve."
        },
        {
            id:"mw54", set:"most-wanted", name:"Imperial Landing Craft", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🛬",
            hp:6, atk:2, range:"Ranged", cost:4,
            keywords:["Flying"],
            effect:"[On Deploy] Drop Troops: deploy up to 2 Empire Infantry units from your hand to the Front Line at 1 less Force each. [Passive] While this vehicle stands, Empire Infantry deploy with +1 HP.",
            source:"Star Wars: Episode IV — A New Hope (1977). The Sentinel-class landing craft deploying Imperial troops to planetary surfaces.",
            lore:"It came down on screaming engines and disgorged a squad of stormtroopers before the dust had even settled."
        },
        
        // ── Empire equipment ──
        {
            id:"mw55", set:"most-wanted", name:"Imperial Interrogation Droid", faction:"empire", type:"Equipment", subtype:"Equipment",
            art:"art-empire-unit", icon:"🤖",
            cost:2,
            effect:"[Equip — on an Empire Location — 1 slot] [Active — Cost 1] Interrogate: deal 1 damage to an enemy Hero and force the opponent to reveal their hand. [Passive] Enemy Heroes deployed to the field opposite this Location are Suppressed for 1 turn (fear of the needle).",
            source:"Star Wars: Episode IV — A New Hope (1977). The hovering IT-O interrogation droid that menaced Leia in her Death Star cell.",
            lore:"It floated into the cell bristling with needles, and even a Princess of Alderaan felt her resolve tested."
        },
        {
            id:"mw56", set:"most-wanted", name:"Thermal Imaging Scope", faction:"empire", type:"Equipment", subtype:"Equipment",
            art:"art-empire-unit", icon:"🔭",
            cost:1,
            effect:"[Equip — 1 slot] +1 ATK. [Passive] This unit's attacks ignore the 'cannot be intercepted' and stealth abilities of enemy units (it sees everything). [Passive] +1 damage vs units with cold-weather or insulated traits.",
            source:"Star Wars (1977–1983). Imperial targeting and imaging gear used to track enemies across difficult terrain.",
            lore:"Heat blooms in the dark, picked out against the cold — there was nowhere left to hide from the Empire's eyes."
        },
        
        // ── More empire to round out ──
        {
            id:"mw57", set:"most-wanted", name:"Imperial Officer (Bridge Crew)", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🎖️",
            hp:2, atk:1, fs:0, range:"Melee", slots:1, cost:2,
            keywords:[],
            effect:"[Passive] Chain of Command: all Empire Elite and Villain units cost 1 less Force to deploy (minimum 1) while this officer stands. [On Deploy] Gain 1 Force.",
            source:"Star Wars (1977–1980). The uniformed bridge officers crewing Imperial Star Destroyers and the Death Star.",
            lore:"Grey uniforms, code cylinders, and the constant quiet terror of disappointing a superior who could kill with a gesture."
        },
        {
            id:"mw58", set:"most-wanted", name:"Stormtrooper Heavy Gunner", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🔫",
            hp:3, atk:4, fs:0, range:"Ranged", slots:1, cost:4,
            keywords:[],
            effect:"[Passive] Suppressing Fire: when this unit attacks, the target's ATK is reduced by 1 until your next turn (pinned down). [Passive] Cannot reposition (it sets up a firing position).",
            source:"Star Wars (1977–1983). The heavy weapons stormtroopers carrying repeating blasters and support weapons.",
            lore:"Where the line needed to hold, they set up the heavy guns and turned a corridor into a killing field."
        },
        {
            id:"mw59", set:"most-wanted", name:"TIE Fighter Pilot", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"✈️",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:["Is Pilot"],
            effect:"[Passive] When piloting a TIE Fighter or TIE Interceptor, this unit gains +1 ATK. [On Deploy] If a TIE vehicle is on your field, attach this pilot to it at no extra cost.",
            source:"Star Wars (1977–1983). The Imperial TIE pilots in their distinctive black flight suits, flying shieldless fighters in vast numbers.",
            lore:"No shields, no deflectors, no margin for error — just speed, numbers, and an unsettling willingness to die for the Empire."
        },
        {
            id:"mw60", set:"most-wanted", name:"Imperial Probe (Hoth)", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🛰️",
            hp:2, atk:2, fs:0, range:"Ranged", slots:1, cost:2,
            keywords:["Droid"],
            effect:"[On Deploy] Found Something: look at the opponent's hand. If they have a Location card, reveal it (the probe transmits the base's coordinates). [Active — Cost 1] Self-Destruct: destroy this unit; deal 2 damage to an adjacent enemy unit.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). One of the thousands of Viper probe droids; this one found Echo Base.",
            lore:"It landed in the snow, scanned the horizon, and found a power generator that shouldn't have been there."
        },
        {
            id:"mw61", set:"most-wanted", name:"Vader's Wrath", faction:"empire", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"✊",
            fs:3, cost:4,
            timing:"Attack", targeting:"Influence",
            keywords:["One-Use"],
            effect:"Deal 4 damage to a target unit and Suppress it for 2 turns. If this destroys the target, the next Empire unit you deploy this turn costs 0 Force (fear spreads through the ranks). Can only be channelled by a unit with FS 3.",
            source:"Star Wars (1977–1980). Darth Vader's casual, lethal use of the dark side to punish failure and crush resistance.",
            lore:"He did not need to be in the room. A thought, a clenched fist, and a man across the galaxy clutched his throat."
        },
        {
            id:"mw62", set:"most-wanted", name:"Imperial Decree", faction:"empire", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"📜",
            fs:0, cost:2,
            timing:"Prep", targeting:"Channel",
            keywords:["One-Use"],
            effect:"[No FS required] All friendly Empire units gain +1 ATK until end of your next turn. Draw 1 card for each Empire Location you control (max 3). The Empire's authority is its own kind of power.",
            source:"Star Wars (1977–1983). The Imperial decrees that dissolved the Senate and placed the galaxy under direct military rule.",
            lore:"The last remnants of the Old Republic have been swept away. The regional governors now have direct control."
        },
        {
            id:"mw63", set:"most-wanted", name:"Star Destroyer (Avenger)", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🔺",
            hp:10, atk:5, range:"Ranged", cost:8,
            keywords:["Flying","Legendary"],
            effect:"[Passive] Can only be piloted by an Imperial Officer or Villain. [Passive] At the start of your turn, Suppress one enemy unit (the guns track everything that moves). [Passive] Blockade: enemy Flying units cost 1 more Force to deploy while this stands. [Eject 2]",
            source:"Star Wars (1977–1980). The Imperial-class Star Destroyer Avenger, which pursued the Falcon from Hoth.",
            lore:"A wedge of grey metal a kilometre and a half long, blotting out the stars and hunting one small freighter with the patience of a glacier."
        },
        {
            id:"mw64", set:"most-wanted", name:"Imperial Blockade Line", faction:"empire", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"🚧",
            dur:11, cost:4,
            effect:"[Passive] Enemy Flying units cannot bypass the Front Line to strike your HQ. [Passive] Enemy units cost 1 more Force to deploy. [Active — Cost 3] Close the Net: deal 2 damage to all enemy Flying units (concentrated fire).",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). The Imperial blockade above Hoth that the Rebel transports had to run.",
            lore:"A wall of Star Destroyers strung across the void, and one narrow gap where the transports made their run."
        },
        {
            id:"mw65", set:"most-wanted", name:"Stormtrooper Squad (Reinforced)", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🪖",
            hp:4, atk:3, fs:0, range:"Ranged", slots:1, cost:4,
            keywords:[],
            effect:"[Passive] Overwhelming Numbers: when 3 or more Empire Infantry units are on the field, each gains +1 ATK and +1 HP. [On Deploy — Cost 1] Volley: deal 1 damage to all enemy Front Line units.",
            source:"Star Wars (1977–1983). Imperial stormtroopers deployed in overwhelming, coordinated numbers.",
            lore:"Individually, unremarkable. In a column of dozens, helmets gleaming in lockstep — the face of Imperial inevitability."
        },
        {
            id:"mw66", set:"most-wanted", name:"Imperial Comms Officer", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"📡",
            hp:2, atk:1, fs:0, range:"Melee", slots:1, cost:2,
            keywords:[],
            effect:"[On Deploy] Intercept Transmission: look at the top 3 cards of your opponent's deck; you may discard 1. [Passive] Your HQ's Intel-type abilities reveal 1 additional card.",
            source:"Star Wars (1977–1983). The Imperial communications officers monitoring and jamming Rebel transmissions across the galaxy.",
            lore:"They listened to everything — the careless word, the unencrypted burst, the panicked call for help — and reported it all."
        },
        {
            id:"mw67", set:"most-wanted", name:"Death Star Technician", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🔧",
            hp:2, atk:1, fs:0, range:"Melee", slots:1, cost:2,
            keywords:[],
            effect:"[Active — Cost 1] Reroute Power: restore 3 Durability to a friendly Location or HQ. [Passive] Empire Location cards cost 1 less Force while this unit stands.",
            source:"Star Wars: Episode IV — A New Hope (1977). The technicians and engineers keeping the Death Star's vast systems operational.",
            lore:"Somewhere in the station's endless corridors, they kept the reactor stable and the gun charged — never imagining one exhaust port would undo it all."
        },
        {
            id:"mw68", set:"most-wanted", name:"Imperial Customs Frigate", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🚓",
            hp:5, atk:3, range:"Ranged", cost:4,
            keywords:["Flying"],
            effect:"[Passive] Stop and Search: when an enemy Flying unit is deployed, this vehicle may deal 2 damage to it (interception). [On Deploy] Look at the opponent's hand for contraband (any Equipment); they discard 1 Equipment card of your choice if present.",
            source:"Star Wars (1977–1983). The Imperial customs and patrol craft enforcing blockades and inspecting traffic.",
            lore:"They had the authority to stop any ship, search any hold, and detain anyone — and they used it freely."
        },
        {
            id:"mw69", set:"most-wanted", name:"Imperial Resolve", faction:"empire", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"⚙️",
            fs:0, cost:3,
            timing:"Prep", targeting:"Channel",
            keywords:["One-Use"],
            effect:"[No FS required] Gain 3 Force this turn. All friendly Empire units gain +1 HP until end of your next turn. If you control an Empire HQ, also Suppress one enemy unit for 1 turn.",
            source:"Star Wars (1977–1983). The relentless industrial and military machine of the Galactic Empire, grinding ever forward.",
            lore:"The Empire did not get tired. It did not get discouraged. It simply built more, sent more, and waited."
        },
        {
            id:"mw70", set:"most-wanted", name:"Vader's Personal Guard", faction:"empire", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"🛡️",
            hp:5, atk:3, fs:0, range:"Melee", slots:2, cost:5,
            keywords:[],
            effect:"[Passive] Bodyguard: while this unit is adjacent to a friendly Villain, that Villain takes 2 less damage from each attack. [Reactive] Once per turn, this unit may intercept an attack aimed at an adjacent Villain.",
            source:"Star Wars (1977–1980). The elite Imperial troopers assigned to protect high-ranking officers and Darth Vader himself.",
            lore:"They stood a half-step behind the Dark Lord, weapons ready, knowing they would die before he was touched — and accepting it."
        },
        
        // ═══════════════════════════════════════════
        // MOST WANTED — FORCE POWERS / NEUTRAL (15 cards)
        // ═══════════════════════════════════════════
        {
            id:"mw71", set:"most-wanted", name:"Trust Your Feelings", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🌟",
            fs:1, cost:2,
            timing:"Attack", targeting:"Self",
            keywords:["One-Use","Reactive"],
            effect:"The channelling unit's next attack this turn cannot miss, ignores all damage reduction, and bypasses interception. If the channeller has a Targeting Computer equipped, they may discard it to also gain +2 damage (letting go).",
            source:"Star Wars: Episode IV — A New Hope (1977). Obi-Wan's voice guiding Luke during the trench run — let go, trust your feelings.",
            lore:"Use the Force, Luke. Let go. The hardest thing a pilot ever did was take his hands off the controls and believe."
        },
        {
            id:"mw72", set:"most-wanted", name:"These Aren't the Droids", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"👋",
            fs:2, cost:3,
            timing:"Prep", targeting:"Influence",
            keywords:["One-Use"],
            effect:"Target enemy unit with FS 0 or 1 cannot attack, block, or use abilities next turn (its mind is clouded). If the target is an Infantry unit, you may instead return it to its owner's hand (move along). Has no effect on Droids — the trick does not work on machines.",
            source:"Star Wars: Episode IV — A New Hope (1977). Obi-Wan's mind trick on the sandtroopers at the Mos Eisley checkpoint.",
            lore:"These aren't the droids you're looking for. The trooper blinked, repeated it back, and waved them through."
        },
        {
            id:"mw73", set:"most-wanted", name:"A Tremor in the Force", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"💫",
            fs:2, cost:2,
            timing:"Prep", targeting:"Self",
            keywords:["Reusable"],
            effect:"Look at the top 4 cards of both your deck and your opponent's deck. Rearrange your own; you may move 1 of the opponent's cards to the bottom. A Force-sensitive feels what is coming. Returns to the Force Pool after use.",
            source:"Star Wars: Episode IV — A New Hope (1977). Obi-Wan sensing the destruction of Alderaan — a great disturbance in the Force.",
            lore:"I felt a great disturbance in the Force, as if millions of voices suddenly cried out in terror, and were suddenly silenced."
        },
        {
            id:"mw74", set:"most-wanted", name:"Lightsaber Duel", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"⚔️",
            fs:2, cost:3,
            timing:"Attack", targeting:"Influence",
            keywords:["One-Use"],
            effect:"A friendly unit with a Lightsaber challenges a target enemy unit to single combat: both deal their ATK to each other, ignoring all interception and bodyguard effects (no one else may interfere). The friendly unit's Lightsaber damage bypasses Protect.",
            source:"Star Wars: Episode IV (1977) & Episode V (1980). The duels between Obi-Wan and Vader, and Luke and Vader on Bespin.",
            lore:"Two blades, a circle of light in the dark, and a conversation that could only end one way."
        },
        {
            id:"mw75", set:"most-wanted", name:"The Force Is Strong", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🔆",
            fs:1, cost:2,
            timing:"Prep", targeting:"Channel",
            keywords:["Reusable"],
            effect:"Target friendly unit gains +1 FS (max 3) until end of your next turn and heals 2 HP. If the target is from the Skywalker line (Luke), the FS boost is permanent. Returns to the Force Pool after use.",
            source:"Star Wars: Episode IV — A New Hope (1977). Vader sensing Luke's potential — the Force is strong with this one.",
            lore:"The Force is strong with this one. He said it watching an X-wing he could not catch, feeling something he could not yet name."
        },
        {
            id:"mw76", set:"most-wanted", name:"Mind Probe", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🧠",
            fs:2, cost:3,
            timing:"Prep", targeting:"Influence",
            keywords:["One-Use"],
            effect:"Look at your opponent's entire hand and choose 1 card — they discard it. Deal 2 damage to the target enemy unit if it is a Hero (the interrogation hurts). The mind can be read, if one is strong enough — and cruel enough.",
            source:"Star Wars: Episode IV — A New Hope (1977). Vader's attempt to extract the location of the Rebel base from Leia's mind.",
            lore:"And now, Your Highness, we will discuss the location of your hidden Rebel base. She held. Most would not have."
        },
        {
            id:"mw77", set:"most-wanted", name:"Failure Has Consequences", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"💀",
            fs:3, cost:3,
            timing:"Attack", targeting:"Influence",
            keywords:["One-Use"],
            effect:"Destroy a target friendly OR enemy unit with 3 or less HP instantly (a Force choke for failure). If you destroy your own unit this way, gain 3 Force and draw 1 card (the survivors are motivated). Channelled only by a unit with FS 3.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Vader executing Admirals Ozzel and Needa for their failures.",
            lore:"You have failed me for the last time, Admiral. The fleet learned, very quickly, not to fail."
        },
        {
            id:"mw78", set:"most-wanted", name:"Hokey Religions", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🚫",
            fs:0, cost:1,
            timing:"Attack", targeting:"Influence",
            keywords:["One-Use","Reactive"],
            effect:"[No FS required] Cancel a target Force Power as it is played — the skeptic refuses to believe (it fizzles and is discarded). Draw 1 card. A good blaster at your side beats any sorcerer's trick.",
            source:"Star Wars: Episode IV — A New Hope (1977). Han Solo's skepticism about the Force — hokey religions and ancient weapons.",
            lore:"Hokey religions and ancient weapons are no match for a good blaster at your side, kid. He'd learn. Eventually."
        },
        {
            id:"mw79", set:"most-wanted", name:"I Felt a Disturbance", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🌀",
            fs:2, cost:2,
            timing:"Attack", targeting:"Self",
            keywords:["One-Use","Reactive"],
            effect:"Play as a Reactive: negate an enemy 'On Deploy' or 'Triggered' ability as it resolves (you sensed it coming). The channeller gains +1 FS until end of turn.",
            source:"Star Wars: Episode IV & V. The Force-sensitive's awareness of events before they fully unfold.",
            lore:"Something brushed the edge of awareness — a wrongness, a warning — and the trap sprung on empty air."
        },
        {
            id:"mw80", set:"most-wanted", name:"Stay on Target", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🎯",
            fs:0, cost:2,
            timing:"Attack", targeting:"Channel",
            keywords:["One-Use"],
            effect:"[No FS required] A friendly Flying unit's attack this turn cannot be intercepted or interrupted, and deals +2 damage to a Location or HQ (unwavering focus under fire). Nerve, not the Force.",
            source:"Star Wars: Episode IV — A New Hope (1977). Gold Leader's grim discipline during the first Death Star trench run.",
            lore:"Stay on target. Walls of fire, fighters closing behind, and a voice holding the line: stay on target."
        },
        {
            id:"mw81", set:"most-wanted", name:"Size Matters Not", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🪨",
            fs:2, cost:3,
            timing:"Prep", targeting:"Channel",
            keywords:["One-Use"],
            effect:"Target friendly unit may, this turn, attack or destroy a Vehicle or Location regardless of its own ATK or range (the Force lifts what muscle cannot). Against a Legendary Vehicle, the effect deals 4 damage instead of a full lift.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Yoda lifting Luke's X-wing from the Dagobah swamp.",
            lore:"Size matters not. Look at me. Judge me by my size, do you? And then a starship rose dripping from the bog."
        },
        {
            id:"mw82", set:"most-wanted", name:"Reach Out", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"✋",
            fs:1, cost:2,
            timing:"Attack", targeting:"Channel",
            keywords:["One-Use","Reactive"],
            effect:"Pull a friendly unit in Carbonite or set-aside back to play at 3 HP (reach out and call to them), OR pull a small enemy Equipment off a unit to the discard. The Force connects across distance.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Luke reaching out through the Force to Leia after Bespin.",
            lore:"Battered, broken, hanging beneath Cloud City, he reached out with the only voice he had left — and someone, impossibly, heard."
        },
        {
            id:"mw83", set:"most-wanted", name:"Do or Do Not", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🌿",
            fs:1, cost:2,
            timing:"Prep", targeting:"Channel",
            keywords:["Reusable"],
            effect:"Target friendly unit gains +2 ATK this turn. If that unit destroys an enemy unit this turn, the boost becomes permanent and it gains +1 FS (max 3) — commitment rewarded. If it fails to attack, it is Stunned next turn (there is no try). Returns to the Force Pool.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Yoda's lesson to Luke on Dagobah — do, or do not, there is no try.",
            lore:"Do. Or do not. There is no try. The whole of the Jedi path, compressed into six words by a creature the size of a child."
        },
        {
            id:"mw84", set:"most-wanted", name:"The Dark Side Beckons", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🕳️",
            fs:2, cost:3,
            timing:"Prep", targeting:"Channel",
            keywords:["One-Use"],
            effect:"Target friendly unit gains +3 ATK permanently and immediately removes all status effects — but its FS is permanently reduced by 1 (the quick and easy path has a cost). Cannot be used on Yoda or Obi-Wan (they would not).",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Yoda's warning about the seductive, corrupting power of the dark side.",
            lore:"Is the dark side stronger? No. Quicker, easier, more seductive. Once you start down the dark path, forever will it dominate your destiny."
        },
        {
            id:"mw85", set:"most-wanted", name:"Luminous Beings", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"✨",
            fs:3, cost:4,
            timing:"Prep", targeting:"Channel",
            keywords:["Legendary","One-Use"],
            effect:"All friendly units with FS 1+ gain +1 FS (max 3) and +2 HP permanently. Draw 1 card for each Force-sensitive unit you control (max 3). The Force flows through everything — and through those who learn to feel it. Channelled only by FS 3.",
            source:"Star Wars: Episode V — The Empire Strikes Back (1980). Yoda's teaching that beings are more than their physical forms — luminous beings, not crude matter.",
            lore:"Luminous beings are we, not this crude matter. He gestured at Luke, at the swamp, at the whole shining web of life, and Luke almost understood."
        },
        
        // ═══════════════════════════════════════════
        // CINEMA PROMO — "REVENGE OF THE JEDI" (Dec 1982)
        // 8 cards given out with the teaser trailer.
        // Strictly limited to what the teaser revealed:
        // Battle of Endor, speeder bike chase, the new
        // Death Star attack, Wedge's X-wing, a glimpse of
        // Obi-Wan, Vader — and Luke's BLUE saber.
        // No Jabba, no Emperor, no Ewok names, no "Return".
        // ═══════════════════════════════════════════
        {
            id:"rotj1", set:"revenge-promo", deckExclusive:"revenge-promo",
            name:"Luke Skywalker (Revenge of the Jedi)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"💙",
            hp:7, atk:5, fs:3, range:"Melee", slots:2, cost:9,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] The Jedi Returns: Luke enters with FS 3 — his training is complete. [Passive] Once per turn, after Luke destroys a unit, he may immediately attack again. [Active — Cost 2] Blue Blade: this attack bypasses all Protect and damage reduction and deals +3 damage. [Passive] Cannot be Corrupted — he has faced the dark and refused it.",
            source:"Revenge of the Jedi teaser trailer (December 1982). Luke wields a BLUE lightsaber in the teaser — the green blade was a later change for the final film. The card reflects the teaser exactly.",
            lore:"In the teaser, his blade was blue against the desert sky. The galaxy did not yet know how the story ended — only that the Jedi was coming back."
        },
        {
            id:"rotj2", set:"revenge-promo", deckExclusive:"revenge-promo",
            name:"Darth Vader (The Final Duel)", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"😈",
            hp:10, atk:7, fs:3, range:"Melee", slots:2, cost:10,
            keywords:["Legendary","Is Pilot","Redeemable"],
            effect:"[Passive] Cannot be targeted by Force Powers with FS lower than 3. [Passive] The Confrontation Approaches: when Vader shares the field with an enemy Luke Skywalker, both gain +2 ATK (destiny pulls them together). [Active — Cost 2] Force Choke: deal 3 damage; target cannot attack next turn. [Active — Cost 3] Seize the Saber: steal one Lightsaber Equipment from any unit and attach it to Vader.",
            source:"Revenge of the Jedi teaser trailer (December 1982). Vader features prominently in the teaser, the looming antagonist of the final confrontation — though the teaser revealed nothing of its outcome.",
            lore:"The teaser promised a reckoning between father and son — though it did not say so, and few yet suspected the truth."
        },
        {
            id:"rotj3", set:"revenge-promo", deckExclusive:"revenge-promo",
            name:"Speeder Bike Chase", faction:"rebel", type:"Vehicle", subtype:"Vehicle",
            art:"art-rebel-vehicle", icon:"🏍️",
            hp:3, atk:3, range:"Ranged", cost:3,
            keywords:["Ground"],
            effect:"[Passive] Blinding Speed: the pilot may reposition twice per turn and this vehicle attacks before all slower Ground units. [Active — Cost 1] Weave Through the Trees: negate the next attack against this vehicle this turn (impossible to track at speed). [Eject 2]",
            source:"Revenge of the Jedi teaser trailer (December 1982). The speeder bike chase was one of the few action setpieces glimpsed in the teaser — a forest, a blur of speed, and no further explanation.",
            lore:"A blur between the trees at a hundred kilometres an hour — the teaser showed the speed and kept the secret of where, and why."
        },
        {
            id:"rotj4", set:"revenge-promo", deckExclusive:"revenge-promo",
            name:"Wedge Antilles (Death Star Run)", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"✈️",
            hp:5, atk:4, fs:0, range:"Ranged", slots:2, cost:6,
            keywords:["Is Pilot"],
            effect:"[Passive] Veteran of Both Runs: when piloting a Flying Vehicle, Wedge gains +2 ATK and his attacks on a Location or HQ deal +2 damage. [Passive] Into the Heart: Wedge's attacks against enemy HQs cannot be intercepted (he flies the interior run).",
            source:"Revenge of the Jedi teaser trailer (December 1982). The teaser featured a shot of Wedge Antilles in profile in his X-wing cockpit, flying through the Death Star interior.",
            lore:"There he was again in the teaser — the same steady pilot, threading another battle station's guts. Some men just keep flying into the fire."
        },
        {
            id:"rotj5", set:"revenge-promo", deckExclusive:"revenge-promo",
            name:"Battle of Endor", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🌲",
            fs:0, cost:3,
            timing:"Prep", targeting:"Channel",
            keywords:["Legendary","One-Use"],
            effect:"[No FS required] The final battle is joined: all friendly units gain +1 ATK and +1 HP until end of your next turn, and you may deploy one Infantry unit from your hand for free. If you control both a Flying unit and a Ground unit, draw 2 cards (war on two fronts).",
            source:"Revenge of the Jedi teaser trailer (December 1982). The teaser glimpsed the Battle of Endor — a forest world, a space battle — without naming the place or its inhabitants.",
            lore:"The teaser showed a battle on a green world and above it in the stars, all at once — the final reckoning, location unnamed, outcome unknown."
        },
        {
            id:"rotj6", set:"revenge-promo", deckExclusive:"revenge-promo",
            name:"Obi-Wan's Guidance", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"👤",
            fs:1, cost:2,
            timing:"Prep", targeting:"Channel",
            keywords:["Reusable"],
            effect:"[Channel] Target friendly unit may use a Force Power this turn as if it had FS 3 (the master guides their hand). The channelling unit heals 2 HP. Returns to the Force Pool after use.",
            source:"Revenge of the Jedi teaser trailer (December 1982). The teaser included a quick shot of Obi-Wan Kenobi — notably, before the 'spirit' glow effects were added in post-production.",
            lore:"He appeared in the teaser for a heartbeat, solid and plain — the ghostly glow not yet painted in. Still watching. Still guiding."
        },
        {
            id:"rotj7", set:"revenge-promo", deckExclusive:"revenge-promo",
            name:"The Second Death Star", faction:"empire", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"🌑",
            dur:13, cost:5,
            keywords:["Legendary"],
            effect:"[Passive] Under Construction: this Location enters with half its Durability (rounded up) and gains +2 Durability at the start of each of your turns until full (it is not yet complete). [Passive] While it stands, all Empire units gain +1 ATK. [Active — Cost 5] Superlaser Test Fire: deal 6 damage to a target Location or HQ, ignoring damage reduction. Once per game.",
            source:"Revenge of the Jedi teaser trailer (December 1982). The teaser showed an attack on a Death Star — revealed later to be a second, unfinished battle station, though the teaser kept that ambiguous.",
            lore:"Another one. Bigger, and somehow only half-built — the teaser showed fighters streaking toward it, and left the rest to the imagination."
        },
        {
            id:"rotj8", set:"revenge-promo", deckExclusive:"revenge-promo",
            name:"Revenge of the Jedi", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"⚔️",
            fs:2, cost:4,
            timing:"Attack", targeting:"Channel",
            keywords:["Legendary","One-Use"],
            effect:"[Collector's Promo] The aggressive title card made manifest: target friendly Jedi or FS 2+ unit deals double ATK on its next attack this turn and that attack cannot be negated or intercepted. If it destroys an enemy Villain or Legendary unit, draw 2 cards and gain 3 Force. (Note: this card bears the film's original title, later changed — 'revenge is not the Jedi way.')",
            source:"Revenge of the Jedi teaser trailer (December 1982). The original, more aggressive title that George Lucas later replaced — he decided revenge was not the Jedi way. A collector's piece preserving the abandoned name.",
            lore:"The title promised vengeance. Lucas thought better of it — a Jedi does not seek revenge. But for one strange season, the marquees said otherwise, and this card remembers it."
        },
        
        // ═══════════════════════════════════════════
        // BOOSTER #006 — RETURN OF THE JEDI (1983)
        // 50 cards + 3 HQ · the saga concludes
        // ═══════════════════════════════════════════
        
        // ── HQ CARDS (3) ──────────────────────────
        {
            id:"rj_hq1", set:"return-jedi", name:"Death Star II", faction:"empire", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🌑",
            dur:30, cost:0,
            factionBonus:"All Empire units gain +1 ATK.",
            passive:"Fully Operational: at the start of your turn, if you control 3 or more Empire units, gain +2 Force instead of +1 (the battle station powers up).",
            active:"Cost 6 — Superlaser: destroy target enemy Vehicle or Location instantly, and deal 4 damage to the enemy HQ. The Emperor must be alive (an Empire Villain on the field) to fire. Once per game.",
            keywords:["Legendary"],
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The second Death Star over the forest moon of Endor — larger, deadlier, and a trap from the start.",
            lore:"They thought it unfinished and defenseless. It was neither. The Emperor had been expecting them."
        },
        {
            id:"rj_hq2", set:"return-jedi", name:"Rebel Fleet Flagship (Home One)", faction:"rebel", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🚀",
            dur:25, cost:0,
            factionBonus:"All Rebel Vehicles gain +1 ATK.",
            passive:"Admiral's Coordination: whenever a Rebel Vehicle is destroyed, draw 1 card (the fleet adapts).",
            active:"Cost 4 — Full Attack: all friendly Flying units gain +2 ATK until end of your turn and may not be intercepted this turn (the whole fleet commits).",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Home One, Admiral Ackbar's Mon Calamari flagship leading the Rebel fleet at the Battle of Endor.",
            lore:"It's a trap! And yet the fleet held, and turned, and fought — because the alternative was to let the galaxy stay in chains."
        },
        {
            id:"rj_hq3", set:"return-jedi", name:"Jabba's Palace", faction:"bounty-hunter", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🏯",
            dur:26, cost:0,
            factionBonus:"All Bounty Hunter units reduce their deploy cost by 1 (minimum 1).",
            passive:"The Court of the Hutt: whenever a friendly Bounty Hunter or Palace unit destroys an enemy unit, gain 1 Force. While you hold a frozen 'Cargo' unit, draw an extra card each turn.",
            active:"Cost 3 — Feed Them to the Rancor: destroy a target enemy unit with 4 or less HP (drop it through the trapdoor). Once per turn.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Jabba the Hutt's desert palace on Tatooine, lair of the galaxy's most powerful crime lord and a den of bounty hunters and monsters.",
            lore:"A fortress of stone and vice in the Dune Sea, ruled by a slug who collected debts, dancers, and frozen smugglers for his wall."
        },
        
        // ═══════════════════════════════════════════
        // REBEL ALLIANCE (15 cards)
        // ═══════════════════════════════════════════
        {
            id:"rj1", set:"return-jedi", name:"Luke Skywalker (Jedi Knight)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"💚",
            hp:7, atk:5, fs:3, range:"Melee", slots:2, cost:9,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] A Jedi at Last: FS 3, immune to Corrupt and to Force Powers with FS lower than 3. [Passive] I Will Not Fight You: Luke may choose not to attack on your turn; if he does, he gains Protect and +2 ATK next turn (restraint becomes strength). [Active — Cost 2] Green Blade: this attack bypasses all Protect and deals +3 damage. [Passive] When facing an enemy Emperor or Vader, Luke cannot be Stunned.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Luke, now a full Jedi Knight in black, wielding his self-built green lightsaber and refusing to fall to the dark side.",
            lore:"I am a Jedi, like my father before me. He threw away his weapon and refused to become what they wanted. That was the victory."
        },
        {
            id:"rj2", set:"return-jedi", name:"Princess Leia (Boushh Disguise)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🎭",
            hp:5, atk:3, fs:1, range:"Ranged", slots:2, cost:6,
            keywords:["Legendary"],
            effect:"[On Deploy] Boushh Disguise: Leia enters disguised as a bounty hunter — she counts as a Bounty Hunter unit and cannot be attacked until she attacks or uses an ability (infiltration). [Active — Cost 1] Thermal Detonator Bluff: Stun all enemy units adjacent to Leia for 1 turn (she holds up the armed detonator). [Passive] When the disguise drops, Leia gains +2 ATK.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Leia infiltrating Jabba's palace disguised as the bounty hunter Boushh to rescue Han Solo.",
            lore:"Behind the mask and the modulated voice and the live thermal detonator was the most dangerous person in the room — and Jabba never knew until too late."
        },
        {
            id:"rj3", set:"return-jedi", name:"Han Solo (Rescued)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🔫",
            hp:6, atk:5, fs:0, range:"Ranged", slots:2, cost:6,
            keywords:["Legendary","Is Pilot"],
            effect:"[On Deploy] Hibernation Sickness: Han enters Stunned for 1 turn (blind from the carbonite), then recovers fully. [Passive] Han always shoots first. [Active — Cost 2] General Solo: all friendly Infantry units gain +1 ATK until end of turn (leading the Endor strike team). [Passive] Cannot be frozen in Carbonite again (once was enough).",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Han Solo, thawed from carbonite and promoted to General, leading the strike team on Endor.",
            lore:"Blind, weak, and barely able to stand — and within a day he was leading a commando raid on a shield generator. Some men don't slow down."
        },
        {
            id:"rj4", set:"return-jedi", name:"Lando Calrissian (General)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🎖️",
            hp:5, atk:4, fs:0, range:"Ranged", slots:2, cost:6,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] Redemption Run: when piloting the Millennium Falcon or a Flying Vehicle, Lando gains +2 ATK and his attacks on a Location or HQ deal +3 damage (the reactor run). [Active — Cost 2] Lucky Gambit: negate the next damage to this unit and draw 1 card.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Lando, now a Rebel General, flying the Millennium Falcon into the second Death Star to destroy its reactor.",
            lore:"He lost the Falcon to Han in a game of chance and won it back as a borrowed war machine — then flew it into the heart of a battle station to make things right."
        },
        {
            id:"rj5", set:"return-jedi", name:"Admiral Ackbar", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🐟",
            hp:4, atk:2, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Legendary"],
            effect:"[Passive] It's a Trap!: once per turn, when your opponent activates a Location or HQ ability, you may pay 1 Force to reduce its effect by half (you saw it coming). [Passive] Fleet Admiral: all friendly Flying Vehicles gain +1 HP. [Active — Cost 2] Concentrate All Fire: a friendly Flying unit's next attack deals double damage to a Vehicle or Location.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Admiral Ackbar, the Mon Calamari commander who led the Rebel fleet at Endor and recognized the trap too late.",
            lore:"It's a trap! The most famous warning in the galaxy — shouted an instant too late, but heeded just in time to matter."
        },
        {
            id:"rj6", set:"return-jedi", name:"Wicket (Ewok Scout)", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🐻",
            hp:2, atk:2, fs:0, range:"Melee", slots:1, cost:2,
            keywords:[],
            effect:"[Passive] Forest Ambush: on a forest/Endor Location, this unit gains +2 ATK and cannot be targeted by Ranged attacks (hidden in the trees). [On Deploy] If you control an Endor Location, deploy a second Ewok unit from your hand for free (they travel in groups).",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Wicket W. Warrick, the young Ewok who befriended Leia and helped the Rebels on the forest moon of Endor.",
            lore:"Small, furry, armed with a spear and a sling — and somehow part of the force that toppled the Empire. Never underestimate the locals."
        },
        {
            id:"rj7", set:"return-jedi", name:"Ewok War Party", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🪵",
            hp:3, atk:2, fs:0, range:"Melee", slots:1, cost:3,
            keywords:[],
            effect:"[Passive] Primitive Traps: when an enemy Vehicle attacks your Front Line, this unit may deal 3 damage to it (log traps, rolling boulders, rope snares). [Passive] When 3 or more Ewok units are on the field, each gains +1 ATK (the whole tribe joins in).",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The Ewoks of Endor, whose primitive traps and sheer numbers helped defeat an Imperial legion.",
            lore:"Logs, rocks, ropes, and spears against blasters and walkers. It should not have worked. It worked anyway."
        },
        {
            id:"rj8", set:"return-jedi", name:"General Crix Madine", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🎖️",
            hp:3, atk:2, fs:0, range:"Ranged", slots:2, cost:4,
            keywords:[],
            effect:"[Passive] Covert Operations: friendly Infantry units gain the ability to ignore enemy 'cannot be intercepted' defenses when they attack (commando precision). [Active — Cost 2] Strike Team: deploy up to 2 Infantry units from your hand for 1 less Force each.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). General Crix Madine, the Rebel officer who planned the commando strike on the Endor shield generator.",
            lore:"An Imperial defector turned Rebel strategist — he planned the impossible ground assault that brought down the shield."
        },
        {
            id:"rj9", set:"return-jedi", name:"Nien Nunb", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"👽",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:["Is Pilot"],
            effect:"[Passive] Co-Pilot: when this unit shares a Flying Vehicle with another Pilot (gunner/co-pilot seat), that Vehicle gains +2 ATK and may reroll its first failed ability each turn. [On Deploy] If the Millennium Falcon is on your field, attach this unit to it for free.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Nien Nunb, the Sullustan smuggler who co-piloted the Millennium Falcon with Lando at the Battle of Endor.",
            lore:"He laughed his way through the Death Star's reactor shaft beside Lando — a smuggler's grin in the face of certain death."
        },
        {
            id:"rj10", set:"return-jedi", name:"Rebel Commando (Endor)", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🥷",
            hp:3, atk:3, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:[],
            effect:"[On Deploy] Infiltrate: Stun an enemy unit for 1 turn (silent takedown), OR deal 2 damage to an enemy Location (sabotage the generator). [Passive] On a forest/Endor Location, +1 ATK.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The Rebel commandos of the Endor strike team, tasked with destroying the shield generator.",
            lore:"Camouflaged, silent, and outnumbered — they slipped through an Imperial legion to plant the charges that mattered."
        },
        {
            id:"rj11", set:"return-jedi", name:"B-Wing Starfighter", faction:"rebel", type:"Vehicle", subtype:"Vehicle",
            art:"art-rebel-vehicle", icon:"✈️",
            hp:6, atk:5, range:"Ranged", cost:6,
            keywords:["Flying"],
            effect:"[Passive] Heavy Assault Fighter: this vehicle's attacks against Locations and HQs deal +2 damage and ignore damage reduction. [Active — Cost 2] Ordnance Salvo: deal 4 damage to a target Vehicle or Location. [Eject 2]",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The B-wing heavy assault starfighter, introduced at the Battle of Endor against the Imperial fleet.",
            lore:"An ungainly cross of cockpit and cannon, built for one job — punching holes in capital ships. It was very good at its job."
        },
        {
            id:"rj12", set:"return-jedi", name:"Millennium Falcon (Endor Run)", faction:"rebel", type:"Vehicle", subtype:"Vehicle",
            art:"art-rebel-vehicle", icon:"🚀",
            hp:8, atk:5, range:"Ranged", cost:8,
            keywords:["Flying","Legendary"],
            effect:"[Passive] Piloted by Lando or Han only. [Active — Cost 3, Once per game] Into the Reactor: deal 8 damage to the enemy HQ, ignoring all damage reduction (the run on the core). After this, the Falcon must reposition or is destroyed (racing the explosion out). [Eject 3]",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The Millennium Falcon, flown by Lando into the second Death Star's core to destroy its main reactor.",
            lore:"Han didn't think she'd survive it. Lando promised he wouldn't get a scratch on her. He was almost telling the truth."
        },
        {
            id:"rj13", set:"return-jedi", name:"Endor Forest", faction:"rebel", type:"Location", subtype:"Location",
            art:"art-rebel-location", icon:"🌲",
            dur:10, cost:3,
            effect:"[Passive] Sanctuary Moon: all friendly Infantry units take 1 less damage from Ranged attacks (cover among the trees). [Spawn] Ewok and Rebel Commando units deploy from here for 1 less Force. [Triggered] When an enemy Ground Vehicle attacks, deal 2 damage to it (the forest fights back).",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The forest moon of Endor, the 'Sanctuary Moon,' home of the Ewoks and site of the ground battle.",
            lore:"Towering trees, dappled light, and a primitive people who turned their forest into a weapon against the most advanced army in the galaxy."
        },
        {
            id:"rj14", set:"return-jedi", name:"Shield Generator Assault", faction:"rebel", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"💥",
            fs:0, cost:3,
            timing:"Attack", targeting:"Channel",
            keywords:["One-Use"],
            effect:"[No FS required] Deal 6 damage to a target enemy Location, ignoring all damage reduction. If this destroys the Location, the enemy HQ loses its passive ability until your next turn (the shield is down). The ground game wins the space game.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The destruction of the Endor shield generator, which left the second Death Star vulnerable to the fleet.",
            lore:"One bunker on a forest moon. Bring down its shield and the unkillable battle station above became very killable indeed."
        },
        {
            id:"rj15", set:"return-jedi", name:"Redemption of Anakin", faction:"rebel", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🕊️",
            fs:2, cost:4,
            timing:"Attack", targeting:"Influence",
            keywords:["Legendary","One-Use"],
            effect:"Target an enemy Villain with FS 3 (e.g. Darth Vader): for the rest of the game, that unit switches to your control as a Rebel Hero, but immediately loses half its HP (the act of turning costs everything). Can only be played if a friendly Luke Skywalker is on the field, refusing to fight. Once per game.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Anakin Skywalker's redemption — Vader turning on the Emperor to save his son, fulfilling the prophecy.",
            lore:"The good man buried under the mask heard his son's voice, looked at the Emperor, and remembered who he had once been. Then he chose."
        },
        
        // ═══════════════════════════════════════════
        // RETURN OF THE JEDI — GALACTIC EMPIRE (15 cards)
        // ═══════════════════════════════════════════
        {
            id:"rj16", set:"return-jedi", name:"The Emperor (Darth Sidious)", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"⚡",
            hp:7, atk:4, fs:3, range:"Ranged", slots:2, cost:9,
            keywords:["Legendary"],
            effect:"[Passive] Dark Lord of the Sith: cannot be targeted by Force Powers with FS lower than 3. [Active — Cost 3] Force Lightning: deal 5 damage to a target unit and apply Corrupt for 2 turns; if it destroys the target, gain 3 Force. [Passive] Everything Is Proceeding As I Have Foreseen: at the start of your turn, look at the top 2 cards of both decks. [Passive] While the Emperor stands, the Death Star II HQ may fire its Superlaser.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Emperor Palpatine, Darth Sidious, revealed in the flesh — the mastermind behind the Empire and the trap at Endor.",
            lore:"Everything that had happened — the Death Star, the hunt, the duel — he had foreseen, or arranged. Until the one thing he could not foresee: a father's love."
        },
        {
            id:"rj17", set:"return-jedi", name:"Darth Vader (Redeemed)", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🖤",
            hp:9, atk:6, fs:3, range:"Melee", slots:2, cost:9,
            keywords:["Legendary","Is Pilot","Redeemable"],
            effect:"[Passive] Cannot be targeted by Force Powers with FS lower than 3. [Passive] Conflicted: if a friendly (enemy-of-Vader) Luke Skywalker refuses to attack Vader for a full turn, Vader may be flipped by Redemption of Anakin. [Active — Cost 2] Force Choke: deal 3 damage; target cannot attack. [Active — Cost 3] Throne Room Duel: deal 5 damage to a target FS unit (the saber duel).",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Darth Vader in the throne room — torn between his master and the son who believed there was still good in him.",
            lore:"He stood between the Emperor and his son, lightsaber humming, the conflict tearing at him — the man and the monster, fighting for the same body."
        },
        {
            id:"rj18", set:"return-jedi", name:"Emperor's Royal Guard", faction:"empire", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"🔴",
            hp:5, atk:4, fs:0, range:"Melee", slots:2, cost:5,
            keywords:[],
            effect:"[Passive] Crimson Sentinel: while adjacent to a friendly Emperor or Vader, that Villain takes 2 less damage from each attack and cannot be targeted by enemy abilities. [Reactive] Once per turn, intercept an attack aimed at an adjacent Villain.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The Emperor's Royal Guard in crimson robes, the elite silent sentinels of the throne room. (First appearance: Return of the Jedi — not present in earlier films.)",
            lore:"Robed in red, faceless, utterly silent — they stood at the Emperor's side and would die before letting harm reach him."
        },
        {
            id:"rj19", set:"return-jedi", name:"Moff Jerjerrod", faction:"empire", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"🎖️",
            hp:3, atk:2, fs:0, range:"Ranged", slots:2, cost:4,
            keywords:[],
            effect:"[Passive] Station Commander: the Death Star II HQ gains +3 Durability while Jerjerrod stands, and its abilities cost 1 less. [Active — Cost 2] Drive the Crews: an Empire Location's next Active ability costs 2 less (the Emperor demands progress).",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Moff Tiaan Jerjerrod, commander of the second Death Star, driven to complete it on the Emperor's schedule.",
            lore:"He answered to Vader, who answered to the Emperor, who would not tolerate delay. He drove his crews mercilessly — and it still wasn't enough."
        },
        {
            id:"rj20", set:"return-jedi", name:"AT-ST (Endor)", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🦕",
            hp:6, atk:4, range:"Ranged", cost:5,
            keywords:["Ground"],
            effect:"[Passive] Scout Walker: may reposition once per turn in addition to attacking. [Passive] At start of your turn, deal 1 damage to all enemy Infantry on the Front Line (suppressing the ground). [Weakness] When attacked by an Ewok or 'trap' unit, this vehicle takes double damage (vulnerable to primitive tactics).",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The AT-ST scout walkers deployed in the ground battle on Endor — and felled by Ewok ingenuity.",
            lore:"Two-legged terror of the forest floor — until a pair of swinging logs crushed its cockpit like a tin can."
        },
        {
            id:"rj21", set:"return-jedi", name:"Imperial Shield Generator", faction:"empire", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"🛡️",
            dur:12, cost:4,
            keywords:["Legendary"],
            effect:"[Passive] Deflector Shield: while this Location stands, your HQ cannot be attacked or damaged by any source (fully shielded). [Passive] This Location can only be attacked by Ground units (the bunker is on the surface). [On Destroy] When destroyed, your HQ is exposed and loses its passive ability for 1 turn.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The shield generator bunker on Endor projecting the deflector shield that protected the second Death Star.",
            lore:"A bunker in the forest, throwing an invisible wall around a battle station in orbit. Cut it, and everything above became fragile."
        },
        {
            id:"rj22", set:"return-jedi", name:"TIE Interceptor (Endor)", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🔳",
            hp:3, atk:5, range:"Ranged", cost:5,
            keywords:["Flying","Bound"],
            effect:"[Passive] Elite Squadron: attacks before non-Flying units (first strike) and may reposition once per turn. [Passive] Vehicle Hunter vs Rebel Flying. [Bound] −1 Force cost.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The TIE Interceptors defending the second Death Star at the Battle of Endor.",
            lore:"Bent-winged, blisteringly fast, and flown by the Empire's best — they swarmed the Rebel fighters in the shadow of the unfinished station."
        },
        {
            id:"rj23", set:"return-jedi", name:"Imperial Dignitary", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🤵",
            hp:2, atk:1, fs:0, range:"Melee", slots:1, cost:2,
            keywords:[],
            effect:"[Passive] Bureaucratic Authority: all Empire Villain and Elite units cost 1 less Force (minimum 1) while this unit stands. [On Deploy] Gain 2 Force (the machinery of state).",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The Imperial dignitaries and advisors attending the Emperor aboard the second Death Star.",
            lore:"Robed advisors who whispered at the edges of power, drawing salaries from a machine that was about to come apart at the seams."
        },
        {
            id:"rj24", set:"return-jedi", name:"Death Star Trooper (DS2)", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"⬛",
            hp:3, atk:3, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:[],
            effect:"[Passive] Garrison Defense: while on a friendly Location, this unit gains +1 ATK and may intercept attacks on your HQ once per turn. [Passive] +1 ATK while the Emperor is on your field (inspired by his presence).",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The black-clad troopers garrisoning the second Death Star.",
            lore:"They manned the corridors of a battle station that was a trap within a trap — and most never knew the Emperor had wagered all their lives."
        },
        {
            id:"rj25", set:"return-jedi", name:"Scout Trooper (Speeder Bike)", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🏍️",
            hp:3, atk:3, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:["Is Pilot"],
            effect:"[Passive] When piloting a Speeder Bike, this unit may reposition twice per turn, gains +1 ATK, and attacks before slower units (high-speed chase). [On Deploy] Recon: look at the top card of your opponent's deck.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The Imperial scout troopers whose speeder bike patrol led to the famous forest chase on Endor.",
            lore:"Through the trees at lethal speed, dodging trunks by centimetres — until the day they chased two Rebels who knew the forest better."
        },
        {
            id:"rj26", set:"return-jedi", name:"Imperial Legion", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🪖",
            hp:4, atk:3, fs:0, range:"Ranged", slots:1, cost:4,
            keywords:[],
            effect:"[Passive] The Emperor's Finest: when 3 or more Empire Infantry are on the field, each gains +1 ATK and +1 HP. [On Deploy] Garrison: if you control an Empire Location, deploy a Death Star Trooper or Scout Trooper from your hand for 1 less Force.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The legion of the Empire's best troops garrisoned on Endor to protect the shield generator.",
            lore:"An entire legion of the Empire's best, stationed on a forest moon. The Emperor was confident. The Ewoks were not impressed."
        },
        {
            id:"rj27", set:"return-jedi", name:"Force Lightning (Unleashed)", faction:"empire", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"⚡",
            fs:3, cost:4,
            timing:"Attack", targeting:"Influence",
            keywords:["One-Use"],
            effect:"Deal 5 damage to a target unit and apply Corrupt for 2 turns. If channelled by an Emperor, deal 6 instead and the target cannot be healed next turn. Channelled only by FS 3. The cruelest expression of the dark side.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The Emperor's Force lightning, unleashed upon Luke in the throne room.",
            lore:"Pure malice given form — blue-white fire pouring from his fingers, and a young Jedi screaming on the floor of the throne room."
        },
        {
            id:"rj28", set:"return-jedi", name:"Star Destroyer (Endor Fleet)", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🔺",
            hp:10, atk:5, range:"Ranged", cost:8,
            keywords:["Flying","Legendary"],
            effect:"[Passive] Hold Position: the Emperor ordered the fleet to wait — while an Empire HQ ability has not been used this game, this vehicle's attacks deal +2 but it cannot reposition (holding the line). [Passive] At the start of your turn, Suppress one enemy Flying unit. [Eject 2]",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The Imperial fleet at Endor, ordered to hold position and not engage as part of the Emperor's trap.",
            lore:"They were told to wait, to let the Rebels come, to spring the trap on the Emperor's signal. Discipline held the line — until the trap failed."
        },
        {
            id:"rj29", set:"return-jedi", name:"The Emperor's Trap", faction:"empire", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🕸️",
            fs:0, cost:3,
            timing:"Attack", targeting:"Channel",
            keywords:["One-Use","Reactive"],
            effect:"[No FS required] Play when your opponent attacks: that attack is allowed to resolve, but afterward the attacking unit is Stunned and Suppressed for 2 turns, and you draw 2 cards (it was all foreseen). If you control an Empire HQ and the Emperor, also gain 3 Force.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The Emperor's elaborate trap at Endor — letting the Rebels attack a station that was fully operational and a fleet that was waiting.",
            lore:"It is unavoidable. It is your destiny. He had foreseen their attack and prepared a cage shaped exactly like a victory."
        },
        {
            id:"rj30", set:"return-jedi", name:"Imperial Walker Detachment", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🦖",
            hp:11, atk:6, range:"Ranged", cost:8,
            keywords:["Ground","Legendary"],
            effect:"[Passive] Cannot be targeted by Melee attacks (except by Ewok/trap units, which deal double). [Passive] At the start of your turn, deal 2 damage to all enemy Front Line units. [Passive] Imposing Presence: enemy Ground units must target this before others. [Bound] −1 Force cost.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The AT-AT walkers backing the Imperial ground forces on Endor.",
            lore:"The walking fortresses returned for the last battle — and learned, like the Rebellion before them, that no armour is proof against a determined enough enemy."
        },
        
        // ═══════════════════════════════════════════
        // RETURN OF THE JEDI — BOUNTY HUNTERS / JABBA'S COURT (15 cards)
        // ═══════════════════════════════════════════
        {
            id:"rj31", set:"return-jedi", name:"Jabba the Hutt", faction:"bounty-hunter", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🐛",
            hp:8, atk:2, fs:0, range:"Melee", slots:2, cost:7,
            keywords:["Legendary"],
            effect:"[Passive] Crime Lord: all friendly Bounty Hunter and Palace units cost 1 less Force. [Passive] Immune to Mind Trick and all Influence effects (the Hutt mind cannot be swayed). [Active — Cost 2] Trapdoor: drop a target enemy unit with 4 or less HP into the rancor pit — destroy it. [Passive] Jabba cannot attack effectively (ATK 2) but is very hard to kill.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Jabba Desilijic Tiure, the Hutt crime lord, holding Han Solo and ruling his palace court of scum and villainy.",
            lore:"A vast slug of appetite and cruelty, sprawled on his dais — collector of debts, dancers, and the carbonite-frozen smuggler on his wall."
        },
        {
            id:"rj32", set:"return-jedi", name:"Bib Fortuna", faction:"bounty-hunter", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"👀",
            hp:3, atk:2, fs:0, range:"Melee", slots:2, cost:3,
            keywords:[],
            effect:"[Passive] Majordomo: while Jabba is on your field, Bib reduces all Bounty Hunter deploy costs by an additional 1. [Weakness] Susceptible: Bib can be affected by Mind Trick even at FS 0 (he is weak-minded) — if an enemy Mind Tricks Bib, they may look at your hand. [On Deploy] Draw 1 card.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Bib Fortuna, the Twi'lek majordomo and chief aide to Jabba the Hutt — and the one Luke mind-tricked to gain entry.",
            lore:"He stood at Jabba's side and ran the palace's affairs — until a young Jedi waved a hand and walked right past him into the throne room."
        },
        {
            id:"rj33", set:"return-jedi", name:"The Rancor", faction:"bounty-hunter", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"👹",
            hp:9, atk:6, fs:0, range:"Melee", slots:1, cost:6,
            keywords:[],
            effect:"[Passive] Beast of the Pit: the Rancor cannot reposition (it is chained in its pit) but deals +2 damage to any unit that attacks it (devours attackers). [Passive] Feeding Time: when Jabba's Palace HQ drops a unit through the trapdoor, the Rancor heals 3 HP. [Weakness] If destroyed while a gate/Location is destroyed the same turn, it dies instantly (crushed by the gate).",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The rancor, the monstrous beast Jabba kept in a pit beneath his throne to devour those who displeased him.",
            lore:"Three metres of claws and teeth and appetite, chained in the dark beneath the throne — until a young Jedi dropped a gate on its neck."
        },
        {
            id:"rj34", set:"return-jedi", name:"Gamorrean Guard", faction:"bounty-hunter", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🐷",
            hp:5, atk:3, fs:0, range:"Melee", slots:1, cost:3,
            keywords:[],
            effect:"[Passive] Brute Muscle: high HP for its cost, but cannot reposition (slow and dim). [Passive] Palace Guard: while a friendly Palace Location or Jabba stands, this unit gains +1 ATK. [Weakness] Not Especially Bright: this unit cannot benefit from Intel or 'look at hand' effects.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The Gamorrean guards, the brutish green-skinned porcine enforcers of Jabba's palace.",
            lore:"Strong, loyal, and dim as a burnt-out glowrod — exactly the kind of muscle a crime lord wants standing at the door, asking no questions."
        },
        {
            id:"rj35", set:"return-jedi", name:"Boba Fett (Sail Barge)", faction:"bounty-hunter", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🎯",
            hp:6, atk:5, fs:0, range:"Ranged", slots:2, cost:7,
            keywords:["Legendary","Is Pilot"],
            effect:"[On Deploy] Jetpack Ready: Boba cannot be attacked until he attacks or uses an ability. [Passive] Bounty: when Boba destroys a Hero, draw 2 cards and gain 3 Force. [Weakness] Malfunction: if a friendly unit adjacent to Boba is destroyed, roll fate — there is a chance his jetpack misfires and he is Stunned for 1 turn (chaos of the Carkoon battle).",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Boba Fett at the Battle of the Great Pit of Carkoon, defending Jabba's sail barge — and meeting an undignified end.",
            lore:"The galaxy's deadliest hunter, undone by a blind man's swinging staff, a misfiring jetpack, and the open mouth of a sarlacc."
        },
        {
            id:"rj36", set:"return-jedi", name:"Sarlacc Pit", faction:"bounty-hunter", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"🕳️",
            dur:8, cost:3,
            effect:"[Passive] The Great Pit of Carkoon: when an enemy unit is destroyed on your Front Line, exile it instead of discarding — it is set aside and cannot be retrieved or replayed for 1000 years (removed from the game). [Active — Cost 2] Drag Down: deal 2 damage to a target enemy unit; if this reduces it to 0, it is exiled into the pit.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The Sarlacc in the Great Pit of Carkoon, where Jabba sentenced his enemies to be slowly devoured.",
            lore:"In its belly you would find a new definition of pain and suffering as you were slowly digested over a thousand years. A threat, not a battle."
        },
        {
            id:"rj37", set:"return-jedi", name:"Skiff Guard (Weequay)", faction:"bounty-hunter", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🔱",
            hp:3, atk:3, fs:0, range:"Melee", slots:1, cost:3,
            keywords:[],
            effect:"[Passive] Barge Escort: while a friendly Palace or Sarlacc Location stands, this unit gains +1 ATK. [Passive] Vibro-Weapon: this unit's attacks cannot be reduced by enemy damage-reduction effects. [On Deploy] If you control Jabba, deploy a second Skiff Guard from your hand for free.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The Weequay skiff guards who escorted Jabba's prisoners to the Sarlacc pit.",
            lore:"Leathery-skinned mercenaries with vibro-axes, herding the condemned along a plank above a thousand-year death. Just another day's work."
        },
        {
            id:"rj38", set:"return-jedi", name:"Salacious B. Crumb", faction:"bounty-hunter", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🦫",
            hp:1, atk:0, fs:0, range:"Melee", slots:1, cost:1,
            keywords:[],
            effect:"[Passive] Court Jester: while Crumb is on your field, your Jabba's Palace HQ active costs 1 less. [Passive] Cackling Distraction: once per turn, when an enemy unit is deployed, you may look at the opponent's hand (Crumb's prying eyes). [Weakness] HP 1 — utterly fragile.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Salacious B. Crumb, the cackling Kowakian monkey-lizard, Jabba's pet and court jester.",
            lore:"Equal parts pet and jester, perched by the throne — no joke, movement, or scrap of food escaped his beady, mocking eyes."
        },
        {
            id:"rj39", set:"return-jedi", name:"EV-9D9", faction:"bounty-hunter", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🤖",
            hp:2, atk:1, fs:0, range:"Melee", slots:1, cost:2,
            keywords:["Droid"],
            effect:"[Passive] Droid Overseer: friendly Droid units cost 1 less Force and gain +1 HP (she runs the droid pool). [Active — Cost 1] Reassign: move a friendly Droid unit to any open slot and restore it to full HP (refitted in the workshop).",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). EV-9D9, the sadistic supervisor droid running Jabba's droid workshop beneath the palace.",
            lore:"She ran the droid pool with cold cruelty, assigning the unlucky to oil baths and torture racks — a machine that had learned to enjoy its work."
        },
        {
            id:"rj40", set:"return-jedi", name:"Jabba's Sail Barge", faction:"bounty-hunter", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"⛵",
            hp:10, atk:4, range:"Ranged", cost:7,
            keywords:["Ground","Legendary"],
            effect:"[Passive] Pleasure Barge: this vehicle carries Jabba's court — while it stands, friendly Palace and Bounty Hunter Infantry units gain +1 HP. [Active — Cost 2] Deck Cannon: deal 3 damage to a target enemy unit. [On Destroy] When destroyed, deal 4 damage to ALL units on both sides (the barge explodes spectacularly).",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Jabba's luxury sail barge, the Khetanna, destroyed by Luke and his friends at the Battle of Carkoon.",
            lore:"A floating palace of decadence drifting over the dunes — until a Jedi cut loose on its deck and the whole thing went up in a ball of fire."
        },
        {
            id:"rj41", set:"return-jedi", name:"Mercenary Skiff", faction:"bounty-hunter", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🛶",
            hp:4, atk:3, range:"Ranged", cost:3,
            keywords:["Ground"],
            effect:"[Passive] Prisoner Transport: when this skiff carries a unit (a second unit aboard), that unit cannot be targeted by the enemy (guarded transport). [Passive] Repulsor Speed: the pilot may reposition twice per turn. [Bound] −1 Force cost.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The repulsorlift cargo skiffs used to transport Jabba's prisoners to the Sarlacc.",
            lore:"Open-decked repulsor platforms skimming the dunes, ringed by guards, carrying the condemned to the pit. Easy work — until the prisoners fought back."
        },
        {
            id:"rj42", set:"return-jedi", name:"Bounty Payment", faction:"bounty-hunter", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"💰",
            fs:0, cost:2,
            timing:"Prep", targeting:"Channel",
            keywords:["One-Use"],
            effect:"[No FS required] Gain 1 Force for each friendly Bounty Hunter unit on the field (max 4). Draw 1 card. If you hold a frozen 'Cargo' or exiled unit, draw 2 instead (the bounty is collected).",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The bounty economy of Jabba's court — credits for captured quarry, paid on delivery.",
            lore:"The contract was fulfilled, the quarry delivered, the credits counted out on the dais. In the underworld, that was the only kind of honor that mattered."
        },
        {
            id:"rj43", set:"return-jedi", name:"Carbonite Wall Trophy", faction:"bounty-hunter", type:"Equipment", subtype:"Equipment",
            art:"art-empire-unit", icon:"🖼️",
            cost:2,
            effect:"[Equip — on a Palace Location or Jabba — 1 slot] [Passive] Display a frozen 'Cargo' unit here as a trophy: while displayed, draw 1 extra card each turn and all friendly Bounty Hunters gain +1 ATK (morale of a successful hunt). [Triggered] If an enemy retrieves the Cargo (Reach Out, etc.), all friendly Bounty Hunters lose the bonus.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Han Solo's carbonite-frozen form, displayed as a trophy on the wall of Jabba's palace.",
            lore:"The smuggler hung on the wall like a piece of grotesque art — a warning to every debtor, and a prize the Hutt was proud to own."
        },
        {
            id:"rj44", set:"return-jedi", name:"Den of Vice", faction:"bounty-hunter", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"🍷",
            dur:9, cost:3,
            effect:"[Passive] Scum and Villainy: at the start of your turn, gain +1 Force (the palace's illicit trade). [Spawn] Bounty Hunter and Palace units deploy from here for 1 less Force. [Active — Cost 2] Hire a Gun: Seek any Bounty Hunter unit from your deck and add it to your hand.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The throne room and lower levels of Jabba's palace, teeming with criminals, performers, and hired guns.",
            lore:"Music, smoke, and menace in equal measure — a court of monsters where every guest was armed and every smile hid a price."
        },
        {
            id:"rj45", set:"return-jedi", name:"Bounty Hunter Guild Master", faction:"bounty-hunter", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"🎖️",
            hp:4, atk:4, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:[],
            effect:"[Passive] Guild Authority: all other friendly Bounty Hunter units gain +1 ATK. [Active — Cost 2] Post the Highest Bounty: choose an enemy Hero or Legendary unit — friendly Bounty Hunters deal +2 damage to it for the rest of the game. [Passive] Bounty: when any friendly Bounty Hunter destroys a Hero, gain 1 extra Force.",
            source:"Star Wars (1977–1983). The bounty hunter guilds that organized the underworld's freelance hunters, codifying contracts and territories.",
            lore:"Someone had to set the prices, settle the disputes, and keep the hunters from killing each other over a contract. That someone was very, very careful."
        },
        
        // ═══════════════════════════════════════════
        // RETURN OF THE JEDI — FORCE POWERS (5 cards)
        // ═══════════════════════════════════════════
        {
            id:"rj46", set:"return-jedi", name:"There Is Good in Him", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"💗",
            fs:1, cost:2,
            timing:"Prep", targeting:"Influence",
            keywords:["One-Use"],
            effect:"Target an enemy Villain: it cannot attack your Hero units next turn (it hesitates, conflicted). If a friendly Luke Skywalker is on the field, also reduce that Villain's ATK by 2 next turn. Appeal to the light buried within.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Luke's conviction that there was still good in his father, Darth Vader — the belief that ultimately saved them both.",
            lore:"I know there is good in you. The Emperor hasn't driven it from you fully. He staked everything on a feeling, and he was right."
        },
        {
            id:"rj47", set:"return-jedi", name:"I Am a Jedi", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🟢",
            fs:2, cost:3,
            timing:"Prep", targeting:"Self",
            keywords:["One-Use"],
            effect:"The channelling unit throws away its weapon (discard one equipped Lightsaber): it cannot attack this turn, but gains +3 HP, immunity to all status effects, and Protect permanently (refusing the dark path makes it unbreakable). If channelled by Luke, also gain +1 FS (max 3).",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). Luke casting aside his lightsaber and declaring himself a Jedi, refusing to kill his father or serve the Emperor.",
            lore:"Never. I'll never turn to the dark side. You've failed, Your Highness. I am a Jedi, like my father before me. The bravest thing he ever did was put down the blade."
        },
        {
            id:"rj48", set:"return-jedi", name:"Throne Room Duel", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"⚔️",
            fs:2, cost:3,
            timing:"Attack", targeting:"Influence",
            keywords:["One-Use"],
            effect:"A friendly FS 2+ unit with a Lightsaber duels a target enemy FS unit: both deal ATK to each other, ignoring all interception, bodyguard, and Royal Guard effects (no one interferes in the duel). The friendly unit's Lightsaber damage bypasses Protect. Emotion-driven: the attacker also takes 1 damage (anger has a cost).",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The climactic lightsaber duel between Luke and Vader in the Emperor's throne room.",
            lore:"Blue blade against red, father against son, the Emperor cackling from his throne — a duel for one soul, fought with two."
        },
        {
            id:"rj49", set:"return-jedi", name:"The Force Will Be With You", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"✨",
            fs:1, cost:3,
            timing:"Prep", targeting:"Channel",
            keywords:["Reusable"],
            effect:"All friendly units with FS 1+ gain +1 FS (max 3) and +1 ATK until end of your next turn. Draw 1 card. The legacy of the Jedi passes on. Returns to the Force Pool after use.",
            source:"Star Wars (1977–1983). The enduring Jedi blessing and the spirits of Obi-Wan, Yoda, and Anakin watching over the galaxy's future.",
            lore:"At the celebration they appeared together at the edge of the firelight — three generations of Jedi, smiling, at peace, the Force unbroken."
        },
        {
            id:"rj50", set:"return-jedi", name:"Balance Restored", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"☯️",
            fs:3, cost:5,
            timing:"Prep", targeting:"Channel",
            keywords:["Legendary","One-Use"],
            effect:"The prophecy fulfilled: remove all status effects and Corrupt from all friendly units, restore them all to full HP, and all friendly FS units gain +1 FS (max 3). Then, if an enemy Emperor is on the field, deal 6 damage to it (the dark side's master falls). Channelled only by FS 3. Once per game.",
            source:"Star Wars: Episode VI — Return of the Jedi (1983). The fulfillment of the prophecy — balance restored to the Force with the Emperor's fall and Anakin's redemption.",
            lore:"The Chosen One, at the very end, threw the master of the dark side into the abyss. The long night was over. Balance, at last, restored."
        },
        
        // ═══════════════════════════════════════════
        // BOOSTER #007 — TALES OF THE GALAXY (1985)
        // The Expanded Universe begins: Star Wars: Droids
        // and Ewoks (Nelvana, 1985-86), Ewoks: The Battle
        // for Endor (1985 TV film), and the Han Solo &
        // Lando Calrissian adventure novels (1979-1983).
        // 25 cards + 2 HQ
        // ═══════════════════════════════════════════
        
        // ── HQ CARDS (2) ──────────────────────────
        {
            id:"tg_hq1", set:"tales-galaxy", name:"Tatooine Outpost (Pre-War)", faction:"rebel", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🏜️",
            dur:22, cost:0,
            factionBonus:"All Rebel units gain +1 HP.",
            passive:"Tales From Before: at the start of your turn, if you control a unit from before A New Hope (any 'Tales of the Galaxy' card), draw 1 extra card the first time this happens each game.",
            active:"Cost 3 — Old Smuggling Routes: Seek any Equipment or Vehicle card from your deck and add it to your hand.",
            source:"Star Wars: Droids — The Adventures of R2-D2 and C-3PO (1985-86) & The Han Solo Adventures (1979-80). A frontier settlement on Tatooine in the years before the Galactic Civil War, where droids changed hands and smugglers made their names.",
            lore:"Years before the Death Star, before the Rebellion had a name — just dusty streets, secondhand droids, and people trying to get by."
        },
        {
            id:"tg_hq2", set:"tales-galaxy", name:"Bright Tree Village (Endor)", faction:"bounty-hunter", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🌳",
            dur:24, cost:0,
            factionBonus:"All Ewok and Endor-native units reduce their deploy cost by 1 (minimum 1).",
            passive:"Forest Wisdom: at the start of your turn, if you control an Endor Location, you may look at the top card of your deck and decide whether to keep it on top or move it to the bottom.",
            active:"Cost 3 — Gather the Tribe: deploy an Ewok or Endor-native unit from your hand for free.",
            source:"Star Wars: Ewoks (1985-87 Nelvana animated series) & Ewoks: The Battle for Endor (1985 TV film). The treetop home of Chief Chirpa's Ewok tribe, predating the events of Return of the Jedi.",
            lore:"Generations before a Death Star ever burned in their sky, the tribe of Bright Tree Village hunted, feasted, and told stories around the fire — unaware of the galaxy beyond the trees."
        },
        
        // ── DROIDS (1985-86 Nelvana series — set 15 BBY) ──
        {
            id:"tg1", set:"tales-galaxy", name:"R2-D2 (Early Adventures)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🤖",
            hp:4, atk:1, fs:0, range:"Melee", slots:1, cost:4,
            keywords:["Legendary","Droid"],
            effect:"[Passive] Many Masters: before A New Hope, R2-D2 served many owners. At the start of the game, look at the top 3 cards of your deck and rearrange them (a droid remembers many roads). [Active — Cost 1] Plug In: restore 3 HP to a friendly Vehicle or 3 Durability to a friendly Location. [Passive] Cannot be Corrupted or Disarmed (a droid's loyalty runs deeper than programming).",
            source:"Star Wars: Droids — The Adventures of R2-D2 and C-3PO (1985-86). The Nelvana animated series following R2-D2 and C-3PO's adventures between Revenge of the Sith and A New Hope, passing between owners across the galaxy.",
            lore:"Long before he carried the Death Star plans, he carried someone else's secrets, and someone else's before that — a small droid with a long, quiet history."
        },
        {
            id:"tg2", set:"tales-galaxy", name:"C-3PO (Early Adventures)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🤖",
            hp:3, atk:0, fs:0, range:"Melee", slots:1, cost:3,
            keywords:["Legendary","Droid"],
            effect:"[Passive] Protocol and Translation: when an enemy Force Power targets a friendly unit, you may pay 1 Force to look at it before it resolves (3PO translates the danger). [Passive] Worrier: 3PO cannot attack. [Passive] While R2-D2 (any version) is on your field, 3PO cannot be targeted by enemy abilities (the two are inseparable).",
            source:"Star Wars: Droids — The Adventures of R2-D2 and C-3PO (1985-86). C-3PO's adventures alongside R2-D2 prior to their service aboard the Tantive IV.",
            lore:"Oh, I have a bad feeling about this. He said it before it was a catchphrase — he said it about almost everything, and he was right disturbingly often."
        },
        {
            id:"tg3", set:"tales-galaxy", name:"Thall Joben", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🏎️",
            hp:4, atk:2, fs:0, range:"Ranged", slots:2, cost:4,
            keywords:["Is Pilot"],
            effect:"[Passive] Podracer Builder: when piloting any Vehicle, this unit's Vehicle gains +1 ATK and may reposition once per turn in addition to attacking. [On Deploy] If you control R2-D2 or C-3PO (any version), this unit deploys for 1 less Force (an unlikely partnership begins).",
            source:"Star Wars: Droids — The Adventures of R2-D2 and C-3PO (1985-86). Thall Joben, the young mechanic and racer who briefly owned R2-D2 and C-3PO before their journey continued.",
            lore:"A kid with a half-built racer and a dream of the championship circuit — and, for a little while, two droids with a much bigger destiny than he knew."
        },
        {
            id:"tg4", set:"tales-galaxy", name:"Kea Moll", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🎯",
            hp:3, atk:3, fs:0, range:"Ranged", slots:2, cost:4,
            keywords:[],
            effect:"[On Deploy] Resistance Contact: look at the top 2 cards of your deck; you may take a Force Power into your hand and put the rest on the bottom. [Passive] Against Imperial-aligned Empire units, this unit gains +1 ATK (an early taste of resistance).",
            source:"Star Wars: Droids — The Adventures of R2-D2 and C-3PO (1985-86). Kea Moll, whose family resisted the criminal Fromm Gang's hold over their world.",
            lore:"Before there was a galaxy-spanning Rebellion, there were just people on small worlds, refusing to bow to whoever held the guns."
        },
        {
            id:"tg5", set:"tales-galaxy", name:"Vlix Oncard", faction:"empire", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"🦂",
            hp:4, atk:3, fs:0, range:"Ranged", slots:2, cost:4,
            keywords:[],
            effect:"[Passive] Petty Tyrant: while Vlix stands, friendly Infantry units on Locations gain +1 ATK (he rules through fear of small punishments). [Active — Cost 1] Confiscate: look at the opponent's hand and choose 1 Equipment card — they cannot play it next turn.",
            source:"Star Wars: Droids — The Adventures of R2-D2 and C-3PO (1985-86). Vlix Oncard, a recurring villain and petty crime boss who clashed with R2-D2 and C-3PO across the series.",
            lore:"Not every villain commands a Star Destroyer. Some just run a chop shop on the edge of nowhere — and make life miserable for everyone in reach."
        },
        {
            id:"tg6", set:"tales-galaxy", name:"Tig Fromm", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"👶",
            hp:3, atk:2, fs:1, range:"Ranged", slots:2, cost:5,
            keywords:["Legendary"],
            effect:"[Passive] Hutt Cunning: small, young, and dangerously clever — Tig Fromm has FS 1 despite low HP. [Passive] Gang Boss: friendly Infantry units cost 1 less Force while Tig stands. [Active — Cost 2] Hired Muscle: deploy an Empire Infantry unit from your hand for free (the gang answers his call).",
            source:"Star Wars: Droids — The Adventures of R2-D2 and C-3PO (1985-86). Tig Fromm, the infant Hutt crime boss and a recurring antagonist of the series, surprisingly dangerous despite his size.",
            lore:"A baby Hutt with a gang, a grudge, and absolutely no sense of proportion about either."
        },
        {
            id:"tg7", set:"tales-galaxy", name:"Jord Dusat", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🔧",
            hp:3, atk:2, fs:0, range:"Melee", slots:1, cost:3,
            keywords:["Is Pilot"],
            effect:"[Passive] Co-Pilot: when this unit shares a Vehicle with another Pilot, that Vehicle gains +1 HP. [On Deploy] If Thall Joben is on your field, this unit deploys for free (friends since the garage).",
            source:"Star Wars: Droids — The Adventures of R2-D2 and C-3PO (1985-86). Jord Dusat, Thall Joben's best friend and racing partner.",
            lore:"Every reckless plan needs someone steady to talk it through first — Jord was that someone, even when Thall didn't listen."
        },
        {
            id:"tg8", set:"tales-galaxy", name:"Boba Fett (Early Career)", faction:"bounty-hunter", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🎯",
            hp:5, atk:4, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Legendary"],
            effect:"[Passive] Before the Bounty: this is Boba Fett early in his career, before his reputation was made — lower cost and stats than his later versions, but [On Deploy] he marks a target: the next time he destroys that unit, gain 3 Force and draw 1 card (building the legend one job at a time).",
            source:"Star Wars: Droids — The Adventures of R2-D2 and C-3PO (1985-86). Boba Fett made guest appearances in the Droids animated series, depicting an earlier point in his bounty-hunting career.",
            lore:"Before the Empire knew his name, before Vader called on him personally — just a hunter, a ship, and a long string of quiet, successful jobs."
        },
        
        // ── EWOKS (1985-87 Nelvana series + Ewoks comic) ──
        {
            id:"tg9", set:"tales-galaxy", name:"Chief Chirpa", faction:"bounty-hunter", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"👑",
            hp:4, atk:2, fs:0, range:"Melee", slots:2, cost:4,
            keywords:[],
            effect:"[Passive] Tribal Leader: all friendly Ewok units gain +1 HP while Chirpa stands. [Active — Cost 1] Wisdom of the Elders: a friendly Ewok unit gains +1 ATK permanently (he has seen many seasons).",
            source:"Star Wars: Ewoks (1985-87 Nelvana animated series) & Return of the Jedi (1983). Chief Chirpa, the leader of the Bright Tree Village Ewok tribe, expanded upon in the animated series.",
            lore:"He had led his tribe through droughts, beasts, and rival clans long before strange visitors fell from the sky. He would lead them through that, too."
        },
        {
            id:"tg10", set:"tales-galaxy", name:"Logray (Shaman)", faction:"bounty-hunter", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"🦉",
            hp:3, atk:1, fs:2, range:"Ranged", slots:2, cost:4,
            keywords:[],
            effect:"[Passive] Tribal Magic: Logray has FS 2 despite the Bounty Hunter faction — Endor's spiritual traditions run deep. [Active — Cost 2] Ancient Ritual: a friendly Ewok unit gains Protect until your next turn. [Passive] While Logray stands, friendly Force Powers played from your hand cost 1 less.",
            source:"Star Wars: Ewoks (1985-87 Nelvana animated series) & Return of the Jedi (1983). Logray, the tribal shaman of Bright Tree Village and Chief Chirpa's spiritual advisor.",
            lore:"He read the bones, walked the spirit paths, and warned of strangers in the sky long before anyone believed him. Then one day, he was right."
        },
        {
            id:"tg11", set:"tales-galaxy", name:"Latara (Ewok Scout)", faction:"bounty-hunter", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🐻",
            hp:2, atk:2, fs:0, range:"Melee", slots:1, cost:2,
            keywords:[],
            effect:"[Passive] Glider Wings: this unit may reposition twice per turn (gliding between the trees). [Passive] On a forest/Endor Location, +1 HP.",
            source:"Star Wars: Ewoks (1985-87 Nelvana animated series). Latara, a young Ewok of Bright Tree Village known for her glider and adventurous spirit.",
            lore:"While the elders worried, Latara was already in the air — wings spread, laughing, three branches ahead of anyone telling her to be careful."
        },
        {
            id:"tg12", set:"tales-galaxy", name:"Wicket (Young Scout)", faction:"bounty-hunter", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🐻",
            hp:2, atk:1, fs:0, range:"Melee", slots:1, cost:2,
            keywords:[],
            effect:"[Passive] Before Endor: a younger Wicket, before he met the Rebels. [Passive] Curious Nature: on deploy, look at the top card of your deck. [Passive] On a forest/Endor Location, this unit cannot be targeted by Ranged attacks (he knows every hiding spot).",
            source:"Star Wars: Ewoks (1985-87 Nelvana animated series). A younger depiction of Wicket W. Warrick, predating his appearance in Return of the Jedi.",
            lore:"Before he ever saw a Rebel ship crash through the canopy, he was just a curious kid who knew the forest better than anyone — including the things that lived in it."
        },
        {
            id:"tg13", set:"tales-galaxy", name:"Morag (Sorceress)", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🔮",
            hp:5, atk:3, fs:2, range:"Ranged", slots:2, cost:6,
            keywords:["Legendary"],
            effect:"[Passive] Dark Magic: Morag's powers mimic the Force without truly being it — FS 2, but her Active abilities cost 1 less. [Active — Cost 2] Curse: target enemy unit loses 1 ATK permanently (a hex that does not fade). [Active — Cost 1] Illusion: Stun a target enemy unit for 1 turn.",
            source:"Star Wars: Ewoks (1985-87 Nelvana animated series). Morag, a malevolent sorceress and recurring antagonist of the Ewoks animated series, whose magic threatened Bright Tree Village.",
            lore:"Not every threat to the forest wore a stormtrooper's helmet. Some came with old magic, older grudges, and a taste for fear."
        },
        {
            id:"tg14", set:"tales-galaxy", name:"Endor Glider", faction:"bounty-hunter", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🪂",
            hp:2, atk:1, range:"Melee", cost:1,
            keywords:["Flying"],
            effect:"[Passive] Simple Craft: low stats, but costs almost nothing. [Passive] On a forest/Endor Location, the pilot gains +1 ATK while aboard. [Eject 0]",
            source:"Star Wars: Ewoks (1985-87 Nelvana animated series). The handmade gliders used by young Ewoks like Latara to soar between the treetops.",
            lore:"Bark, leaves, and vine lashings — not much to look at, but in the right hands it could outrun anything that couldn't fly."
        },
        {
            id:"tg15", set:"tales-galaxy", name:"Bright Tree Village", faction:"bounty-hunter", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"🏡",
            dur:9, cost:2,
            effect:"[Passive] All friendly Ewok units gain +1 HP while this Location stands. [Spawn] Ewok units deploy from here for 1 less Force. [Active — Cost 1] Drum Signal: all friendly Ewok units may reposition for free this turn (the call to arms).",
            source:"Star Wars: Ewoks (1985-87 Nelvana animated series) & Return of the Jedi (1983). The treetop village home of Chief Chirpa's Ewok tribe on the forest moon of Endor.",
            lore:"A village in the branches, generations old, where life went on in rhythms older than any war — until the war found them anyway."
        },
        
        // ── EWOKS: THE BATTLE FOR ENDOR (1985 TV film) ──
        {
            id:"tg16", set:"tales-galaxy", name:"Cindel Towani", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"👧",
            hp:3, atk:1, fs:0, range:"Melee", slots:2, cost:3,
            keywords:[],
            effect:"[Passive] Lost on Endor: a human child stranded on Endor after her family's ship crashed. [Passive] While an Ewok unit is adjacent, Cindel gains +1 HP and cannot be targeted by enemy Force Powers (the tribe protects her). [On Deploy] If Bright Tree Village HQ is in play, draw 1 card.",
            source:"Ewoks: The Battle for Endor (1985 TV film). Cindel Towani, a young girl whose family crash-landed on Endor and who became central to the film's story after being taken in.",
            lore:"Everything she knew was gone in a moment — family, ship, home. What was left was a forest full of strangers who, against all odds, became family too."
        },
        {
            id:"tg17", set:"tales-galaxy", name:"Noa Briqualon", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🧔",
            hp:5, atk:3, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Is Pilot"],
            effect:"[Passive] Reluctant Hermit: Noa starts each game as if Suppressed for 1 turn (he wants nothing to do with anyone's problems) — this is removed automatically. [Passive] Once 'unsuppressed,' Noa gains +1 ATK permanently (he chooses to help after all). [Passive] While Cindel is on your field, Noa gains Protect (he will not let her come to harm).",
            source:"Ewoks: The Battle for Endor (1985 TV film). Noa, a marooned starship engineer living alone on Endor who reluctantly helps Cindel survive and find a way home.",
            lore:"He had built a life of careful isolation, far from anyone who might need anything from him. Then a little girl needed everything, and he found he couldn't say no."
        },
        {
            id:"tg18", set:"tales-galaxy", name:"Sanyassan Marauder", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"👹",
            hp:4, atk:3, fs:0, range:"Melee", slots:1, cost:3,
            keywords:[],
            effect:"[Passive] Raiders: when 2 or more Sanyassan Marauders are on the field, each gains +1 ATK (they hunt in packs). [Passive] On a forest/Endor Location, +1 ATK (they know the terrain almost as well as the Ewoks).",
            source:"Ewoks: The Battle for Endor (1985 TV film). The Sanyassan Marauders, brutish raiders who terrorized the forests of Endor under the warlord King Terak.",
            lore:"Before the Empire ever came to Endor, the forest moon had its own predators — armoured raiders who took what they wanted from anyone too weak to stop them."
        },
        {
            id:"tg19", set:"tales-galaxy", name:"King Terak", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"👑",
            hp:6, atk:4, fs:1, range:"Melee", slots:2, cost:6,
            keywords:["Legendary"],
            effect:"[Passive] Warlord: all friendly Sanyassan Marauder units gain +1 ATK while Terak stands. [Active — Cost 2] Crush: deal 4 damage to a target unit with 4 or less HP (he tolerates no resistance). [Passive] On a forest/Endor Location, Terak gains +1 HP.",
            source:"Ewoks: The Battle for Endor (1985 TV film). King Terak, the brutal warlord commanding the Sanyassan Marauders on Endor.",
            lore:"He ruled through fear and the edge of an axe, and the forest had learned to fear him long before any Star Destroyer arrived."
        },
        {
            id:"tg20", set:"tales-galaxy", name:"Wilderness Survival", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🌲",
            fs:0, cost:2,
            timing:"Prep", targeting:"Channel",
            keywords:["One-Use"],
            effect:"[No FS required] All friendly units on an Endor or forest Location gain +1 HP and +1 ATK until end of your next turn. If you control no FS units, draw 1 card instead (resourcefulness, not the Force).",
            source:"Ewoks: The Battle for Endor (1985 TV film). The resourcefulness and survival instincts of those stranded on Endor's dangerous forest moon, with no Jedi powers to rely on.",
            lore:"No lightsaber, no training, no destiny — just a forest full of threats and the simple, stubborn will to see another morning."
        },
        
        // ── HAN SOLO & LANDO CALRISSIAN ADVENTURE NOVELS (1979-83) ──
        {
            id:"tg21", set:"tales-galaxy", name:"Han Solo (Smuggler Days)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🎲",
            hp:5, atk:4, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] Before the Rebellion: this is Han before Yavin — a smuggler with debts, not a General. [Passive] Han always shoots first. [Active — Cost 1] Call In a Favor: look at the top 2 cards of your deck; take 1 into your hand. [Passive] While in debt to Jabba (always true for this version), Han gains +1 ATK when his HP is 2 or less (cornered and dangerous).",
            source:"The Han Solo Adventures by Brian Daley (1979-1980): Han Solo at Stars' End, Han Solo's Revenge, and Han Solo and the Lost Legacy. Novels depicting Han's smuggling career before A New Hope.",
            lore:"Long before the medal ceremony, he was just a guy with a fast ship, a bad debt, and a habit of finding trouble that paid almost enough to be worth it."
        },
        {
            id:"tg22", set:"tales-galaxy", name:"Lando Calrissian (Card Sharp)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🃏",
            hp:4, atk:2, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] Before Cloud City: this is Lando the wandering gambler, captain of the Millennium Falcon before he lost it. [Active — Cost 2] High-Stakes Gambit: look at the top 3 cards of your opponent's deck; you may force them to put 1 on the bottom (he's seen this hand before). [Passive] While piloting the Millennium Falcon, Lando gains +2 ATK.",
            source:"The Adventures of Lando Calrissian by L. Neil Smith (1983): Lando Calrissian and the Mindharp of Sharu, Lando Calrissian and the Flamewind of Oseon, and Lando Calrissian and the Starcave of Thonboka. Novels depicting Lando's adventures while he owned the Millennium Falcon, before losing it to Han.",
            lore:"Before Bespin, before the Falcon changed hands, Lando flew it through stranger trouble than most people ever dream of — and walked away with style intact, mostly."
        },
        {
            id:"tg23", set:"tales-galaxy", name:"Vuffi Raa", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🐙",
            hp:3, atk:2, fs:0, range:"Melee", slots:1, cost:3,
            keywords:["Droid"],
            effect:"[Passive] Many Arms: Vuffi Raa may equip up to 3 Equipment cards at once (5-limbed versatility). [Passive] While Lando Calrissian (any version) is on your field, this unit gains +1 ATK (co-pilot and friend).",
            source:"The Adventures of Lando Calrissian by L. Neil Smith (1983). Vuffi Raa, the unique five-limbed droid who served as Lando's co-pilot and closest companion during his time aboard the Millennium Falcon.",
            lore:"Five arms, a calm voice, and a loyalty that long outlasted the ship that brought them together — Lando's truest friend in those years was a droid built like a starfish."
        },
        {
            id:"tg24", set:"tales-galaxy", name:"Stars' End Penitentiary", faction:"empire", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"🔒",
            dur:8, cost:3,
            effect:"[Passive] At the start of your turn, you may Suppress an enemy unit with 3 or less HP for 1 turn (the cells hold the weak). [Active — Cost 2] Lockdown Riot: deal 1 damage to all enemy Infantry units. [Triggered] If a friendly unit is destroyed while this Location stands, that unit's controller draws 1 card (escape attempt — a chance for someone).",
            source:"Han Solo at Stars' End by Brian Daley (1979). The Corporate Sector Authority's brutal detention facility, the setting of Han Solo's first novel-length adventure.",
            lore:"A prison built to make people disappear quietly — until a smuggler with nothing to lose decided to make some noise instead."
        },
        {
            id:"tg25", set:"tales-galaxy", name:"The Mindharp of Sharu", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🗿",
            fs:1, cost:3,
            timing:"Prep", targeting:"Channel",
            keywords:["Legendary","One-Use"],
            effect:"Ancient and strange, not truly of the Force: look at your opponent's entire hand and the top 5 cards of their deck. Choose 1 card from either to force them to discard. The channelling unit needs FS 1 only to operate the artifact — its power is its own.",
            source:"Lando Calrissian and the Mindharp of Sharu by L. Neil Smith (1983). The Mindharp, an ancient and powerful alien artifact at the center of Lando's first novel-length adventure.",
            lore:"Older than the Republic, older than the Jedi — a relic that read minds like open books, and cared nothing for who was holding it."
        },
        
        // ═══════════════════════════════════════════
        // BOOSTER #008 — HEIR TO THE EMPIRE (1991)
        // The modern Expanded Universe is born. Drawn
        // strictly from the two landmark 1991 works:
        // • Heir to the Empire (Zahn, May 1991) — Thrawn,
        //   Mara Jade, Talon Karrde, Joruus C'baoth, the
        //   New Republic, Luke rebuilding the Jedi.
        // • Dark Empire (Veitch/Kennedy, Dec 1991) — the
        //   reborn clone Emperor, Luke's fall and return,
        //   Jedi Knight Leia, World Devastators.
        // Set 9 ABY, ~5 years after Return of the Jedi.
        // 28 cards + 2 HQ (incl. 2 exclusive Evolutions)
        // ═══════════════════════════════════════════
        
        // ── HQ CARDS (2) ──────────────────────────
        {
            id:"hte_hq1", set:"heir-empire", name:"New Republic Senate", faction:"rebel", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🏛️",
            dur:26, cost:0,
            factionBonus:"All Rebel (New Republic) units gain +1 HP.",
            passive:"A Fledgling Government: at the start of your turn, if you control 2 or more Hero units, gain +1 Force (the new order consolidates).",
            active:"Cost 3 — Rally the Fleet: all friendly Vehicles gain +1 ATK until end of your turn; draw 1 card if you control a Hero with FS 1+.",
            source:"Heir to the Empire (Timothy Zahn, 1991). The young New Republic government, five years after Endor — the Rebel Alliance reborn as a fragile galactic authority, with Leia and Mon Mothma at its head.",
            lore:"They had won the war and inherited the far harder task: governing the peace. The Alliance had a cause; the New Republic had paperwork, factions, and an Empire that refused to die."
        },
        {
            id:"hte_hq2", set:"heir-empire", name:"Imperial Remnant Fleet", faction:"empire", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"⚙️",
            dur:27, cost:0,
            factionBonus:"All Empire units gain +1 ATK.",
            passive:"Tactical Genius: at the start of your turn, look at the top card of your opponent's deck (Thrawn studies his enemy). Once per turn, you may spend 1 Force to also look at their hand.",
            active:"Cost 4 — Calculated Strike: choose an enemy unit — friendly Empire units deal +2 damage to it this turn (the Grand Admiral has found the weakness).",
            source:"Heir to the Empire (Timothy Zahn, 1991). The Imperial Remnant under Grand Admiral Thrawn — the scattered fleet, reduced to a quarter of its former size, made deadly again by a single brilliant strategist.",
            lore:"The Empire had withered to a fraction of itself. Then a blue-skinned tactician with red eyes took command, and the New Republic learned that a cornered, intelligent enemy is the most dangerous kind."
        },
        
        // ═══════════════════════════════════════════
        // EXCLUSIVE EVOLUTION CARDS
        // ═══════════════════════════════════════════
        {
            id:"hte1", set:"heir-empire", name:"Luke Skywalker (Jedi Evolution)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"💚",
            hp:7, atk:5, fs:3, range:"Melee", slots:2, cost:9,
            keywords:["Legendary","Is Pilot","Evolution"],
            evolution:[
                { stage:1, name:"Jedi Knight (Ep VI)", hp:7, atk:5, fs:3,
                    effect:"[Stage 1 — Jedi Knight] As he was at the end of Return of the Jedi. FS 3, immune to Corrupt and to Force Powers below FS 3. [Active — Cost 2] Green Blade: bypasses Protect, +3 damage. [Evolve Condition] At the start of your turn, if Luke controls or has used a Jedi Holocron (or any Force Power has been channelled by 2+ different friendly units this game), he evolves to Stage 2 (Jedi Master)." },
                { stage:2, name:"Jedi Master", hp:8, atk:6, fs:3,
                    effect:"[Stage 2 — Jedi Master] +1 HP, +1 ATK. He begins rebuilding the Order. [Passive] Teacher: all friendly units with FS 1+ gain +1 FS (max 3). [Active — Cost 2] Battle Meditation: all friendly units gain +1 ATK until your next turn. [Evolve Condition] If Luke survives being targeted by an enemy dark-side effect (Corrupt, Force Lightning, or an enemy Sith's ability), he evolves to Stage 3 (Master of the New Jedi Order)." },
                { stage:3, name:"Master of the New Jedi Order", hp:10, atk:7, fs:3,
                    effect:"[Stage 3 — Jedi Temple Master] +2 HP, +1 ATK. The Order reborn around him. [Passive] Founder: friendly FS units cannot be Corrupted and gain Protect while Luke stands. [Active — Cost 3] The Jedi Will Rise Again: restore all friendly FS units to full HP and grant them +1 FS (max 3). Once per game." }
            ],
            effect:"[EVOLUTION CARD] Luke continues his arc beyond the films: Jedi Knight → Jedi Master → Master of the New Jedi Order, rebuilding the Order from a single Holocron and a stubborn hope. He keeps damage and equipment between stages; evolving heals him to the new stage's full HP.",
            source:"Heir to the Empire (Timothy Zahn, 1991) & the Jedi Holocron from Dark Empire (1991). Luke as the last Jedi, beginning the work of restoring the Order five years after Endor.",
            lore:"He was the only one left. Everything the Jedi had been — a thousand generations of knowledge — rested on one man and whatever he could rebuild from the ashes. So he began."
        },
        {
            id:"hte2", set:"heir-empire", name:"Princess Leia (Evolution)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"👑",
            hp:5, atk:3, fs:1, range:"Ranged", slots:2, cost:6,
            keywords:["Legendary","Evolution"],
            evolution:[
                { stage:1, name:"New Republic Leader (Ep VI+)", hp:5, atk:3, fs:1,
                    effect:"[Stage 1 — Councilor] Leia after Endor, leading the New Republic and latent in the Force (FS 1). [Passive] Field Command: friendly Infantry and Elite units gain +1 ATK. [Evolve Condition] At the start of your turn, if Luke Skywalker (any version) is on your field OR a friendly Force Power has been used, Leia begins her training and evolves to Stage 2 (Jedi Trainee)." },
                { stage:2, name:"Jedi Trainee", hp:6, atk:4, fs:2,
                    effect:"[Stage 2 — Jedi Trainee] +1 HP, +1 ATK, FS 2. She takes up her brother's teachings. [Active — Cost 2] Force Resolve: a friendly unit gains Protect until your next turn. [Evolve Condition] If Leia uses a Force Power OR survives an attack from an enemy Sith/dark-side Villain, she evolves to Stage 3 (Jedi Knight & Chancellor)." },
                { stage:3, name:"Jedi Knight & Chancellor", hp:7, atk:5, fs:3,
                    effect:"[Stage 3 — Chancellor Leia] +1 HP, +1 ATK, FS 3. Both head of state and a Jedi Knight. [Passive] Voice of the New Republic: all friendly units gain +1 ATK and Immunity to Corrupt. [Active — Cost 3] Bring Him Back: target a friendly Corrupted or dark-side-affected unit — remove all dark-side effects and return it fully to your control (as Leia pulled Luke back from the dark). Once per game." }
            ],
            effect:"[EVOLUTION CARD] Leia's arc beyond the films: New Republic Leader → Jedi Trainee → Jedi Knight & Chancellor. She grows into both a galactic head of state and a Jedi in her own right. She keeps damage and equipment between stages; evolving heals her to the new stage's full HP.",
            source:"Heir to the Empire (Zahn, 1991) & Dark Empire (Veitch, 1991). Leia leading the New Republic, beginning her Jedi training, and ultimately becoming a fully-realized Jedi Knight who saves Luke from the dark side.",
            lore:"Senator, general, princess of a dead world — and now the spine of a new government and an untrained Jedi besides. When her brother fell to darkness, it was Leia who reached into the abyss and pulled him back."
        },
        
        // ═══════════════════════════════════════════
        // HEIR TO THE EMPIRE (Zahn, May 1991)
        // ═══════════════════════════════════════════
        {
            id:"hte3", set:"heir-empire", name:"Mara Jade", faction:"bounty-hunter", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🗡️",
            hp:5, atk:4, fs:2, range:"Ranged", slots:2, cost:6,
            keywords:["Legendary"],
            effect:"[Passive] The Emperor's Last Command: Mara has FS 2 and one overriding compulsion — [Passive] You Will Die: while an enemy Luke Skywalker (any version) is on the field, Mara gains +2 ATK and her attacks on him cannot be intercepted. [Active — Cost 2] Smuggler's Reflexes: negate the next attack against Mara and reposition her. [Triggered] If Mara would destroy an enemy Luke, you may instead choose NOT to — if you decline, Mara permanently joins the light: she may be re-deployed as a Rebel unit with +1 HP (the beginning of her redemption).",
            source:"Heir to the Empire (Timothy Zahn, 1991). Mara Jade, the former Emperor's Hand, driven by Palpatine's dying command to kill Luke Skywalker — yet destined to become his closest ally.",
            lore:"The Emperor's last words echoed in her mind for years: 'You will kill Luke Skywalker.' She hunted him across the galaxy — and slowly, painfully, discovered she no longer wanted to obey."
        },
        {
            id:"hte4", set:"heir-empire", name:"Grand Admiral Thrawn", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🧠",
            hp:5, atk:3, fs:0, range:"Ranged", slots:2, cost:7,
            keywords:["Legendary"],
            effect:"[Passive] Tactical Genius: at the start of your turn, look at the top 2 cards of your opponent's deck AND their hand (he studies everything). [Passive] Know Your Enemy: all friendly Empire units deal +1 damage to any enemy unit that has attacked this game (he learns their patterns). [Active — Cost 3] Checkmate: choose an enemy unit — it cannot attack, block, or use abilities next turn (anticipated and countered). [Passive] Art of War: studying a foe's culture reveals its weaknesses — enemy Legendary units lose their Legendary protections against Thrawn's abilities.",
            source:"Heir to the Empire (Timothy Zahn, 1991). Grand Admiral Thrawn, the Chiss military genius who nearly destroyed the New Republic through tactical brilliance and the study of his enemies' art and culture.",
            lore:"He did not rage or threaten. He studied — a species' art, a commander's habits, a fleet's doctrine — and from those quiet observations he built victories that left his enemies stunned."
        },
        {
            id:"hte5", set:"heir-empire", name:"Captain Pellaeon", faction:"empire", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"⚓",
            hp:4, atk:3, fs:0, range:"Ranged", slots:2, cost:4,
            keywords:[],
            effect:"[Passive] Loyal Officer: while Thrawn is on your field, Pellaeon grants all Empire units +1 HP (he executes the Grand Admiral's orders flawlessly). [On Deploy] Draw 1 card. [Passive] Steady Hand: friendly Vehicles cannot be Stunned while Pellaeon stands.",
            source:"Heir to the Empire (Timothy Zahn, 1991). Captain Gilad Pellaeon, Thrawn's loyal second-in-command aboard the Chimaera, the steady professional who carried out the Grand Admiral's brilliant plans.",
            lore:"He was the bridge between Thrawn's genius and the men who had to carry it out — a career officer who had seen the Empire fall and chose, against all odds, to keep serving."
        },
        {
            id:"hte6", set:"heir-empire", name:"Talon Karrde", faction:"bounty-hunter", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"🎴",
            hp:4, atk:3, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:[],
            effect:"[Passive] Information Broker: at the start of your turn, look at the top card of both decks (he knows everything that moves through the underworld). [Active — Cost 2] Play Both Sides: gain 2 Force, OR force an enemy unit to lose 1 ATK next turn (he sells to the highest bidder). [Passive] Neutral Ground: Karrde may be deployed in any faction's deck.",
            source:"Heir to the Empire (Timothy Zahn, 1991). Talon Karrde, the calculating smuggler chief who inherited Jabba's mantle as the galaxy's premier information broker, valuing neutrality and knowledge above all.",
            lore:"He dealt in information, the most valuable commodity in the galaxy, and kept a careful neutrality — until the day he had to choose a side, and chose surprisingly well."
        },
        {
            id:"hte7", set:"heir-empire", name:"Joruus C'baoth (Mad Jedi Master)", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🌀",
            hp:6, atk:4, fs:3, range:"Ranged", slots:2, cost:8,
            keywords:["Legendary"],
            effect:"[Passive] Insane Clone Master: a deranged clone of a Jedi Master, FS 3, cannot be targeted by Force Powers below FS 3. [Active — Cost 3] Compel: take control of an enemy Infantry or Elite unit until your next turn (he bends weaker minds to his will). [Active — Cost 2] Force Storm: deal 3 damage to all enemy units on the Front Line. [Weakness — Madness] At the start of your turn, roll a six-sided die; on a 1, C'baoth attacks a random friendly unit instead (his insanity is unpredictable).",
            source:"Heir to the Empire (Timothy Zahn, 1991). Joruus C'baoth, the insane clone of a Jedi Master whom Thrawn recruited — a powerful but unstable dark-side Force user who sought to dominate Luke, Leia, and the galaxy.",
            lore:"He had a Jedi Master's power and a madman's mind — a flawed clone who believed he should rule, and who saw in the Skywalkers not allies to train but possessions to claim."
        },
        {
            id:"hte8", set:"heir-empire", name:"Noghri Death Commando", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🥷",
            hp:3, atk:4, fs:0, range:"Melee", slots:1, cost:4,
            keywords:[],
            effect:"[Passive] Silent Hunter: this unit cannot be intercepted and ignores enemy bodyguard/Protect effects when it attacks (a perfect assassin). [On Deploy] Stalk: choose an enemy Hero — this unit deals +2 damage to that target. [Triggered] If an enemy reveals kindness (an enemy Leia is on the field), this Noghri may switch sides — the Noghri honor their debts.",
            source:"Heir to the Empire (Timothy Zahn, 1991). The Noghri, deadly grey-skinned assassins manipulated into Imperial service — until they learned the truth and pledged their loyalty to Leia, daughter of Vader.",
            lore:"Small, grey, and utterly lethal — the Empire's secret assassins. They served out of a debt they didn't understand, until Leia revealed the lie and earned their fierce, eternal loyalty."
        },
        {
            id:"hte9", set:"heir-empire", name:"Chimaera (Star Destroyer)", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🔺",
            hp:11, atk:5, range:"Ranged", cost:8,
            keywords:["Flying","Legendary"],
            effect:"[Passive] Flagship of the Grand Admiral: can only be piloted by Thrawn or Pellaeon. While Thrawn pilots it, at the start of your turn you may reposition any one friendly Vehicle for free (coordinated maneuvers). [Passive] Tractor Tactics: enemy Flying units cost 1 more Force to deploy. [Eject 2]",
            source:"Heir to the Empire (Timothy Zahn, 1991). The Chimaera, Grand Admiral Thrawn's Imperial-class Star Destroyer flagship and the command center of his campaign against the New Republic.",
            lore:"From its bridge, Thrawn directed a war the New Republic kept thinking it had already won — a grey wedge of metal that always seemed to be one move ahead."
        },
        {
            id:"hte10", set:"heir-empire", name:"Wayland Cloning Facility", faction:"empire", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"🧬",
            dur:11, cost:4,
            effect:"[Passive] Spaarti Cloning Cylinders: at the start of your turn, if you have an Empire Infantry unit in your discard pile, you may pay 2 Force to return it to your hand (cloned anew). [Active — Cost 3] Rapid Cloning: deploy a copy of a friendly Infantry unit already on the field (same stats, summoning sickness — cannot attack this turn).",
            source:"Heir to the Empire (Timothy Zahn, 1991). Mount Tantiss on Wayland, the secret Imperial storehouse where Thrawn discovered the Spaarti cloning cylinders that let him replenish his forces at terrifying speed.",
            lore:"Hidden inside a mountain on a forgotten world, the Emperor's secret storehouse held the one thing that could turn a dying Empire's tide: the means to grow soldiers by the thousands."
        },
        
        // ═══════════════════════════════════════════
        // DARK EMPIRE (Veitch/Kennedy, Dec 1991)
        // ═══════════════════════════════════════════
        {
            id:"hte11", set:"heir-empire", name:"The Reborn Emperor", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"⚡",
            hp:7, atk:5, fs:3, range:"Ranged", slots:2, cost:10,
            keywords:["Legendary"],
            effect:"[Passive] Cloned Immortality: cannot be targeted by Force Powers below FS 3; immune to Mind Trick. [Passive] Body Surfing: the first time the Reborn Emperor is destroyed, instead place him in a new clone body — return him to your hand at full HP (he cheats death once per game). [Active — Cost 3] Force Storm: deal 4 damage split among up to 3 enemy units and apply Corrupt (2 turns). [Active — Cost 4] Dark Side Mastery: a friendly FS unit gains +3 ATK but becomes Corrupted to your service (irrelevant for Empire units — pure power).",
            source:"Dark Empire (Tom Veitch & Cam Kennedy, 1991). Emperor Palpatine resurrected in a cloned body at the hidden world of Byss, wielding unprecedented dark-side power including the reality-warping Force storm.",
            lore:"Death had been a minor inconvenience. He had prepared clone bodies in secret, and now he returned more powerful than ever — capable of tearing holes in space itself with the dark side."
        },
        {
            id:"hte12", set:"heir-empire", name:"Luke Skywalker (Fallen)", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🖤",
            hp:7, atk:6, fs:3, range:"Melee", slots:2, cost:8,
            keywords:["Legendary","Is Pilot","Redeemable"],
            effect:"[Passive] To Know the Enemy: Luke has joined the dark side to destroy it from within. FS 3, immune to Corrupt (he believes he is in control). [Active — Cost 2] Dark Side Strike: deal 5 damage to a target; if it is a Hero, deal 6. [Passive] Conflicted Apprentice: while an enemy Leia (any version) is on the field, at the start of your turn roll a six-sided die — on a roll under 4 (1,2,3), Leia reaches him: Luke immediately turns back to the Rebel side under the opponent's control (he was never truly lost).",
            source:"Dark Empire (Tom Veitch & Cam Kennedy, 1991). Luke Skywalker temporarily falling to the dark side, becoming the Reborn Emperor's apprentice in a gambit to destroy him from within — until Leia pulls him back.",
            lore:"He told himself it was a plan — submit to the darkness, learn its secrets, strike from inside. But the dark side does not lend its power freely, and for a time, Luke Skywalker was lost."
        },
        {
            id:"hte13", set:"heir-empire", name:"Leia Organa Solo (Jedi Knight)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"⚔️",
            hp:6, atk:4, fs:3, range:"Melee", slots:2, cost:7,
            keywords:["Legendary"],
            effect:"[Passive] The Other Skywalker: FS 3, immune to Corrupt. [Active — Cost 2] Reach Into Darkness: target a friendly OR enemy unit affected by a dark-side/Corrupt effect — remove that effect; if it was an enemy-controlled fallen ally (a Fallen Luke), return it to its rightful Rebel controller. [Passive] A Mother's Strength: while pregnant with the next generation (flavor), Leia cannot be destroyed by a single attack — she survives at 1 HP once per game.",
            source:"Dark Empire (Tom Veitch & Cam Kennedy, 1991). Leia as a fully-realized Jedi Knight, who confronts the Reborn Emperor and pulls her brother Luke back from the dark side, embodying the Skywalker legacy.",
            lore:"She walked into the Emperor's throne room not as a politician but as a Jedi — and where lightsabers had failed, she reached her brother with something simpler and stronger: love, and the refusal to give him up."
        },
        {
            id:"hte14", set:"heir-empire", name:"Boba Fett (Sarlacc Survivor)", faction:"bounty-hunter", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🎯",
            hp:6, atk:5, fs:0, range:"Ranged", slots:2, cost:7,
            keywords:["Legendary","Is Pilot"],
            effect:"[On Deploy] Clawed His Way Out: Boba returns from apparent death — he cannot be attacked until he attacks or uses an ability. [Passive] Bounty: when Boba destroys a Hero, draw 2 cards and gain 3 Force. [Passive] No Disintegrations: his attacks bypass Protect. [Passive] Hardened Survivor: the first time Boba would be destroyed each game, he survives at 1 HP (he does not die easily).",
            source:"Dark Empire (Tom Veitch & Cam Kennedy, 1991). Boba Fett, revealed to have survived the Sarlacc pit, returning to plague the galaxy's heroes once more.",
            lore:"The Sarlacc was supposed to digest him over a thousand years. It got a few hours. He blasted his way out of its gut, scarred and furious, and went right back to work."
        },
        {
            id:"hte15", set:"heir-empire", name:"World Devastator", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🏭",
            hp:13, atk:7, range:"Ranged", cost:10,
            keywords:["Flying","Legendary"],
            effect:"[Passive] Self-Replicating: at the start of your turn, this vehicle gains +1 HP and +1 ATK permanently (it consumes raw material and rebuilds itself, growing stronger). [Passive] Consume: when this vehicle destroys an enemy unit or Vehicle, deploy a free Empire Infantry token (HP 2, ATK 2) — raw material reprocessed into war machines. [Weakness] Master Signal: if an enemy controls a unit with R2-D2 in its name, this vehicle's self-replication is disabled (the signal is hijacked).",
            source:"Dark Empire (Tom Veitch & Cam Kennedy, 1991). The World Devastators, massive automated factory-ships that consumed entire planets as raw material to build more weapons and more of themselves, unleashed on Mon Calamari.",
            lore:"They descended on Mon Calamari like locusts the size of cities, tearing up the surface and converting it — ships, buildings, people — into raw material for an ever-growing fleet of horrors."
        },
        {
            id:"hte16", set:"heir-empire", name:"Byss (Dark Side World)", faction:"empire", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"🌑",
            dur:12, cost:4,
            keywords:["Legendary"],
            effect:"[Passive] Heart of the Reborn Empire: while this Location stands, all friendly Empire FS units gain +1 FS (max 3) and Empire dark-side Force Powers cost 1 less. [Passive] Dark Side Nexus: at the start of your turn, deal 1 damage to each enemy FS unit (the dark side presses on them). [Spawn] The Reborn Emperor costs 2 less Force while Byss stands.",
            source:"Dark Empire (Tom Veitch & Cam Kennedy, 1991). Byss, the secret dark-side throne world at the galaxy's core where the Reborn Emperor marshaled his power and his clone bodies.",
            lore:"A world drowned in the dark side at the very center of the galaxy, hidden from the New Republic — the Emperor's sanctuary, where death itself was just a door he kept walking back through."
        },
        
        // ── NEW REPUBLIC HEROES & FORCES ──
        {
            id:"hte17", set:"heir-empire", name:"Han Solo (New Republic General)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🔫",
            hp:6, atk:5, fs:0, range:"Ranged", slots:2, cost:6,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] Han always shoots first. [Passive] Settling Down (Reluctantly): while a friendly Leia (any version) is on the field, Han gains +1 ATK and Protect (he fights harder for his family). [Active — Cost 2] Diplomatic Mission: gain 2 Force and draw 1 card (recruiting allies for the New Republic).",
            source:"Heir to the Empire (Timothy Zahn, 1991). Han Solo as a New Republic General and new husband to Leia, recruiting old smuggler contacts like Talon Karrde to the Republic's cause.",
            lore:"General Solo. He still wasn't used to the title, or the desk, or the marriage — but he'd traded a smuggler's freedom for something he was surprised to find he wanted even more."
        },
        {
            id:"hte18", set:"heir-empire", name:"Chewbacca (Family Guardian)", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🦁",
            hp:7, atk:5, fs:0, range:"Melee", slots:2, cost:5,
            keywords:[],
            effect:"[Passive] Life Debt: while a friendly Han Solo (any version) is on the field, Chewbacca gains +1 ATK and intercepts the first attack against Han each turn. [Passive] Wookiee Rage: when Chewbacca's HP drops to 3 or below, he gains +2 ATK (a cornered Wookiee is a terror).",
            source:"Heir to the Empire (Timothy Zahn, 1991). Chewbacca, fiercely guarding Han and Leia's family, and defending the pregnant Leia from the Noghri assassins sent to capture her.",
            lore:"His life debt to Han had become something larger — a debt to the whole family. When Noghri assassins came for Leia, they found a two-hundred-year-old Wookiee standing in the doorway."
        },
        {
            id:"hte19", set:"heir-empire", name:"Lando Calrissian (Entrepreneur)", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"💼",
            hp:4, atk:3, fs:0, range:"Ranged", slots:2, cost:4,
            keywords:["Is Pilot"],
            effect:"[On Deploy] Business Venture: gain 3 Force (he always has a money-making scheme). [Active — Cost 1] Old Contacts: Seek any Vehicle card from your deck and add it to your hand. [Passive] While piloting any Vehicle, +1 ATK.",
            source:"Heir to the Empire (Timothy Zahn, 1991). Lando Calrissian, now a wealthy entrepreneur with mining interests, lending his resources and ships to the New Republic war effort.",
            lore:"He'd gone respectable — mining operations, business ventures, actual legitimate income. Mostly. The old instincts never fully faded, and the Republic was glad of it when the shooting started."
        },
        {
            id:"hte20", set:"heir-empire", name:"Wedge Antilles (Rogue Squadron)", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"✈️",
            hp:5, atk:4, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Is Pilot"],
            effect:"[Passive] Squadron Commander: all friendly Flying units gain +1 ATK while Wedge stands. [Passive] When piloting any Flying Vehicle, Wedge gains +2 ATK and Vehicle Hunter. [Active — Cost 2] Rogue Tactics: a friendly Flying unit may attack immediately.",
            source:"Heir to the Empire (Timothy Zahn, 1991) & Dark Empire (1991). Wedge Antilles, now a respected New Republic commander still leading Rogue Squadron in the fight against the Imperial Remnant and the Reborn Emperor.",
            lore:"The galaxy's most experienced fighter pilot, still flying, still leading — the one constant from the Death Star runs to the wars of the New Republic."
        },
        {
            id:"hte21", set:"heir-empire", name:"Jedi Holocron", faction:"rebel", type:"Equipment", subtype:"Equipment",
            art:"art-rebel-unit", icon:"🔷",
            cost:3,
            keywords:["Legendary"],
            effect:"[Equip — FS 1+ unit — 1 slot] [Passive] Ancient Knowledge: the equipped unit gains +1 FS (max 3) and its Force Powers cost 1 less. [Active — Cost 1] Consult the Masters: look at the top 3 cards of your deck; take a Force Power into your hand. [Passive] If equipped by Luke Skywalker, it accelerates his Evolution (his evolve conditions also trigger at the start of your turn).",
            source:"Dark Empire (Tom Veitch & Cam Kennedy, 1991) & Heir to the Empire (1991). The Jedi Holocron, a crystalline repository of Jedi knowledge that aided Luke and Leia in rebuilding the Order — and which the Reborn Emperor also coveted.",
            lore:"A glowing crystal lattice holding the recorded wisdom of generations of Jedi — for the last of the Order, it was a teacher, a library, and a lifeline to everything that had been lost."
        },
        {
            id:"hte22", set:"heir-empire", name:"Force Storm", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🌪️",
            fs:3, cost:5,
            timing:"Attack", targeting:"Influence",
            keywords:["Legendary","One-Use"],
            effect:"Tear a rift in space with the dark side: deal 4 damage to ALL enemy units and Vehicles, and 2 damage to the enemy HQ. The channeller takes 2 damage (the power is barely controllable). Can only be channelled by an FS 3 unit. If channelled by the Reborn Emperor, the channeller takes no damage.",
            source:"Dark Empire (Tom Veitch & Cam Kennedy, 1991). The Force storm, a catastrophic dark-side power unique to the Reborn Emperor — reality-warping tempests that could swallow entire fleets.",
            lore:"He raised his hands and the fabric of space itself began to tear — a howling vortex of dark-side energy that devoured starships whole. No Jedi had ever wielded such terrible power."
        },
        {
            id:"hte23", set:"heir-empire", name:"Battle Meditation", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🧘",
            fs:2, cost:3,
            timing:"Prep", targeting:"Channel",
            keywords:["Reusable"],
            effect:"All friendly units gain +1 ATK and +1 HP until end of your next turn. If channelled by a unit with FS 3, also gain +2 Force (the coordinated will of many). Returns to the Force Pool after use.",
            source:"Heir to the Empire era (Timothy Zahn, 1991). The Jedi art of battle meditation, coordinating and inspiring allied forces through the Force to fight as one.",
            lore:"Through the Force, a single mind could touch many — steadying the frightened, sharpening the weary, binding a scattered force into a single unstoppable will."
        },
        {
            id:"hte24", set:"heir-empire", name:"Ysalamiri", faction:"empire", type:"Equipment", subtype:"Equipment",
            art:"art-empire-unit", icon:"🦎",
            cost:3,
            keywords:["Legendary"],
            effect:"[Equip — any unit — 1 slot] [Passive] Force Bubble: the equipped unit, and all enemy units adjacent to it, cannot use Force Powers or FS-based abilities (the ysalamiri push back the Force itself). [Passive] The equipped unit is immune to all Force Power effects, friendly or enemy.",
            source:"Heir to the Empire (Timothy Zahn, 1991). The ysalamiri, small lizards from Myrkr that create bubbles devoid of the Force — used by Thrawn to neutralize Jedi and Force-users.",
            lore:"Thrawn's answer to the Jedi: not a weapon, but a small ridge-backed lizard that simply switched the Force off in the space around it. Against a creature like that, a Jedi was just a person with a sword."
        },
        {
            id:"hte25", set:"heir-empire", name:"Smugglers' Alliance", faction:"bounty-hunter", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"🃏",
            dur:9, cost:3,
            effect:"[Passive] Neutral Port: at the start of your turn, gain +1 Force. [Spawn] Bounty Hunter and smuggler units (Mara Jade, Talon Karrde, Boba Fett) deploy from here for 1 less Force. [Active — Cost 2] Broker a Deal: look at the opponent's hand; you may pay 1 Force to make one of their cards cost 2 more next turn.",
            source:"Heir to the Empire (Timothy Zahn, 1991). The loose alliance of smugglers and information brokers led by Talon Karrde, courted by both the New Republic and the Empire for their ships and intelligence.",
            lore:"Neither Republic nor Empire, the smugglers played their own game — selling cargo, secrets, and the occasional well-timed favor to whichever side offered the better price."
        },
        
        // ═══════════════════════════════════════════
        // VIDEO GAME PROMO — DARK FORCES (Feb 1995)
        // 4 cards given out to promote LucasArts'
        // first-person shooter Star Wars: Dark Forces.
        // Strictly the game's own characters & content:
        // Kyle Katarn, Jan Ors, the Dark Trooper Project,
        // and General Rom Mohc. Set around the original
        // trilogy era (just before & after A New Hope).
        // ═══════════════════════════════════════════
        {
            id:"df1", set:"dark-forces-promo", deckExclusive:"dark-forces-promo",
            name:"Kyle Katarn", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🎮",
            hp:6, atk:5, fs:0, range:"Ranged", slots:2, cost:6,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] Former Imperial: Kyle knows the enemy from the inside — his attacks against Empire units deal +1 damage. [Passive] One-Man Army: when Kyle is the only friendly unit on the Front Line, he gains +2 ATK and may attack twice per turn (a lone operative behind enemy lines). [Active — Cost 2] Requisition: Seek any Equipment card from your deck and add it to your hand (he picks up every weapon he finds). [On Deploy] If Jan Ors is on your field, draw 1 card.",
            source:"Star Wars: Dark Forces (LucasArts, February 1995). Kyle Katarn, the former Imperial stormtrooper turned mercenary for the Rebel Alliance, protagonist of LucasArts' first first-person shooter — the agent who stole the Death Star plans and uncovered the Dark Trooper Project.",
            lore:"He had worn Imperial armour once, before he learned what the Empire had done to his family. After that he took their secrets, their weapons, and their plans — and turned all of it against them, one mission at a time."
        },
        {
            id:"df2", set:"dark-forces-promo", deckExclusive:"dark-forces-promo",
            name:"Jan Ors", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🛰️",
            hp:4, atk:3, fs:0, range:"Ranged", slots:2, cost:4,
            keywords:["Is Pilot"],
            effect:"[Passive] Mission Officer: while Jan is on your field, friendly Hero units cost 1 less Force to deploy (she coordinates the operation). [Active — Cost 1] Extraction: return a friendly unit with 2 or less HP to your hand — it is flown to safety aboard the Moldy Crow and redeploys next turn at full HP. [Passive] While piloting any Vehicle, +1 ATK.",
            source:"Star Wars: Dark Forces (LucasArts, February 1995). Jan Ors, the Rebel pilot and intelligence agent who recruited Kyle Katarn to the Alliance and served as his mission officer and partner aboard the Moldy Crow.",
            lore:"She flew the drop-offs, ran the intel, and pulled Kyle out of more death-traps than either of them could count. He trusted the Alliance because he trusted her — and that was enough."
        },
        {
            id:"df3", set:"dark-forces-promo", deckExclusive:"dark-forces-promo",
            name:"Dark Trooper", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🤖",
            hp:7, atk:6, fs:0, range:"Ranged", slots:2, cost:7,
            keywords:["Legendary","Droid"],
            effect:"[Passive] Phased Production: the Dark Trooper grows stronger in stages — at the start of each of your turns, it gains +1 ATK permanently (Phase I → II → III escalation). [Passive] Powered Exoskeleton: ignores the first 2 damage from every attack. [Passive] Assault Jets: may reposition once per turn in addition to attacking. [Passive] Immune to Mind Trick and all Influence (a soulless war machine).",
            source:"Star Wars: Dark Forces (LucasArts, February 1995). The Dark Troopers, the Empire's secret project of power-armored super-soldiers and battle droids developed in escalating phases — the signature enemy of the game.",
            lore:"Each phase was deadlier than the last: armoured shock troops, then jet-powered exoskeletons, then towering droids that could level a Rebel base in minutes. The Empire's answer to losing the Death Star was to build something worse."
        },
        {
            id:"df4", set:"dark-forces-promo", deckExclusive:"dark-forces-promo",
            name:"General Rom Mohc", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🎖️",
            hp:6, atk:4, fs:0, range:"Ranged", slots:2, cost:6,
            keywords:["Legendary"],
            effect:"[Passive] The Dark Trooper Project: all friendly Dark Trooper units cost 1 less Force and enter play with +1 ATK (he oversees the production line). [Passive] Clone Wars Veteran: Mohc cannot be Stunned or Suppressed (a hardened old soldier). [Active — Cost 3] Battle Exoskeleton: Mohc dons his personal war-suit — he gains +3 ATK and Protect until your next turn (his final stand aboard the Arc Hammer).",
            source:"Star Wars: Dark Forces (LucasArts, February 1995). General Rom Mohc, the Clone Wars veteran and Imperial officer who masterminded the Dark Trooper Project, faced by Kyle Katarn in his battle exoskeleton aboard the factory-ship Arc Hammer.",
            lore:"An old soldier who believed the perfect army would have no fear, no doubt, no mercy — only obedience and firepower. He built it. Then he climbed into a war-suit and met Kyle Katarn face to face."
        },
        
        // ═══════════════════════════════════════════
        // CINEMA PROMO — THE PHANTOM MENACE (Jan 1999)
        // 4 cards promoting the upcoming Episode I,
        // drawn from the Nov 1998 teaser trailer that
        // introduced the prequel era. Limited to what
        // the teaser revealed: two Jedi (Qui-Gon &
        // Obi-Wan), a fearsome new double-bladed Sith
        // (Darth Maul), and the CGI Gungan (Jar Jar).
        // The film opened May 19, 1999.
        // ═══════════════════════════════════════════
        {
            id:"tpm1", set:"phantom-promo", deckExclusive:"phantom-promo",
            name:"Qui-Gon Jinn", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🌿",
            hp:7, atk:5, fs:3, range:"Melee", slots:2, cost:8,
            keywords:["Legendary"],
            effect:"[Passive] The Maverick Master: FS 3, immune to Corrupt and to Force Powers below FS 3. [Passive] Living Force: Qui-Gon trusts his instincts — once per turn he may look at the top card of your deck and choose to keep it or move it to the bottom. [Active — Cost 2] Master's Guidance: a friendly unit with FS 1+ gains +1 FS (max 3) until your next turn (he sees potential others miss). [Active — Cost 2] Green Blade: this attack bypasses Protect and deals +2 damage.",
            source:"Star Wars: Episode I — The Phantom Menace teaser trailer (November 1998). Qui-Gon Jinn (Liam Neeson), the wise and unconventional Jedi Master, one of the two Jedi shown in the teaser that introduced the prequel era.",
            lore:"A Jedi Master who walked his own path, trusting the living Force over the Council's caution — the trailer showed his green blade in motion, and a galaxy a generation younger than anyone had seen before."
        },
        {
            id:"tpm2", set:"phantom-promo", deckExclusive:"phantom-promo",
            name:"Obi-Wan Kenobi (Padawan)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"⚔️",
            hp:6, atk:4, fs:2, range:"Melee", slots:2, cost:6,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] The Apprentice: a young Obi-Wan, still learning — FS 2. [Passive] Master and Apprentice: while Qui-Gon Jinn is on your field, Obi-Wan gains +1 FS (max 3) and +1 ATK (he learns at his master's side). [Triggered] If a friendly Qui-Gon is destroyed, Obi-Wan immediately gains +2 ATK and FS 3 permanently (grief and resolve complete his training). [Active — Cost 2] Blue Blade: this attack bypasses Protect and deals +2 damage.",
            source:"Star Wars: Episode I — The Phantom Menace teaser trailer (November 1998). Obi-Wan Kenobi (Ewan McGregor) as a young Padawan, decades before A New Hope — one of the two Jedi featured in the teaser.",
            lore:"Before the beard, before the desert exile, before he was anyone's only hope — a young apprentice with a blue blade, learning the trade at his master's shoulder. The trailer made a generation gasp to see him so young."
        },
        {
            id:"tpm3", set:"phantom-promo", deckExclusive:"phantom-promo",
            name:"Darth Maul", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"😈",
            hp:7, atk:6, fs:3, range:"Melee", slots:2, cost:9,
            keywords:["Legendary"],
            effect:"[Passive] A Fearsome New Sith: FS 3, cannot be targeted by Force Powers below FS 3. [Passive] Double-Bladed Saber: Maul may attack two different enemy units in one turn (a lightsaber blade at either end). [Passive] Acrobatic Fury: Maul may reposition once per turn in addition to attacking, and his attacks cannot be intercepted (too fast to block). [Active — Cost 2] Relentless Assault: deal 4 damage to a target FS unit; if that unit has a Lightsaber equipped, deal 5 (he hunts Jedi).",
            source:"Star Wars: Episode I — The Phantom Menace teaser trailer (November 1998). Darth Maul (Ray Park), the demonic red-and-black-patterned Sith with the double-bladed lightsaber — the standout villain of the teaser, described by stunned 1998 audiences as 'one incredible looking villain.'",
            lore:"All in black, his face a demon's mask of red and black, wielding a staff with a blade at each end — the teaser barely showed him, and that was enough. A new kind of nightmare for a new trilogy."
        },
        {
            id:"tpm4", set:"phantom-promo", deckExclusive:"phantom-promo",
            name:"Jar Jar Binks", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"👽",
            hp:4, atk:1, fs:0, range:"Melee", slots:1, cost:2,
            keywords:[],
            effect:"[Passive] Clumsy Luck: Jar Jar is a walking accident — whenever an enemy attacks Jar Jar, roll a six-sided die; on a 4, 5, or 6, the attack comically misses and the attacker takes 1 damage (he stumbles out of the way and something goes wrong for them). [Passive] Gungan Ally: while Jar Jar is on your field, the first time each turn a friendly unit would be destroyed by chance/dice effects, it survives at 1 HP (somehow it works out). [On Deploy] Draw 1 card (he means well).",
            source:"Star Wars: Episode I — The Phantom Menace teaser trailer (November 1998). Jar Jar Binks (Ahmed Best), the fully-CGI Gungan sidekick — a landmark of digital filmmaking and the teaser's comic-relief introduction to the prequels.",
            lore:"The first fully-CGI main character in a Star Wars film, bumbling through the teaser with a clumsy grin. Mesa Jar Jar Binks. Audiences in 1998 thought he looked 'pretty cool.' Opinions would, in time, diverge."
        },

        // ═══════════════════════════════════════════
        // CINEMA PROMO — ATTACK OF THE CLONES (Nov 2001)
        // 4 cards handed out to herald Episode II.
        // Drawn strictly from the theatrical teaser:
        // a brooding Anakin, the new Sith Count Dooku,
        // the father of Boba Fett Jango Fett, and
        // Senator Padmé Amidala. Set bridges the gap
        // between the prequels and the Clone Wars.
        // ═══════════════════════════════════════════
        {
            id:"aotc1", set:"aotc-promo", deckExclusive:"aotc-promo",
            name:"Anakin Skywalker (Padawan)", faction:"republic", type:"Unit", subtype:"Hero",
            art:"art-republic", icon:"🔥",
            hp:13, atk:5, fs:2, range:"Melee", slots:2, cost:7,
            keywords:["Legendary","Duelist","Is Pilot"],
            effect:"[Saber Battle] As a Duelist, Anakin may only be attacked by other Duelists, and may only be interfered with by Duelists or units whose card explicitly allows it. [Passive] Reckless Power: Anakin's FS is treated as 3 for the purpose of Force Powers, but all Force Powers he uses cost 1 extra (raw talent, not discipline). [Passive] Anger: each time a friendly unit is destroyed this turn, Anakin gains +1 ATK until end of turn (cumulative, resets each turn — grief turns to fury). [Active — Cost 2] Dual Blades: Anakin attacks twice this combat phase, splitting damage freely between up to two targets.",
            source:"Star Wars: Episode II — Attack of the Clones teaser trailer (November 2001). Anakin Skywalker (Hayden Christensen), now a Padawan under Obi-Wan, burning with talent, impatience, and a darkness the Jedi Council cannot quite name.",
            lore:"His power was never in question — only where it would lead. He fought like a man who had already decided the rules didn't apply to him, which was exactly what made him dangerous."
        },
        {
            id:"aotc2", set:"aotc-promo", deckExclusive:"aotc-promo",
            name:"Count Dooku", faction:"separatist", type:"Unit", subtype:"Villain",
            art:"art-separatist", icon:"⚡",
            hp:14, atk:6, fs:3, range:"Melee", slots:2, cost:9,
            keywords:["Legendary","Duelist"],
            effect:"[Saber Battle] As a Duelist, Dooku may only be attacked by other Duelists. [Passive] Master of Form II — Makashi: Dooku's curved blade is optimised against other sabers — when in a Saber Battle with another Duelist, Dooku deals +2 damage and reduces their ATK by 1 for the duration of the duel. [Passive] Fallen Master: a former Jedi, FS 3 — immune to Force Powers below FS 2. [Active — Cost 2] Force Lightning (Precision): deal 4 damage to a target unit; if the target has FS 2 or lower, also Stun them for 1 turn. [Active — Cost 3] Separatist Command: deploy one friendly Separatist Infantry or Elite unit from your hand for free.",
            source:"Star Wars: Episode II — Attack of the Clones teaser trailer (November 2001). Count Dooku / Darth Tyranus (Christopher Lee), the Sith Lord and former Jedi Master who united the Separatist movement and nearly killed Obi-Wan, Anakin, and Yoda in a single night.",
            lore:"He had been a Jedi once — one of the best. He left the Order, studied the dark side, and became something more terrifying than a Sith who had never known the light: one who had seen both and chose this."
        },
        {
            id:"aotc3", set:"aotc-promo", deckExclusive:"aotc-promo",
            name:"Jango Fett", faction:"bounty-hunter", type:"Unit", subtype:"Villain",
            art:"art-bounty-hunter", icon:"🎯",
            hp:6, atk:5, fs:0, range:"Ranged", slots:2, cost:7,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] Dual Pistols: Jango may attack two different targets per turn — split his ATK freely between them (he fires both at once). [Passive] Jet Pack: Jango may reposition once per turn in addition to attacking, and cannot be intercepted by ground units. [Passive] Template of the Clone Army: when Jango is destroyed, do not discard him — place him face-down under your deck instead (a copy of Jango's genome survives). [Active — Cost 3] Kamino Contract: gain 3 Force and draw 1 card (the Kaminoans pay well). [Reactive] Bounty Hunter's Pride: when a friendly unit would be destroyed by a named Hero or Villain, Jango may redirect that attack to himself instead.",
            source:"Star Wars: Episode II — Attack of the Clones teaser trailer (November 2001). Jango Fett (Temuera Morrison), the Mandalorian bounty hunter who served as the genetic template for the Republic's clone army — and asked only one thing in return: an unaltered clone son.",
            lore:"The finest soldier in the galaxy, hired to seed an army of himself and raise one copy as a son. He fought Obi-Wan on a rain-soaked landing pad and almost walked away. Almost."
        },
        {
            id:"aotc4", set:"aotc-promo", deckExclusive:"aotc-promo",
            name:"Padmé Amidala (Senator)", faction:"republic", type:"Unit", subtype:"Hero",
            art:"art-republic", icon:"👑",
            hp:5, atk:3, fs:1, range:"Ranged", slots:2, cost:6,
            keywords:["Legendary"],
            effect:"[Passive] I Will Not Live in Fear: Padmé cannot be Suppressed or Disarmed — she acts regardless of the situation. [Passive] Political Cover: while Padmé is on your field, enemy Force Powers cannot target friendly Republic units with FS 0 (she shields the non-Force-sensitive with diplomacy and firepower). [Active — Cost 2] Arena Escape: if Padmé is on the Front Line and takes damage, deal 2 damage back to the attacker and reposition Padmé to any open slot (the arena battle instinct). [Passive] Senator's Network: at the start of your turn, if Padmé is on your field and Anakin Skywalker is also on your field, both gain +1 ATK (forbidden attachment, undeniable resolve).",
            source:"Star Wars: Episode II — Attack of the Clones teaser trailer (November 2001). Padmé Amidala (Natalie Portman), now Senator for Naboo, surviving an assassination attempt, fighting in the Geonosis arena, and falling in love against every rule she believed in.",
            lore:"She had been a queen at fourteen and was a senator before twenty-five. When the arena doors opened and the monsters came out, she climbed the pillar, picked up a chain, and fought."
        },

        // ═══════════════════════════════════════════
        // BOOSTER #009 — THE PHANTOM MENACE (May 1999)
        // The prequel era arrives. Introduces two new
        // factions — the Galactic Republic and the
        // Separatist Alliance (CIS) — and the Saber
        // Battle system (see rulebook 2.0): Jedi and Sith
        // resolve duels separately, and no unit may
        // Influence/interfere in a saber battle unless its
        // card explicitly says so (only other Duelists, and
        // a few specialist units like Captain Panaka or
        // Maul's Probe Droid, can interfere).
        // 45 cards + 4 HQ
        // ═══════════════════════════════════════════
        
        // ── HQ CARDS (4) ──────────────────────────
        {
            id:"ep1_hq1", set:"phantom-menace", name:"Galactic Senate (Coruscant)", faction:"republic", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🏛️",
            dur:27, cost:0,
            factionBonus:"All Republic units gain +1 HP.",
            passive:"Bureaucracy: at the start of your turn, gain +1 Force. If you control a Jedi (Duelist) unit, draw 1 extra card the first time each turn a Duelist is deployed.",
            active:"Cost 3 — Senate Vote: choose one — all friendly units gain +1 ATK until your next turn, OR look at your opponent's hand and make 1 card cost 2 more next turn (political maneuvering).",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The Galactic Senate on Coruscant, the vast and gridlocked legislative heart of the thousand-year Republic.",
            lore:"Ten thousand worlds, ten thousand voices, and almost no ability to agree on anything — the Republic's strength and its fatal weakness, all in one echoing chamber."
        },
        {
            id:"ep1_hq2", set:"phantom-menace", name:"Trade Federation Control Ship", faction:"separatist", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🛰️",
            dur:28, cost:0,
            factionBonus:"All Separatist (CIS) Droid units gain +1 ATK.",
            passive:"Central Control: at the start of your turn, if you control 3 or more Droid units, gain +2 Force (the signal coordinates the army).",
            active:"Cost 3 — Deploy the Legions: deploy up to 2 Battle Droid units from your hand for free. [Weakness] If this HQ is destroyed, all friendly Droid units lose 1 ATK until your next turn (the control signal falters).",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The Trade Federation's Lucrehulk-class droid control ship, which broadcast the command signal coordinating the entire battle droid army over Naboo.",
            lore:"A ring-shaped behemoth in orbit, its computers thinking for a hundred thousand droids at once. Cut the signal, and the army became so much scattered scrap."
        },
        {
            id:"ep1_hq3", set:"phantom-menace", name:"Jedi Temple", faction:"republic", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🛕",
            dur:25, cost:0,
            keywords:["Legendary"],
            factionBonus:"All Jedi (Duelist) units gain +1 FS (max 3).",
            passive:"The Order at its Height: at the start of your turn, if you control a Duelist unit, that unit heals 1 HP. Friendly Jedi cannot be Corrupted while the Temple stands.",
            active:"Cost 3 — Convene the Council: Seek any Jedi (Duelist) unit from your deck and add it to your hand.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The Jedi Temple on Coruscant, seat of the Jedi Order and the High Council at the height of its power, a thousand generations strong.",
            lore:"Five spires over the Coruscant skyline, home to thousands of Jedi — the Order at its zenith, unaware that the Sith had already returned and the long night was about to begin."
        },
        {
            id:"ep1_hq4", set:"phantom-menace", name:"The Sith Return (Naboo)", faction:"separatist", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🔻",
            dur:24, cost:0,
            keywords:["Legendary"],
            factionBonus:"All Sith (Duelist) units gain +1 ATK.",
            passive:"Always Two There Are: while you control a Sith Duelist, at the start of your turn look at the top card of your opponent's deck. The dark side clouds everything — enemy 'look at hand/deck' effects reveal one fewer card.",
            active:"Cost 3 — A Master's Bidding: a friendly Sith Duelist gains +2 ATK and Protect until your next turn (the apprentice executes the plan).",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The shock revelation that the Sith — thought extinct for a millennium — had secretly returned, with a Master and an apprentice working from the shadows.",
            lore:"A thousand years they had waited, hidden, plotting, reduced to two at a time. On Naboo the galaxy got its first glimpse of the truth: the Sith were back, and no one was ready."
        },
        
        // ═══════════════════════════════════════════
        // JEDI (Duelists — Republic) — Saber Battle units
        // ═══════════════════════════════════════════
        {
            id:"ep1_1", set:"phantom-menace", name:"Qui-Gon Jinn", faction:"republic", type:"Unit", subtype:"Hero",
            art:"art-republic", icon:"🌿",
            hp:13, atk:5, fs:3, range:"Melee", slots:2, cost:8,
            keywords:["Legendary","Duelist"],
            effect:"[Saber Battle] As a Duelist, Qui-Gon may only be attacked by other Duelists, and may only be interfered with by Duelists or units whose card explicitly allows it (see rulebook 2.0). [Passive] Living Force: once per turn, look at the top card of your deck; keep or bury it. [Active — Cost 2] Master's Form: in a Saber Battle, Qui-Gon deals +2 damage and ignores the opponent's Protect. [Passive] Mentor: a friendly Padawan Duelist adjacent to Qui-Gon gains +1 FS (max 3).",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Qui-Gon Jinn, the maverick Jedi Master who discovered Anakin Skywalker and fell to Darth Maul on Naboo.",
            lore:"He trusted the living Force over the Council's rules, saw the chosen one in a slave boy, and died on a Sith blade — but not before changing the fate of the galaxy."
        },
        {
            id:"ep1_2", set:"phantom-menace", name:"Obi-Wan Kenobi (Padawan)", faction:"republic", type:"Unit", subtype:"Hero",
            art:"art-republic", icon:"⚔️",
            hp:12, atk:4, fs:2, range:"Melee", slots:2, cost:6,
            keywords:["Legendary","Duelist"],
            effect:"[Saber Battle] Duelist — only Duelists may attack or interfere with him. [Passive] Apprentice: while Qui-Gon is on your field, +1 FS (max 3) and +1 ATK. [Triggered] If Qui-Gon is destroyed in a Saber Battle, Obi-Wan enters a Vengeful Focus: he gains +3 ATK and FS 3 permanently, and his next Saber Battle this game cannot be interfered with by anyone (he finishes the duel alone).",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Obi-Wan Kenobi as Qui-Gon's Padawan, who avenged his master by defeating Darth Maul in the Theed power plant.",
            lore:"He watched his master cut down, screamed, and then — with cold, grief-fueled precision — cut the Sith who did it in two. The apprentice became a knight in a single afternoon."
        },
        {
            id:"ep1_3", set:"phantom-menace", name:"Mace Windu", faction:"republic", type:"Unit", subtype:"Hero",
            art:"art-republic", icon:"🟣",
            hp:13, atk:6, fs:3, range:"Melee", slots:2, cost:8,
            keywords:["Legendary","Duelist"],
            effect:"[Saber Battle] Duelist. [Passive] Council Master: friendly Jedi Duelists cannot be Corrupted. [Active — Cost 2] Vaapad: in a Saber Battle, Mace deals damage equal to his ATK +2 and ignores Protect (the most aggressive Jedi form). [Passive] Senior Council: while Mace stands, the Jedi Temple HQ's active costs 1 less.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Mace Windu, the formidable senior member of the Jedi High Council.",
            lore:"He sat at the head of the Council with a gaze that could quiet a room and a fighting form so aggressive it skirted the dark side itself — and mastered it anyway."
        },
        {
            id:"ep1_4", set:"phantom-menace", name:"Yoda (Grand Master)", faction:"republic", type:"Unit", subtype:"Hero",
            art:"art-republic", icon:"🧙",
            hp:12, atk:4, fs:3, range:"Melee", slots:1, cost:7,
            keywords:["Legendary","Duelist"],
            effect:"[Saber Battle] Duelist. [Passive] Grand Master: all friendly Jedi Duelists gain +1 FS (max 3) and may reroll a failed Saber Battle effect once per turn. [Passive] Cannot be targeted by Force Powers below FS 3. [Active — Cost 2] Centuries of Wisdom: look at the top 3 cards of your deck, take a Force Power into your hand.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Yoda, Grand Master of the Jedi Order, presiding over the High Council at the dawn of the prequel era.",
            lore:"Nine hundred years of training Jedi had he. The wisest and most powerful of the Order, and yet even he could not see the shadow that had already fallen across them all."
        },
        {
            id:"ep1_5", set:"phantom-menace", name:"Ki-Adi-Mundi", faction:"republic", type:"Unit", subtype:"Elite",
            art:"art-republic", icon:"🧠",
            hp:11, atk:4, fs:2, range:"Melee", slots:2, cost:5,
            keywords:["Duelist"],
            effect:"[Saber Battle] Duelist. [Passive] Council Mind: at the start of your turn, look at the top card of your opponent's deck. [Active — Cost 1] Measured Strike: in a Saber Battle, this unit takes 2 less damage this turn (a defensive Jedi form).",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Ki-Adi-Mundi, the Cerean Jedi Master of the High Council, noted for his analytical mind.",
            lore:"His towering Cerean skull held a binary brain and a thousand careful calculations — a Jedi who thought three moves ahead, on the Council and in a duel."
        },
        {
            id:"ep1_6", set:"phantom-menace", name:"Jedi Temple Guard", faction:"republic", type:"Unit", subtype:"Infantry",
            art:"art-republic", icon:"🛡️",
            hp:10, atk:3, fs:1, range:"Melee", slots:1, cost:3,
            keywords:["Duelist"],
            effect:"[Saber Battle] Duelist (a lesser one) — may interfere in a Saber Battle to protect a friendly Jedi, taking the hit in their place. [Passive] Sentinel: while this unit stands, friendly Jedi Heroes take 1 less damage in Saber Battles.",
            source:"Star Wars: Episode I — The Phantom Menace era. The masked Jedi Temple Guards, sentinels who protected the Temple and its secrets with double-bladed yellow lightsabers.",
            lore:"Faceless behind their masks, they gave up their names and their personal ambitions to guard the heart of the Order — the last line between the Temple and the dark."
        },
        
        // ═══════════════════════════════════════════
        // SITH (Duelists — Separatist/dark) — Saber Battle units
        // ═══════════════════════════════════════════
        {
            id:"ep1_7", set:"phantom-menace", name:"Darth Maul", faction:"separatist", type:"Unit", subtype:"Villain",
            art:"art-cis", icon:"😈",
            hp:13, atk:6, fs:3, range:"Melee", slots:2, cost:9,
            keywords:["Legendary","Duelist"],
            effect:"[Saber Battle] Duelist — only Duelists may attack or interfere with Maul. [Passive] Double-Bladed Saber: in a Saber Battle, Maul strikes twice (deal his ATK, then ATK−2 again). [Passive] Acrobatic Fury: Maul may reposition once per turn in addition to dueling, and cannot be interfered with by any non-Duelist. [Active — Cost 2] At Last, Revenge: deal 5 damage to a target Jedi Duelist; if it destroys them, gain 3 Force (the Sith savor a Jedi's fall).",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Darth Maul, the Zabrak Sith apprentice with the double-bladed lightsaber who killed Qui-Gon Jinn before being cut down by Obi-Wan.",
            lore:"A living weapon forged in hatred, silent and lethal, his red-and-black face a demon's mask. He won the duel that mattered most — and lost his life to the apprentice he underestimated."
        },
        {
            id:"ep1_8", set:"phantom-menace", name:"Darth Sidious (Hidden)", faction:"separatist", type:"Unit", subtype:"Villain",
            art:"art-cis", icon:"🕯️",
            hp:12, atk:4, fs:3, range:"Ranged", slots:2, cost:8,
            keywords:["Legendary","Duelist"],
            effect:"[Saber Battle] Duelist. [Passive] Working in Shadow: Sidious cannot be targeted by enemy abilities while another friendly Sith or Separatist unit is on the field (he hides behind proxies). [Passive] The Phantom Menace: at the start of your turn, look at your opponent's hand. [Active — Cost 3] Manipulate Events: take control of an enemy non-Duelist Infantry unit until your next turn (he plays both sides).",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Darth Sidious, the hooded Sith Master orchestrating the Trade Federation's invasion of Naboo from the shadows — secretly Senator Palpatine.",
            lore:"He spoke to his apprentice in hooded holograms, never showing his hand, never revealing that the Senator pleading for Naboo and the Sith Lord commanding its invasion were the same man."
        },
        {
            id:"ep1_9", set:"phantom-menace", name:"Sith Probe Droid", faction:"separatist", type:"Unit", subtype:"Infantry",
            art:"art-cis", icon:"🛸",
            hp:2, atk:1, fs:0, range:"Ranged", slots:1, cost:2,
            keywords:["Droid"],
            effect:"[On Deploy] Hunt: look at the top 3 cards of your opponent's deck. [Passive] While a friendly Sith Duelist is on the field, this droid relays targets — that Sith deals +1 damage in Saber Battles.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The Sith probe droids Darth Maul deployed to hunt the Queen's party across the deserts of Tatooine.",
            lore:"Maul scattered them across the dunes like seeds of malice, each one searching, scanning, reporting back — until one found exactly what its master was hunting."
        },
        
        // ═══════════════════════════════════════════
        // GALACTIC REPUBLIC / NABOO (non-Jedi)
        // ═══════════════════════════════════════════
        {
            id:"ep1_10", set:"phantom-menace", name:"Queen Amidala", faction:"republic", type:"Unit", subtype:"Hero",
            art:"art-republic", icon:"👑",
            hp:5, atk:3, fs:0, range:"Ranged", slots:2, cost:6,
            keywords:["Legendary"],
            effect:"[Passive] Queen of Naboo: all friendly Naboo and Republic Infantry gain +1 ATK. [On Deploy] Decoy: you may swap Amidala with a friendly Handmaiden unit on the field (the Queen and her double trade places — the enemy never knows which is which). [Active — Cost 2] Plea to the Senate: gain 2 Force and draw 1 card.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Queen Padmé Amidala of Naboo, the young elected monarch who led her people's resistance against the Trade Federation occupation.",
            lore:"Fourteen years old and ruling a planet under siege, she hid behind handmaidens and decoys, then took up a blaster herself to retake her throne. Underestimating her was always a mistake."
        },
        {
            id:"ep1_11", set:"phantom-menace", name:"Captain Panaka", faction:"republic", type:"Unit", subtype:"Elite",
            art:"art-republic", icon:"🎖️",
            hp:4, atk:3, fs:0, range:"Ranged", slots:2, cost:4,
            keywords:[],
            effect:"[Passive] Royal Security: while Queen Amidala is on your field, friendly Naboo units gain +1 HP. [Active — Cost 2] Retake the Palace: deploy a Naboo Guard unit from your hand for free and give it +1 ATK this turn. [Saber-Battle Interference] Cool Under Fire: once per turn, while a friendly Duelist is in a Saber Battle, Panaka may level his blaster and deal 2 Ranged damage to the enemy Duelist (he never lowers his weapon, even facing a Sith).",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Captain Panaka, head of the Royal Naboo Security Forces — who, alone among the guards, kept his blaster leveled and his composure when the group came face-to-face with Darth Maul.",
            lore:"Every other guard froze or flinched. Panaka simply raised his blaster and aimed it at the Sith Lord, calm as ever. He only lowered it because the Queen told him to."
        },
        {
            id:"ep1_12", set:"phantom-menace", name:"Naboo Royal Guard", faction:"republic", type:"Unit", subtype:"Infantry",
            art:"art-republic", icon:"🔫",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:2,
            keywords:[],
            effect:"[Passive] Palace Defenders: when 2 or more Naboo units are on the field, each gains +1 ATK. [On Deploy] If Queen Amidala is on your field, this unit deploys for free.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The Royal Naboo Security Forces in their distinctive uniforms, who fought to liberate Theed.",
            lore:"Ceremonial guards turned resistance fighters overnight — outgunned by battle droids but fighting for their queen and their captured city."
        },
        {
            id:"ep1_13", set:"phantom-menace", name:"Padmé (Handmaiden Disguise)", faction:"republic", type:"Unit", subtype:"Elite",
            art:"art-republic", icon:"🧣",
            hp:4, atk:3, fs:0, range:"Ranged", slots:2, cost:4,
            keywords:[],
            effect:"[Passive] The Real Queen: this unit secretly counts as Queen Amidala for all 'while Queen Amidala is on your field' effects, but the enemy doesn't know — it cannot be targeted by enemy abilities until it attacks (hidden in plain sight). [On Deploy] Draw 1 card.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Padmé, the Queen's handmaiden — secretly Queen Amidala herself, hiding among her own handmaidens while a decoy sat the throne.",
            lore:"The quiet handmaiden in the corner, watching everything, saying little — and ruling a planet the whole time. The decoy on the throne fooled even the Jedi."
        },
        {
            id:"ep1_14", set:"phantom-menace", name:"Anakin Skywalker (Podracer)", faction:"republic", type:"Unit", subtype:"Hero",
            art:"art-republic", icon:"🏎️",
            hp:4, atk:2, fs:2, range:"Ranged", slots:2, cost:4,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] The Chosen One (Child): a gifted boy with FS 2 and impossibly fast reflexes. [Passive] Podracer Pilot: while piloting any Vehicle, Anakin gains +2 ATK and the Vehicle cannot be intercepted (only he can make the jumps). [Active — Cost 1] Beginner's Luck: negate the next attack against Anakin this turn (he somehow comes through unscathed).",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Anakin Skywalker as a nine-year-old slave and podracing prodigy on Tatooine, discovered by Qui-Gon Jinn.",
            lore:"A slave boy with reflexes no human should have, who built droids and won podraces and carried within him a power that would one day reshape — and nearly destroy — the entire galaxy."
        },
        {
            id:"ep1_15", set:"phantom-menace", name:"Podracer (Anakin's)", faction:"republic", type:"Vehicle", subtype:"Vehicle",
            art:"art-republic", icon:"🏁",
            hp:3, atk:2, range:"Ranged", cost:3,
            keywords:["Ground"],
            effect:"[Passive] Blistering Speed: the pilot may reposition twice per turn and this vehicle attacks before all slower units. [Passive] Only a Skywalker: if piloted by Anakin, +3 ATK and immune to interception; if piloted by anyone else, −1 ATK (no one else can fly it). [Eject 1]",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The podracer Anakin built and raced to win his freedom at the Boonta Eve Classic on Tatooine.",
            lore:"Two roaring engines and a tiny cockpit strung between them, screaming across the Tatooine desert at terminal velocity. Only one pilot in the galaxy could fly it — and he was nine."
        },
        {
            id:"ep1_16", set:"phantom-menace", name:"Theed Royal Palace", faction:"republic", type:"Location", subtype:"Location",
            art:"art-republic", icon:"🏯",
            dur:11, cost:4,
            effect:"[Passive] Seat of Naboo: while this Location stands, friendly Naboo and Republic units gain +1 HP. [Spawn] Naboo units and Queen Amidala deploy from here for 1 less Force. [Active — Cost 2] Throne Room Stand: all friendly units gain Protect until your next turn (the last defense of Theed).",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The Theed Royal Palace, the elegant capital of Naboo, occupied by the Trade Federation and retaken by the Queen's forces.",
            lore:"Green domes and waterfalls and graceful stone — the most beautiful capital in the sector, and the prize both sides fought through to claim."
        },
        
        // ── GUNGANS ──
        {
            id:"ep1_17", set:"phantom-menace", name:"Jar Jar Binks", faction:"republic", type:"Unit", subtype:"Infantry",
            art:"art-republic", icon:"👽",
            hp:4, atk:1, fs:0, range:"Melee", slots:1, cost:2,
            keywords:[],
            effect:"[Passive] Clumsy Luck: when an enemy attacks Jar Jar, roll a six-sided die; on a 4, 5, or 6 the attack comically misses and the attacker takes 1 damage. [Passive] Unlikely Bridge: while Jar Jar is on your field, Gungan units and Naboo units may both benefit from each other's faction effects (he unites the two peoples).",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Jar Jar Binks, the clumsy Gungan outcast whose blundering ultimately helped forge the alliance between the Gungans and the Naboo.",
            lore:"Exiled, clumsy, and perpetually in the wrong place — and yet somehow the thread that stitched the Gungans and the Naboo into a single army when it mattered most."
        },
        {
            id:"ep1_18", set:"phantom-menace", name:"Boss Nass", faction:"republic", type:"Unit", subtype:"Elite",
            art:"art-republic", icon:"🐸",
            hp:5, atk:2, fs:0, range:"Melee", slots:2, cost:4,
            keywords:[],
            effect:"[Passive] Gungan Leader: all friendly Gungan units gain +1 HP. [Active — Cost 2] Summon the Grand Army: deploy up to 2 Gungan Warrior units from your hand for 1 less Force each.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Boss Nass, the booming ruler of the Gungan people who agreed to ally with the Naboo against the Trade Federation.",
            lore:"He had no love for the Naboo who lived above the water — but when a humble outcast and a desperate queen came asking, the old Gungan boss chose unity over grudges."
        },
        {
            id:"ep1_19", set:"phantom-menace", name:"Gungan Warrior", faction:"republic", type:"Unit", subtype:"Infantry",
            art:"art-republic", icon:"🛡️",
            hp:3, atk:2, fs:0, range:"Melee", slots:1, cost:2,
            keywords:[],
            effect:"[Passive] Energy Shield: this unit ignores the first 1 damage from each Ranged attack (the Gungan shield deflects blaster fire). [Passive] When 3 or more Gungan units are on the field, each gains +1 ATK (the Grand Army musters).",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The Gungan Grand Army, who marched onto the plains of Naboo with energy shields and boomas to draw off the droid army.",
            lore:"Riding kaadu, carrying glowing energy balls and personal shields, they formed up on the grass plains to face an army of droids — a deliberate, sacrificial distraction so the real blow could land."
        },
        {
            id:"ep1_20", set:"phantom-menace", name:"Gungan Booma Barrage", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"⚡",
            fs:0, cost:2,
            timing:"Attack", targeting:"Channel",
            keywords:["One-Use"],
            effect:"[No FS required] Hurl plasma boomas at the enemy line: deal 2 damage to all enemy Droid units (the energy shorts out their circuits — Droids take 3 instead). A weapon of plasma and nerve, not the Force.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The Gungan boomas, plasma energy balls hurled by catapult and hand that shorted out battle droids on the Naboo plains.",
            lore:"Glowing blue spheres of raw plasma, lobbed in great arcs across the grass — when they burst over the droid lines, a hundred machines simply stopped, fried from the inside out."
        },
        
        // ═══════════════════════════════════════════
        // SEPARATIST ALLIANCE / CIS (Droid Army)
        // ═══════════════════════════════════════════
        {
            id:"ep1_21", set:"phantom-menace", name:"Battle Droid (B1)", faction:"separatist", type:"Unit", subtype:"Infantry",
            art:"art-cis", icon:"🤖",
            hp:2, atk:2, fs:0, range:"Ranged", slots:1, cost:2,
            keywords:["Droid"],
            effect:"[Passive] Roger Roger: cheap and disposable, but [Passive] Mass-Produced — when 3 or more B1 Battle Droids are on the field, each gains +1 ATK (numbers over skill). [On Deploy] If a Separatist HQ is active, deploy a second B1 Battle Droid from your hand for 1 Force.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The B1 battle droids, the Trade Federation's mass-produced infantry, effective only through overwhelming numbers and central coordination.",
            lore:"Individually useless — slow, dim, and easily fooled. But the Federation didn't build them to be clever. It built them by the hundred thousand, and that was the whole idea."
        },
        {
            id:"ep1_22", set:"phantom-menace", name:"Battle Droid Commander (OOM)", faction:"separatist", type:"Unit", subtype:"Elite",
            art:"art-cis", icon:"🟡",
            hp:3, atk:2, fs:0, range:"Ranged", slots:2, cost:3,
            keywords:["Droid"],
            effect:"[Passive] Command Unit: all friendly B1 Battle Droids gain +1 ATK (the yellow-marked officer coordinates the line). [On Deploy] Deploy a B1 Battle Droid from your hand for free.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The yellow-marked OOM command battle droids that directed the rank-and-file droid infantry.",
            lore:"A splash of yellow paint and a slightly better processor — just enough to make it the one giving orders instead of the one being shot."
        },
        {
            id:"ep1_23", set:"phantom-menace", name:"Droideka (Destroyer Droid)", faction:"separatist", type:"Unit", subtype:"Villain",
            art:"art-cis", icon:"🛞",
            hp:4, atk:5, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Droid"],
            effect:"[Passive] Deflector Shield: the Droideka ignores the first 2 damage from every Ranged attack while it has not moved this turn (shields up when stationary). [On Deploy] Roll Into Position: this unit may deploy directly to any Front Line slot. [Passive] Twin Blasters: deals +1 damage to Infantry units.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The droidekas, rolling destroyer droids with personal deflector shields and twin blaster cannons that even Jedi struggled to overcome.",
            lore:"They rolled in like wheels, unfolded into a tripod of guns and shields, and opened fire. Even Qui-Gon and Obi-Wan could only run — a lightsaber means nothing against a shield and a hail of bolts."
        },
        {
            id:"ep1_24", set:"phantom-menace", name:"Trade Federation Viceroy", faction:"separatist", type:"Unit", subtype:"Villain",
            art:"art-cis", icon:"🎩",
            hp:4, atk:2, fs:0, range:"Ranged", slots:2, cost:4,
            keywords:[],
            effect:"[Passive] Nute Gunray's Greed: at the start of your turn, gain +1 Force (the Federation's wealth). [Passive] Coward: if an enemy Duelist (Jedi/Sith) is on the field, the Viceroy cannot attack (he hides). [Active — Cost 2] Issue Orders: a friendly Droid unit gains +2 ATK this turn.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Nute Gunray, the cowardly, avaricious Neimoidian Viceroy of the Trade Federation, a puppet of Darth Sidious.",
            lore:"All the menace of a tax dispute, until he had an army behind him. He invaded a planet for profit and cowered the moment a Jedi appeared — a small, greedy man playing at conquest."
        },
        {
            id:"ep1_25", set:"phantom-menace", name:"AAT (Armored Assault Tank)", faction:"separatist", type:"Vehicle", subtype:"Vehicle",
            art:"art-cis", icon:"🛻",
            hp:8, atk:5, range:"Ranged", cost:6,
            keywords:["Ground","Droid"],
            effect:"[Passive] Repulsor Tank: at the start of your turn, deal 1 damage to all enemy Infantry on the Front Line (suppressive fire). [Passive] Armored: ignores the first 2 damage from each attack. [Bound] −1 Force cost (droid-crewed).",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The Trade Federation's AAT repulsorlift tanks that rolled across the Naboo plains against the Gungan army.",
            lore:"Floating tanks bristling with cannons, advancing in silent rows across the grass — the hammer the Federation swung at the Gungan shield wall."
        },
        {
            id:"ep1_26", set:"phantom-menace", name:"MTT (Troop Transport)", faction:"separatist", type:"Vehicle", subtype:"Vehicle",
            art:"art-cis", icon:"🚛",
            hp:9, atk:2, range:"Ranged", cost:5,
            keywords:["Ground","Droid"],
            effect:"[On Deploy] Deploy the Rack: deploy up to 3 B1 Battle Droid units from your hand for free (the transport unfolds its droid rack). [Passive] Heavy Armor: ignores the first 2 damage from each attack. [Passive] Cannot attack effectively (ATK 2) — it is a delivery system.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The Multi-Troop Transports that carried folded racks of battle droids onto the Naboo battlefield and deployed them en masse.",
            lore:"A great armored slug of a vehicle that split open to disgorge a rack of battle droids, which unfolded, stood up, and marched off to war by the dozen."
        },
        {
            id:"ep1_27", set:"phantom-menace", name:"Droid Control Signal", faction:"separatist", type:"Location", subtype:"Location",
            art:"art-cis", icon:"📡",
            dur:10, cost:4,
            keywords:["Legendary"],
            effect:"[Passive] Central Coordination: all friendly Droid units gain +1 ATK and +1 HP while this Location stands. [Weakness — Single Point of Failure] If this Location is destroyed, ALL friendly Droid units are Stunned for 1 turn (the signal is cut and the army goes limp).",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The droid control signal broadcast from the orbiting Control Ship — and the fatal flaw that let Anakin end the ground battle by destroying its source.",
            lore:"It made the whole droid army move as one perfect machine — and made the whole droid army go dead the instant the signal stopped. The Federation's greatest strength was also its throat."
        },
        {
            id:"ep1_28", set:"phantom-menace", name:"Sith Infiltrator (Scimitar)", faction:"separatist", type:"Vehicle", subtype:"Vehicle",
            art:"art-cis", icon:"🦅",
            hp:5, atk:4, range:"Ranged", cost:5,
            keywords:["Flying"],
            effect:"[Passive] Cloaked: this vehicle cannot be targeted by enemy abilities until it attacks (a stealth ship). [Passive] Can only be piloted by a Sith Duelist; while piloted by Darth Maul, +2 ATK and it may carry his Sith Probe Droids (deploy one on arrival for free).",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The Scimitar, Darth Maul's cloaked Sith Infiltrator, which carried him and his probe droids to Tatooine in pursuit of the Queen.",
            lore:"A black wedge with a cloaking device, slipping through space unseen — the personal ship of a Sith assassin, carrying death quietly toward an unsuspecting queen."
        },
        
        // ═══════════════════════════════════════════
        // FORCE POWERS & SABER-BATTLE TECH
        // ═══════════════════════════════════════════
        {
            id:"ep1_29", set:"phantom-menace", name:"Duel of the Fates", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"⚔️",
            fs:2, cost:3,
            timing:"Attack", targeting:"Influence",
            keywords:["Legendary","One-Use"],
            effect:"[Saber Battle Only] Play during a Saber Battle between a friendly Duelist and an enemy Duelist: your Duelist deals double damage this turn and the battle cannot be interfered with by anyone (a duel that must be settled alone). Only a Duelist may channel this.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The climactic three-way lightsaber duel between Qui-Gon, Obi-Wan, and Darth Maul in the Theed power plant, set to John Williams' iconic 'Duel of the Fates.'",
            lore:"Two Jedi, one Sith, separated by humming laser gates, waiting for the barriers to drop — a duel for the fate of the galaxy, fought to the end with no one else allowed to interfere."
        },
        {
            id:"ep1_30", set:"phantom-menace", name:"Force Speed", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"💨",
            fs:1, cost:2,
            timing:"Attack", targeting:"Self",
            keywords:["Reusable"],
            effect:"The channelling Duelist may immediately reposition and then attack or duel again this turn (a burst of Force-enhanced speed). In a Saber Battle, the channeller strikes first. Returns to the Force Pool after use.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The Force-enhanced speed Qui-Gon and Obi-Wan used to escape the droidekas and outpace their enemies.",
            lore:"A heartbeat of pure acceleration — the Jedi blurring into motion, crossing a room before the eye could follow, there and gone and striking before anyone could react."
        },
        {
            id:"ep1_31", set:"phantom-menace", name:"Jedi Mind Trick", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"👋",
            fs:2, cost:2,
            timing:"Prep", targeting:"Influence",
            keywords:["One-Use"],
            effect:"Target an enemy non-Duelist unit with FS 0: it cannot attack or use abilities next turn (its mind is clouded). Has no effect on Droids (no mind to trick) or on Duelists (too strong-willed). The weak-minded are easily swayed.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Qui-Gon's attempts at the Jedi mind trick — which worked on weak minds but notably failed on Watto, the Toydarian.",
            lore:"A wave of the hand and a calm suggestion, and a weak mind would simply agree. But it didn't work on everyone — 'Mind tricks don't work on me,' buzzed Watto. 'Only money.'"
        },
        {
            id:"ep1_32", set:"phantom-menace", name:"Lightsaber (Double-Bladed)", faction:"separatist", type:"Equipment", subtype:"Equipment",
            art:"art-cis", icon:"🔴",
            cost:4,
            keywords:["Legendary"],
            effect:"[Equip — Sith Duelist only — 1 slot] +2 ATK. [Passive] Saberstaff: in a Saber Battle, the equipped Duelist strikes twice (deal ATK, then ATK−2 again). [Weakness] Risky Weapon: if the equipped Duelist would be destroyed in a Saber Battle, there is no rerolling — the double blade cuts both ways.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Darth Maul's signature double-bladed lightsaber, the saberstaff that made him a uniquely lethal duelist.",
            lore:"Two blades from one hilt — twice the reach, twice the threat, and twice the danger to a careless wielder. In Maul's hands it was a whirling wall of red death."
        },
        {
            id:"ep1_33", set:"phantom-menace", name:"Lightsaber (Jedi)", faction:"republic", type:"Equipment", subtype:"Equipment",
            art:"art-republic", icon:"💚",
            cost:3,
            keywords:["Legendary"],
            effect:"[Equip — Jedi Duelist only — 1 slot] +2 ATK. [Passive] In a Saber Battle, the equipped Duelist's attacks bypass Protect. [Passive] Deflect: once per turn, the equipped Duelist may negate a single Ranged attack against it (a Jedi deflecting blaster bolts).",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The lightsabers of the Jedi Order, the elegant weapons of a more civilized age, wielded by Qui-Gon, Obi-Wan, and the Council.",
            lore:"An elegant weapon for a more civilized age — a blade of pure energy that could cut through blast doors, deflect bolts back at the shooter, and in trained hands, decide the fate of worlds."
        },
        {
            id:"ep1_34", set:"phantom-menace", name:"Watto's Junkshop", faction:"bounty-hunter", type:"Location", subtype:"Location",
            art:"art-bounty", icon:"🔧",
            dur:8, cost:3,
            effect:"[Passive] Tatooine Trade: at the start of your turn, gain +1 Force. [Active — Cost 1] Haggle: Seek any Equipment or Vehicle card from your deck and add it to your hand. [Passive] Mind Tricks Don't Work on Me: enemy Jedi Mind Trick and Influence effects cost 1 more Force to play against your units while this Location stands.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Watto's junk shop in Mos Espa on Tatooine, where the Toydarian slaveowner haggled with Qui-Gon and where Anakin labored.",
            lore:"A cluttered Tatooine shop full of starship parts and hard bargains, run by a flying blue Toydarian who'd seen every con in the galaxy and immune, he claimed, to Jedi tricks. 'Only money.'"
        },
        {
            id:"ep1_35", set:"phantom-menace", name:"Sebulba", faction:"bounty-hunter", type:"Unit", subtype:"Villain",
            art:"art-bounty", icon:"🏎️",
            hp:4, atk:4, fs:0, range:"Ranged", slots:2, cost:4,
            keywords:["Is Pilot"],
            effect:"[Passive] Dirty Racer: when piloting a Vehicle, Sebulba may deal 1 damage to an adjacent enemy Vehicle at the start of your turn (sabotage and foul play). [Passive] Reigning Champion: +2 ATK while piloting, but if he ever loses a race (is destroyed while piloting), gain nothing — he cheats to the bitter end.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Sebulba, the vicious Dug podracer champion and Anakin's chief rival at the Boonta Eve Classic.",
            lore:"The dirtiest racer on the circuit — flamethrowers, sabotage, and a sneer for anyone who complained. He'd never lost. Then a nine-year-old human beat him fair and square."
        },
        
        // ── ADDITIONAL CARDS ──
        {
            id:"ep1_36", set:"phantom-menace", name:"Naboo N-1 Starfighter", faction:"republic", type:"Vehicle", subtype:"Vehicle",
            art:"art-republic", icon:"✈️",
            hp:5, atk:4, range:"Ranged", cost:5,
            keywords:["Flying"],
            effect:"[Passive] Sleek Interceptor: while piloted by a unit with FS 1+, +1 ATK and attacks on Locations/HQs deal +1. [Active — Cost 2] Run on the Control Ship: deal 4 damage to an enemy Separatist HQ or Location, ignoring damage reduction (a strike at the droid signal). [Eject 2]",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The chrome-finished N-1 starfighters of the Naboo Royal Space Fighter Corps, one of which Anakin accidentally flew into the Control Ship.",
            lore:"Gleaming yellow and chrome, more art than war machine — until a nine-year-old stowaway accidentally flew one into a battleship's hangar and blew up the whole droid army by mistake."
        },
        {
            id:"ep1_37", set:"phantom-menace", name:"R2-D2 (Naboo Service)", faction:"republic", type:"Unit", subtype:"Infantry",
            art:"art-republic", icon:"🤖",
            hp:3, atk:0, fs:0, range:"Melee", slots:1, cost:2,
            keywords:["Droid"],
            effect:"[Active — Cost 1] Repair: restore 3 HP to a friendly Vehicle. [Passive] Resourceful: when socketed in a friendly Flying Vehicle, that Vehicle gains +1 HP and may reroll its first failed ability each turn (the little droid keeps it flying). [On Deploy] Look at the top card of your deck.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). R2-D2 in service aboard the Queen's Royal Starship, who heroically repaired its shield generator under fire.",
            lore:"One little astromech among many, the only one who kept working when the others were fried — earning a place at the heart of a story that would span generations."
        },
        {
            id:"ep1_38", set:"phantom-menace", name:"Shmi Skywalker", faction:"republic", type:"Unit", subtype:"Infantry",
            art:"art-republic", icon:"💙",
            hp:3, atk:1, fs:0, range:"Melee", slots:2, cost:3,
            keywords:[],
            effect:"[Passive] A Mother's Hope: while Shmi is on your field, a friendly Anakin Skywalker (any version) gains +1 HP and cannot be Corrupted. [On Deploy] Draw 1 card. [Passive] Cannot attack (she is no fighter).",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Shmi Skywalker, Anakin's mother, a slave on Tatooine who let her gifted son leave to chase a destiny she would never share.",
            lore:"She gave up the only thing she had — her son — because she believed his future was bigger than their cage. 'You can't stop change, any more than you can stop the suns from setting.'"
        },
        {
            id:"ep1_39", set:"phantom-menace", name:"Watto", faction:"bounty-hunter", type:"Unit", subtype:"Elite",
            art:"art-bounty", icon:"🪰",
            hp:3, atk:1, fs:0, range:"Ranged", slots:2, cost:3,
            keywords:[],
            effect:"[Passive] Mind Tricks Don't Work on Me: Watto is immune to all enemy Influence and Mind Trick effects (only money sways him). [Active — Cost 1] Drive a Hard Bargain: look at the opponent's hand; you may pay 2 Force to make one of their cards cost 2 more next turn. [On Deploy] Gain 2 Force.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Watto, the gambling, money-grubbing Toydarian who owned Anakin and Shmi and haggled with Qui-Gon over starship parts.",
            lore:"A flying blue scoundrel who'd bet on anything and trusted no one — least of all a Jedi. 'Mind tricks don't work on me. Only money.' He lost Anakin on a podrace wager anyway."
        },
        {
            id:"ep1_40", set:"phantom-menace", name:"Coruscant (Galactic Capital)", faction:"republic", type:"Location", subtype:"Location",
            art:"art-republic", icon:"🌆",
            dur:12, cost:4,
            effect:"[Passive] Heart of the Republic: at the start of your turn, gain +1 Force. [Active — Cost 2] Political Maneuver: look at the opponent's hand and choose 1 card — it costs 2 more Force next turn. [Spawn] Republic Hero and Jedi units deploy from here for 1 less Force.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Coruscant, the ecumenopolis capital of the Galactic Republic, a single city covering an entire planet, seat of the Senate and the Jedi.",
            lore:"A world that was one endless city, towers piercing the clouds, traffic in rivers of light — the center of the galaxy, where senators schemed and Jedi watched and a Sith Lord smiled."
        },
        {
            id:"ep1_41", set:"phantom-menace", name:"Captain Tarpals", faction:"republic", type:"Unit", subtype:"Elite",
            art:"art-republic", icon:"🔱",
            hp:4, atk:3, fs:0, range:"Melee", slots:2, cost:4,
            keywords:[],
            effect:"[Passive] Gungan Officer: all friendly Gungan Warrior units gain +1 ATK. [Active — Cost 1] Energy Shield Wall: friendly Gungan units take 1 less damage from all sources until your next turn (the shield generators hold the line).",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Captain Tarpals, the Gungan officer who led the Grand Army on the plains and frequently exasperated by Jar Jar Binks.",
            lore:"He commanded the Gungan line with a spear and a sigh, holding the shield wall against the droid advance — and somehow keeping the clumsiest soldier in the army alive."
        },
        {
            id:"ep1_42", set:"phantom-menace", name:"Royal Naboo Starship", faction:"republic", type:"Vehicle", subtype:"Vehicle",
            art:"art-republic", icon:"🚀",
            hp:7, atk:2, range:"Ranged", cost:5,
            keywords:["Flying"],
            effect:"[Passive] Chromed Royal Cruiser: while this vehicle stands, the Queen Amidala and her Handmaidens deploy for 1 less Force. [On Deploy] Daring Escape: return a friendly Hero unit from the field to your hand to redeploy next turn at full HP (running the blockade). [Eject 2]",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The sleek chrome J-type 327 Nubian Royal Starship that carried the Queen past the Trade Federation blockade.",
            lore:"A mirror-bright royal yacht, unarmed and elegant, that ran a blockade of battleships on guts and a brave astromech alone — carrying a queen toward the heart of the Republic."
        },
        {
            id:"ep1_43", set:"phantom-menace", name:"Blockade Battleship", faction:"separatist", type:"Vehicle", subtype:"Vehicle",
            art:"art-cis", icon:"🛸",
            hp:11, atk:5, range:"Ranged", cost:8,
            keywords:["Flying","Droid","Legendary"],
            effect:"[Passive] Lucrehulk Behemoth: while this stands, friendly Droid units gain +1 HP. [Passive] Orbital Blockade: enemy Flying units cost 1 more Force to deploy. [Weakness] Reactor Core: if an enemy Flying unit attacks this battleship from inside (an enemy controls a Vehicle that used a 'run on the Control Ship' effect this game), it takes double damage.",
            source:"Star Wars: Episode I — The Phantom Menace (1999). The Trade Federation's Lucrehulk-class battleships that blockaded Naboo and housed the droid control computers.",
            lore:"Vast ring-shaped freighters converted to war, blotting out the sky over Naboo — and carrying, deep inside, the single reactor that a stray starfighter could turn into a fireball."
        },
        {
            id:"ep1_44", set:"phantom-menace", name:"Senator Palpatine", faction:"separatist", type:"Unit", subtype:"Villain",
            art:"art-cis", icon:"🎭",
            hp:4, atk:2, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Legendary"],
            effect:"[Passive] The Phantom: Palpatine appears a loyal Republic senator — he may be deployed in a Republic deck as a Republic unit OR a Separatist deck as a Separatist unit (he plays both sides). [Passive] Manipulator: at the start of your turn, look at the opponent's hand. [Active — Cost 2] Vote of No Confidence: reduce an enemy HQ's Durability by 3 (political sabotage). [Triggered] If a friendly Darth Sidious is on the field, reveal the truth — both gain +2 ATK (the mask and the man are one).",
            source:"Star Wars: Episode I — The Phantom Menace (1999). Senator Palpatine of Naboo, the mild-mannered politician who maneuvered himself toward the Chancellorship — secretly the Sith Lord Darth Sidious.",
            lore:"He wore concern like a cloak, comforting the young Queen while engineering the crisis that frightened her — the kindly senator and the hooded Sith, the same smiling phantom all along."
        },
        {
            id:"ep1_45", set:"phantom-menace", name:"Maul's Probe Droid (Duel Escort)", faction:"separatist", type:"Unit", subtype:"Infantry",
            art:"art-cis", icon:"🛰️",
            hp:2, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:["Droid"],
            effect:"[Passive] Hunting Pair: this probe droid accompanies Darth Maul into combat. [Saber-Battle Interference] Harrying Fire: once per turn, while a friendly Sith Duelist is in a Saber Battle, this droid may deal 2 Ranged damage to the enemy Duelist (a distraction at the worst possible moment). [On Deploy] If Darth Maul is on your field, this unit deploys for free.",
            source:"Star Wars: Episode I — The Phantom Menace (1999) / LucasArts video game adaptation (1999). Darth Maul's own probe droids, which accompanied him and harried his Jedi opponents during the duel in the LucasArts game's depiction of the Theed confrontation.",
            lore:"While the blades clashed, his droids hung back at the edges of the fight — small, patient, and ready to fire the moment a Jedi's guard dropped."
        },
        
        // ═══════════════════════════════════════════
        // BOOSTER #010 — THE NEW JEDI ORDER (2000)
        // Set ~25 ABY (21+ years after Return of the
        // Jedi). Drawn from The New Jedi Order: Vector
        // Prime (R.A. Salvatore, Oct 1999) and Balance
        // Point (Kathy Tyers, 2000) — the opening of the
        // Yuuzhan Vong War. Introduces the Yuuzhan Vong
        // as a fifth faction and the New Jedi Order as a
        // sixth — the first DUAL-FACTION cards, where a
        // unit belongs to two factions at once.
        // 28 cards + 2 HQ
        // ═══════════════════════════════════════════
        
        // ── HQ CARDS (2) ──────────────────────────
        {
            id:"njo_hq1", set:"new-jedi-order", name:"Jedi Praxeum (Yavin 4)", faction:["rebel","new-jedi-order"], type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🛕",
            dur:27, cost:0,
            keywords:["Legendary"],
            factionBonus:"All Rebel AND New Jedi Order units gain +1 HP (this HQ counts for both factions).",
            passive:"A New Generation: at the start of your turn, if you control a unit with FS 1+, draw 1 extra card the first time this happens each game (the academy trains the next generation).",
            active:"Cost 3 — Call the Students: Seek any New Jedi Order unit from your deck and add it to your hand.",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999) & the Jedi Academy era. Luke Skywalker's Jedi Praxeum on Yavin 4, where a new generation of Jedi — including Han and Leia's children — trained in the years before the Yuuzhan Vong War.",
            lore:"Twenty-five years after a single Jedi Knight faced the Emperor alone, an entire academy of students trained in the ruins of the old Rebel base — proof that the Order Luke swore to rebuild was finally, truly, alive again."
        },
        {
            id:"njo_hq2", set:"new-jedi-order", name:"Yuuzhan Vong Worldship (The New Threat)", faction:"empire", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🪸",
            dur:29, cost:0,
            keywords:["Legendary"],
            factionBonus:"All Empire units gain +1 ATK. (Units with 'Yuuzhan Vong' in their name represent this new, Force-resistant enemy.)",
            passive:"Devoid of the Force: while this HQ stands, enemy Force Powers cost 1 more to play against your Yuuzhan Vong units (the Vong are unreachable by the Force). At the start of your turn, gain +1 Force from the living ship's bio-energy.",
            active:"Cost 3 — Yorik-et Production: deploy a Yuuzhan Vong Infantry unit from your hand for free.",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999). The living, grown worldships of the Yuuzhan Vong, vast organic vessels that carried the invasion fleet from beyond the known galaxy.",
            lore:"It was not built. It was grown — a living vessel of bone and coral, carrying an army that worshipped pain and knew nothing of the Force. The galaxy had never faced an enemy like this."
        },
        
        // ═══════════════════════════════════════════
        // DUAL-FACTION CARDS — Rebel + New Jedi Order
        // ═══════════════════════════════════════════
        {
            id:"njo1", set:"new-jedi-order", name:"Luke Skywalker (Grand Master)", faction:["rebel","new-jedi-order"], type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🌌",
            hp:15, atk:7, fs:3, range:"Melee", slots:2, cost:9,
            keywords:["Legendary","Duelist"],
            effect:"[Dual Faction] Luke counts as BOTH Rebel and New Jedi Order — he benefits from both factions' HQ bonuses and synergies simultaneously. [Saber Battle] Duelist. [Passive] Grand Master of the New Order: all friendly New Jedi Order units gain +1 FS (max 3). [Passive] Twenty Years a Legend: immune to Mind Trick and Corrupt; cannot be targeted by Force Powers below FS 3. [Active — Cost 2] A Generation of Hope: a friendly unit with FS 1+ gains Protect and +1 ATK until your next turn.",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999) & Balance Point (Kathy Tyers, 2000). Luke Skywalker, now Grand Master of the New Jedi Order he founded — still a Rebel hero of the original war, and the master of a new generation.",
            lore:"He was a farm boy, a pilot, a Jedi Knight, and now a Grand Master with an academy of students — Rebel hero and Jedi elder both, the living bridge between two eras of the galaxy's history."
        },
        {
            id:"njo2", set:"new-jedi-order", name:"Leia Organa Solo (Diplomat-Sentinel)", faction:["rebel","new-jedi-order"], type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🕊️",
            hp:12, atk:4, fs:3, range:"Ranged", slots:2, cost:7,
            keywords:["Legendary","Duelist"],
            effect:"[Dual Faction] Leia counts as BOTH Rebel and New Jedi Order. [Saber Battle] Duelist. [Passive] Voice of the New Republic: all friendly Rebel units gain +1 ATK. [Passive] A Mother's Warning: at the start of your turn, if an enemy Yuuzhan Vong unit was deployed last turn, draw 1 card (she senses the coming storm before anyone believes her). [Active — Cost 2] Rally the Senate: gain 2 Force and remove 1 Stun or Suppress from a friendly unit.",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999). Leia Organa Solo, twenty-five years after Endor — stateswoman of the New Republic and a Jedi in her own right, one of the first to recognize the scale of the Yuuzhan Vong threat.",
            lore:"She had spent a lifetime being right about dangers no one else would believe — the Death Star's reach, the Empire's remnants, and now a horror from beyond the galaxy's edge. As ever, she was right again."
        },
        {
            id:"njo3", set:"new-jedi-order", name:"Jacen Solo", faction:["rebel","new-jedi-order"], type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🦎",
            hp:11, atk:3, fs:2, range:"Melee", slots:2, cost:5,
            keywords:["Legendary","Duelist"],
            effect:"[Dual Faction] Jacen counts as BOTH Rebel and New Jedi Order. [Saber Battle] Duelist. [Passive] Compassion for All Living Things: Jacen's Force Powers may target enemy creatures (non-Droid, non-Vong units) to calm rather than harm them — once per turn, Stun an enemy non-Vong Infantry instead of dealing damage. [Passive] While Jaina Solo is on your field, Jacen gains +1 FS (max 3) — the twins are stronger together.",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999) onward. Jacen Solo, Han and Leia's son, a contemplative young Jedi at the Praxeum whose connection to the Force emphasizes harmony with living things.",
            lore:"Where his sister fought with a pilot's instincts, Jacen listened — to people, to creatures, to the currents of the Force itself. In a galaxy about to be tested by an enemy that felt nothing, that gift would matter more than anyone yet knew."
        },
        {
            id:"njo4", set:"new-jedi-order", name:"Jaina Solo", faction:["rebel","new-jedi-order"], type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"✈️",
            hp:11, atk:4, fs:2, range:"Ranged", slots:2, cost:5,
            keywords:["Legendary","Duelist","Is Pilot"],
            effect:"[Dual Faction] Jaina counts as BOTH Rebel and New Jedi Order. [Saber Battle] Duelist. [Passive] Her Mother's Daughter, Her Father's Pilot: while piloting any Flying Vehicle, +2 ATK and the Vehicle cannot be intercepted. [Passive] While Jacen Solo is on your field, Jaina gains +1 ATK — the twins are stronger together.",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999) onward. Jaina Solo, Han and Leia's daughter, a gifted starfighter pilot and engineer training as a Jedi at the Praxeum.",
            lore:"She had her father's hands on a control yoke and her mother's steel underneath — a Jedi who was just as likely to solve a problem with a hyperdrive as with a lightsaber."
        },
        {
            id:"njo5", set:"new-jedi-order", name:"Anakin Solo (Padawan)", faction:["rebel","new-jedi-order"], type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🔧",
            hp:10, atk:3, fs:2, range:"Melee", slots:2, cost:4,
            keywords:["Legendary","Duelist"],
            effect:"[Dual Faction] Anakin Solo counts as BOTH Rebel and New Jedi Order. [Saber Battle] Duelist. [Passive] Named for a Legacy: the youngest Solo, gifted and intense beyond his years — FS 2 despite his low cost. [Active — Cost 1] Mechanical Aptitude: restore 2 HP to a friendly Vehicle or Location, or draw 1 card if you control none (he can fix almost anything).",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999) onward. Anakin Solo, the youngest of Han and Leia's children, named for his grandfather and showing unusual intensity in the Force from a young age.",
            lore:"Named for the grandfather he never knew — a man who fell to darkness and was redeemed by love. The weight of that name sat strangely on a boy who just wanted to build things and fly fast."
        },
        {
            id:"njo6", set:"new-jedi-order", name:"Tenel Ka", faction:["rebel","new-jedi-order"], type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"⚔️",
            hp:12, atk:5, fs:2, range:"Melee", slots:2, cost:5,
            keywords:["Duelist"],
            effect:"[Dual Faction] Tenel Ka counts as BOTH Rebel and New Jedi Order. [Saber Battle] Duelist. [Passive] Hapan Warrior Discipline: +1 ATK in Saber Battles (a warrior culture's training, sharpened by the Force). [Passive] No Excuses: cannot be Stunned or Suppressed (she trains through pain, having lost an arm in a training accident and refused a replacement).",
            source:"The New Jedi Order era (1999-2000), building on the Young Jedi Knights series. Tenel Ka, a Jedi student of Hapan royal warrior lineage, training alongside the Solo children at the Praxeum.",
            lore:"A princess of a warrior world who asked for no special treatment and received none — when she lost an arm in training, she refused a prosthetic, calling it a reminder rather than a wound."
        },
        {
            id:"njo7", set:"new-jedi-order", name:"Zekk", faction:["rebel","new-jedi-order"], type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🛸",
            hp:4, atk:3, fs:1, range:"Ranged", slots:2, cost:3,
            keywords:["Is Pilot"],
            effect:"[Dual Faction] Zekk counts as BOTH Rebel and New Jedi Order. [Passive] A Different Path: Zekk came to the Jedi from outside, a former street orphan and mercenary pilot — FS 1, but [Passive] while piloting any Vehicle, +1 ATK and +1 HP (hard-won survival instincts).",
            source:"The New Jedi Order era (1999-2000), building on the Young Jedi Knights series. Zekk, a former street orphan from Coruscant and skilled pilot, training alongside the Solo children and Tenel Ka at the Praxeum.",
            lore:"He'd grown up scavenging in Coruscant's underlevels long before he ever held a lightsaber — and that hard-edged practicality never quite left him, even at the Jedi academy."
        },
        {
            id:"njo8", set:"new-jedi-order", name:"Lowbacca", faction:["rebel","new-jedi-order"], type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🦧",
            hp:6, atk:4, fs:1, range:"Melee", slots:2, cost:4,
            keywords:[],
            effect:"[Dual Faction] Lowbacca counts as BOTH Rebel and New Jedi Order. [Passive] Wookiee Strength: +1 HP for every friendly Wookiee unit on the field (including himself). [Passive] Astromech Bond: while a friendly R2-D2 (any version) is on the field, Lowbacca gains +1 ATK — he keeps a droid companion as Chewbacca once did.",
            source:"The New Jedi Order era (1999-2000), building on the Young Jedi Knights series. Lowbacca, Chewbacca's nephew, a young Wookiee Jedi student at the Praxeum — carrying the family's legacy forward after his uncle's death.",
            lore:"He never met his uncle, not really — but everyone said he had the same quiet strength. After Sernpidal, that resemblance became something the whole Solo family leaned on, whether they said so or not."
        },
        
        // ═══════════════════════════════════════════
        // REBEL / NEW REPUBLIC (Han, Chewbacca's death, etc.)
        // ═══════════════════════════════════════════
        {
            id:"njo9", set:"new-jedi-order", name:"Han Solo (Grieving Father)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🥃",
            hp:6, atk:5, fs:0, range:"Ranged", slots:2, cost:6,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] Han always shoots first. [Passive] After Sernpidal: if a friendly Chewbacca card has been destroyed this game (or is not in your deck at all), Han gains +2 ATK — grief sharpened into fury at the Vong. [Active — Cost 2] One Last Run: a friendly Vehicle may attack immediately after deploying this turn.",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999). Han Solo in the aftermath of Chewbacca's death at Sernpidal — a loss that drove him into withdrawal before he returned to the fight against the Yuuzhan Vong.",
            lore:"He didn't speak for a long time after Sernpidal. When he finally did, it wasn't comfort he was after — it was a fight. The galaxy's newest enemy was about to meet a man with nothing left to lose."
        },
        {
            id:"njo10", set:"new-jedi-order", name:"Chewbacca's Sacrifice", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🌙",
            fs:0, cost:3,
            timing:"Prep", targeting:"Self",
            keywords:["Legendary","One-Use"],
            effect:"[No FS required] In memory of a hero: choose a friendly unit — it gains Protect and +2 HP permanently, and if it would be destroyed this game, instead it is removed from combat at 1 HP (one last act of loyalty, echoing down the years). This card may only be included in a deck if Chewbacca (any version) is also in your deck.",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999). Chewbacca's death on Sernpidal — staying behind to help others escape the moon Dobido's collision, in the first permanent death of an original-trilogy hero in the Expanded Universe.",
            lore:"The moon was coming down and there was no more time. He made sure the others were clear, and then there wasn't a choice left to make — only the kind of ending a two-hundred-year-old friend would choose for himself."
        },
        {
            id:"njo11", set:"new-jedi-order", name:"Mara Jade Skywalker", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"🗡️",
            hp:12, atk:5, fs:2, range:"Ranged", slots:2, cost:6,
            keywords:["Legendary","Duelist"],
            effect:"[Saber Battle] Duelist. [Passive] Master Skywalker's Partner: while a friendly Luke Skywalker (any version) is on the field, Mara gains +1 ATK and +1 FS (max 3). [Active — Cost 2] Smuggler's Instincts: negate the next attack against Mara and reposition her.",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999). Mara Jade Skywalker, now Luke's wife and a Jedi Knight in her own right, present at the opening of the Yuuzhan Vong War.",
            lore:"The Emperor's Hand who once hunted Luke Skywalker now stood beside him as his wife and equal — proof that even the darkest beginnings could lead somewhere no one would have predicted."
        },
        {
            id:"njo12", set:"new-jedi-order", name:"Lando Calrissian (Old Friend)", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"💼",
            hp:5, atk:3, fs:0, range:"Ranged", slots:2, cost:4,
            keywords:["Is Pilot"],
            effect:"[On Deploy] A Job for an Old Friend: gain 2 Force (the delivery run to Sernpidal that started it all). [Passive] While Han Solo (any version) is on your field, Lando gains +1 ATK — old partners, old habits. [Active — Cost 1] Survey the Wreckage: look at the top 2 cards of your deck; take 1 into your hand.",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999). Lando Calrissian, whose request for Han and Chewbacca to make a delivery run to Sernpidal placed them at the heart of the opening Yuuzhan Vong attack.",
            lore:"It was supposed to be a simple favor — pick up a shipment, nothing more. Lando would carry the weight of what happened at Sernpidal for a long time after."
        },
        
        // ═══════════════════════════════════════════
        // THE YUUZHAN VONG — the new threat (Empire-aligned
        // Villain units: organic, Force-resistant invaders)
        // ═══════════════════════════════════════════
        {
            id:"njo13", set:"new-jedi-order", name:"Yuuzhan Vong Warrior", faction:"empire", type:"Unit", subtype:"Infantry",
            art:"art-empire-unit", icon:"🦂",
            hp:4, atk:4, fs:0, range:"Melee", slots:1, cost:3,
            keywords:[],
            effect:"[Passive] Devoid of the Force: cannot be targeted by Force Powers, Mind Trick, or Influence of any kind (the Vong simply do not exist to the Force). [Passive] Amphistaff: in combat, this unit's attacks ignore Protect (a living, venomous blade).",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999). The Yuuzhan Vong warrior caste, armed with living amphistaves and utterly outside the Force — the first enemy Jedi could not sense coming.",
            lore:"A Jedi could feel an enemy's intent, an animal's fear, the currents of a coming fight. Against the Yuuzhan Vong, that sense returned only silence — for the first time, the Force itself was blind."
        },
        {
            id:"njo14", set:"new-jedi-order", name:"Yuuzhan Vong Warmaster", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"👹",
            hp:7, atk:6, fs:0, range:"Melee", slots:2, cost:7,
            keywords:["Legendary"],
            effect:"[Passive] Devoid of the Force: immune to all Force Powers, Mind Trick, and Influence. [Passive] Caste Discipline: all friendly Yuuzhan Vong Infantry gain +1 ATK while the Warmaster stands. [Active — Cost 2] Pain is Power: the Warmaster gains +2 ATK until your next turn for each friendly Yuuzhan Vong unit destroyed this game (their philosophy turns loss into strength).",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999) and Balance Point (Kathy Tyers, 2000). The warmasters who led the Praetorite Vong forces in the opening battles of the war, embodying the Yuuzhan Vong's reverence for pain and sacrifice.",
            lore:"To the Yuuzhan Vong, scars were honors and pain was a teacher. A warmaster who had lost an army did not retreat in shame — he returned reforged, and worse for it."
        },
        {
            id:"njo15", set:"new-jedi-order", name:"Coralskipper", faction:"empire", type:"Vehicle", subtype:"Vehicle",
            art:"art-empire-vehicle", icon:"🐚",
            hp:5, atk:4, range:"Ranged", cost:4,
            keywords:["Flying"],
            effect:"[Passive] Yorik-et: a living starfighter, grown rather than built. [Passive] Dovin Basal Shield: ignores the first 2 damage from each Ranged attack (a gravity-well singularity swallows incoming fire). [Passive] Coordinated Swarm: when 2 or more Coralskippers are on the field, each gains +1 ATK (yammosk-linked coordination).",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999). Coralskippers, the living starfighters of the Yuuzhan Vong, whose dovin basal organs generated gravitic shields that devastated New Republic fleets at Helska IV.",
            lore:"They moved like a single creature with a hundred bodies, each one warping space around itself to swallow incoming fire. New Republic pilots had never faced anything that fought like this — because nothing like it had ever been built. It had been grown."
        },
        {
            id:"njo16", set:"new-jedi-order", name:"Yammosk (War Coordinator)", faction:"empire", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"🧠",
            hp:5, atk:1, fs:0, range:"Melee", slots:2, cost:5,
            keywords:["Legendary"],
            effect:"[Passive] Devoid of the Force: immune to Force Powers and Influence. [Passive] War Coordinator: all friendly Yuuzhan Vong Vehicles gain +1 ATK and +1 HP while the Yammosk stands (it links their minds into one). [Weakness — Single Point of Failure] If the Yammosk is destroyed, all friendly Yuuzhan Vong Vehicles lose those bonuses immediately and are Stunned for 1 turn (the coordination collapses into chaos).",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999). The yammosk, a massive bioengineered creature that coordinated Yuuzhan Vong fleets telepathically — identified by the New Republic as the key to breaking their tactical advantage.",
            lore:"A vast, half-buried brain of living tissue, linking a hundred coralskippers into a single coordinated will. Anakin Solo saw it immediately: break this one creature, and the swarm became just ships again."
        },
        {
            id:"njo17", set:"new-jedi-order", name:"Sernpidal (Doomed World)", faction:"empire", type:"Location", subtype:"Location",
            art:"art-empire-location", icon:"🌑",
            dur:8, cost:3,
            keywords:["Legendary"],
            effect:"[Passive] Yo'gand's Core: at the start of your turn, deal 1 damage to an enemy Vehicle or Location of your choice (a moon drawn from orbit by gravity manipulation). [Weakness] This Location is destroyed at the end of your 4th turn no matter what (the moon falls — even the Vong cannot stop it once begun).",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999). Sernpidal, the world destroyed when the Yuuzhan Vong used a dovin basal to crash its moon Dobido into the surface — the catastrophe that killed Chewbacca.",
            lore:"An entire world, doomed by the time anyone understood what was happening. The moon was already falling. All that was left was how many could be gotten off the surface before it landed."
        },
        {
            id:"njo18", set:"new-jedi-order", name:"Ooglith Masquer", faction:"empire", type:"Equipment", subtype:"Equipment",
            art:"art-empire-unit", icon:"🎭",
            cost:3,
            keywords:[],
            effect:"[Equip — Yuuzhan Vong unit only — 1 slot] [Passive] Living Disguise: the equipped unit may be deployed disguised as a Rebel or New Republic Infantry unit (choose on deploy) — the opponent does not see its true faction or stats until it attacks or is targeted by a reveal effect. [Passive] Once revealed, the disguise cannot be reused.",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999). The ooglith masquer, a living biological disguise worn by Yuuzhan Vong infiltrators like Nom Anor to pass undetected among other species.",
            lore:"A second skin, grown and worn, that let a Yuuzhan Vong walk among the unsuspecting — a spy's tool from a species that had perfected disguise as a biological art."
        },
        
        // ═══════════════════════════════════════════
        // SUPPORTING CAST & FORCE POWERS
        // ═══════════════════════════════════════════
        {
            id:"njo19", set:"new-jedi-order", name:"R2-D2 (Veteran Astromech)", faction:["rebel","new-jedi-order"], type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🤖",
            hp:4, atk:0, fs:0, range:"Melee", slots:1, cost:3,
            keywords:["Legendary","Droid"],
            effect:"[Dual Faction] R2-D2 counts as BOTH Rebel and New Jedi Order. [Active — Cost 1] Decades of Service: restore 3 HP to a friendly Vehicle or 3 Durability to a friendly Location. [Passive] First Contact: when an enemy Yuuzhan Vong unit is revealed from an Ooglith Masquer, draw 1 card (he recognizes what others can't sense).",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999). R2-D2, now decades into his service, still at Luke's side as the Yuuzhan Vong War begins — one of the few who has seen every era of the saga so far.",
            lore:"He had outlasted an Empire, a Death Star (twice), and more owners than anyone could count. Now he beeped along at the edge of an academy full of teenagers, the oldest hero in the room by far."
        },
        {
            id:"njo20", set:"new-jedi-order", name:"C-3PO (Translator of the Strange)", faction:"rebel", type:"Unit", subtype:"Infantry",
            art:"art-rebel-unit", icon:"🤖",
            hp:3, atk:0, fs:0, range:"Melee", slots:1, cost:2,
            keywords:["Droid"],
            effect:"[Passive] Linguistic Analysis: when an enemy Yuuzhan Vong unit is deployed, look at the top card of your deck (3PO catalogs the new threat — 'coralskippers,' he calls them, the first to name what no one yet understands). [Passive] Cannot attack.",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999). C-3PO, who first identified the Yuuzhan Vong's living starfighters as 'coralskippers' and confirmed they came from outside the known galaxy.",
            lore:"Faced with a wholly new kind of horror, the protocol droid did what protocol droids do best: he gave it a name. 'Coralskippers,' he announced — and somehow, that made it slightly less terrifying."
        },
        {
            id:"njo21", set:"new-jedi-order", name:"Wedge Antilles (Wraith Squadron)", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"✈️",
            hp:5, atk:4, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Is Pilot"],
            effect:"[Passive] Veteran Commander: all friendly Flying units gain +1 ATK while Wedge stands. [Passive] Against Yuuzhan Vong Vehicles, Wedge's Vehicle gains an additional +1 ATK (decades of adapting to new enemies). [Active — Cost 2] Wraith Tactics: a friendly Flying unit may attack immediately.",
            source:"The New Jedi Order era (1999-2000). Wedge Antilles, still flying and commanding decades after the Death Star runs, now facing an enemy unlike anything the New Republic had encountered before.",
            lore:"He'd fought TIE fighters, AT-ATs, and an Imperial Remnant under a tactical genius. A living starfighter that warped gravity around itself was new — but Wedge had learned, a long time ago, that 'new' just meant 'not yet figured out.'"
        },
        {
            id:"njo22", set:"new-jedi-order", name:"Admiral Ackbar (Veteran)", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🐙",
            hp:5, atk:2, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Legendary"],
            effect:"[Passive] It's a Trap! (Still): once per game, when an enemy unit attacks a friendly Location or HQ, you may negate that attack (he has seen this maneuver before, in another war). [Passive] Fleet Coordination: friendly Vehicles gain +1 HP while Ackbar stands.",
            source:"The New Jedi Order era (1999-2000). Admiral Ackbar, the Mon Calamari hero of the Battle of Endor, now an aging but still vital strategist as the New Republic faces the Yuuzhan Vong.",
            lore:"He had warned the Rebellion about a trap once, and saved the day. Decades later, faced with an enemy that thought in terms of sacrifice and ambush, his old instincts had never been more relevant."
        },
        {
            id:"njo23", set:"new-jedi-order", name:"Danni Quee (Scientist)", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"🔬",
            hp:3, atk:1, fs:0, range:"Ranged", slots:2, cost:3,
            keywords:[],
            effect:"[On Deploy] Field Research: look at the top 3 cards of your deck; take a Force Power or Equipment card into your hand. [Passive] Yammosk Studies: while Danni is on your field, friendly attacks against a Yuuzhan Vong Yammosk deal +1 damage (she's the first to understand how it works).",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999) and Balance Point (2000). Danni Quee, a New Republic scientist captured and studied by the Yuuzhan Vong, whose research into the yammosk proved critical to understanding the enemy.",
            lore:"She'd come to study strange phenomena in deep space and found herself a prisoner studying something far stranger — and far more dangerous. What she learned about the yammosk would save lives."
        },
        {
            id:"njo24", set:"new-jedi-order", name:"New Republic Refugee Fleet", faction:"rebel", type:"Location", subtype:"Location",
            art:"art-rebel-location", icon:"🚢",
            dur:9, cost:3,
            effect:"[Passive] Fleeing the Front: at the start of your turn, gain +1 Force (the displaced carry what wealth they could). [Active — Cost 2] Make Room: a friendly unit with 2 or less HP gains +2 HP (taking in the wounded and the lost). [Passive] While this Location stands, friendly units cannot be the target of the first enemy attack each turn (the fleet shields its own).",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999) onward. The refugee fleets that grew as the Yuuzhan Vong advanced, displaced populations fleeing world after world — a recurring image of the early war.",
            lore:"World after world, the same scene repeated: ships overloaded with everything people could carry, fleeing toward a front line that kept moving closer. The war hadn't even truly begun, and already there were too many refugees to count."
        },
        {
            id:"njo25", set:"new-jedi-order", name:"Force Premonition", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"👁️",
            fs:2, cost:2,
            timing:"Prep", targeting:"Self",
            keywords:["Reusable"],
            effect:"Look at the top 3 cards of your deck and rearrange them in any order (a Jedi senses a coming storm before it breaks). If the top card after rearranging is a Yuuzhan Vong card from the opponent's perspective — i.e. if your opponent controls a Yuuzhan Vong HQ — also gain 1 Force.",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999). The sense of foreboding that several Jedi — including Leia — felt in the days before the Yuuzhan Vong invasion began, dismissed by others as unfounded anxiety.",
            lore:"Leia felt it first — a wrongness, a held breath in the Force, like the moment before a wave breaks. She tried to warn the Senate. The Senate, as Senates do, asked for more information."
        },
        {
            id:"njo26", set:"new-jedi-order", name:"Lightsaber (New Generation)", faction:"rebel", type:"Equipment", subtype:"Equipment",
            art:"art-rebel-unit", icon:"💙",
            cost:3,
            keywords:["Legendary"],
            effect:"[Equip — New Jedi Order Duelist only — 1 slot] +2 ATK. [Passive] Self-Constructed: built by the equipped unit's own hand, as Luke once taught his students — in a Saber Battle, the equipped Duelist's first strike each game cannot be reduced or ignored by enemy abilities.",
            source:"The New Jedi Order / Jedi Academy era. The lightsabers built by Luke's students at the Praxeum, each one constructed by hand as part of a Jedi's training — a tradition Luke revived from the old Order.",
            lore:"Every Jedi at the old Temple built their own blade; Luke made sure his students did too. A new generation, a new Order, but the old lesson held: the weapon you build yourself, you understand completely."
        },
        {
            id:"njo27", set:"new-jedi-order", name:"Millennium Falcon (Veteran Freighter)", faction:"rebel", type:"Vehicle", subtype:"Vehicle",
            art:"art-rebel-vehicle", icon:"🛸",
            hp:9, atk:5, range:"Ranged", cost:6,
            keywords:["Flying","Legendary"],
            effect:"[Passive] Decades of Modifications: +1 HP for every friendly Legendary Hero unit on the field (the ship has carried legends for 25 years). [Passive] She'll Hold Together: the first time each game this vehicle would be destroyed, instead it survives at 2 HP (she's done it before). [Eject 2]",
            source:"The New Jedi Order: Vector Prime (R.A. Salvatore, 1999). The Millennium Falcon, present at Sernpidal and still flying a quarter-century after A New Hope — carrying the next generation of heroes as it once carried the first.",
            lore:"Bolted-together, over-modified, and a quarter-century past its warranty — and somehow, impossibly, still the fastest hunk of junk in the galaxy. It had carried legends before. It would again."
        },
        {
            id:"njo28", set:"new-jedi-order", name:"Twin Suns Squadron", faction:"rebel", type:"Vehicle", subtype:"Vehicle",
            art:"art-rebel-vehicle", icon:"☀️",
            hp:6, atk:5, range:"Ranged", cost:5,
            keywords:["Flying"],
            effect:"[Passive] Named for a Memory: a New Republic starfighter squadron, its name a quiet tribute to Tatooine. [Passive] While piloted by a unit with FS 1+, +1 ATK against Yuuzhan Vong Vehicles (Jedi pilots learn the coralskippers' patterns fastest). [Eject 1]",
            source:"The New Jedi Order era (1999-2000). Twin Suns Squadron, a New Republic starfighter unit that fought in the early battles of the Yuuzhan Vong War, its name evoking Luke Skywalker's homeworld of Tatooine.",
            lore:"Someone in the New Republic Defense Force had a sense of history — naming a fighter squadron for the twin suns of a desert world where, a long time ago, a farm boy first looked up and dreamed of something more."
        },
        
        // ═══════════════════════════════════════════
        // BOOSTER #011 — CHILDREN OF KAMINO (May 2002)
        // The Clone Wars begin. Two new republic HQs,
        // Jedi Duelists (Mace, Yoda, Obi-Wan), the full
        // CIS war council, Phase I Clones and battle
        // droids, plus Jango's boy Boba watching it all.
        // New mechanic: Clone Synergy — bonuses scale
        // with the number of Clone Troopers on the field.
        // 20 cards + 2 HQ
        // ═══════════════════════════════════════════

        // ── HQ CARDS (2) ──────────────────────────
        {
            id:"ac_hq1", set:"attack-clones", name:"Kamino Cloning Facility", faction:"republic", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🧬",
            dur:26, cost:0,
            factionBonus:"All Republic Clone Trooper units enter play with +1 HP.",
            passive:"Endless Production: at the start of your turn, if you control 2 or more Clone Trooper units, gain +1 Force. [Clone Synergy] Each Clone Trooper you field makes the next one cost 1 less Force (max 2 discount — the production line accelerates).",
            active:"Cost 3 — Accelerated Cloning: deploy one Clone Trooper unit from your deck directly onto the Front Line (summoning sickness applies). If you already control 3 or more Clone Troopers, it enters without summoning sickness.",
            source:"Star Wars: Episode II — Attack of the Clones (2002). The Kamino Cloning Facility on the ocean world of Kamino, where the Kaminoans had been secretly growing an army of millions for a Jedi Master who died before he could use them.",
            lore:"A planet of eternal rain and perfect soldiers. The Kaminoans didn't ask why — they asked only for the template and the schedule. The galaxy would spend the next three years learning what that meant."
        },
        {
            id:"ac_hq2", set:"attack-clones", name:"Petranaki Arena, Geonosis", faction:"separatist", type:"HQ", subtype:"HQ",
            art:"art-hq", icon:"🦂",
            dur:24, cost:0,
            factionBonus:"All Separatist Droid units gain +1 ATK.",
            passive:"The Arena Turns: at the start of your turn, if you have a Creature or Droid unit on the field, deal 1 damage to a random enemy Front Line unit (the beasts and droids close in). [Droid Surge] When you deploy a Droid unit, gain 1 Force.",
            active:"Cost 4 — Release the Beasts: deploy one Nexu, Acklay, or Reek unit from your deck for free (searches; if none found, gain 3 Force instead). Once per game.",
            source:"Star Wars: Episode II — Attack of the Clones (2002). The Petranaki Arena on Geonosis, where the Separatists staged public executions — and where three prisoners with a chain, a lightsaber, and a green blade refused to die quietly.",
            lore:"Count Dooku watched from the balcony. Three prisoners. Three monsters. Thousands of cheering Geonosians. It should have been over in minutes. Then the Jedi ignited their blades."
        },

        // ── REPUBLIC — HERO DUELISTS ───────────────
        {
            id:"ac1", set:"attack-clones", name:"Obi-Wan Kenobi (The Investigator)", faction:"republic", type:"Unit", subtype:"Hero",
            art:"art-republic", icon:"🔍",
            hp:13, atk:4, fs:3, range:"Melee", slots:2, cost:7,
            keywords:["Legendary","Duelist","Is Pilot"],
            effect:"[Saber Battle] As a Duelist, may only be attacked by other Duelists. [Passive] Mind Like Water: FS 3 — immune to Mind Trick and all Influence effects (he sees through it). [On Deploy] Intel: look at your opponent's hand and all face-down cards on their field. [Active — Cost 2] Aggressive Negotiations: deal 3 damage to a target unit — if the target is a Villain or has FS 2+, deal 4 instead (a Jedi's non-diplomatic option). [Triggered] If Anakin Skywalker is on your field, Obi-Wan gains +1 ATK and may draw 1 card at the start of each turn (partners in the field).",
            source:"Star Wars: Episode II — Attack of the Clones (2002). Obi-Wan Kenobi (Ewan McGregor), now a Jedi Knight investigating the assassination of Senator Amidala — tracing the plot from Coruscant to Kamino to Geonosis.",
            lore:"He followed a dart to a dead planet and found a living army. He followed the army to Geonosis and found a war. Obi-Wan Kenobi had a talent for arriving at the worst possible moment and making the best of it."
        },
        {
            id:"ac2", set:"attack-clones", name:"Mace Windu", faction:"republic", type:"Unit", subtype:"Hero",
            art:"art-republic", icon:"🟣",
            hp:14, atk:7, fs:3, range:"Melee", slots:2, cost:9,
            keywords:["Legendary","Duelist"],
            effect:"[Saber Battle] As a Duelist, may only be attacked by other Duelists. [Passive] Form VII — Vaapad: Mace channels his own darkness outward — in Saber Battle, each point of damage dealt to Mace is reflected back as 1 damage to his attacker (he feeds on their aggression). [Passive] Purple Blade: Mace's saber attacks bypass Protect and cannot be redirected or negated. [Active — Cost 3] Council's Verdict: destroy a non-Legendary enemy Villain unit outright, no damage roll — once per game (the strike on Coruscant). [Passive] Droid Bane: against Droid units, Mace deals +2 ATK (the arena was full of them).",
            source:"Star Wars: Episode II — Attack of the Clones (2002). Mace Windu (Samuel L. Jackson), Senior Jedi Master and Council member, leading two hundred Jedi into the Geonosis arena in the most desperate rescue operation the Order had mounted in a thousand years.",
            lore:"Two hundred Jedi marched into that arena. When it was over, fewer than thirty walked out. Mace Windu was one of them — the purple blade still lit, the battle only just beginning."
        },
        {
            id:"ac3", set:"attack-clones", name:"Yoda (Battle of Geonosis)", faction:"republic", type:"Unit", subtype:"Hero",
            art:"art-republic", icon:"🧙",
            hp:11, atk:8, fs:3, range:"Melee", slots:2, cost:10,
            keywords:["Legendary","Duelist"],
            effect:"[Saber Battle] As a Duelist, may only be attacked by other Duelists. [Passive] The Oldest Jedi: FS 3, immune to all Force Powers and Influence below FS 3. [Passive] Ataru Form: Yoda may reposition freely before and after each attack — he cannot be cornered (acrobatic beyond his size). [Triggered] When Yoda enters play, rescue: up to 2 friendly units with 1 HP are restored to 3 HP (he arrives in time). [Active — Cost 3] Size Matters Not: deal 6 damage to a target Legendary unit — this cannot be negated, reduced, or redirected. Once per game. [Passive] Grand Master's Presence: while Yoda is on your field, all friendly Duelist units gain +1 FS (max 3).",
            source:"Star Wars: Episode II — Attack of the Clones (2002). Yoda (Frank Oz), arriving at the last possible moment to save Obi-Wan and Anakin — and then squaring off against Count Dooku in the duel no one ever expected to see.",
            lore:"For nine hundred years he had sat in council chambers and taught. Then the doors opened, and they finally understood why Yoda was the one they all deferred to."
        },
        {
            id:"ac4", set:"attack-clones", name:"Luminara Unduli", faction:"republic", type:"Unit", subtype:"Elite",
            art:"art-republic", icon:"🌑",
            hp:12, atk:4, fs:2, range:"Melee", slots:2, cost:6,
            keywords:["Duelist"],
            effect:"[Saber Battle] As a Duelist, may only be attacked by other Duelists. [Passive] Mirialan Discipline: Luminara cannot be Stunned, Suppressed, or Corrupted — she is unshakeable. [Passive] Mirror of Form IV — Ataru: when Luminara is in a Saber Battle, reduce incoming damage by 2 (fluid, defensive mastery). [Active — Cost 2] Joint Strike: if Barriss Offee is also on your field, both may attack the same target simultaneously — combine their ATK for one devastating hit.",
            source:"Star Wars: Episode II — Attack of the Clones (2002). Luminara Unduli, Jedi Master and one of the two hundred who answered Mace Windu's call to Geonosis.",
            lore:"She fought in the arena with the same composure she brought to the Temple — each movement precise, nothing wasted. Calm in the centre of everything falling apart."
        },

        // ── REPUBLIC — INFANTRY ────────────────────
        {
            id:"ac5", set:"attack-clones", name:"Clone Trooper (Phase I)", faction:"republic", type:"Unit", subtype:"Infantry",
            art:"art-republic", icon:"⚔️",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:[],
            effect:"[Clone Synergy] This unit gains +1 ATK for each other Clone Trooper unit on your field (max +3 — formation discipline). [Passive] Bred for War: immune to Stun and Suppress (conditioning runs deep). [On Deploy] If the Kamino Cloning Facility HQ is active, this unit enters play with +1 HP.",
            source:"Star Wars: Episode II — Attack of the Clones (2002). The Phase I Clone Troopers, grown on Kamino from Jango Fett's genome — identical, disciplined, and utterly loyal to the Republic. For now.",
            lore:"Each one was Jango. None of them were. They had his face, his reflexes, his posture — and they followed orders with a precision no conscript army could match. The Kaminoans were very proud of their work."
        },
        {
            id:"ac6", set:"attack-clones", name:"Clone Commander", faction:"republic", type:"Unit", subtype:"Elite",
            art:"art-republic", icon:"🎖️",
            hp:4, atk:3, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:[],
            effect:"[Passive] Unit Cohesion: all friendly Clone Trooper units within 2 slots gain +1 ATK (command presence). [Active — Cost 2] Advance Formation: move all friendly Clone Troopers to the Front Line — they may each attack once immediately on arrival (a rapid-assault order). [Passive] Enhanced Armour: this unit reduces all incoming damage by 1 (Phase I command-grade kit).",
            source:"Star Wars: Episode II — Attack of the Clones (2002). The Clone Commanders — accelerated-growth senior Clones trained for independent command, the template for every commander who would lead men across the Clone Wars.",
            lore:"Their accelerated aging meant they had lived more years than their bodies showed. A Clone Commander at ten was battle-hardened by twenty. The Kaminoans considered this efficient."
        },

        // ── BOUNTY HUNTER ─────────────────────────
        {
            id:"ac7", set:"attack-clones", name:"Zam Wesell", faction:"bounty-hunter", type:"Unit", subtype:"Elite",
            art:"art-bounty-hunter", icon:"🦎",
            hp:4, atk:3, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:["Is Pilot"],
            effect:"[Passive] Clawdite Shapeshifter: Zam may disguise herself as any Infantry unit on either player's field — while disguised, she cannot be targeted by Force Powers and enemy units must attack other units before her (they don't know what they're looking for). [Active — Cost 1] Reveal: remove the disguise and immediately deal 2 damage to an enemy unit (the ambush sprung). [Passive] Hired Blade: when Jango Fett is on your field, Zam gains +1 ATK and +1 HP (she takes the riskier jobs for him). [On Destroy] When Zam is destroyed, she cannot be interrogated — place her in the discard pile face-down (Jango makes sure).",
            source:"Star Wars: Episode II — Attack of the Clones teaser trailer (November 2001). Zam Wesell, the Clawdite shape-shifting bounty hunter hired to assassinate Senator Amidala — and silenced by Jango before she could talk.",
            lore:"She had taken a hundred faces in her career. The last one she wore was her own — staring up at a rooftop, a dart already in her neck, her employer's face the last thing she saw."
        },
        {
            id:"ac8", set:"attack-clones", name:"Boba Fett (Child)", faction:"bounty-hunter", type:"Unit", subtype:"Infantry",
            art:"art-bounty-hunter", icon:"👦",
            hp:2, atk:1, fs:0, range:"Ranged", slots:1, cost:2,
            keywords:[],
            effect:"[Passive] Unaltered Copy: while Jango Fett is on your field, Boba cannot be targeted by attacks or Force Powers (his father shields him). [Triggered] When Jango Fett is destroyed, Boba permanently gains +2 ATK and +2 HP and the keyword Legendary — his father's death is the first lesson (grief hardens him). [Passive] Something to Prove: this unit's attacks deal +1 damage to the unit that last destroyed a friendly unit this turn (he remembers).",
            source:"Star Wars: Episode II — Attack of the Clones teaser trailer (November 2001). Young Boba Fett (Daniel Logan), the sole unaltered clone Jango asked for as payment — a boy watching his father die on the Geonosis arena floor.",
            lore:"He picked up the helmet from the sand. That was all. One moment, and it set the shape of everything that came after."
        },

        // ── SEPARATIST — VILLAINS & ELITE ─────────
        {
            id:"ac9", set:"attack-clones", name:"Count Dooku (Separatist Leader)", faction:"separatist", type:"Unit", subtype:"Villain",
            art:"art-separatist", icon:"🌀",
            hp:14, atk:6, fs:3, range:"Melee", slots:2, cost:9,
            keywords:["Legendary","Duelist"],
            effect:"[Saber Battle] As a Duelist, may only be attacked by other Duelists. [Passive] Makashi Master: in Saber Battle, Dooku deals +2 damage and reduces his opponent's ATK by 2 for the duel's duration (the curved blade finds every gap). [Passive] Twice the Pride: Dooku cannot be targeted by Republic Force Powers — the Jedi cannot touch him through their own channels. [Active — Cost 2] Force Lightning (Sustained): deal 3 damage to a target unit and Stun them for 1 turn; if the target has FS 1 or lower, deal 4 damage instead. [Active — Cost 3] Separatist Rally: all friendly Separatist units gain +1 ATK until your next turn, and you gain 3 Force (he addresses the council).",
            source:"Star Wars: Episode II — Attack of the Clones (2002). Count Dooku / Darth Tyranus (Christopher Lee), the political architect of the Separatist movement and apprentice of Darth Sidious — dueling Yoda on Geonosis in the film's closing act.",
            lore:"He had been one of the greatest Jedi of his generation. Leaving the Order was not madness — it was the conclusion of a very long argument. The Sith found him ready."
        },
        {
            id:"ac10", set:"attack-clones", name:"Nute Gunray", faction:"separatist", type:"Unit", subtype:"Elite",
            art:"art-separatist", icon:"💼",
            hp:3, atk:1, fs:0, range:"Melee", slots:2, cost:3,
            keywords:[],
            effect:"[Passive] Trade Federation Backing: at the start of your turn, if Nute Gunray is on your field, gain +2 Force (the credits keep flowing). [Passive] Political Maneuvering: enemy Force Powers that target your HQ cost 2 more Force (he negotiated Dooku's protection). [Active — Cost 2] Call the Droid Army: deploy two Battle Droid or Super Battle Droid units from your hand for free. [Weakness] Coward: if Nute is the only unit on your field, he must retreat — move him to your rear slot and he cannot attack that turn.",
            source:"Star Wars: Episode II — Attack of the Clones (2002). Nute Gunray (Silas Carson), the Neimoidian Viceroy of the Trade Federation, now a Separatist Council member still demanding Padmé Amidala's death as his price for joining.",
            lore:"He had been afraid of Darth Maul and afraid of Darth Sidious and afraid of Padmé Amidala. He joined the Separatists because Dooku offered him protection. He never did get Amidala."
        },
        {
            id:"ac11", set:"attack-clones", name:"Super Battle Droid", faction:"separatist", type:"Unit", subtype:"Infantry",
            art:"art-separatist", icon:"🤖",
            hp:5, atk:3, fs:0, range:"Ranged", slots:1, cost:4,
            keywords:["Droid"],
            effect:"[Passive] Wrist Blasters: this unit attacks twice per turn against Infantry targets — it fires both arms simultaneously. [Passive] Reinforced Hull: reduce all incoming damage by 1 (armoured chassis). [Passive] Droid Network: if a friendly Trade Federation Control Ship HQ is active, this unit gains +1 ATK. [Immune] Cannot be targeted by Influence or Mind Trick effects (no mind to trick).",
            source:"Star Wars: Episode II — Attack of the Clones (2002). The B2 Super Battle Droids, the Trade Federation's answer to the B1's fragility — heavier, tougher, and equipped with built-in wrist blasters that needed no external weapon.",
            lore:"The B1 was cheap and disposable. The B2 was the acknowledgement that some battles require something that can take a hit. They were still droids. They still went down. It just took more effort."
        },
        {
            id:"ac12", set:"attack-clones", name:"Geonosian Warrior", faction:"separatist", type:"Unit", subtype:"Infantry",
            art:"art-separatist", icon:"🦟",
            hp:3, atk:2, fs:0, range:"Ranged", slots:1, cost:3,
            keywords:[],
            effect:"[Passive] Sonic Blaster: this unit's attacks deal Sonic damage — targets cannot Intercept or use Reactive abilities until your next turn (the sound disrupts their reactions). [Passive] Wings: this unit may reposition once per turn in addition to attacking, and cannot be intercepted by ground units. [Swarm] When 3 or more Geonosian Warriors are on your Front Line, each gains +1 ATK (the hive acts as one).",
            source:"Star Wars: Episode II — Attack of the Clones (2002). The Geonosian Warriors, the insectoid soldiers of Geonosis who provided the arena, the factories, and the Death Star plans — fervent Separatist allies fighting in their own hive.",
            lore:"Their world was one enormous factory, and they were its workers and soldiers both — winged, armed, and utterly devoted to Poggle's alliance with Dooku. They died in the arena in thousands."
        },

        // ── VEHICLES ──────────────────────────────
        {
            id:"ac13", set:"attack-clones", name:"Republic Gunship (LAAT/i)", faction:"republic", type:"Vehicle", subtype:"Vehicle",
            art:"art-republic", icon:"🚁",
            hp:8, atk:4, fs:0, range:"Ranged", slots:3, cost:6,
            keywords:["Flying","Transport"],
            effect:"[Transport] Can carry up to 2 Infantry or Elite units — transported units are protected until the Gunship is destroyed; on destruction, they deploy to any open slot at 1 HP. [Passive] Close Air Support: at the start of combat, deal 2 damage to a random enemy Front Line unit before attacks resolve (strafing run). [Passive] Troop Insertion: when deployed with clone troopers already on your field, this vehicle costs 1 less Force per Clone Trooper (max 3 discount). [Active — Cost 2] Rocket Barrage: deal 3 damage to all units in one enemy slot.",
            source:"Star Wars: Episode II — Attack of the Clones (2002). The LAAT/i Low Altitude Assault Transport — the iconic Republic gunship that arrived over the Geonosis arena carrying clone troopers and Jedi reinforcements.",
            lore:"The sound of LAAT engines was the sound of rescue — or so it seemed that day. Years later, on the same planet, identical ships would deliver something else entirely."
        },
        {
            id:"ac14", set:"attack-clones", name:"Slave I (Kamino)", faction:"bounty-hunter", type:"Vehicle", subtype:"Vehicle",
            art:"art-bounty-hunter", icon:"🛸",
            hp:7, atk:5, fs:0, range:"Ranged", slots:2, cost:7,
            keywords:["Flying","Is Pilot"],
            effect:"[Requires Pilot] Must be piloted by Jango Fett or Boba Fett — gains +2 ATK when either pilots it. [Passive] Seismic Charge Bay: once per turn, Slave I may drop a Seismic Charge — deal 2 damage to all enemy units (not HQ); this ignores Protect (the shockwave has no regard for shields). [Passive] Pursuit Drive: this vehicle may reposition after attacking and cannot be intercepted by ships with lower ATK (outmanoeuvres them). [Active — Cost 3] Ion Pulse: Stun an enemy vehicle for 2 turns (the ion cannons disable their systems).",
            source:"Star Wars: Episode II — Attack of the Clones (2002). Slave I, Jango Fett's heavily modified Firespray attack ship, pursued Obi-Wan through an asteroid field above Geonosis in one of the film's standout chase sequences.",
            lore:"It was a prison transport once. Jango stripped it, armed it, and made it something the galaxy learned to fear. When he died, his son kept the ship. Some things are too valuable to let go."
        },
        {
            id:"ac15", set:"attack-clones", name:"Hailfire Droid", faction:"separatist", type:"Vehicle", subtype:"Vehicle",
            art:"art-separatist", icon:"🔴",
            hp:7, atk:5, fs:0, range:"Ranged", slots:2, cost:6,
            keywords:["Droid","Rolling"],
            effect:"[Passive] Missile Hailstorm: when this vehicle attacks, it may split its ATK between up to 3 different targets (the ring launchers fire in all directions). [Passive] Relentless Advance: at the start of your turn, this vehicle deals 1 damage to the enemy HQ regardless of blockers (the missiles outrange the front line). [Passive] Droid Chassis: immune to Stun and Mind Trick. [Weakness] Gyro-Dependent: if this vehicle takes 4 or more damage in a single hit, it is Stunned for 1 turn (the gyroscopic rings lose balance).",
            source:"Star Wars: Episode II — Attack of the Clones (2002). The IG-227 Hailfire-class droid tank, one of the most recognisable CIS ground vehicles from the Battle of Geonosis — a gyroscopic rolling platform bristling with homing missiles.",
            lore:"An entire artillery battery on two rings. It didn't need to aim carefully. It just needed to be pointed at something."
        },

        // ── LOCATIONS ─────────────────────────────
        {
            id:"ac16", set:"attack-clones", name:"Coruscant Rooftops", faction:"republic", type:"Location", subtype:"Location",
            art:"art-location", icon:"🌃",
            hp:10, cost:2,
            effect:"[Passive] Urban Chase: while this Location is active, all Flying units on both sides gain +1 ATK (the high-altitude pursuit is reckless and fast). [Passive] Crowded Airspace: non-Flying units cannot reposition more than 1 slot per turn (the traffic is impenetrable). [Active — Cost 2] Speeder Pursuit: a friendly unit may immediately move to any slot and make one free attack — it cannot be intercepted this turn (a reckless dive through traffic).",
            source:"Star Wars: Episode II — Attack of the Clones (2002). The Coruscant skylanes, where Obi-Wan dropped from a skyscraper onto a fleeing assassin's droid-speeder in the film's cold-open chase.",
            lore:"A world with no surface and no speed limits. Obi-Wan called it 'aggressive negotiations.' Anakin called it fun."
        },
        {
            id:"ac17", set:"attack-clones", name:"Kamino Landing Platform", faction:"republic", type:"Location", subtype:"Location",
            art:"art-location", icon:"🌧️",
            hp:12, cost:3,
            effect:"[Passive] Clone Production: at the start of each of your turns, if this Location is active, you may pay 2 Force to place a Clone Trooper token (hp:3, atk:2, Ranged, no keywords) into any open slot. [Passive] Ocean Storm: all ground units on both sides have their movement limited to 1 slot per turn (visibility near zero, the rain batters everything). [Active — Cost 3] Rain-Soaked Duel: a friendly Duelist unit gains +1 ATK and Protect until end of combat — deployed on a rain-lashed platform with nothing to lose.",
            source:"Star Wars: Episode II — Attack of the Clones (2002). The landing platforms of Tipoca City, Kamino — where Obi-Wan confronted Jango Fett in the rain and the Fetts escaped aboard Slave I.",
            lore:"The rain never stopped on Kamino. Jango was already moving when Obi-Wan landed — he had been waiting for exactly this conversation, and he had no intention of finishing it."
        },

        // ── FORCE POWERS ──────────────────────────
        {
            id:"ac18", set:"attack-clones", name:"Forbidden Attachment", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"💛",
            fs:1, cost:2,
            timing:"Passive", targeting:"Channel",
            keywords:["One-Use"],
            effect:"Attach to two friendly units of different subtypes (e.g. Hero and Infantry). While both are on the field, each gains +1 ATK and +1 HP. If one is destroyed, the surviving unit immediately gains +3 ATK and Legendary until end of your next turn — grief becomes power. (Designed for Anakin and Padmé, but applies to any pair.)",
            source:"Star Wars: Episode II — Attack of the Clones (2002). The forbidden attachment between Anakin Skywalker and Padmé Amidala — the one thing Jedi are trained to release, and the one thing Anakin never could.",
            lore:"The Jedi Code said to let go. Anakin heard it. Understood it. And chose differently. Everything that came after began here, in a field on Naboo, in a moment that should have been nothing."
        },
        {
            id:"ac19", set:"attack-clones", name:"I Don't Think So", faction:"force", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"💥",
            fs:0, cost:3,
            timing:"Reactive", targeting:"Single",
            keywords:[],
            effect:"Play when an enemy unit declares an attack. That attack is negated entirely — the attacker takes 1 damage and loses its next attack this turn (caught off-guard). If the target of the negated attack was Mace Windu, deal 3 damage to the attacker instead and Stun them for 1 turn (nobody attacks Mace Windu from behind).",
            source:"Star Wars: Episode II — Attack of the Clones (2002). The arena battle — Jedi turning in the last second, reacting faster than the droids can track, the entire Geonosian crowd suddenly silent.",
            lore:"Two hundred Jedi, surrounded, outnumbered, and told to surrender. They ignited their lightsabers instead. The CIS had run the numbers. They had not accounted for the part where the Jedi simply refused."
        },
        {
            id:"ac20", set:"attack-clones", name:"Seismic Charge", faction:"bounty-hunter", type:"Equipment", subtype:"Equipment",
            art:"art-equipment", icon:"💣",
            cost:3,
            keywords:["One-Use"],
            effect:"[Equip to any Vehicle] When activated, deal 3 damage to all units on the field — ally and enemy alike (the shockwave ignores sides). The activating vehicle is immune to this damage. [Passive — while equipped] Deterrent: enemy units cannot voluntarily move adjacent to the equipped vehicle. [One-Use] Discarded after activation.",
            source:"Star Wars: Episode II — Attack of the Clones (2002). The seismic charges deployed by Slave I during the asteroid field chase — the only weapon in the saga accompanied by absolute silence before the devastation hit.",
            lore:"There was silence. Then light. Then the shockwave. The sound design team called it the best sound effect they ever made. Obi-Wan called it a close thing."
        },

        // ═══ DECK-EXCLUSIVE CARDS — REBELLION OF HOPE ═══
        {
            id:"d1", set:"deck-exclusive", deckExclusive:"rebellion-of-hope",
            name:"Spark of Rebellion", faction:"rebel", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"🔥",
            fs:1, cost:2,
            timing:"Prep", targeting:"Channel",
            keywords:["One-Use"],
            effect:"All friendly Rebel units gain +1 ATK and +1 HP until end of your next turn. For each Hero unit you control, draw 1 card (max 3).",
            source:"Original card — exclusive to the 'Rebellion of Hope' preconstructed deck.",
            lore:"Hope is not a strategy. But in the hands of those with nothing left to lose, it has toppled empires."
        },
        {
            id:"d2", set:"deck-exclusive", deckExclusive:"rebellion-of-hope",
            name:"Red Squadron Veteran", faction:"rebel", type:"Unit", subtype:"Elite",
            art:"art-rebel-unit", icon:"✈️",
            hp:5, atk:4, fs:1, range:"Ranged", slots:2, cost:6,
            keywords:["Is Pilot"],
            effect:"[Passive] When piloting an X-Wing, this unit gains +2 ATK and cannot be Stunned. [On Deploy] If you have 2 or more Rebel Pilots on the field, draw 1 card. [Passive] Lead Element: all friendly X-Wing vehicles cost 1 less Force to deploy.",
            source:"Original card — exclusive to the 'Rebellion of Hope' preconstructed deck.",
            lore:"They came from dust-farming worlds and freighter runs. By the time they sat in a Red Squadron X-Wing, they had survived everything the Empire had thrown at them."
        },
        {
            id:"d3", set:"deck-exclusive", deckExclusive:"rebellion-of-hope",
            name:"Yavin Briefing Room", faction:"rebel", type:"Location", subtype:"Location",
            art:"art-location", icon:"🗺️",
            hp:10, cost:2,
            effect:"[Passive] Battle Plan: at the start of your turn, if this Location is active and you have a Hero unit on the field, draw 1 card. [Active — Cost 2] Final Briefing: look at the top 5 cards of your deck; keep up to 2 and return the rest in any order. [Passive] The Force Is With Us: all friendly units gain +1 ATK the turn they deploy.",
            source:"Original card — exclusive to the 'Rebellion of Hope' preconstructed deck.",
            lore:"'The Empire doesn't consider a small one-man fighter to be any threat.' The pilots in that room trusted him. Most of them died proving he was right."
        },

        // ═══ DECK-EXCLUSIVE CARDS — IMPERIAL AMBUSH ═══
        {
            id:"d4", set:"deck-exclusive", deckExclusive:"imperial-ambush",
            name:"Ambush Protocol", faction:"empire", type:"Force Power", subtype:"Force Power",
            art:"art-force", icon:"⚡",
            fs:0, cost:2,
            timing:"Reactive", targeting:"Single",
            keywords:["One-Use"],
            effect:"Play when an enemy unit is deployed. Deal 2 damage to that unit before it can act. If the unit has 3 or fewer HP after this damage, Stun it for 1 turn. Draw 1 card.",
            source:"Original card — exclusive to the 'Imperial Ambush' preconstructed deck.",
            lore:"The Empire didn't announce itself. It positioned its forces, waited, and struck the moment the target appeared."
        },
        {
            id:"d5", set:"deck-exclusive", deckExclusive:"imperial-ambush",
            name:"Death Squad Commander", faction:"empire", type:"Unit", subtype:"Elite",
            art:"art-empire-unit", icon:"🎖️",
            hp:5, atk:3, fs:0, range:"Ranged", slots:2, cost:5,
            keywords:[],
            effect:"[Passive] Iron Discipline: all friendly Stormtrooper Squad units within 2 slots gain +1 ATK. [Active — Cost 2] Execute Order: target a friendly Infantry unit — it may immediately attack regardless of turn order. [Passive] Death Star Clearance: this unit cannot be targeted by Influence effects.",
            source:"Original card — exclusive to the 'Imperial Ambush' preconstructed deck.",
            lore:"They didn't ask questions. They issued orders and expected them carried out to the letter — because the alternative was a demonstration of the station's capabilities."
        },
        {
            id:"d6", set:"deck-exclusive", deckExclusive:"imperial-ambush",
            name:"Imperial Blockade", faction:"empire", type:"Location", subtype:"Location",
            art:"art-location", icon:"🛸",
            hp:14, cost:3,
            effect:"[Passive] Locked Down: enemy units cost 1 more Force to deploy. [Passive] Scanner Sweep: at the start of your turn, look at the top card of your opponent's deck. [Active — Cost 3] Full Blockade: until your next turn, the enemy cannot deploy any new units. Once per game.",
            source:"Original card — exclusive to the 'Imperial Ambush' preconstructed deck.",
            lore:"A wall of Star Destroyers from horizon to horizon — nothing gets in, nothing gets out."
        },

        // ═══ DECK-EXCLUSIVE CARDS — RISE OF THE REBELLION ═══
        {
            id:"x1", set:"deck-exclusive", deckExclusive:"rise-of-the-rebellion",
            name:"Luke Skywalker (Evolution)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"⚔️",
            hp:6, atk:4, fs:2, range:"Melee", slots:2, cost:7,
            keywords:["Legendary","Evolution","Is Pilot"],
            evolution:[
                { stage:"I", name:"The Farm Boy", hp:4, atk:2, fs:0,
                  effect:"Reckless: costs 5. [On Deploy] Look at the top 2 cards of your deck. [Evolve Condition] When Luke destroys his first enemy unit, advance to Stage II." },
                { stage:"II", name:"The Rebel Hero", hp:6, atk:4, fs:2,
                  effect:"[Passive] Once per turn, after destroying a unit, may attack again. [Evolve Condition] When Luke is the last friendly unit standing, or when Obi-Wan is destroyed, advance to Stage III." },
                { stage:"III", name:"The Last Jedi", hp:8, atk:6, fs:3,
                  effect:"[Passive] FS 3, immune to Force Powers below FS 2. [Active — Cost 2] The Force: deal 4 damage to any target. Cannot be negated. [Passive] I Am a Jedi: Influence effects targeting Luke are reflected back at their source." }
            ],
            effect:"Evolution card — see stages above. Luke grows from farmboy to the last Jedi across the saga.",
            source:"Original card — exclusive to the 'Rise of the Rebellion' preconstructed deck.",
            lore:"He looked up at the twin suns of Tatooine and wanted more. He got it."
        },
        {
            id:"x2", set:"deck-exclusive", deckExclusive:"rise-of-the-rebellion",
            name:"Anakin Skywalker (Force Ghost)", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"✨",
            hp:2, atk:0, fs:3, range:"Melee", slots:2, cost:4,
            keywords:["Legendary"],
            effect:"[Passive] Force Ghost: cannot be attacked, damaged, or targeted by any effect. [Passive] Guiding Voice: at the start of each of your turns, choose one friendly unit — it gains +1 ATK until end of turn. [Triggered] If Luke Skywalker would be destroyed, Anakin intervenes — Luke survives at 1 HP instead. Once per game.",
            source:"Original card — exclusive to the 'Rise of the Rebellion' preconstructed deck.",
            lore:"He came back at the end. Not as a conqueror, not as a general — as a father."
        },
        {
            id:"x3", set:"deck-exclusive", deckExclusive:"rise-of-the-rebellion",
            name:"Han Solo & Chewbacca", faction:"rebel", type:"Unit", subtype:"Hero",
            art:"art-rebel-hero", icon:"👋",
            hp:10, atk:6, fs:0, range:"Ranged", slots:2, cost:9,
            keywords:["Legendary","Is Pilot"],
            effect:"[Passive] Best Co-Pilot: counts as both Han Solo and Chewbacca for synergy purposes. [Passive] Han Shoots First: if targeted by an Attack-timing Force Power, deal 3 damage to the source first. [Passive] Wookiee Protection: survives at 2 HP when first reduced to 0. Once per game. [Active — Cost 2] Punch It: attack twice this turn and cannot be Intercepted.",
            source:"Original card — exclusive to the 'Rise of the Rebellion' preconstructed deck.",
            lore:"They flew together for decades, bickered for decades, and saved each other so many times that neither kept count."
        },

        // ═══ DECK-EXCLUSIVE CARDS — FALL OF THE EMPIRE ═══
        {
            id:"x4", set:"deck-exclusive", deckExclusive:"fall-of-the-empire",
            name:"Darth Vader (Evolution)", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"💀",
            hp:8, atk:6, fs:3, range:"Melee", slots:2, cost:9,
            keywords:["Legendary","Evolution","Redeemable"],
            evolution:[
                { stage:"I", name:"The Pursuit", hp:8, atk:6, fs:3,
                  effect:"Full Vader power. [Evolve Condition] If Luke Skywalker survives an attack from Vader, advance to Stage II." },
                { stage:"II", name:"The Father", hp:7, atk:5, fs:3,
                  effect:"[Passive] Cannot attack Luke unless Luke attacks first. [Passive] Conflicted: once per turn, may deal 0 damage to a target instead of destroying it. [Evolve Condition] If Luke surrenders rather than fights, or Vader's HP drops to 2 or below, advance to Stage III." },
                { stage:"III", name:"Anakin Redeemed", hp:2, atk:0, fs:3,
                  effect:"[Triggered] Deal 10 damage to the opponent's HQ directly (Anakin throws Palpatine into the shaft). [On Destroy] Place in Force Pool as Anakin Force Ghost." }
            ],
            effect:"Evolution card — see stages above. Vader's arc ends in redemption.",
            source:"Original card — exclusive to the 'Fall of the Empire' preconstructed deck.",
            lore:"His son dismantled it piece by piece with nothing but refusal to give up on him."
        },
        {
            id:"x5", set:"deck-exclusive", deckExclusive:"fall-of-the-empire",
            name:"Emperor Palpatine (Unleashed)", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"🧹",
            hp:9, atk:5, fs:3, range:"Melee", slots:2, cost:11,
            keywords:["Legendary"],
            effect:"[Passive] FS 3, immune to all Force Powers below FS 3 and all Influence effects. [Passive] Everything Has Gone According to Plan: gain +3 Force at start of your turn instead of +1. [Active — Cost 3] Force Lightning (Unlimited): deal 5 damage to all enemy units. Cannot be negated. [Active — Cost 4] The Emperor's Trap: opponent discards 3 cards and loses their next Force gain. Once per game.",
            source:"Original card — exclusive to the 'Fall of the Empire' preconstructed deck.",
            lore:"'Good. I can feel your anger.' He had planned it for years. He hadn't accounted for the man in the suit being still a father."
        },
        {
            id:"x6", set:"deck-exclusive", deckExclusive:"fall-of-the-empire",
            name:"Dark Luke", faction:"empire", type:"Unit", subtype:"Villain",
            art:"art-empire-unit", icon:"⚔️",
            hp:8, atk:7, fs:3, range:"Melee", slots:2, cost:10,
            keywords:["Legendary"],
            effect:"[Passive] FS 3, immune to Rebel Force Powers. [Passive] Fallen Hero: all friendly Empire units gain +1 ATK. [Active — Cost 3] The Emperor's Instrument: deal 5 damage to a target; 6 if that unit is a Hero. [Counter] If opponent plays 'There Is Good in Him' targeting Dark Luke, he is removed from your field and may be replayed by the opponent as Luke Skywalker at 4 HP.",
            source:"Original card — exclusive to the 'Fall of the Empire' preconstructed deck.",
            lore:"The vision in the cave. The possibility Vader had dangled in every confrontation. The Emperor had planned for exactly this. What he hadn't planned was that Luke would choose otherwise."
        }
    ];

    const DECKS = {
        "rebellion-of-hope": {
            name: "Rebellion of Hope",
            release: "1977",
            faction: "rebel",
            hqId: "hq1",
            sub: "An aggressive Rebel Alliance starter deck built around named heroes, Red Squadron pilots, and the spark of defiance.",
            cards: {
                "r1":1, "r2":1, "r3":1, "r5":1, "r6":1,
                "d2":2, "r8":1, "r16":2,
                "r12":2, "r13":2, "r14":2, "r15":2,
                "r23":1, "r24":1, "d3":1,
                "r30":3, "r31":2, "r32":1,
                "r35":2, "r36":1, "r38":1, "r39":1,
                "d1":2, "f1":1, "f3":1, "f4":2, "f8":2
            }
        },
        "imperial-ambush": {
            name: "Imperial Ambush",
            release: "1977",
            faction: "empire",
            hqId: "hq3",
            sub: "A controlling Galactic Empire starter deck designed to strike first and choke the board.",
            cards: {
                "e1":1, "e2":1, "d5":2, "e3":2, "e8":2, "e4":2,
                "e5":3, "e6":3, "e7":2, "e9":2,
                "e13":1, "e12":1, "d6":1,
                "e15":3, "e16":1, "e17":1, "e18":1,
                "e19":2, "e20":2, "e21":1,
                "d4":2, "f2":1, "f5":1, "f6":1, "f8":1
            }
        },
        "empire-strikes-back": {
            name: "The Empire Strikes Back",
            release: "Dec 1979 (Promo)",
            faction: "empire",
            hqId: "hq3",
            sub: "A promotional starter deck released to herald the coming sequel. Built around Imperial overwhelming force — Vader, AT-AT walkers, probe droids and bounty hunters.",
            promoCards: ["esb1","esb3","esb6"],
            cards: {
                "esb2":1, "esb4":3, "esb5":1,
                "e1":1, "e2":1, "p1":1, "d5":2, "e3":2, "p3":1,
                "e5":2, "e6":2, "e7":2, "e10":2, "p6":2,
                "e12":1, "e13":1, "e14":1,
                "e15":3, "e16":1, "e17":1,
                "e19":2, "e20":2, "e21":1,
                "f5":1, "f2":1, "d4":2
            }
        },
        "rise-of-the-rebellion": {
            name: "Rise of the Rebellion",
            release: "1983 (Saga)",
            faction: "rebel",
            hqId: "hq1",
            sub: "A saga-spanning Rebel deck tracing the heroes journey from Tatooine to Endor. Includes 3 exclusive cards: an evolving Luke, Anakin's Force Ghost, and Han & Chewie.",
            cards: {
                "x1":1, "x2":1, "x3":1,
                "r2":1, "r4":1, "ft2":1, "ft3":1, "r6":1, "r7":1,
                "r8":1, "mw14":1, "r16":1, "mw37":1,
                "r12":2, "r13":2, "rj6":1, "rj7":2, "r15":2,
                "r23":1, "ft11":1, "rj13":1,
                "r30":2, "mw24":1, "r32":1, "rj11":1,
                "r39":1, "ft17":1, "r36":1,
                "f1":1, "ft_f1":1, "rj47":1, "rj46":1, "rj15":1, "f4":1, "f8":1
            }
        },
        "fall-of-the-empire": {
            name: "Fall of the Empire",
            release: "1983 (Saga)",
            faction: "empire",
            hqId: "rj_hq1",
            sub: "A dark-side deck charting the Empire's iron grip and its hubris at Endor. Includes 3 exclusive cards: an evolving Vader, an unleashed Emperor, and Dark Luke.",
            cards: {
                "x4":1, "x5":1, "x6":1,
                "e2":1, "rj18":2, "rj19":1, "ft22":1, "mw43":1,
                "e5":3, "e6":2, "rj24":2, "rj26":2, "rj25":1, "ft28":1,
                "rj21":1, "e13":1, "mw49":1,
                "e15":3, "rj22":1, "e16":1, "rj30":1, "rj28":1,
                "e19":2, "e21":1, "e20":1,
                "f5":1, "rj27":1, "rj29":1, "mw61":1, "f2":1, "f6":1
            }
        }
    };
