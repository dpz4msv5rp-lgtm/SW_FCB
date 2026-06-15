/* ═══════════════════════════════════════════════════════════════════════
   FORCE BATTLES — PLAY ENGINE
   A playable engine for the two starter decks (Rebellion of Hope / Imperial
   Ambush) against an AI opponent.

   Models the rulebook deeply: 4-phase turns, Force economy, three zones
   (Front Line / Support / HQ), combat with Melee/Ranged/Flying targeting,
   Vehicle Hunter, status effects (Stun/Suppress/Corrupt/Disarm/Immobilize/
   Expose), equipment & vehicle mounting, HQ faction bonuses / passives /
   actives, and a curated set of structured effect hooks for every one of the
   53 cards in these two decks. Card text that is purely flavourful or too
   situational to automate still plays at its base stats and is surfaced in
   the log and card tooltip.
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
    'use strict';

    // Guard: requires CARDS + DECKS from cards.js
    if (typeof CARDS === 'undefined' || typeof DECKS === 'undefined') return;

    const CARD_BY_ID = {};
    CARDS.forEach(c => CARD_BY_ID[c.id] = c);

    // ════════════════════════════════ UTIL ════════════════════════════════
    let _uid = 1;
    const uid = () => 'u' + (_uid++);
    function shuffle(a) {
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }
    const FRONT_SLOTS = 4, SUPPORT_SLOTS = 3;

    // ═══════════════════════════ EFFECT REGISTRIES ════════════════════════
    // Equipment: flat stat mods + flags. req = FS/pilot requirement.
    const EQUIP = {
        r36: { hp: 2, firstHitReduce: 1, label: 'Rebel Flak Jacket' },
        e20: { hp: 2, immuneStun: true, immuneExpose: true, label: 'Stormtrooper Armor' },
        r35: { atk: 2, extraAttack: true, label: 'DL-44 Heavy Blaster' },
        e19: { atk: 2, setRange: 'Ranged', label: 'E-11 Blaster Rifle' },
        r38: { active: 'torpedo', reqPilot: true, label: 'Proton Torpedo Pack' },
        r39: { atk: 3, reqFs: 1, immuneDisarm: true, label: 'Lightsaber (Blue)' },
        e21: { atk: 3, reqFs: 2, label: 'Lightsaber (Red)' }
    };

    // Activated unit abilities — clickable during your Action phase. Using one
    // consumes that unit's action for the turn (like attacking). target: null |
    // 'friendly' | 'enemy' | 'friendlyInfantry' | 'enemyLoc'.
    const ACTIVES = {
        r2: {
            name: 'Rally', cost: 2, target: null, desc: 'All Rebel units +1 HP until your next turn.',
            run(pl, u) { allFront(pl).forEach(x => { if (cf(x.card).includes('rebel')) x.tempBuffs.push({ hp: 1, until: G.turn + 1 }); }); logMsg(`${who(pl)}: Leia rallies the Rebels (+1 HP).`, side(pl)); }
        },
        r3: {
            name: "Scoundrel's Luck", cost: 2, target: null, desc: 'Negate the next instance of damage to Han this turn.',
            run(pl, u) { u.flags.protect = true; logMsg(`${who(pl)}: Han braces — his next hit is negated.`, side(pl)); }
        },
        r6: {
            name: 'Interface', cost: 1, target: null, desc: 'Search your deck for an Equipment card and add it to your hand.',
            deckPick: { prompt: 'R2-D2 · Interface — choose an Equipment card to add to your hand', filter: c => c.type === 'Equipment', log: 'R2-D2 retrieves', ai: cands => cands[0] }
        },
        r15: {
            name: 'Field Triage', cost: 1, target: 'friendly', desc: 'Restore 2 HP to a friendly unit.',
            run(pl, u, t) { const amt = Math.min(2, t.dmg); t.dmg -= amt; logMsg(`${who(pl)}: Alliance Medic restores ${amt} HP to ${t.card.name}.`, side(pl)); }
        },
        d5: {
            name: 'Execute Order', cost: 2, target: 'friendlyInfantry', desc: 'A friendly Infantry unit may attack immediately.',
            run(pl, u, t) { t.attacked = false; t.justDeployed = false; delete t.statuses.stun; logMsg(`${who(pl)}: Execute Order — ${t.card.name} may strike at once.`, side(pl)); }
        },
        e1: {
            name: 'Force Choke', cost: 2, target: 'enemy', desc: 'Deal 3 damage to a unit; it cannot attack next turn.',
            run(pl, u, t) { damageUnit(t, 3, u, {}); applyStatus(t, 'stun', 1); logMsg(`${who(pl)}: Vader chokes ${t.card.name} (3 damage).`, side(pl)); checkDeaths(u); }
        },
        e2: {
            name: 'Terminate', cost: 3, target: 'enemyLoc', desc: 'Destroy an enemy Location immediately.',
            run(pl, u) { const o = G.players[pl.isAI ? HUMAN : AI]; const idx = o.support.findIndex(Boolean); if (idx >= 0) { const l = o.support[idx]; logMsg(`${who(pl)}: Tarkin destroys ${l.card.name}.`, side(pl)); o.discard.push(l.card); o.support[idx] = null; } }
        }
    };

    // ══════════════════════════════ GAME STATE ════════════════════════════
    let G = null; // the live game
    const HUMAN = 0, AI = 1;

    function buildDeck(deckId) {
        const def = DECKS[deckId];
        const deck = [];
        Object.entries(def.cards).forEach(([id, qty]) => {
            for (let i = 0; i < qty; i++) {
                if (CARD_BY_ID[id]) deck.push(CARD_BY_ID[id]);
            }
        });
        return { def, deck: shuffle(deck.slice()), hqId: def.hqId };
    }

    function newPlayer(deckId, name, isAI) {
        const b = buildDeck(deckId);
        const hq = CARD_BY_ID[b.hqId];
        return {
            name, isAI, deckId,
            faction: b.def.faction,
            hq, hqDmg: 0,
            deck: b.deck,
            hand: [],
            front: new Array(FRONT_SLOTS).fill(null),
            support: new Array(SUPPORT_SLOTS).fill(null),
            discard: [],
            forcePool: [],            // reusable force powers spent
            force: 0, forceMax: 4,
            turnsTaken: 0,
            flags: {}                 // per-game flags (fortifyUsed, etc.)
        };
    }

    function startGame(humanDeckId, aiDeckId) {
        _uid = 1;
        const p0 = newPlayer(humanDeckId, 'You', false);
        const p1 = newPlayer(aiDeckId, 'Imperial AI', true);
        G = {
            players: [p0, p1],
            current: HUMAN,
            turn: 1,
            phase: 'deploy',
            firstTurn: true,
            log: [],
            over: false, winner: null,
            sel: null,                 // UI selection state
            pendingTarget: null        // {kind, card/unit, validate, resolve}
        };
        // Opening: both draw 5
        for (let i = 0; i < 5; i++) { draw(p0, true); draw(p1, true); }
        logMsg(`A duel begins: <b>${DECKS[humanDeckId].name}</b> vs <b>${DECKS[aiDeckId].name}</b>.`, 'sys');
        beginTurn(true);
        renderAll();
    }

    // ════════════════════════════════ LOG ═════════════════════════════════
    function logMsg(html, cls) {
        G.log.push({ html, cls: cls || '', turn: G.turn });
        if (G.log.length > 200) G.log.shift();
    }

    // ════════════════════════════ HQ / FACTION ════════════════════════════
    function hqBonusFor(pl, card) {
        // Returns {atk,hp} bonus from this player's HQ faction bonus.
        const out = { atk: 0, hp: 0 };
        if (!card) return out;
        const fac = pl.faction;
        const cf = Array.isArray(card.faction) ? card.faction : [card.faction];
        if (pl.hq.id === 'hq1' && cf.includes('rebel')) out.hp += 1;       // Massassi
        if (pl.hq.id === 'hq3' && cf.includes('empire')) out.atk += 1;     // Death Star
        return out;
    }

    // ═════════════════════ EFFECTIVE STAT COMPUTATION ═════════════════════
    // A board unit instance:
    // { uid, card, side, slot, dmg, statuses:{stun:turns,...}, equips:[cards],
    //   vehicle:card|null, tempBuffs:[{atk,hp,fs,until}], flags:{}, justDeployed }
    function makeUnit(card, side, slot) {
        return {
            uid: uid(), card, side, slot, dmg: 0,
            statuses: {}, equips: [], vehicle: null,
            tempBuffs: [], flags: {}, justDeployed: true,
            attacked: false, channelled: false, moved: false,
            firstHitTakenThisTurn: false
        };
    }

    function baseStat(u, key) {
        // Vehicle replaces hp/atk/range
        if (u.vehicle && (key === 'hp' || key === 'atk' || key === 'range')) {
            return u.vehicle[key];
        }
        return u.card[key];
    }

    function hasKeyword(card, kw) {
        return (card.keywords || []).includes(kw);
    }
    function unitFlying(u) {
        if (u.vehicle) return hasKeyword(u.vehicle, 'Flying');
        return hasKeyword(u.card, 'Flying');
    }
    function isDroid(u) { return hasKeyword(u.card, 'Droid'); }
    function isDuelist(u) { return hasKeyword(u.card, 'Duelist') || (u.vehicle && hasKeyword(u.vehicle, 'Duelist')); }
    function isVehicleUnit(u) { return !!u.vehicle; }

    function allFront(pl) { return pl.front.filter(Boolean); }
    function frontCount(pl) { return allFront(pl).length; }

    // Effective stats, layering base + equipment + auras + temp buffs + status
    function eff(u) {
        const pl = G.players[u.side];
        let atk = baseStat(u, 'atk') || 0;
        let maxHp = baseStat(u, 'hp') || 0;
        let fs = (u.card.fs !== undefined ? u.card.fs : 0);
        let range = baseStat(u, 'range') || 'Melee';
        let flying = unitFlying(u);

        // HQ faction bonus (applies to the unit's own card faction)
        const hb = hqBonusFor(pl, u.card);
        atk += hb.atk; maxHp += hb.hp;

        // Equipment flat mods
        u.equips.forEach(eq => {
            const e = EQUIP[eq.id]; if (!e) return;
            if (e.atk) atk += e.atk;
            if (e.hp) maxHp += e.hp;
            if (e.setRange) range = e.setRange;
        });

        // Pilot/vehicle synergy bonuses (structured)
        if (u.vehicle) {
            fs = (u.card.fs || 0); // pilot FS retained
            const vid = u.vehicle.id, pid = u.card.id;
            if (vid === 'r30' && fs >= 1) atk += 1;                  // X-Wing: FS1+ pilot +1 ATK
            if (pid === 'r16') { atk += 1; maxHp += 1; }              // Rebel Pilot mounting
            if (pid === 'd2' && vid === 'r30') atk += 2;             // Red Squadron on X-Wing
            if (pid === 'r8' && flying) atk += 2;                    // Wedge flying
            if (pid === 'e4' && flying) atk += 1;                    // TIE Ace flying
            if (vid === 'e16' && pid === 'e1') atk += 2;             // TIE Advanced + Vader
            if (vid === 'r32' && pid === 'r3') atk += 2;             // Falcon + Han
        }

        // Aura passives from other cards on the same side / field
        applyAuras(u, (mod) => { atk += (mod.atk || 0); maxHp += (mod.hp || 0); });

        // Temp buffs (force powers etc.)
        u.tempBuffs.forEach(b => { atk += (b.atk || 0); maxHp += (b.hp || 0); fs += (b.fs || 0); });

        // Status effects
        if (u.statuses.disarm && !equipImmuneDisarm(u) && !hasText(u, 'cannot be Disarmed'))
            atk = 0;
        if (u.statuses.corrupt) fs = 0;

        if (atk < 0) atk = 0;
        if (maxHp < 1) maxHp = 1;
        return { atk, maxHp, hp: maxHp - u.dmg, fs, range, flying };
    }
    function equipImmuneDisarm(u) {
        return u.equips.some(eq => EQUIP[eq.id] && EQUIP[eq.id].immuneDisarm);
    }
    function hasText(u, t) { return (u.card.effect || '').includes(t); }

    // Aura contributions — structured passive buffs cards grant.
    function applyAuras(u, add) {
        const pl = G.players[u.side];
        const cf = Array.isArray(u.card.faction) ? u.card.faction : [u.card.faction];
        const mates = allFront(pl);

        // Leia (r2): rebel units within 1 slot gain +1 ATK
        const leia = mates.find(m => m.card.id === 'r2');
        if (leia && leia !== u && cf.includes('rebel') && Math.abs(leia.slot - u.slot) <= 1) add({ atk: 1 });
        // Tarkin (e2): empire units +1 ATK
        if (cf.includes('empire') && mates.some(m => m.card.id === 'e2' && m !== u)) add({ atk: 1 });
        // Imperial Officer (e6): empire Infantry +1 ATK
        if (cf.includes('empire') && u.card.subtype === 'Infantry' &&
            mates.some(m => m.card.id === 'e6' && m !== u)) add({ atk: 1 });
        // Rebel Trooper (r12): 3+ rebel troopers -> each +1 ATK
        if (u.card.id === 'r12' && mates.filter(m => m.card.id === 'r12').length >= 3) add({ atk: 1 });
        // Stormtrooper Squad (e5): 3+ stormtroopers -> each +1 HP
        if (u.card.id === 'e5' && mates.filter(m => m.card.id === 'e5').length >= 3) add({ hp: 1 });
        // Death Squad Commander (d5): friendly Stormtrooper Squad within 2 slots +1 ATK
        if (u.card.id === 'e5' && mates.some(m => m.card.id === 'd5' && Math.abs(m.slot - u.slot) <= 2)) add({ atk: 1 });
        // Death Star Trooper (e8): +1/+1 if an Empire Location is in support
        if (u.card.id === 'e8' && pl.support.some(l => l && (Array.isArray(l.card.faction) ? l.card.faction : [l.card.faction]).includes('empire'))) add({ atk: 1, hp: 1 });
    }

    // ════════════════════════════ DRAW / DECK ═════════════════════════════
    function draw(pl, silent) {
        if (pl.deck.length === 0) return null;
        const card = pl.deck.shift();
        pl.hand.push(card);
        if (!silent) logMsg(`${who(pl)} draws a card.`, side(pl));
        return card;
    }
    const FACTION_NAMES = {
        rebel: 'Rebel Alliance', empire: 'Galactic Empire', republic: 'Galactic Republic',
        separatist: 'Separatist Alliance', 'bounty-hunter': 'Bounty Hunters',
        'new-jedi-order': 'New Jedi Order', force: 'the Jedi'
    };
    function factionName(pl) { return FACTION_NAMES[pl.faction] || (pl.isAI ? 'AI' : 'You'); }
    function who(pl) { return factionName(pl); }
    function side(pl) { return pl.isAI ? 'ai' : 'you'; }
    function cf(card) { return Array.isArray(card.faction) ? card.faction : [card.faction]; }

    // ═══════════════════════════ TURN STRUCTURE ═══════════════════════════
    function beginTurn(isOpening) {
        const pl = cur();
        pl.turnsTaken++;
        // Force: start 5, +1 per turn
        pl.forceMax = 4 + pl.turnsTaken;
        pl.force = pl.forceMax;
        // Reset per-turn HQ/ability flags (fortify persists through opponent's turn,
        // cleared at the start of the owner's next turn)
        pl.flags.fortify = false;
        pl.flags.dsForceThisTurn = false;
        pl.flags.taggeUsed = false;
        // Clear per-turn unit flags & expire temp buffs / statuses for this player's units
        forEachUnit(pl, u => {
            u.attacked = false; u.channelled = false; u.moved = false;
            u.justDeployed = false; u.firstHitTakenThisTurn = false;
            u.flags.lukeAgain = false; u.flags.protect = false;
            // expire statuses (each lasts until owner's next turn)
            decayStatuses(u);
            // expire temp buffs whose timer elapsed
            u.tempBuffs = u.tempBuffs.filter(b => (b.until === undefined || b.until >= G.turn));
        });

        // Draw phase: draw 2 cards (opening hand of 5 was already dealt)
        draw(pl); draw(pl);

        // Start-of-turn passives
        startOfTurnPassives(pl);

        logMsg(`— ${who(pl)}'s turn ${pl.turnsTaken} — (Force ${pl.force})`, side(pl) + ' turnbanner');
        G.phase = 'deploy';
    }

    function decayStatuses(u) {
        for (const k of Object.keys(u.statuses)) {
            u.statuses[k]--;
            if (u.statuses[k] <= 0) delete u.statuses[k];
        }
    }

    function startOfTurnPassives(pl) {
        // HQ + location start-of-turn effects
        // Massassi (hq1): if <=3 front units, draw +1
        if (pl.hq.id === 'hq1' && frontCount(pl) <= 3) { draw(pl); logMsg(`${who(pl)}'s Massassi Temple grants an extra card.`, side(pl)); }
        // Yavin 4 Jungle Base (r23): +1 Force
        if (pl.support.some(l => l && l.card.id === 'r23')) { pl.force += 1; logMsg(`Yavin 4 Jungle Base: +1 Force.`, side(pl)); }
        // Yavin Briefing Room (d3): if a Hero on field, draw 1
        if (pl.support.some(l => l && l.card.id === 'd3') && allFront(pl).some(u => u.card.subtype === 'Hero')) { draw(pl); logMsg(`Yavin Briefing Room: draw a card.`, side(pl)); }
        // Imperial Detention Block (e12): suppress one enemy unit
        if (pl.support.some(l => l && l.card.id === 'e12')) suppressBestEnemy(pl, 'Detention Block AA-23');
        // Devastator passive (e18): suppress one enemy unit
        if (allFront(pl).some(u => u.vehicle && u.vehicle.id === 'e18')) suppressBestEnemy(pl, 'Devastator');
    }
    function suppressBestEnemy(pl, src) {
        const opp = G.players[pl.isAI ? HUMAN : AI];
        const targets = allFront(opp).filter(u => (u.card.fs || 0) > 0 || u.tempBuffs.length);
        const t = targets[0] || allFront(opp)[0];
        if (t) { applyStatus(t, 'suppress', 1); logMsg(`${src} Suppresses ${t.card.name}.`, side(pl)); }
    }

    function applyStatus(u, st, turns) {
        if (st === 'stun' && (immuneStun(u))) return;
        if (st === 'suppress' && hasText(u, 'cannot be Disarmed or Suppressed')) return;
        u.statuses[st] = Math.max(u.statuses[st] || 0, turns + 1); // +1 so it survives this decay cycle
    }
    function immuneStun(u) {
        return u.equips.some(eq => EQUIP[eq.id] && EQUIP[eq.id].immuneStun) ||
            hasText(u, 'immune to Stun') || hasText(u, 'cannot be Stunned');
    }

    function endTurn() {
        if (G.over) return;
        const pl = cur();
        // End phase: discard down to 7
        while (pl.hand.length > 7) { pl.discard.push(pl.hand.pop()); }
        // Switch
        G.current = pl.isAI ? HUMAN : AI;
        G.turn++;
        // Safety / stalemate guard: if a game runs extremely long (or decks are
        // exhausted with no resolution), settle by remaining HQ Durability.
        if (G.turn > 100 && !G.over) {
            const rem = G.players.map(p => p.hq.dur - p.hqDmg);
            G.over = true;
            G.winner = rem[HUMAN] === rem[AI] ? null : (rem[HUMAN] > rem[AI] ? HUMAN : AI);
            endGame();
            renderAll();
            return;
        }
        if (G.firstTurn && !pl.isAI) {} // opening player's first turn done
        G.firstTurn = false;
        beginTurn(false);
        renderAll();
        if (cur().isAI) setTimeout(aiTurn, 650);
    }

    function cur() { return G.players[G.current]; }
    function opp() { return G.players[G.current === HUMAN ? AI : HUMAN]; }

    function forEachUnit(pl, fn) { allFront(pl).forEach(fn); }

    // ════════════════════════════ DEPLOYMENT ══════════════════════════════
    function deployCost(pl, card) {
        let c = card.cost;
        // Rebel Hangar Bay (r24): rebel vehicles cost 1 less
        if (card.type === 'Vehicle' && (Array.isArray(card.faction) ? card.faction : [card.faction]).includes('rebel') &&
            pl.support.some(l => l && l.card.id === 'r24')) c -= 1;
        // Star Destroyer Hangar (e13): TIE Fighter/Interceptor cost 1 less
        if (pl.support.some(l => l && l.card.id === 'e13') && /TIE Fighter|TIE Interceptor/.test(card.name)) c -= 1;
        // Red Squadron (d2): X-Wings cost 1 less
        if (card.name === 'X-Wing Starfighter' && allFront(pl).some(u => u.card.id === 'd2')) c -= 1;
        // TIE Fighter Bound discount already baked? card.cost is 4; effect says costs 1 less -> apply
        if (card.id === 'e15') c -= 1;
        // Imperial Blockade (d6): enemy units cost 1 MORE (applied to opponent when THEY deploy)
        const enemy = G.players[pl.isAI ? HUMAN : AI];
        if (card.type === 'Unit' && enemy.support.some(l => l && l.card.id === 'd6')) c += 1;
        return Math.max(0, c);
    }

    function canDeploy(pl, card) {
        const cost = deployCost(pl, card);
        if (cost > pl.force) return false;
        if (card.type === 'Unit') return pl.front.includes(null);
        if (card.type === 'Location') return pl.support.includes(null);
        if (card.type === 'Vehicle') return validPilots(pl, card).length > 0;
        if (card.type === 'Equipment') return validEquipTargets(pl, card).length > 0;
        if (card.type === 'Force Power') return canPlayForcePower(pl, card).ok;
        return false;
    }

    function validPilots(pl, vehCard) {
        return allFront(pl).filter(u => !u.vehicle && hasKeyword(u.card, 'Is Pilot') && pilotAllowed(vehCard, u));
    }
    function pilotAllowed(vehCard, u) {
        if (vehCard.id === 'e16') return u.card.id === 'e1';                  // TIE Advanced: Vader only
        if (vehCard.id === 'r32') return u.card.id === 'r3' || u.card.id === 'r5'; // Falcon: Han/Chewie
        if (vehCard.id === 'e18') return u.card.id === 'e1' || u.card.id === 'e6'; // Devastator: Vader/Officer
        return true;
    }
    function validEquipTargets(pl, eqCard) {
        const e = EQUIP[eqCard.id] || {};
        return allFront(pl).filter(u => {
            const freeSlots = (u.card.slots || (u.vehicle ? 0 : 1)) - u.equips.length;
            if (u.vehicle) return false;          // vehicles occupy both slots
            if (freeSlots <= 0) return false;
            if (e.reqPilot && !hasKeyword(u.card, 'Is Pilot')) return false;
            if (e.reqFs && (eff(u).fs < e.reqFs)) return false;
            return true;
        });
    }

    function firstOpen(arr) { return arr.indexOf(null); }

    function deployUnit(pl, card, slotIdx) {
        const idx = slotIdx !== undefined && pl.front[slotIdx] === null ? slotIdx : firstOpen(pl.front);
        if (idx < 0) return null;
        const u = makeUnit(card, pl.isAI ? AI : HUMAN, idx);
        pl.front[idx] = u;
        removeFromHand(pl, card);
        onDeploy(pl, u);
        return u;
    }
    function deployLocation(pl, card) {
        const idx = firstOpen(pl.support);
        if (idx < 0) return null;
        pl.support[idx] = { card, dmg: 0, slot: idx };
        removeFromHand(pl, card);
        return pl.support[idx];
    }
    function removeFromHand(pl, card) {
        const i = pl.hand.indexOf(card);
        if (i >= 0) pl.hand.splice(i, 1);
    }

    // Move a chosen card from deck to hand, then reshuffle the deck (a search
    // reveals the chosen card but should not reveal the remaining deck order).
    function takeFromDeck(pl, card) {
        const i = pl.deck.indexOf(card);
        if (i < 0) return false;
        pl.deck.splice(i, 1);
        pl.hand.push(card);
        shuffle(pl.deck);
        return true;
    }

    // Any effect that has the player SELECT a card from their deck routes here.
    // The human gets a pop-up of all eligible cards to choose from; the AI just
    // takes the best/first match so its turn keeps flowing.
    function selectFromDeck(pl, prompt, filterFn, onPick, aiPickFn) {
        const candidates = pl.deck.filter(filterFn);
        if (!candidates.length) { logMsg(`${who(pl)} searches the deck but finds no match.`, side(pl)); return; }
        if (pl.isAI) { onPick((aiPickFn ? aiPickFn(candidates) : candidates[0])); return; }
        G.deckPick = {
            prompt, candidates,
            resolve: (card) => { G.deckPick = null; onPick(card); renderAll(); },
            cancel: null
        };
        G.unitMenu = null; G.sel = null;
        renderAll();
    }

    function payAndDeploy(pl, card, opts) {
        opts = opts || {};
        const cost = deployCost(pl, card);
        pl.force -= cost;
        if (card.type === 'Unit') {
            const u = deployUnit(pl, card, opts.slot);
            logMsg(`${who(pl)} deploys <b>${card.name}</b> (${cost} F).`, side(pl));
            return u;
        }
        if (card.type === 'Location') {
            deployLocation(pl, card);
            logMsg(`${who(pl)} builds <b>${card.name}</b> (${cost} F).`, side(pl));
            return;
        }
        if (card.type === 'Vehicle') {
            const pilot = opts.target;
            pilot.vehicle = card;
            removeFromHand(pl, card);
            logMsg(`${who(pl)} mounts <b>${card.name}</b> onto ${pilot.card.name} (${cost} F).`, side(pl));
            onVehicleDeploy(pl, pilot, card);
            return;
        }
        if (card.type === 'Equipment') {
            const tgt = opts.target;
            tgt.equips.push(card);
            removeFromHand(pl, card);
            logMsg(`${who(pl)} equips <b>${card.name}</b> on ${tgt.card.name} (${cost} F).`, side(pl));
            return;
        }
        if (card.type === 'Force Power') {
            resolveForcePower(pl, card, opts);
            return;
        }
    }

    // On-deploy structured hooks
    function onDeploy(pl, u) {
        const opp = G.players[pl.isAI ? HUMAN : AI];
        switch (u.card.id) {
            case 'e6': pl.force += 1; logMsg(`Imperial Officer: +1 Force.`, side(pl)); break;
            case 'r14': case 'e9': logMsg(`${who(pl)} scouts the opponent's hand.`, side(pl)); break;
            case 'd2':
                if (allFront(pl).filter(x => hasKeyword(x.card, 'Is Pilot') && x.card.subtype === 'Infantry').length >= 2) { draw(pl); logMsg(`Red Squadron Veteran: draw a card.`, side(pl)); }
                break;
            case 'r13': { // Stun an enemy or hit a location
                const t = bestEnemyToStun(opp);
                if (t) { applyStatus(t, 'stun', 1); logMsg(`Rebel Commando Stuns ${t.card.name}.`, side(pl)); }
                break;
            }
            case 'e5': // Fire Discipline optional (cost 1) — auto if force available & enemy present
                if (pl.force >= 1) {
                    const t = bestEnemyToStun(opp);
                    if (t) { pl.force -= 1; applyStatus(t, 'stun', 1); logMsg(`Stormtrooper Squad: Fire Discipline Stuns ${t.card.name} (1 F).`, side(pl)); }
                }
                break;
            case 'e17': { // deploy an empire infantry from hand free
                const inf = pl.hand.find(c => c.type === 'Unit' && c.subtype === 'Infantry' && (Array.isArray(c.faction) ? c.faction : [c.faction]).includes('empire'));
                if (inf && pl.front.includes(null)) { deployUnit(pl, inf, undefined); logMsg(`Imperial Troop Carrier delivers ${inf.name} free.`, side(pl)); }
                break;
            }
        }
    }
    function onVehicleDeploy(pl, pilot, veh) {
        if (veh.id === 'e18') { draw(pl); pl.force += 2; logMsg(`Devastator established: draw 1, +2 Force.`, side(pl)); }
    }
    function bestEnemyToStun(opp) {
        const list = allFront(opp).filter(u => !u.statuses.stun);
        list.sort((a, b) => eff(b).atk - eff(a).atk);
        return list[0] || null;
    }

    // ═══════════════════════════ FORCE POWERS ═════════════════════════════
    function channellers(pl, reqFs) {
        return allFront(pl).filter(u => !u.channelled && !u.statuses.suppress &&
            !isDroid(u) && eff(u).fs >= reqFs);
    }
    function canPlayForcePower(pl, card) {
        const req = card.fs || 0;
        const ch = channellers(pl, req);
        // Luke beginner's luck: can channel one FS2 power once/game
        if (ch.length === 0 && req === 2) {
            const luke = allFront(pl).find(u => u.card.id === 'r1' && !u.flags.beginnersLuck && !u.channelled && !u.statuses.suppress);
            if (luke) return { ok: true, channel: luke, luke: true };
        }
        if (ch.length === 0) return { ok: false };
        return { ok: true, channel: ch[0] };
    }

    function forcePowerNeedsTarget(card) {
        return ['f3', 'f4', 'f5', 'f2', 'd4', 'f1'].includes(card.id) ? targetKindFor(card) : null;
    }
    function targetKindFor(card) {
        if (card.id === 'f4' || card.id === 'f1') return 'friendly';
        if (card.id === 'f3' || card.id === 'f5' || card.id === 'f2' || card.id === 'd4') return 'enemy';
        return null;
    }

    function resolveForcePower(pl, card, opts) {
        const opp = G.players[pl.isAI ? HUMAN : AI];
        const ch = opts.channel || canPlayForcePower(pl, card).channel;
        if (ch) {
            ch.channelled = true;
            if (opts.luke && ch.card.id === 'r1') ch.flags.beginnersLuck = true;
        }
        const tgt = opts.target;
        const until = G.turn + 1;
        switch (card.id) {
            case 'd1': { // Spark of Rebellion
                allFront(pl).forEach(u => { if ((Array.isArray(u.card.faction) ? u.card.faction : [u.card.faction]).includes('rebel')) u.tempBuffs.push({ atk: 1, hp: 1, until }); });
                const heroes = allFront(pl).filter(u => u.card.subtype === 'Hero').length;
                for (let i = 0; i < Math.min(3, heroes); i++) draw(pl);
                logMsg(`Spark of Rebellion: Rebels +1/+1, drew ${Math.min(3, heroes)}.`, side(pl)); break;
            }
            case 'f3': // Force Push
                if (tgt) { damageUnit(tgt, 2, ch, { src: 'Force Push' }); applyStatus(tgt, 'immobilize', 1); logMsg(`Force Push: 2 dmg + Immobilize ${tgt.card.name}.`, side(pl)); }
                break;
            case 'f4': // Force Heal
                if (tgt) { const amt = eff(ch).fs >= 3 ? tgt.dmg : Math.min(4, tgt.dmg); tgt.dmg -= amt; logMsg(`Force Heal restores ${amt} HP to ${tgt.card.name}.`, side(pl)); }
                pl.forcePool.push(card); break; // reusable
            case 'f8': draw(pl); logMsg(`Disrupt: drew a card.`, side(pl)); break;
            case 'd4': if (tgt) { damageUnit(tgt, 2, ch, { src: 'Ambush' }); if (eff(tgt).hp <= 3) applyStatus(tgt, 'stun', 1); draw(pl); } break;
            case 'f1': if (tgt) { tgt.tempBuffs.push({ atk: 3, hp: 2, until }); if (tgt.card.id === 'r1') { draw(pl); draw(pl); } logMsg(`Use the Force: ${tgt.card.name} +3 ATK/+2 HP.`, side(pl)); } break;
            case 'f2': if (tgt) { applyStatus(tgt, 'suppress', 1); applyStatus(tgt, 'disarm', 1); logMsg(`Mind Trick neutralizes ${tgt.card.name}.`, side(pl)); } break;
            case 'f5': if (tgt) { damageUnit(tgt, 4, ch, { src: 'Force Lightning' }); if (eff(tgt).fs <= 2) applyStatus(tgt, 'corrupt', 2); } break;
            case 'f6': // Battle Meditation
                allFront(pl).forEach(u => u.tempBuffs.push({ atk: 1, hp: 1, until }));
                allFront(opp).forEach(u => applyStatus(u, 'suppress', 1));
                pl.forcePool.push(card);
                logMsg(`Battle Meditation: allies +1/+1, enemies Suppressed.`, side(pl)); break;
        }
        removeFromHand(pl, card);
        if (!hasKeyword(card, 'Reusable')) { if (!pl.forcePool.includes(card)) pl.discard.push(card); }
        checkDeaths();
    }

    // ════════════════════════════════ COMBAT ══════════════════════════════
    // Defensive layers, outermost first: Units (Front Line) → Buildings
    // (Support Line / Locations) → HQ.
    //  • Ground units can only reach the OUTERMOST non-empty layer. So the HQ is
    //    attackable only once every enemy unit AND building is destroyed.
    //  • Flying units skip exactly ONE layer. With units present they bypass the
    //    front line to strike buildings directly; once only buildings remain they
    //    skip through to the HQ. (They never skip two layers, so they cannot hit
    //    the HQ while enemy units still stand.)
    function validAttackTargets(u) {
        const opp = G.players[u.side === HUMAN ? AI : HUMAN];
        const e = eff(u);
        const targets = [];
        const enemyFront = opp.front.map((x, i) => ({ x, i })).filter(o => o.x);
        const buildings = opp.support.map((l, i) => ({ l, i })).filter(o => o.l);
        const unitsPresent = enemyFront.length > 0;
        const buildingsPresent = buildings.length > 0;

        // ── Units (Front Line) ──
        if (unitsPresent) {
            const ignoreAdj = u.equips.some(eq => eq.id === 'e19'); // E-11 ignores adjacency
            if (e.flying || e.range === 'Ranged' || ignoreAdj) {
                enemyFront.forEach(o => targets.push({ kind: 'unit', unit: o.x }));
            } else {
                // Melee: the unit directly opposite, or an adjacent one if that slot is empty
                const opposite = opp.front[u.slot];
                if (opposite) targets.push({ kind: 'unit', unit: opposite });
                else [u.slot - 1, u.slot + 1].forEach(i => { if (opp.front[i]) targets.push({ kind: 'unit', unit: opp.front[i] }); });
            }
        }

        // ── Buildings (Support Line) ──
        // Flying reaches buildings whenever they exist (it skips the unit layer);
        // ground reaches them only once the front line is clear.
        if (buildingsPresent && (e.flying || !unitsPresent)) {
            buildings.forEach(o => targets.push({ kind: 'loc', locIdx: o.i }));
        }

        // ── HQ ──
        // Ground: needs both units AND buildings cleared.
        // Flying: needs units cleared, then skips the building layer to the HQ.
        if (!unitsPresent && (e.flying || !buildingsPresent)) {
            targets.push({ kind: 'hq' });
        }

        return targets;
    }

    function canAttack(u) {
        if (u.attacked || u.channelled || u.justDeployed) return false;
        if (u.statuses.stun) return false;
        if (G.firstTurn) return false;
        if (eff(u).atk <= 0) return false;
        return validAttackTargets(u).length > 0;
    }

    function damageUnit(target, amount, source, opts) {
        opts = opts || {};
        let dmg = amount;
        // Protect (e.g. Han's Scoundrel's Luck) negates the next damage instance
        if (target.flags.protect) { target.flags.protect = false; return 0; }
        // Expose doubles
        if (target.statuses.expose && !(target.equips.some(eq => eq.id === 'e20'))) dmg *= 2;
        // Imperial Navy Trooper (e7): +1 to rebel — handled at attack composition
        // Tagge (e3): once per turn reduce 1 for an empire unit
        const tpl = G.players[target.side];
        if ((Array.isArray(target.card.faction) ? target.card.faction : [target.card.faction]).includes('empire') &&
            allFront(tpl).some(m => m.card.id === 'e3') && !tpl.flags.taggeUsed) {
            dmg = Math.max(0, dmg - 1); tpl.flags.taggeUsed = true;
        }
        // Flak Jacket / e3-style first-hit reduce
        if (!target.firstHitTakenThisTurn) {
            const fj = target.equips.find(eq => EQUIP[eq.id] && EQUIP[eq.id].firstHitReduce);
            if (fj) dmg = Math.max(0, dmg - EQUIP[fj.id].firstHitReduce);
            target.firstHitTakenThisTurn = true;
        }
        target.dmg += dmg;
        return dmg;
    }

    // 1.1 defence rule: an attacked unit DOES NOT strike back — it blocks,
    // reducing the incoming damage by half its ATK (rounded down). If that
    // reduction would be more than the incoming damage, the attack still lands
    // for 1. So damage taken = max(1, incoming − floor(defenderATK / 2)).
    function blockedDamage(incoming, defenderAtk) {
        return Math.max(1, incoming - Math.floor(defenderAtk / 2));
    }

    function attackComposition(attacker, target) {
        let atk = eff(attacker).atk;
        // Vehicle Hunter: doubles vs vehicles
        const vh = (attacker.card.effect || '').includes('Vehicle Hunter') ||
            (attacker.vehicle && (attacker.vehicle.effect || '').includes('Vehicle Hunter'));
        if (vh && target.kind === 'unit' && isVehicleUnit(target.unit)) atk *= 2;
        // Imperial Navy Trooper +1 vs rebel
        if (attacker.card.id === 'e7' && target.kind === 'unit' &&
            (Array.isArray(target.unit.card.faction) ? target.unit.card.faction : [target.unit.card.faction]).includes('rebel')) atk += 1;
        return atk;
    }

    function performAttack(attacker, tsel) {
        const pl = G.players[attacker.side];
        pl.flags.taggeUsed = false; // reset per attack window
        const atk = attackComposition(attacker, tsel);

        if (tsel.kind === 'hq') {
            const opp = G.players[attacker.side === HUMAN ? AI : HUMAN];
            let dmg = atk;
            if (opp.flags.fortify) dmg = 0;
            opp.hqDmg += dmg;
            logMsg(`${attacker.card.name} strikes the enemy HQ for ${dmg}.`, side(pl) + ' atk');
        } else if (tsel.kind === 'loc') {
            const opp = G.players[attacker.side === HUMAN ? AI : HUMAN];
            const loc = opp.support[tsel.locIdx];
            if (loc) { loc.dmg += atk; logMsg(`${attacker.card.name} hits ${loc.card.name} for ${atk}.`, side(pl) + ' atk'); }
        } else {
            const tgt = tsel.unit;
            const saber = isDuelist(attacker) && isDuelist(tgt); // Saber Battle: both Duelists
            // The attacked unit blocks (reduces incoming damage by half its ATK);
            // it does NOT strike back. The attacker takes no damage. Saber Battles
            // work the same way and differ only in targeting/interference.
            const block = Math.floor(eff(tgt).atk / 2);
            const dealt = damageUnit(tgt, blockedDamage(atk, eff(tgt).atk), attacker, {});
            logMsg(`${saber ? '⚔ Saber Battle: ' : ''}${attacker.card.name} strikes ${tgt.card.name} for ${dealt}${block > 0 ? ` (${tgt.card.name} ${saber ? 'parries' : 'blocks'} ${block})` : ''}.`, side(pl) + ' atk');
        }
        attacker.attacked = true;
        // Luke: attack again after a kill (handled in checkDeaths via flag)
        checkDeaths(attacker);
        afterAttack(attacker);
        if (G.over) { renderAll(); return; }
        renderAll();
    }

    function afterAttack(attacker) {
        // DL-44 extra attack handled only for human via prompt; skip auto.
    }

    function checkDeaths(killer) {
        let anyDeath = false;
        G.players.forEach(pl => {
            pl.front.forEach((u, i) => {
                if (u && u.dmg >= eff(u).maxHp) {
                    anyDeath = true;
                    handleUnitDeath(pl, u, i, killer);
                }
            });
            pl.support.forEach((l, i) => {
                if (l && l.dmg >= (l.card.dur || l.card.hp || 1)) {
                    logMsg(`${l.card.name} is destroyed.`, side(pl));
                    pl.discard.push(l.card); pl.support[i] = null;
                }
            });
        });
        // win check
        G.players.forEach((pl, idx) => {
            if (pl.hqDmg >= pl.hq.dur && !G.over) {
                G.over = true; G.winner = idx === HUMAN ? AI : HUMAN;
            }
        });
        if (anyDeath && !G.over) checkDeaths(killer); // cascade
        if (G.over) endGame();
    }

    function handleUnitDeath(pl, u, slot, killer) {
        // Vehicle eject logic
        if (u.vehicle) {
            const ej = ejectValue(u.vehicle, u.card);
            pl.discard.push(u.vehicle);
            if (ej === null) {
                // Bound: pilot dies too
                logMsg(`${u.vehicle.name} is destroyed; ${u.card.name} goes down with it.`, side(pl));
                killUnit(pl, u, slot);
            } else {
                u.vehicle = null; u.dmg = Math.max(0, eff(u).maxHp - ej);
                logMsg(`${u.card.name} ejects, surviving at ${ej} HP.`, side(pl));
            }
            return;
        }
        killUnit(pl, u, slot);
        // Killer rewards
        if (killer) {
            const kpl = G.players[killer.side];
            // Death Star HQ (hq3): empire unit destroys enemy -> +1 Force (once/turn)
            if (kpl.hq.id === 'hq3' && !kpl.flags.dsForceThisTurn &&
                (Array.isArray(killer.card.faction) ? killer.card.faction : [killer.card.faction]).includes('empire')) {
                kpl.force += 1; kpl.flags.dsForceThisTurn = true; logMsg(`Death Star: +1 Force on a kill.`, side(kpl));
            }
            // Vader (e1): on kill, suppress all enemies
            if (killer.card.id === 'e1') {
                allFront(pl).forEach(x => applyStatus(x, 'suppress', 1));
                logMsg(`Vader's kill Suppresses the enemy line.`, side(kpl));
            }
            // Luke (r1): may attack again once per turn after a kill
            if (killer.card.id === 'r1' && !killer.flags.lukeAgain) {
                killer.flags.lukeAgain = true; killer.attacked = false;
                logMsg(`Luke presses the attack!`, side(kpl));
            }
        }
    }
    function killUnit(pl, u, slot) {
        logMsg(`<b>${u.card.name}</b> is destroyed.`, side(pl) + ' death');
        pl.discard.push(u.card);
        u.equips.forEach(eq => pl.discard.push(eq));
        pl.front[slot] = null;
    }
    function ejectValue(veh, pilotCard) {
        const t = veh.effect || '';
        if (hasKeyword(veh, 'Bound')) return null;
        const m = t.match(/Eject (\d+)/);
        if (m) return parseInt(m[1]);
        if (/\[Eject\]/.test(t) || /Eject —|Eject\b/.test(t)) return 1;
        return null;
    }

    // ════════════════════════════ HQ ACTIVES ══════════════════════════════
    function hqActiveInfo(pl) {
        if (pl.hq.id === 'hq1') return { cost: 3, label: 'Seek: add a Rebel Infantry/Elite from deck to hand', can: pl.force >= 3 && pl.deck.some(c => c.type === 'Unit' && ['Infantry', 'Elite'].includes(c.subtype) && (Array.isArray(c.faction) ? c.faction : [c.faction]).includes('rebel')) };
        if (pl.hq.id === 'hq3') {
            const cost = allFront(pl).some(u => u.card.id === 'e2') ? 4 : 6; // Tarkin discount
            return { cost, label: 'Fortify: reduce HQ damage to 0 this turn (once/game)', can: pl.force >= cost && !pl.flags.fortifyUsed };
        }
        return null;
    }
    function useHqActive(pl) {
        const info = hqActiveInfo(pl);
        if (!info || !info.can) return;
        if (pl.hq.id === 'hq1') {
            // Seek — player selects a Rebel Infantry/Elite from the deck (pop-up).
            selectFromDeck(pl,
                'Massassi Temple · Seek — choose a Rebel Infantry or Elite to add to your hand',
                c => c.type === 'Unit' && ['Infantry', 'Elite'].includes(c.subtype) && cf(c).includes('rebel'),
                (card) => { pl.force -= info.cost; takeFromDeck(pl, card); logMsg(`Massassi Temple Seeks <b>${card.name}</b>.`, side(pl)); },
                (cands) => cands.slice().sort((a, b) => ((b.atk || 0) + (b.hp || 0)) - ((a.atk || 0) + (a.hp || 0)))[0]
            );
            return;
        }
        pl.force -= info.cost;
        if (pl.hq.id === 'hq3') {
            pl.flags.fortify = true; pl.flags.fortifyUsed = true; logMsg(`Death Star Fortifies — no HQ damage this turn.`, side(pl));
        }
        renderAll();
    }

    // ════════════════════════════════ AI ══════════════════════════════════
    function aiTurn() {
        if (G.over || !cur().isAI) return;
        const pl = cur();
        // Deploy phase: greedily play affordable, high-value cards
        let acted = true, guard = 0;
        while (acted && guard++ < 30) {
            acted = false;
            // Sort hand by a rough value, prefer units then support then powers
            const playable = pl.hand.filter(c => canDeploy(pl, c)).sort((a, b) => aiCardValue(pl, b) - aiCardValue(pl, a));
            for (const card of playable) {
                if (!canDeploy(pl, card)) continue;
                const opts = aiDeployOpts(pl, card);
                if (opts === false) continue;
                payAndDeploy(pl, card, opts || {});
                acted = true;
                break;
            }
            if (G.over) { return; }
        }
        // HQ active
        const hi = hqActiveInfo(pl);
        if (hi && hi.can && pl.hq.id === 'hq3' && opp().hqDmg < pl.hq.dur && aiUnderPressure(pl)) useHqActive(pl);
        if (hi && hi.can && pl.hq.id === 'hq1') useHqActive(pl);

        renderAll();
        // Action phase: attack with each able unit
        setTimeout(() => aiAttacks(pl), 500);
    }

    function aiUnderPressure(pl) {
        const enemy = G.players[HUMAN];
        const incoming = allFront(enemy).reduce((s, u) => s + (canAttack(u) || true ? eff(u).atk : 0), 0);
        return incoming >= 5;
    }

    function aiCardValue(pl, c) {
        let v = (c.cost || 0);
        if (c.type === 'Unit') v += (c.atk || 0) + (c.hp || 0) * 0.4;
        if (c.subtype === 'Hero' || c.subtype === 'Villain') v += 3;
        if (c.type === 'Force Power') v += 2;
        if (c.type === 'Location') v += 1;
        return v;
    }
    function aiDeployOpts(pl, card) {
        if (card.type === 'Vehicle') {
            const pilots = validPilots(pl, card);
            if (!pilots.length) return false;
            pilots.sort((a, b) => eff(b).atk - eff(a).atk);
            return { target: pilots[0] };
        }
        if (card.type === 'Equipment') {
            const tg = validEquipTargets(pl, card);
            if (!tg.length) return false;
            tg.sort((a, b) => eff(b).atk - eff(a).atk);
            return { target: tg[0] };
        }
        if (card.type === 'Force Power') {
            const info = canPlayForcePower(pl, card);
            if (!info.ok) return false;
            const kind = targetKindFor(card);
            let target = null;
            if (kind === 'enemy') { target = strongestEnemyUnit(pl); if (!target) return false; }
            if (kind === 'friendly') {
                if (card.id === 'f4') { target = mostHurtFriendly(pl); if (!target) return false; }
                else { target = strongestFriendly(pl); if (!target) return false; }
            }
            return { channel: info.channel, luke: info.luke, target };
        }
        return {};
    }
    function strongestEnemyUnit(pl) {
        const enemy = G.players[pl.isAI ? HUMAN : AI];
        const l = allFront(enemy).slice().sort((a, b) => eff(b).atk - eff(a).atk);
        return l[0] || null;
    }
    function mostHurtFriendly(pl) {
        const l = allFront(pl).filter(u => u.dmg > 0).sort((a, b) => b.dmg - a.dmg);
        return l[0] || null;
    }
    function strongestFriendly(pl) {
        const l = allFront(pl).slice().sort((a, b) => eff(b).atk - eff(a).atk);
        return l[0] || null;
    }

    function aiAttacks(pl) {
        if (G.over) return;
        const attackers = allFront(pl).filter(canAttack);
        let i = 0;
        function step() {
            if (G.over) { return; }
            if (i >= attackers.length) { endTurn(); return; }
            const u = attackers[i++];
            if (!canAttack(u)) { step(); return; }
            const tsel = aiChooseTarget(u);
            if (tsel) performAttack(u, tsel);
            // Luke may have reset attacked; let loop continue naturally
            if (canAttack(u)) { attackers.splice(i, 0, u); }
            setTimeout(step, 450);
        }
        step();
    }

    function aiChooseTarget(u) {
        const targets = validAttackTargets(u);
        if (!targets.length) return null;
        const myAtk = eff(u).atk;
        // Prefer lethal on a unit, then HQ if available, then best trade
        let best = null, bestScore = -Infinity;
        for (const t of targets) {
            let score = 0;
            if (t.kind === 'hq') score = 9 + myAtk;            // pushing HQ damage wins games
            else if (t.kind === 'loc') score = 4;
            else {
                const tu = t.unit, te = eff(tu);
                const atk = attackComposition(u, t);
                // The defender blocks (reduces) part of the damage; the attacker
                // takes nothing in return, so there is no death risk in attacking.
                const dmg = blockedDamage(atk, te.atk);
                const kills = dmg >= te.hp;
                score = kills ? 12 + te.atk : dmg * 0.6;
            }
            if (score > bestScore) { bestScore = score; best = t; }
        }
        return best;
    }

    // ════════════════════════════ HUMAN INPUT ═════════════════════════════
    function isMobile() {
        try { return !!(window.matchMedia && window.matchMedia('(max-width: 900px), (pointer: coarse)').matches); }
        catch (e) { return false; }
    }
    // Tapping a hand card: on mobile (no hover tooltips) open a preview window
    // with the card's full info and a Summon / Cancel choice; on desktop just play.
    function requestPlayCard(card) {
        if (G.over) return;
        if (G.pendingTarget || G.deckPick) return;
        if (isMobile()) { G.cardPreview = card; G.unitMenu = null; renderAll(); return; }
        humanPlayCard(card);
    }

    function humanPlayCard(card) {
        const pl = G.players[HUMAN];
        if (G.current !== HUMAN || G.over) return;
        if (!canDeploy(pl, card)) { flashLog('Cannot play that now.'); return; }
        if (card.type === 'Unit' || card.type === 'Location') { payAndDeploy(pl, card, {}); renderAll(); return; }
        if (card.type === 'Vehicle') {
            beginTargetMode('Choose a pilot to mount ' + card.name, validPilots(pl, card).map(u => u.uid), (uObj) => { payAndDeploy(pl, card, { target: uObj }); });
            return;
        }
        if (card.type === 'Equipment') {
            beginTargetMode('Choose a unit to equip ' + card.name, validEquipTargets(pl, card).map(u => u.uid), (uObj) => { payAndDeploy(pl, card, { target: uObj }); });
            return;
        }
        if (card.type === 'Force Power') {
            const info = canPlayForcePower(pl, card);
            if (!info.ok) { flashLog('No valid channeller (need FS ' + (card.fs || 0) + ').'); return; }
            const kind = targetKindFor(card);
            if (!kind) { payAndDeploy(pl, card, { channel: info.channel, luke: info.luke }); renderAll(); return; }
            const list = kind === 'enemy' ? allFront(G.players[AI]) : allFront(pl);
            if (!list.length) { flashLog('No valid target.'); return; }
            beginTargetMode('Choose a target for ' + card.name, list.map(u => u.uid), (uObj) => { payAndDeploy(pl, card, { channel: info.channel, luke: info.luke, target: uObj }); }, card);
            return;
        }
    }

    function humanSelectUnit(u) {
        if (G.over) return;
        if (G.pendingTarget) { tryResolveTarget(u); return; }
        if (u.side !== HUMAN) {
            // enemy: attack if an attacker is selected; otherwise (mobile) show its card info
            if (G.sel && G.sel.attacker && G.current === HUMAN) { tryAttackTarget({ kind: 'unit', unit: u }); return; }
            if (isMobile()) openUnitMenu(u);
            return;
        }
        // Your own unit: open its action menu (which also shows the card info). Off
        // your turn there are no actions, so on mobile it's just an info window.
        if (G.current !== HUMAN) { if (isMobile()) openUnitMenu(u); return; }
        openUnitMenu(u);
    }

    // Card-info block (keywords, effect text, vehicle/equipment, status) shown
    // inside a unit's menu — the on-tap "tooltip" for mobile.
    function unitInfoHtml(u) {
        const c = u.card, parts = [];
        const kws = (c.keywords || []).concat(u.vehicle ? (u.vehicle.keywords || []) : []);
        if (kws.length) parts.push(`<div class="pl-mi-kws">${kws.map(k => `<span class="pl-pv-kw">${esc(k)}</span>`).join('')}</div>`);
        if (u.vehicle && u.vehicle.effect) parts.push(`<div class="pl-mi-eff"><b>${esc(u.vehicle.name)} (vehicle):</b> ${esc(u.vehicle.effect)}</div>`);
        if (c.effect) parts.push(`<div class="pl-mi-eff">${esc(c.effect)}</div>`);
        u.equips.forEach(eq => parts.push(`<div class="pl-mi-eff"><b>${esc(eq.name)}:</b> ${esc(eq.effect || '')}</div>`));
        const st = Object.keys(u.statuses);
        if (st.length) parts.push(`<div class="pl-mi-status">Status: ${esc(st.join(', '))}</div>`);
        if (c.lore) parts.push(`<div class="pl-pv-lore">“${esc(c.lore)}”</div>`);
        return parts.join('') || '<div class="pl-mi-eff" style="opacity:.6;">No special abilities.</div>';
    }

    // ── Action menu: every option a unit can take this turn ──
    function unitActiveDef(u) { return ACTIVES[u.card.id] || null; }
    function activeTargets(pl, def) {
        if (def.target === 'friendly') return allFront(pl);
        if (def.target === 'friendlyInfantry') return allFront(pl).filter(x => x.card.subtype === 'Infantry');
        if (def.target === 'enemy') return allFront(G.players[pl.isAI ? HUMAN : AI]);
        if (def.target === 'enemyLoc') return G.players[pl.isAI ? HUMAN : AI].support.filter(Boolean);
        return [];
    }
    // Returns the option list rendered in the menu. Enemy units (and anything
    // viewed off your turn) have no actions — the menu is then just info + Cancel.
    function unitOptions(u) {
        if (u.side !== HUMAN || G.current !== HUMAN || G.over) return [];
        const pl = G.players[HUMAN];
        const opts = [];
        const acted = u.attacked || u.channelled;
        opts.push({
            key: 'attack', label: '⚔ Attack', cost: 0,
            enabled: canAttack(u),
            reason: u.justDeployed ? 'just deployed' : u.statuses.stun ? 'stunned' : acted ? 'already acted' : eff(u).atk <= 0 ? 'no attack' : validAttackTargets(u).length ? '' : 'no targets'
        });
        const def = unitActiveDef(u);
        if (def) {
            const hasTgt = def.deckPick ? pl.deck.some(def.deckPick.filter)
                : (!def.target || activeTargets(pl, def).length > 0);
            const noTgtReason = def.deckPick ? 'none in deck' : 'no target';
            opts.push({
                key: 'active', label: '✦ ' + def.name, cost: def.cost, desc: def.desc,
                enabled: !acted && pl.force >= def.cost && hasTgt,
                reason: acted ? 'already acted' : pl.force < def.cost ? 'need ' + def.cost + ' Force' : !hasTgt ? noTgtReason : ''
            });
        }
        // Leave Vehicle — a pilot may dismount (abandoning the vehicle) unless it is Bound.
        if (u.vehicle && !hasKeyword(u.vehicle, 'Bound')) {
            opts.push({
                key: 'leave', label: '⏏ Leave Vehicle', cost: 0,
                desc: 'Dismount — the ' + u.vehicle.name + ' is abandoned (discarded).',
                enabled: !acted,
                reason: acted ? 'already acted' : ''
            });
        }
        return opts;
    }
    function openUnitMenu(u) { G.unitMenu = u; G.sel = null; renderAll(); }
    function closeUnitMenu() { G.unitMenu = null; renderAll(); }

    function chooseMenuOption(key) {
        const u = G.unitMenu; if (!u) return;
        if (key === 'attack') {
            if (!canAttack(u)) { flashLog(u.card.name + ' cannot attack now.'); return; }
            G.unitMenu = null; G.sel = { attacker: u }; renderAll(); return;
        }
        if (key === 'active') { useUnitActive(u); return; }
        if (key === 'leave') { leaveVehicle(u); }
    }
    // Voluntarily dismount: the vehicle is abandoned (discarded) and the pilot
    // returns as a normal unit, unharmed (it was shielded by the vehicle).
    // Bound vehicles cannot be left. Dismounting is the unit's action for the turn.
    function leaveVehicle(u) {
        const pl = G.players[u.side];
        if (!u.vehicle) return;
        if (hasKeyword(u.vehicle, 'Bound')) { flashLog(u.vehicle.name + ' is Bound — the pilot cannot leave.'); return; }
        if (u.attacked || u.channelled) { flashLog(u.card.name + ' has already acted.'); return; }
        const veh = u.vehicle;
        pl.discard.push(veh);
        u.vehicle = null;
        u.dmg = 0;            // the pilot steps out unharmed; the vehicle took the damage
        u.attacked = true;    // dismounting uses the unit's action this turn
        logMsg(`${who(pl)}: ${u.card.name} leaves the <b>${veh.name}</b>.`, side(pl));
        G.unitMenu = null;
        renderAll();
    }
    function useUnitActive(u) {
        const pl = G.players[HUMAN];
        const def = unitActiveDef(u); if (!def) return;
        if (u.attacked || u.channelled) { flashLog(u.card.name + ' has already acted.'); return; }
        if (pl.force < def.cost) { flashLog('Need ' + def.cost + ' Force.'); return; }
        // Deck-search abilities open a pop-up to choose a card from the deck.
        if (def.deckPick) {
            const dp = def.deckPick;
            if (!pl.deck.some(dp.filter)) { flashLog('No matching card in your deck.'); return; }
            G.unitMenu = null;
            selectFromDeck(pl, dp.prompt, dp.filter,
                (card) => { pl.force -= def.cost; u.attacked = true; takeFromDeck(pl, card); logMsg(`${who(pl)}: ${dp.log} <b>${card.name}</b>.`, side(pl)); checkDeaths(); },
                dp.ai);
            return;
        }
        const finish = (t) => { pl.force -= def.cost; u.attacked = true; def.run(pl, u, t); checkDeaths(); G.unitMenu = null; if (!G.over) renderAll(); };
        if (!def.target || def.target === 'enemyLoc') {
            if (def.target === 'enemyLoc' && activeTargets(pl, def).length === 0) { flashLog('No enemy Location to target.'); return; }
            finish(null); return;
        }
        const list = activeTargets(pl, def);
        if (!list.length) { flashLog('No valid target.'); return; }
        G.unitMenu = null;
        beginTargetMode(def.name + ' — choose a target', list.map(x => x.uid), (t) => finish(t));
    }

    function humanSelectHQ(targetSide) {
        if (G.sel && G.sel.attacker && targetSide === AI) tryAttackTarget({ kind: 'hq' });
    }
    function humanSelectLoc(side, idx) {
        if (G.sel && G.sel.attacker && side === AI) tryAttackTarget({ kind: 'loc', locIdx: idx });
    }
    function tryAttackTarget(tsel) {
        const u = G.sel.attacker;
        const valid = validAttackTargets(u);
        const ok = valid.some(v => sameTarget(v, tsel));
        if (!ok) { flashLog('Invalid target for ' + u.card.name + '.'); return; }
        G.sel = null;
        performAttack(u, tsel);
    }
    function sameTarget(a, b) {
        if (a.kind !== b.kind) return false;
        if (a.kind === 'unit') return a.unit === b.unit;
        if (a.kind === 'loc') return a.locIdx === b.locIdx;
        return true;
    }

    // Target mode for deploy effects (equip/vehicle/force power)
    function beginTargetMode(prompt, validUids, resolve, card) {
        G.pendingTarget = { prompt, validUids, resolve, card };
        G.sel = null;
        renderAll();
    }
    function tryResolveTarget(u) {
        if (!G.pendingTarget) return;
        if (!G.pendingTarget.validUids.includes(u.uid)) { flashLog('Invalid target.'); return; }
        const r = G.pendingTarget.resolve;
        G.pendingTarget = null;
        r(u);
        renderAll();
    }
    function cancelTarget() { G.pendingTarget = null; G.sel = null; renderAll(); }

    function findUnitByUid(uid) {
        for (const pl of G.players) {
            for (const u of pl.front) if (u && u.uid === uid) return u;
        }
        return null;
    }

    let _flash = '';
    function flashLog(msg) { _flash = msg; const el = document.getElementById('play-flash'); if (el) { el.textContent = msg; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 1600); } }

    function endGame() {
        if (G.winner === null) { logMsg('<b>Stalemate.</b> The battle is a draw.', 'sys'); renderAll(); return; }
        const youWin = G.winner === HUMAN;
        logMsg(youWin ? '<b>Victory!</b> The enemy HQ is destroyed.' : '<b>Defeat.</b> Your HQ has fallen.', youWin ? 'you' : 'ai');
        renderAll();
    }

    // ════════════════════════════════ RENDER ══════════════════════════════
    function factionClass(card) {
        const f = Array.isArray(card.faction) ? card.faction[0] : card.faction;
        if (card.type === 'HQ') return 'hq';
        if (f === 'force') return 'force';
        return f;
    }

    function unitTile(u, opts) {
        opts = opts || {};
        const e = eff(u);
        const c = u.card;
        const dead = e.hp <= 0;
        const sel = G.sel && G.sel.attacker === u;
        const pend = G.pendingTarget && G.pendingTarget.validUids.includes(u.uid);
        const attackTargetable = G.sel && G.sel.attacker && u.side === AI &&
            validAttackTargets(G.sel.attacker).some(t => t.kind === 'unit' && t.unit === u);
        const aDef = unitActiveDef(u);
        const canAct = u.side === HUMAN && G.current === HUMAN && !G.over &&
            (canAttack(u) || (aDef && !u.attacked && !u.channelled && G.players[HUMAN].force >= aDef.cost));
        let cls = 'pl-unit ' + factionClass(c);
        if (sel) cls += ' selected';
        if (pend || attackTargetable) cls += ' targetable';
        if (canAct) cls += ' actionable';
        const hpPct = Math.max(0, Math.min(100, (e.hp / e.maxHp) * 100));
        const statusTags = Object.keys(u.statuses).map(s => `<span class="pl-status s-${s}">${s[0].toUpperCase()}</span>`).join('');
        const eq = u.equips.map(x => `<span class="pl-eq" title="${esc(x.name)}">${x.icon}</span>`).join('');
        const veh = u.vehicle ? `<span class="pl-veh" title="${esc(u.vehicle.name)}">${u.vehicle.icon}</span>` : '';
        let tip = cardTooltip(c);
        if (u.vehicle) tip = cardTooltip(u.vehicle) + '\n\n— Piloted by —\n' + cardTooltip(c);
        u.equips.forEach(eqc => { tip += '\n\n[Equipped] ' + cardTooltip(eqc); });
        return `<div class="${cls}" data-uid="${u.uid}" title="${tip}">
            <div class="pl-u-top"><span class="pl-u-name">${esc(u.vehicle ? u.vehicle.name : c.name)}</span></div>
            <div class="pl-u-icon">${u.vehicle ? u.vehicle.icon : c.icon}</div>
            <div class="pl-u-stats"><span class="pl-atk">${e.atk}</span><span class="pl-hp">${e.hp}/${e.maxHp}</span>${e.flying ? '<span class="pl-fly">✈</span>' : ''}${e.fs ? '<span class="pl-fs">FS' + e.fs + '</span>' : ''}</div>
            <div class="pl-hpbar"><div class="pl-hpfill" style="width:${hpPct}%"></div></div>
            <div class="pl-u-foot">${veh}${eq}${statusTags}</div>
        </div>`;
    }

    function locTile(l, sideId) {
        if (!l) return `<div class="pl-loc empty"></div>`;
        const max = l.card.dur || l.card.hp || 1;
        const hp = max - l.dmg;
        const targetable = G.sel && G.sel.attacker && sideId === AI &&
            validAttackTargets(G.sel.attacker).some(t => t.kind === 'loc' && G.players[AI].support[t.locIdx] === l);
        return `<div class="pl-loc ${factionClass(l.card)}${targetable ? ' targetable' : ''}" data-loc="${l.slot}" data-side="${sideId}" title="${cardTooltip(l.card)}">
            <div class="pl-loc-icon">${l.card.icon}</div>
            <div class="pl-loc-name">${esc(l.card.name)}</div>
            <div class="pl-loc-dur">${hp}/${max}</div>
        </div>`;
    }

    function hqTile(pl, sideId) {
        const max = pl.hq.dur, hp = max - pl.hqDmg;
        const pct = Math.max(0, (hp / max) * 100);
        const targetable = G.sel && G.sel.attacker && sideId === AI &&
            validAttackTargets(G.sel.attacker).some(t => t.kind === 'hq');
        return `<div class="pl-hq ${factionClass(pl.hq)}${targetable ? ' targetable' : ''}" data-hq="${sideId}" title="${cardTooltip(pl.hq)}">
            <div class="pl-hq-icon">${pl.hq.icon}</div>
            <div class="pl-hq-info"><div class="pl-hq-name">${esc(pl.hq.name)}</div>
            <div class="pl-hq-durbar"><div class="pl-hq-durfill" style="width:${pct}%"></div></div>
            <div class="pl-hq-durval">DUR ${hp} / ${max}</div></div>
        </div>`;
    }

    function frontRow(pl, sideId) {
        return pl.front.map((u, i) => u ? unitTile(u) : `<div class="pl-unit empty" data-slot="${i}" data-side="${sideId}"></div>`).join('');
    }

    function handCard(card) {
        const pl = G.players[HUMAN];
        const playable = G.current === HUMAN && !G.pendingTarget && canDeploy(pl, card);
        const cost = deployCost(pl, card);
        let stats = '';
        if (card.atk !== undefined) stats += `<span class="pl-atk">${card.atk}</span>`;
        if (card.hp !== undefined) stats += `<span class="pl-hp">${card.hp}</span>`;
        if (card.dur !== undefined) stats += `<span class="pl-hp">D${card.dur}</span>`;
        if (card.fs) stats += `<span class="pl-fs">FS${card.fs}</span>`;
        return `<div class="pl-hand-card ${factionClass(card)}${playable ? ' playable' : ' unplayable'}" data-hand="${CARDS.indexOf(card)}" title="${cardTooltip(card)}">
            <div class="pl-hc-cost">${cost}</div>
            <div class="pl-hc-name">${esc(card.name)}</div>
            <div class="pl-hc-icon">${card.icon}</div>
            <div class="pl-hc-type">${esc(card.subtype || card.type)}</div>
            <div class="pl-hc-stats">${stats}</div>
        </div>`;
    }

    function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

    // Full hover tooltip text for a card (name + effect / HQ abilities)
    function cardTooltip(card) {
        let t = esc(card.name);
        if (card.subtype || card.type) t += ' — ' + esc(card.subtype || card.type);
        if (card.cost !== undefined) t += ' (Cost ' + card.cost + ')';
        if (card.effect) t += '\n\n' + esc(card.effect);
        if (card.factionBonus) t += '\n\nFACTION BONUS: ' + esc(card.factionBonus);
        if (card.passive) t += '\n\nPASSIVE: ' + esc(card.passive);
        if (card.active) t += '\n\nACTIVE: ' + esc(card.active);
        if (card.lore) t += '\n\n“' + esc(card.lore) + '”';
        return t;
    }

    function renderAll() {
        const root = document.getElementById('play-board');
        if (!root || !G) return;
        const you = G.players[HUMAN], ai = G.players[AI];
        const yourTurn = G.current === HUMAN && !G.over;

        const hi = hqActiveInfo(you);
        const hqBtn = hi ? `<button class="pl-btn ${hi.can && yourTurn ? '' : 'dis'}" data-act="hqactive" ${hi.can && yourTurn ? '' : 'disabled'}>HQ: ${esc(hi.label.split(':')[0])} (${hi.cost}F)</button>` : '';

        const youName = factionName(you), aiName = factionName(ai);
        let banner = '';
        if (G.pendingTarget) banner = `<div class="pl-banner targeting">${esc(G.pendingTarget.prompt)} <button class="pl-btn small" data-act="cancel">Cancel</button></div>`;
        else if (G.sel && G.sel.attacker) banner = `<div class="pl-banner">Attacking with <b>${esc(G.sel.attacker.card.name)}</b> — click a highlighted target. <button class="pl-btn small" data-act="deselect">Cancel</button></div>`;
        else if (G.over) banner = `<div class="pl-banner ${G.winner === HUMAN ? 'win' : G.winner === null ? '' : 'lose'}">${G.winner === HUMAN ? '★ VICTORY — ' + esc(youName) + ' destroys the enemy HQ.' : G.winner === null ? '◦ STALEMATE — the battle is a draw.' : '✖ DEFEAT — the ' + esc(youName) + ' HQ has fallen.'} <button class="pl-btn small" data-act="restart">Play again</button></div>`;
        else if (!yourTurn) banner = `<div class="pl-banner ai">${esc(aiName)} (AI) is taking its turn…</div>`;
        else banner = `<div class="pl-banner you">${esc(youName)} — deploy cards, click a unit for its options, then attack. <button class="pl-btn small" data-act="endturn">End turn ▸</button></div>`;

        // Action menu overlay (every option the clicked unit can take)
        let menuHtml = '';
        if (G.unitMenu) {
            const u = G.unitMenu;
            const opts = unitOptions(u);
            const e2 = eff(u);
            menuHtml = `<div class="pl-menu-backdrop" data-act="closemenu"><div class="pl-menu">
                <div class="pl-menu-title">${esc(u.vehicle ? u.vehicle.name : u.card.name)} <span class="pl-menu-stats">⚔${e2.atk} ♥${e2.hp}/${e2.maxHp}${e2.fs ? ' FS' + e2.fs : ''}</span></div>
                <div class="pl-menu-info">${unitInfoHtml(u)}</div>
                ${opts.map(o => `<button class="pl-menu-opt${o.enabled ? '' : ' dis'}" data-act="opt" data-key="${o.key}" ${o.enabled ? '' : 'disabled'}>
                    <span class="pl-mo-label">${o.label}${o.cost ? ' <span class="pl-mo-cost">' + o.cost + 'F</span>' : ''}</span>
                    ${o.desc ? '<span class="pl-mo-desc">' + esc(o.desc) + '</span>' : ''}
                    ${o.enabled ? '' : '<span class="pl-mo-reason">' + esc(o.reason || 'unavailable') + '</span>'}
                </button>`).join('')}
                <button class="pl-menu-opt close" data-act="closemenu">✕ ${opts.length ? 'Close' : 'Cancel'}</button>
            </div></div>`;
        }

        // Deck-selection pop-up (search-your-deck effects)
        let deckHtml = '';
        if (G.deckPick) {
            const cands = G.deckPick.candidates;
            deckHtml = `<div class="pl-menu-backdrop"><div class="pl-deckpop">
                <div class="pl-deckpop-head">${esc(G.deckPick.prompt)}</div>
                <div class="pl-deckpop-grid">
                ${cands.map((c, i) => `<div class="pl-deckpop-card ${factionClass(c)}" data-deckpick="${i}" title="${cardTooltip(c)}">
                    <div class="pl-hc-cost">${c.cost}</div>
                    <div class="pl-hc-name">${esc(c.name)}</div>
                    <div class="pl-hc-icon">${c.icon}</div>
                    <div class="pl-hc-type">${esc(c.subtype || c.type)}</div>
                    <div class="pl-hc-stats">${c.atk !== undefined ? '<span class="pl-atk">' + c.atk + '</span>' : ''}${c.hp !== undefined ? '<span class="pl-hp">' + c.hp + '</span>' : ''}${c.fs ? '<span class="pl-fs">FS' + c.fs + '</span>' : ''}</div>
                </div>`).join('')}
                </div>
                <button class="pl-btn small" data-act="deckcancel">Cancel</button>
            </div></div>`;
        }

        // Card preview / confirm-summon window (mobile)
        let previewHtml = '';
        if (G.cardPreview) previewHtml = cardPreviewHtml(G.cardPreview);

        root.innerHTML = `
        <div class="pl-side ai-side">
            <div class="pl-rowlabel">${esc(aiName)} (AI) · ${esc(DECKS[ai.deckId].name)} · Force ${ai.force} · Hand ${ai.hand.length} · Deck ${ai.deck.length}</div>
            <div class="pl-zones">
                ${hqTile(ai, AI)}
                <div class="pl-col">
                    <div class="pl-support">${ai.support.map((l, i) => locTile(l, AI)).join('')}</div>
                    <div class="pl-front" data-side="${AI}">${frontRow(ai, AI)}</div>
                </div>
            </div>
        </div>
        <div class="pl-midline">${banner}<div id="play-flash" class="pl-flash"></div></div>
        <div class="pl-side you-side">
            <div class="pl-zones">
                ${hqTile(you, HUMAN)}
                <div class="pl-col">
                    <div class="pl-front" data-side="${HUMAN}">${frontRow(you, HUMAN)}</div>
                    <div class="pl-support">${you.support.map((l, i) => locTile(l, HUMAN)).join('')}</div>
                </div>
            </div>
            <div class="pl-rowlabel">${esc(youName)} · ${esc(DECKS[you.deckId].name)} · <b>Force ${you.force}/${you.forceMax}</b> · Deck ${you.deck.length} ${hqBtn} ${yourTurn ? '<button class="pl-btn" data-act="endturn">End turn ▸</button>' : ''}</div>
        </div>
        <div class="pl-hand">${you.hand.map(handCard).join('') || '<span class="pl-empty-hand">— empty hand —</span>'}</div>
        ${menuHtml}
        ${deckHtml}
        ${previewHtml}
        `;
        renderLog();
    }

    // The mobile summon preview window — card info + Summon / Cancel
    function cardPreviewHtml(card) {
        const pl = G.players[HUMAN];
        const playable = G.current === HUMAN && !G.over && canDeploy(pl, card);
        const cost = deployCost(pl, card);
        const stats = [];
        if (card.atk !== undefined) stats.push('⚔ ATK ' + card.atk);
        if (card.hp !== undefined) stats.push('♥ HP ' + card.hp);
        if (card.dur !== undefined) stats.push('DUR ' + card.dur);
        if (card.fs) stats.push('FS ' + card.fs);
        if (card.range) stats.push(card.range);
        if (card.slots) stats.push(card.slots + ' slot' + (card.slots > 1 ? 's' : ''));
        const kw = (card.keywords || []).map(k => `<span class="pl-pv-kw">${esc(k)}</span>`).join('');
        let reason = '';
        if (!playable) reason = G.over ? 'Game over' : G.current !== HUMAN ? 'Not your turn' : cost > pl.force ? 'Need ' + cost + ' Force' : 'No valid target / slot';
        return `<div class="pl-menu-backdrop"><div class="pl-preview ${factionClass(card)}">
            <div class="pl-pv-head"><span class="pl-pv-icon">${card.icon}</span>
                <div class="pl-pv-headtext"><div class="pl-pv-name">${esc(card.name)}</div>
                <div class="pl-pv-type">${esc(card.subtype || card.type)} · Cost ${cost}</div></div></div>
            ${stats.length ? `<div class="pl-pv-stats">${stats.map(s => `<span>${esc(s)}</span>`).join('')}</div>` : ''}
            ${kw ? `<div class="pl-pv-kws">${kw}</div>` : ''}
            ${card.effect ? `<div class="pl-pv-effect">${esc(card.effect)}</div>` : ''}
            ${card.factionBonus ? `<div class="pl-pv-effect"><b>Faction Bonus:</b> ${esc(card.factionBonus)}</div>` : ''}
            ${card.passive ? `<div class="pl-pv-effect"><b>Passive:</b> ${esc(card.passive)}</div>` : ''}
            ${card.active ? `<div class="pl-pv-effect"><b>Active:</b> ${esc(card.active)}</div>` : ''}
            ${card.lore ? `<div class="pl-pv-lore">“${esc(card.lore)}”</div>` : ''}
            <div class="pl-pv-btns">
                <button class="pl-btn ${playable ? '' : 'dis'}" data-act="summon" ${playable ? '' : 'disabled'}>✦ Summon${playable ? ' (' + cost + 'F)' : ''}</button>
                <button class="pl-btn small" data-act="previewcancel">Cancel</button>
            </div>
            ${!playable && reason ? `<div class="pl-pv-reason">${esc(reason)}</div>` : ''}
        </div></div>`;
    }

    function renderLog() {
        const el = document.getElementById('play-log');
        if (!el) return;
        el.innerHTML = G.log.slice(-40).map(e => `<div class="pl-log-line ${e.cls}">${e.html}</div>`).join('');
        el.scrollTop = el.scrollHeight;
    }

    // ════════════════════════════ EVENT WIRING ════════════════════════════
    function onBoardClick(e) {
        // Deck-selection pop-up takes priority while open
        const pick = e.target.closest('[data-deckpick]');
        if (pick && G.deckPick) { const c = G.deckPick.candidates[+pick.dataset.deckpick]; if (c) G.deckPick.resolve(c); return; }
        const card = e.target.closest('[data-hand]');
        if (card) { requestPlayCard(CARDS[+card.dataset.hand]); return; }
        const unit = e.target.closest('[data-uid]');
        if (unit) { const u = findUnitByUid(unit.dataset.uid); if (u) humanSelectUnit(u); return; }
        const hq = e.target.closest('[data-hq]');
        if (hq) { humanSelectHQ(+hq.dataset.hq); return; }
        const loc = e.target.closest('[data-loc]');
        if (loc && loc.dataset.side !== undefined) { humanSelectLoc(+loc.dataset.side, +loc.dataset.loc); return; }
        const btn = e.target.closest('[data-act]');
        if (btn) {
            const a = btn.dataset.act;
            if (a === 'endturn') endTurn();
            else if (a === 'hqactive') useHqActive(G.players[HUMAN]);
            else if (a === 'deselect') { G.sel = null; renderAll(); }
            else if (a === 'cancel') cancelTarget();
            else if (a === 'restart') showSetup();
            else if (a === 'opt') chooseMenuOption(btn.dataset.key);
            else if (a === 'closemenu') closeUnitMenu();
            else if (a === 'deckcancel') { if (G.deckPick && G.deckPick.cancel) G.deckPick.cancel(); G.deckPick = null; renderAll(); }
            else if (a === 'summon') { const c = G.cardPreview; G.cardPreview = null; if (c) humanPlayCard(c); else renderAll(); }
            else if (a === 'previewcancel') { G.cardPreview = null; renderAll(); }
        }
    }

    // ════════════════════════════ SETUP SCREEN ════════════════════════════
    const PLAYABLE_DECKS = [
        { id: 'rebellion-of-hope', tag: 'Rebel Alliance' },
        { id: 'imperial-ambush', tag: 'Galactic Empire' }
    ];
    function showSetup() {
        G = null;
        const root = document.getElementById('view-play');
        if (!root) return;
        const cards = PLAYABLE_DECKS.map(d => {
            const def = DECKS[d.id];
            const hq = CARD_BY_ID[def.hqId];
            return `<div class="pl-deckpick ${def.faction}" data-deck="${d.id}">
                <div class="pl-dp-icon">${hq.icon}</div>
                <div class="pl-dp-name">${esc(def.name)}</div>
                <div class="pl-dp-tag">${esc(d.tag)}</div>
                <div class="pl-dp-sub">${esc(def.sub)}</div>
                <div class="pl-dp-pick">Play as this deck ▸</div>
            </div>`;
        }).join('');
        root.innerHTML = `
        <div class="pl-setup">
            <div class="pl-setup-head">
                <div class="pl-eyebrow">War Room · Single Player</div>
                <h1>Play vs. the AI</h1>
                <p>Choose your starter deck. You'll face the opposing starter deck, played by the computer. Full board, Force economy, zones, combat, status effects and HQ abilities are all in play.</p>
                <p>Based on Rulebook V1.1</p>
            </div>
            <div class="pl-deckgrid">${cards}</div>
            <div class="pl-setup-note">Tip: deploy units to your Front Line, build Locations on your Support Line, then click a unit and a highlighted enemy to attack. Reduce the enemy HQ's Durability to 0 to win.</div>
        </div>`;
        root.querySelectorAll('[data-deck]').forEach(el => {
            el.addEventListener('click', () => {
                const my = el.dataset.deck;
                const ai = PLAYABLE_DECKS.find(d => d.id !== my).id;
                renderGameShell();
                startGame(my, ai);
            });
        });
    }

    function renderGameShell() {
        const root = document.getElementById('view-play');
        root.innerHTML = `
        <div class="pl-game">
            <div id="play-board" class="pl-boardwrap"></div>
            <aside class="pl-sidebar">
                <div class="pl-sb-head">Battle Log</div>
                <div id="play-log" class="pl-log"></div>
                <button class="pl-btn wide" data-act="restart" style="margin-top:10px;">⟲ New game</button>
            </aside>
        </div>`;
        const board = document.getElementById('play-board');
        root.querySelector('.pl-game').addEventListener('click', onBoardClick);
    }

    // ═══════════════════════════════ STYLES ═══════════════════════════════
    function injectStyles() {
        if (document.getElementById('play-styles')) return;
        const css = `
        #view-play { padding: 0; }
        .pl-setup { max-width: 980px; margin: 0 auto; padding: 48px 24px 80px; }
        .pl-setup-head { text-align:center; margin-bottom: 36px; }
        .pl-eyebrow { font-family:'Share Tech Mono',monospace; color:var(--gold-dim); letter-spacing:3px; font-size:12px; text-transform:uppercase; }
        .pl-setup-head h1 { font-family:'Orbitron',sans-serif; color:var(--gold); font-size:42px; margin:8px 0 14px; letter-spacing:2px; }
        .pl-setup-head p { color:var(--text-bright); opacity:.8; max-width:640px; margin:0 auto; line-height:1.6; }
        .pl-deckgrid { display:grid; grid-template-columns:1fr 1fr; gap:24px; margin-top:24px; }
        .pl-deckpick { background:var(--card-bg); border:1px solid rgba(255,255,255,.12); border-radius:14px; padding:28px 24px; text-align:center; cursor:pointer; transition:.18s; }
        .pl-deckpick:hover { transform:translateY(-4px); border-color:var(--gold); box-shadow:0 12px 36px rgba(0,0,0,.5); }
        .pl-deckpick.rebel:hover { border-color:var(--rebel-orange); }
        .pl-deckpick.empire:hover { border-color:var(--cis-steel); }
        .pl-dp-icon { font-size:48px; }
        .pl-dp-name { font-family:'Orbitron',sans-serif; font-size:22px; color:var(--text-bright); margin:10px 0 4px; }
        .pl-dp-tag { font-family:'Share Tech Mono',monospace; font-size:11px; letter-spacing:2px; text-transform:uppercase; color:var(--gold-dim); }
        .pl-dp-sub { color:var(--text-dim); font-size:13px; margin:12px 0; line-height:1.5; }
        .pl-dp-pick { color:var(--gold); font-family:'Share Tech Mono',monospace; font-size:12px; letter-spacing:1px; }
        .pl-setup-note { margin-top:28px; text-align:center; color:var(--text-dim); font-size:13px; line-height:1.6; }

        .pl-game { display:grid; grid-template-columns:1fr 300px; gap:14px; max-width:1500px; margin:0 auto; padding:14px 16px 28px; align-items:start; }
        .pl-boardwrap { display:flex; flex-direction:column; gap:6px; }
        .pl-rowlabel { font-family:'Share Tech Mono',monospace; font-size:11px; letter-spacing:1px; color:var(--text-dim); padding:2px 4px; display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
        .pl-rowlabel b { color:var(--gold); }
        .pl-side { background:rgba(255,255,255,.02); border:1px solid rgba(255,255,255,.07); border-radius:10px; padding:8px; }
        .ai-side { background:linear-gradient(180deg,rgba(44,62,80,.18),transparent); }
        .you-side { background:linear-gradient(0deg,rgba(192,57,43,.10),transparent); }
        .pl-zones { display:flex; gap:10px; align-items:stretch; }
        .pl-col { flex:1; display:flex; flex-direction:column; gap:6px; }
        .pl-front, .pl-support { display:grid; gap:6px; }
        .pl-front { grid-template-columns:repeat(4,1fr); }
        .pl-support { grid-template-columns:repeat(3,1fr); max-width:70%; }

        .pl-unit { background:var(--card-bg); border:1px solid rgba(255,255,255,.14); border-radius:8px; padding:5px; min-height:104px; display:flex; flex-direction:column; cursor:default; position:relative; transition:.12s; }
        .pl-unit.empty { background:rgba(255,255,255,.015); border-style:dashed; min-height:104px; }
        .pl-unit.rebel { border-left:3px solid var(--rebel-orange); }
        .pl-unit.empire { border-left:3px solid var(--cis-steel); }
        .pl-unit.force { border-left:3px solid var(--force-purple); }
        .pl-unit.actionable { cursor:pointer; border-color:var(--gold); box-shadow:0 0 0 1px var(--gold-dim); }
        .pl-unit.actionable:hover { box-shadow:0 0 12px var(--gold-dim); }
        .pl-unit.selected { border-color:var(--gold); box-shadow:0 0 0 2px var(--gold), 0 0 16px var(--gold-dim); }
        .pl-unit.targetable { cursor:crosshair; border-color:var(--rebel-red); box-shadow:0 0 0 2px var(--rebel-red),0 0 14px var(--rebel-glow); animation:plpulse 1.1s infinite; }
        @keyframes plpulse { 0%,100%{box-shadow:0 0 0 2px var(--rebel-red),0 0 8px var(--rebel-glow);} 50%{box-shadow:0 0 0 2px var(--rebel-red),0 0 18px var(--rebel-red);} }
        .pl-u-top { font-size:10px; }
        .pl-u-name { font-family:'Rajdhani',sans-serif; font-weight:700; color:var(--text-bright); font-size:11px; line-height:1.05; display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .pl-u-icon { font-size:26px; text-align:center; line-height:1.2; }
        .pl-u-stats { display:flex; gap:4px; justify-content:center; font-family:'Share Tech Mono',monospace; font-size:11px; flex-wrap:wrap; }
        .pl-atk { color:#E74C3C; font-weight:700; }
        .pl-atk::before { content:'⚔'; font-size:9px; margin-right:1px; opacity:.7; }
        .pl-hp { color:#2ECC71; font-weight:700; }
        .pl-hp::before { content:'♥'; font-size:9px; margin-right:1px; opacity:.7; }
        .pl-fs { color:var(--force-purple); }
        .pl-fly { color:#5DADE2; }
        .pl-hpbar { height:3px; background:rgba(255,255,255,.1); border-radius:2px; margin:3px 0 2px; overflow:hidden; }
        .pl-hpfill { height:100%; background:linear-gradient(90deg,#27AE60,#2ECC71); }
        .pl-u-foot { display:flex; gap:2px; justify-content:center; align-items:center; min-height:14px; flex-wrap:wrap; }
        .pl-eq,.pl-veh { font-size:12px; }
        .pl-status { font-family:'Share Tech Mono',monospace; font-size:8px; width:13px; height:13px; line-height:13px; text-align:center; border-radius:3px; color:#fff; }
        .s-stun{background:#E67E22;} .s-suppress{background:#8E44AD;} .s-corrupt{background:#6C3483;} .s-disarm{background:#7F8C8D;} .s-immobilize{background:#2C5F7C;} .s-expose{background:#C0392B;}

        .pl-loc { background:var(--card-bg); border:1px solid rgba(255,255,255,.12); border-radius:7px; padding:4px; text-align:center; min-height:54px; }
        .pl-loc.empty { border-style:dashed; opacity:.5; }
        .pl-loc.rebel{border-left:3px solid var(--rebel-orange);} .pl-loc.empire{border-left:3px solid var(--cis-steel);}
        .pl-loc.targetable { cursor:crosshair; border-color:var(--rebel-red); box-shadow:0 0 8px var(--rebel-glow); }
        .pl-loc-icon { font-size:18px; } .pl-loc-name { font-size:9px; color:var(--text-dim); line-height:1.05; }
        .pl-loc-dur { font-family:'Share Tech Mono',monospace; font-size:10px; color:#2ECC71; }

        .pl-hq { width:150px; flex:0 0 150px; background:var(--card-bg); border:1px solid var(--gold-dim); border-radius:10px; padding:10px; display:flex; flex-direction:column; align-items:center; gap:6px; justify-content:center; }
        .pl-hq.targetable { cursor:crosshair; border-color:var(--rebel-red); box-shadow:0 0 16px var(--rebel-red); }
        .pl-hq-icon { font-size:34px; }
        .pl-hq-name { font-family:'Orbitron',sans-serif; font-size:11px; color:var(--gold); text-align:center; line-height:1.1; }
        .pl-hq-durbar { height:6px; width:120px; background:rgba(255,255,255,.12); border-radius:3px; overflow:hidden; margin:4px 0 2px; }
        .pl-hq-durfill { height:100%; background:linear-gradient(90deg,#C0392B,#E67E22,#F1C40F); }
        .pl-hq-durval { font-family:'Share Tech Mono',monospace; font-size:10px; color:var(--text-bright); }

        .pl-midline { padding:4px 0; }
        .pl-banner { font-family:'Rajdhani',sans-serif; font-size:14px; padding:8px 14px; border-radius:8px; background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.1); color:var(--text-bright); display:flex; align-items:center; gap:12px; }
        .pl-banner.you { border-color:var(--rebel-orange); } .pl-banner.ai { border-color:var(--cis-steel); color:var(--text-dim); }
        .pl-banner.targeting { border-color:var(--gold); background:rgba(241,196,15,.08); }
        .pl-banner.win { border-color:#2ECC71; color:#2ECC71; font-weight:700; } .pl-banner.lose { border-color:#C0392B; color:#E74C3C; font-weight:700; }
        .pl-flash { font-family:'Share Tech Mono',monospace; font-size:12px; color:var(--rebel-orange); opacity:0; transition:.2s; margin-top:4px; min-height:14px; }
        .pl-flash.show { opacity:1; }

        .pl-btn { font-family:'Share Tech Mono',monospace; font-size:11px; letter-spacing:1px; background:var(--gold); color:#1a1a1a; border:none; padding:6px 12px; border-radius:6px; cursor:pointer; font-weight:700; }
        .pl-btn:hover { filter:brightness(1.1); }
        .pl-btn.small { padding:3px 8px; font-size:10px; }
        .pl-btn.wide { width:100%; }
        .pl-btn.dis,.pl-btn[disabled] { background:rgba(255,255,255,.12); color:var(--text-dim); cursor:not-allowed; }

        .pl-hand { display:flex; gap:8px; flex-wrap:wrap; padding:10px; background:rgba(0,0,0,.25); border-radius:10px; border:1px solid rgba(255,255,255,.07); min-height:120px; }
        .pl-empty-hand { color:var(--text-dim); font-family:'Share Tech Mono',monospace; font-size:12px; }
        .pl-hand-card { width:96px; background:var(--card-bg); border:1px solid rgba(255,255,255,.14); border-radius:8px; padding:6px; position:relative; transition:.12s; cursor:default; }
        .pl-hand-card.rebel{border-top:3px solid var(--rebel-orange);} .pl-hand-card.empire{border-top:3px solid var(--cis-steel);} .pl-hand-card.force{border-top:3px solid var(--force-purple);} .pl-hand-card.hq{border-top:3px solid var(--gold);}
        .pl-hand-card.playable { cursor:pointer; }
        .pl-hand-card.playable:hover { transform:translateY(-6px); border-color:var(--gold); box-shadow:0 10px 24px rgba(0,0,0,.5); }
        .pl-hand-card.unplayable { opacity:.45; }
        .pl-hc-cost { position:absolute; top:-7px; right:-7px; width:22px; height:22px; line-height:22px; text-align:center; background:var(--gold); color:#1a1a1a; border-radius:50%; font-family:'Share Tech Mono',monospace; font-weight:700; font-size:12px; }
        .pl-hc-name { font-family:'Rajdhani',sans-serif; font-weight:700; font-size:11px; color:var(--text-bright); line-height:1.05; min-height:24px; }
        .pl-hc-icon { font-size:24px; text-align:center; }
        .pl-hc-type { font-family:'Share Tech Mono',monospace; font-size:8px; color:var(--text-dim); text-transform:uppercase; letter-spacing:1px; text-align:center; }
        .pl-hc-stats { display:flex; gap:4px; justify-content:center; font-family:'Share Tech Mono',monospace; font-size:10px; margin-top:2px; }

        .pl-sidebar { background:var(--card-bg); border:1px solid rgba(255,255,255,.1); border-radius:10px; padding:12px; position:sticky; top:14px; }
        .pl-sb-head { font-family:'Orbitron',sans-serif; font-size:13px; color:var(--gold); margin-bottom:8px; letter-spacing:1px; }
        .pl-log { height:520px; overflow-y:auto; font-family:'Rajdhani',sans-serif; font-size:12.5px; line-height:1.5; display:flex; flex-direction:column; gap:2px; }
        .pl-log-line { color:var(--text-bright); opacity:.85; padding:2px 6px; border-radius:4px; }
        .pl-log-line.you { border-left:2px solid var(--rebel-orange); }
        .pl-log-line.ai { border-left:2px solid var(--cis-steel); }
        .pl-log-line.sys { color:var(--gold); }
        .pl-log-line.turnbanner { background:rgba(255,255,255,.05); font-weight:700; margin:3px 0; }
        .pl-log-line.death { color:#E74C3C; }
        .pl-log-line.atk { opacity:1; }
        .pl-menu-backdrop { position:fixed; inset:0; background:rgba(5,8,14,.62); z-index:50; display:flex; align-items:center; justify-content:center; }
        .pl-menu { background:var(--card-bg); border:1px solid var(--gold-dim); border-radius:12px; padding:14px; min-width:260px; max-width:340px; box-shadow:0 18px 50px rgba(0,0,0,.6); }
        .pl-menu-title { font-family:'Orbitron',sans-serif; font-size:15px; color:var(--gold); margin-bottom:10px; display:flex; justify-content:space-between; align-items:baseline; gap:8px; }
        .pl-menu-stats { font-family:'Share Tech Mono',monospace; font-size:12px; color:var(--text-bright); }
        .pl-menu-opt { display:block; width:100%; text-align:left; background:rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.12); border-radius:8px; padding:9px 11px; margin-bottom:7px; cursor:pointer; color:var(--text-bright); transition:.12s; }
        .pl-menu-opt:hover:not(.dis) { border-color:var(--gold); background:rgba(241,196,15,.10); }
        .pl-menu-opt.dis { opacity:.45; cursor:not-allowed; }
        .pl-menu-opt.close { text-align:center; color:var(--text-dim); margin-bottom:0; }
        .pl-menu { max-height:86vh; overflow-y:auto; }
        .pl-menu-info { margin-bottom:10px; }
        .pl-mi-kws { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:8px; }
        .pl-mi-eff { font-family:'Rajdhani',sans-serif; font-size:13px; color:rgba(236,240,241,.9); line-height:1.5; margin-bottom:7px; }
        .pl-mi-eff b { color:var(--gold-dim); }
        .pl-mi-status { font-family:'Share Tech Mono',monospace; font-size:11px; color:var(--rebel-orange); text-transform:uppercase; letter-spacing:.5px; margin-bottom:7px; }
        .pl-mo-label { font-family:'Rajdhani',sans-serif; font-weight:700; font-size:14px; display:flex; justify-content:space-between; }
        .pl-mo-cost { font-family:'Share Tech Mono',monospace; color:var(--gold); font-size:12px; }
        .pl-mo-desc { display:block; font-size:11.5px; color:var(--text-dim); margin-top:3px; line-height:1.4; }
        .pl-mo-reason { display:block; font-family:'Share Tech Mono',monospace; font-size:10px; color:var(--rebel-orange); margin-top:3px; text-transform:uppercase; letter-spacing:.5px; }
        .pl-deckpop { background:var(--card-bg); border:1px solid var(--gold-dim); border-radius:12px; padding:18px; max-width:640px; max-height:80vh; overflow-y:auto; box-shadow:0 18px 50px rgba(0,0,0,.6); }
        .pl-deckpop-head { font-family:'Orbitron',sans-serif; font-size:15px; color:var(--gold); margin-bottom:14px; text-align:center; }
        .pl-deckpop-grid { display:flex; flex-wrap:wrap; gap:10px; justify-content:center; margin-bottom:14px; }
        .pl-deckpop-card { width:104px; background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.14); border-radius:8px; padding:7px; position:relative; cursor:pointer; transition:.12s; }
        .pl-deckpop-card:hover { transform:translateY(-5px); border-color:var(--gold); box-shadow:0 10px 24px rgba(0,0,0,.5); }
        .pl-deckpop-card.rebel{border-top:3px solid var(--rebel-orange);} .pl-deckpop-card.empire{border-top:3px solid var(--cis-steel);} .pl-deckpop-card.force{border-top:3px solid var(--force-purple);}
        .pl-preview { background:var(--card-bg); border:1px solid var(--gold-dim); border-radius:14px; padding:18px; width:min(92vw,360px); max-height:86vh; overflow-y:auto; box-shadow:0 18px 50px rgba(0,0,0,.65); }
        .pl-preview.rebel{border-top:4px solid var(--rebel-orange);} .pl-preview.empire{border-top:4px solid var(--cis-steel);} .pl-preview.force{border-top:4px solid var(--force-purple);} .pl-preview.hq{border-top:4px solid var(--gold);}
        .pl-pv-head { display:flex; align-items:center; gap:12px; margin-bottom:12px; }
        .pl-pv-icon { font-size:40px; line-height:1; }
        .pl-pv-name { font-family:'Orbitron',sans-serif; font-size:18px; color:var(--text-bright); line-height:1.15; }
        .pl-pv-type { font-family:'Share Tech Mono',monospace; font-size:11px; color:var(--gold-dim); text-transform:uppercase; letter-spacing:1px; margin-top:3px; }
        .pl-pv-stats { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:10px; }
        .pl-pv-stats span { font-family:'Share Tech Mono',monospace; font-size:12px; color:var(--text-bright); background:rgba(255,255,255,.06); border-radius:5px; padding:3px 7px; }
        .pl-pv-kws { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px; }
        .pl-pv-kw { font-family:'Share Tech Mono',monospace; font-size:10px; color:var(--gold); border:1px solid var(--gold-dim); border-radius:4px; padding:2px 6px; text-transform:uppercase; letter-spacing:.5px; }
        .pl-pv-effect { font-family:'Rajdhani',sans-serif; font-size:13.5px; color:rgba(236,240,241,.9); line-height:1.5; margin-bottom:9px; }
        .pl-pv-effect b { color:var(--gold-dim); }
        .pl-pv-lore { font-family:'Rajdhani',sans-serif; font-style:italic; font-size:12.5px; color:var(--text-dim); line-height:1.5; margin-bottom:10px; }
        .pl-pv-btns { display:flex; gap:10px; margin-top:14px; }
        .pl-pv-btns .pl-btn { flex:1; padding:11px; font-size:13px; }
        .pl-pv-btns .pl-btn.small { flex:0 0 auto; padding:11px 16px; }
        .pl-pv-reason { margin-top:8px; text-align:center; font-family:'Share Tech Mono',monospace; font-size:11px; color:var(--rebel-orange); text-transform:uppercase; letter-spacing:.5px; }
        @media (max-width:900px){ .pl-game{grid-template-columns:1fr;} .pl-deckgrid{grid-template-columns:1fr;} .pl-hq{width:110px;flex-basis:110px;} }
        `;
        const s = document.createElement('style');
        s.id = 'play-styles';
        s.textContent = css;
        document.head.appendChild(s);
    }

    // ═══════════════════════════ PUBLIC ENTRY ═════════════════════════════
    window.PlayGame = {
        open: function () { injectStyles(); if (!G) showSetup(); },
        reset: showSetup
    };

    // Debug/test hook (used by the headless test harness; harmless in production)
    window.PlayGame._debug = {
        startGame: startGame,
        aiTurn: aiTurn,
        endTurn: endTurn,
        beginTurn: beginTurn,
        eff: eff,
        canAttack: canAttack,
        allFront: allFront,
        getG: function () { return G; },
        getCur: function () { return cur(); },
        ACTIVES: ACTIVES,
        unitOptions: unitOptions,
        useUnitActive: useUnitActive,
        openUnitMenu: openUnitMenu,
        cardTooltip: cardTooltip,
        factionName: factionName
    };
})();
