    // ═══ STATE ═══
    let activeFilter = 'all';
    let typeFilter = null;
    let searchText = '';
    let currentSet = 'all'; // 'all' | 'new-hope' | 'shadows'
    
    // Source defaults for cards without an explicit source
    function cardSource(card) {
        if (card.source) return card.source;
        if (card.set === 'new-hope') return "Star Wars: Episode IV – A New Hope (1977), dir. George Lucas.";
        return "";
    }
    
    // ═══ VIEW ROUTING ═══
    function showView(view) {
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        document.getElementById('view-' + view).classList.add('active');
        document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
        if (view === 'home') document.getElementById('tab-home').classList.add('active');
        if (view === 'decks' || view === 'deck') document.getElementById('tab-decks').classList.add('active');
        if (view === 'rules') {
            document.getElementById('tab-rules').classList.add('active');
            setTimeout(updateRuleSpy, 50);
        }
        closeNavDropdowns();
        window.scrollTo(0,0);
    }
    
    // ═══ NAV DROPDOWNS (Boosters / Promo / Decks) ═══
    function closeNavDropdowns() {
        document.querySelectorAll('.nav-item.open').forEach(el => el.classList.remove('open'));
    }
    function toggleNavDropdown(navId) {
        const el = document.getElementById(navId);
        const wasOpen = el.classList.contains('open');
        closeNavDropdowns();
        if (!wasOpen) el.classList.add('open');
    }
    // Run a nav action (showView/showBrowse/showDeck) and close the dropdown afterward
    function navGo(fn) {
        fn();
        closeNavDropdowns();
    }
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-item')) closeNavDropdowns();
    });
    
    // ═══ RULEBOOK VERSION SWITCHER ═══
    // Each version-specific element carries data-ver. Selecting a version hides
    // any content introduced in a LATER version, so you see the rulebook as it
    // was at that version. "Highlight changes" outlines the most recent additions.
    let currentRuleVersion = '2.1';
    
    function versionRank(v) { return { '1.0':0, '1.1':1, '1.2':2, '2.0':3, '2.1':4 }[v] ?? 0; }
    
    function setRulebookVersion(ver, btn) {
        currentRuleVersion = ver;
        const view = document.getElementById('view-rules');
        if (!view) return;
        // Toggle the version buttons (not the "Highlight changes" button)
        view.querySelectorAll('.vs-btn[data-ver]').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        // Update the version line
        const verLine = document.getElementById('rules-ver-line');
        if (verLine) verLine.textContent = 'Version ' + ver + ' \u00b7 2 Players \u00b7 40-Card Decks \u00b7 Ages 12+';
        // Hide content newer than the selected version
        view.querySelectorAll('[data-ver]').forEach(el => {
            if (el.classList.contains('vs-btn') || el.classList.contains('changelog-entry')) return;
            const introduced = versionRank(el.getAttribute('data-ver'));
            el.classList.toggle('rule-hidden', introduced > versionRank(ver));
        });
        // Changelog: show entries up to and including the selected version
        view.querySelectorAll('.changelog-entry').forEach(el => {
            el.classList.toggle('rule-hidden', versionRank(el.getAttribute('data-ver')) > versionRank(ver));
        });
    }
    
    function toggleRuleChanges(btn) {
        const view = document.getElementById('view-rules');
        if (!view) return;
        const on = btn.classList.toggle('active');
        // Highlight elements introduced in the currently selected version
        view.querySelectorAll('.rule-new[data-ver]').forEach(el => {
            const isCurrent = el.getAttribute('data-ver') === currentRuleVersion;
            el.classList.toggle('changes-highlight', on && isCurrent && !el.classList.contains('rule-hidden'));
        });
    }
    
    // Smooth-scroll to a rule section and mark its TOC link active
    function gotoRule(id) {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    
    // Highlight the TOC entry for whichever rule section is in view
    function updateRuleSpy() {
        const view = document.getElementById('view-rules');
        if (!view || !view.classList.contains('active')) return;
        const sections = view.querySelectorAll('.rule-section');
        const links = view.querySelectorAll('.toc-link');
        let currentIdx = 0;
        sections.forEach((sec, i) => {
            if (sec.getBoundingClientRect().top <= 120) currentIdx = i;
        });
        links.forEach((l, i) => l.classList.toggle('active', i === currentIdx));
    }
    window.addEventListener('scroll', () => { updateRuleSpy(); }, { passive: true });
    
    const SET_INFO = {
        'all':       { eyebrow:'The Complete Compendium', title:'All Cards', sub:'Every Card · All Sets', tab:null, parent:'tab-boosters' },
        'new-hope':  { eyebrow:'Booster Pack #001 · 1977', title:'A New Hope', sub:'The Rebellion Begins', tab:'tab-newhope', parent:'tab-boosters' },
        'shadows':   { eyebrow:'Booster Pack #002 · 1978', title:'Shadows of the Empire', sub:'The Hunt Beyond the Screen', tab:'tab-shadows', parent:'tab-boosters' },
        'power':     { eyebrow:'Booster Pack #003 · Late 1978', title:'Power of the Force', sub:'Life Day · The Wheel · The First Bounty Hunter', tab:'tab-power', parent:'tab-boosters' },
        'force-training': { eyebrow:'Booster Pack #004 · 1980', title:'Force Training', sub:'The Empire Strikes Back · Dagobah · Bespin · Hoth', tab:'tab-force-training', parent:'tab-boosters' },
        'most-wanted': { eyebrow:'Booster Pack #005 · 1982', title:'Most Wanted', sub:'Episodes IV & V · Enter the Bounty Hunters', tab:'tab-most-wanted', parent:'tab-boosters' },
        'revenge-promo': { eyebrow:'Cinema Promo · December 1982', title:'Revenge of the Jedi', sub:'8 Teaser-Trailer Promo Cards · The Original Title', tab:'tab-revenge-promo', parent:'tab-promo' },
        'dark-forces-promo': { eyebrow:'Video Game Promo · February 1995', title:'Dark Forces', sub:'4 Promo Cards · LucasArts\' First Shooter · Kyle Katarn', tab:'tab-dark-forces-promo', parent:'tab-promo' },
        'phantom-promo': { eyebrow:'Cinema Promo · January 1999', title:'The Phantom Menace', sub:'4 Teaser Promo Cards · The Prequel Era Begins', tab:'tab-phantom-promo', parent:'tab-promo' },
        'aotc-promo': { eyebrow:'Cinema Promo · November 2001', title:'Attack of the Clones', sub:'4 Teaser Promo Cards · The Clone War Begins', tab:'tab-aotc-promo', parent:'tab-promo' },
        'return-jedi': { eyebrow:'Booster Pack #006 · 1983', title:'Return of the Jedi', sub:'The Saga Concludes · Jabba\'s Palace · Endor · The Throne Room', tab:'tab-return-jedi', parent:'tab-boosters' },
        'tales-galaxy': { eyebrow:'Booster Pack #007 · 1985', title:'Tales of the Galaxy', sub:'The Expanded Universe Begins · Droids · Ewoks · Smugglers', tab:'tab-tales-galaxy', parent:'tab-boosters' },
        'heir-empire': { eyebrow:'Booster Pack #008 · 1991', title:'Heir to the Empire', sub:'The EU Reborn · Thrawn · Mara Jade · The Reborn Emperor', tab:'tab-heir-empire', parent:'tab-boosters' },
        'phantom-menace': { eyebrow:'Booster Pack #009 · May 1999', title:'The Phantom Menace', sub:'The Prequels Begin · Republic vs CIS · Saber Battles', tab:'tab-phantom-menace', parent:'tab-boosters' },
        'new-jedi-order': { eyebrow:'Booster Pack #010 · 2000', title:'The New Jedi Order', sub:'The Vong War Begins · Dual-Faction Cards · A New Generation', tab:'tab-new-jedi-order', parent:'tab-boosters' },
        'attack-clones': { eyebrow:'Booster Pack #011 · May 2002', title:'Children of Kamino', sub:'Attack of the Clones · Clone Synergy · Geonosis Arena', tab:'tab-attack-clones', parent:'tab-boosters' }
    };
    
    function showBrowse(set) {
        currentSet = set;
        // reset filters
        activeFilter = 'all'; typeFilter = null; searchText = '';
        const info = SET_INFO[set];
        document.getElementById('browse-eyebrow').textContent = info.eyebrow;
        document.getElementById('browse-title').textContent = info.title;
        document.getElementById('browse-subtitle').textContent = info.sub;
        // build the filter buttons for the cards actually in this set
        buildFilterButtons(set);
        const sb = document.querySelector('.search-box'); if (sb) sb.value = '';
        
        showView('browse');
        document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
        if (info.tab) { const el = document.getElementById(info.tab); if (el) el.classList.add('active'); }
        if (info.parent) { const pel = document.getElementById(info.parent); if (pel) pel.classList.add('active'); }
        closeNavDropdowns();
        renderCards();
    }
    
    // Returns a card's faction(s) as an array, supporting dual-faction cards
    // (card.faction may be a string or an array of strings).
    function factions(card) {
        return Array.isArray(card.faction) ? card.faction : [card.faction];
    }
    
    // Display info for each non-Force faction: short tag class/label and full modal label
    const FACTION_TAG_INFO = {
        'rebel':          { cls: 'tag-rebel',    short: 'Rebel',    full: 'Rebel Alliance' },
        'empire':         { cls: 'tag-empire',   short: 'Empire',   full: 'Galactic Empire' },
        'republic':       { cls: 'tag-republic', short: 'Republic', full: 'Galactic Republic' },
        'separatist':     { cls: 'tag-cis',      short: 'CIS',      full: 'Separatist Alliance (CIS)' },
        'bounty-hunter':  { cls: 'tag-bounty',   short: 'Bounty',   full: 'Bounty Hunter' },
        'new-jedi-order': { cls: 'tag-njo',      short: 'NJO',      full: 'New Jedi Order' }
    };
    // Build faction tag spans for a card (one per faction; 'force' and HQ have none)
    function factionTagsHtml(card, useFullLabel) {
        if (card.type === 'HQ') return '';
        return factions(card).filter(f => f !== 'force').map(f => {
            const info = FACTION_TAG_INFO[f];
            if (!info) return '';
            return `<span class="tag ${info.cls}">${useFullLabel ? info.full : info.short}</span>`;
        }).join('');
    }
    
    // The faction filters available, in display order
    const FACTION_FILTERS = [
        { key: 'rebel',    label: 'Rebel',         match: c => factions(c).includes('rebel') },
        { key: 'empire',   label: 'Empire',        match: c => factions(c).includes('empire') },
        { key: 'republic', label: 'Republic',      match: c => factions(c).includes('republic') },
        { key: 'cis',      label: 'Separatists',   match: c => factions(c).includes('separatist') },
        { key: 'njo',      label: 'New Jedi Order',match: c => factions(c).includes('new-jedi-order') },
        { key: 'bounty',   label: 'Bounty Hunters',match: c => factions(c).includes('bounty-hunter') },
        { key: 'force',    label: 'Force Powers',  match: c => factions(c).includes('force') },
        { key: 'hq',       label: 'HQ Cards',      match: c => c.type === 'HQ' }
    ];
    const TYPE_FILTERS = ['Unit','Location','Vehicle','Equipment'];
    const FILTER_ACTIVE_CLASS = {
        all:'active', rebel:'rebel-active', empire:'empire-active', force:'force-active',
        bounty:'bounty-active', republic:'republic-active', cis:'cis-active',
        njo:'njo-active', hq:'active'
    };
    
    // Cards belonging to the currently-browsed set. Deck-exclusive cards have no
    // booster set of their own, so they appear only in the "All Cards" view.
    function cardsInCurrentSet() {
        return CARDS.filter(c => currentSet === 'all' ? true : c.set === currentSet);
    }
    
    // Build only the filter buttons relevant to the cards in this set
    function buildFilterButtons(set) {
        const pool = cardsInCurrentSet();
        const facWrap = document.getElementById('faction-filters');
        const typeWrap = document.getElementById('type-filters');
        if (!facWrap || !typeWrap) return;
        
        // Faction filters: always "All", then only those with at least one card present
        let facHtml = `<button class="filter-btn active" onclick="setFilter('all', this)">All</button>`;
        FACTION_FILTERS.forEach(f => {
            if (pool.some(f.match)) {
                facHtml += `<button class="filter-btn" id="btn-${f.key}" onclick="setFilter('${f.key}', this)">${f.label}</button>`;
            }
        });
        facWrap.innerHTML = facHtml;
        
        // Type filters: only those present in this set
        let typeHtml = '';
        TYPE_FILTERS.forEach(t => {
            if (pool.some(c => c.type === t)) {
                const tlabel = t === 'Equipment' ? 'Equipment' : t + 's';
                typeHtml += `<button class="filter-btn" onclick="setTypeFilter('${t}', this)">${tlabel}</button>`;
            }
        });
        typeWrap.innerHTML = typeHtml;
    }
    
    // ═══ FILTERING ═══
    function getFilteredCards() {
        return CARDS.filter(c => {
            // Deck-exclusive cards have no booster set — show them only in "All Cards".
            if (c.set === 'deck-exclusive' && currentSet !== 'all') return false;
            const matchSet = currentSet === 'all' || c.set === currentSet;
            const cfacs = factions(c);
            const matchFaction = activeFilter === 'all'
                    || (activeFilter === 'rebel' && cfacs.includes('rebel'))
                    || (activeFilter === 'empire' && cfacs.includes('empire'))
                    || (activeFilter === 'force' && cfacs.includes('force'))
                    || (activeFilter === 'bounty' && cfacs.includes('bounty-hunter'))
                    || (activeFilter === 'republic' && cfacs.includes('republic'))
                    || (activeFilter === 'cis' && cfacs.includes('separatist'))
                    || (activeFilter === 'njo' && cfacs.includes('new-jedi-order'))
                    || (activeFilter === 'hq' && c.type === 'HQ');
            const matchType = !typeFilter || c.type === typeFilter || c.subtype === typeFilter;
            const matchSearch = !searchText
                    || c.name.toLowerCase().includes(searchText)
                    || (c.effect || '').toLowerCase().includes(searchText)
                    || (c.keywords || []).join(' ').toLowerCase().includes(searchText);
            return matchSet && matchFaction && matchType && matchSearch;
        });
    }
    
    function setFilter(filter, btn) {
        activeFilter = filter;
        // clear active state from ALL faction buttons (every possible active class)
        document.querySelectorAll('#faction-filters .filter-btn').forEach(b => {
            b.classList.remove('active','rebel-active','empire-active','force-active','bounty-active','republic-active','cis-active','njo-active');
        });
        btn.classList.add(FILTER_ACTIVE_CLASS[filter] || 'active');
        renderCards();
    }
    
    function setTypeFilter(type, btn) {
        if (typeFilter === type) {
            typeFilter = null;
            btn.classList.remove('active');
        } else {
            typeFilter = type;
            // only one type filter active at a time
            document.querySelectorAll('#type-filters .filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }
        renderCards();
    }
    
    function searchCards(val) {
        searchText = val.toLowerCase();
        renderCards();
    }
    function artClass(card) {
        if (card.type === 'HQ') return 'art-hq';
        const fac = factions(card)[0]; // primary faction drives the art
        if (fac === 'force') return 'art-force';
        if (fac === 'bounty-hunter') return 'art-bounty';
        if (fac === 'republic') return 'art-republic';
        if (fac === 'separatist') return 'art-cis';
        if (fac === 'rebel') {
            if (card.type === 'Location') return 'art-rebel-location';
            if (card.type === 'Vehicle') return 'art-rebel-vehicle';
            if (card.subtype === 'Hero' || card.subtype === 'Villain') return 'art-rebel-hero';
            return 'art-rebel-unit';
        }
        if (fac === 'empire') {
            if (card.type === 'Location') return 'art-empire-location';
            if (card.type === 'Vehicle') return 'art-empire-vehicle';
            return 'art-empire-unit';
        }
        return '';
    }
    
    function buildStatBox(label, value, cls) {
        return `<div class="stat-box ${cls}"><span class="stat-label">${label}</span><span class="stat-value">${value}</span></div>`;
    }
    
    // Safe text escape — prevents any card text from breaking HTML structure
    function esc(str) {
        if (!str && str !== 0) return '';
        return String(str)
                .replace(/&/g,'&amp;')
                .replace(/</g,'&lt;')
                .replace(/>/g,'&gt;')
                .replace(/"/g,'&quot;')
                .replace(/'/g,'&#39;');
    }
    
    // Escape text but allow [TAG] spans through
    function escEffect(str) {
        if (!str) return '';
        return esc(str).replace(/\[([^\]]+)\]/g, '<span class="effect-label">$1</span>');
    }
    
    function escEffectBold(str) {
        if (!str) return '';
        return esc(str).replace(/\[([^\]]+)\]/g, '<strong style="color:var(--gold-dim)">[$1]</strong>');
    }
    
    
    // ═══ CARD RENDERING ═══
    function buildCard(card, qty) {
        const _primaryFac = factions(card)[0];
        const factionClass = card.type === 'HQ' ? 'hq'
                : _primaryFac === 'force' ? 'force'
                        : _primaryFac === 'bounty-hunter' ? 'bounty'
                                : _primaryFac === 'separatist' ? 'cis'
                                        : _primaryFac === 'new-jedi-order' ? 'njo'
                                                : _primaryFac;
        
        let statsHtml = '';
        if (card.hp !== undefined) statsHtml += buildStatBox('HP',''+card.hp,'stat-hp');
        if (card.atk !== undefined) statsHtml += buildStatBox('ATK',''+card.atk,'stat-atk');
        if (card.fs !== undefined) statsHtml += buildStatBox('FS',''+card.fs,'stat-fs');
        if (card.dur !== undefined) statsHtml += buildStatBox('DUR',''+card.dur,'stat-dur');
        if (card.range) statsHtml += buildStatBox('RANGE', card.range === 'Ranged' ? 'RNG' : 'MEL','stat-range');
        if (card.slots) statsHtml += buildStatBox('SLOTS',''+card.slots,'stat-slots');
        if (card.timing) statsHtml += buildStatBox('TIMING', card.timing.substring(0,4).toUpperCase(),'stat-range');
        const statsGrid = statsHtml ? `<div class="stats-grid">${statsHtml}</div>` : '';
        
        const keywords = (card.keywords||[]).map(k => {
            const cls = k==='Legendary' ? 'tag-legendary' : k==='Evolution' ? 'tag-evolution' : k==='Duelist' ? 'tag-duelist' : 'tag-keyword';
            return `<span class="tag ${cls}">${esc(k)}</span>`;
        }).join('');
        
        const factionTag = factionTagsHtml(card, false);
        const typeTag = `<span class="tag tag-type">${esc(card.subtype || card.type)}</span>`;
        
        let hqExtra = '';
        if (card.type === 'HQ') {
            const pct = ((card.dur - 20) / 10) * 100;
            hqExtra = `<div class="hq-dur"><span class="hq-dur-label">DUR</span><div class="hq-dur-bar"><div class="hq-dur-fill" style="width:${Math.max(30,pct)}%"></div></div><span class="hq-dur-val">${card.dur}</span></div>`;
        }
        
        const effectRaw = card.effect || '';
        const effectPreview = escEffect(effectRaw.substring(0, 170)) + (effectRaw.length > 170 ? '…' : '');
        const qtyBadge = qty ? `<div class="quantity-badge">${qty}</div>` : '';
        
        return `<div class="card ${factionClass}" data-id="${card.id}" onclick="openModal(this.dataset.id)">
      ${qtyBadge}
      <div class="card-inner">
        <div class="card-header">
          <div class="card-name">${esc(card.name)}</div>
          <div class="force-cost">${card.cost}</div>
        </div>
        <div class="card-art ${artClass(card)}"><span class="card-art-icon">${card.icon}</span></div>
        <div class="card-meta-row">${factionTag}${typeTag}${keywords}</div>
        ${hqExtra}
        ${statsGrid}
        <div class="effect-text">${effectPreview}</div>
        <div class="faction-stripe"></div>
      </div>
    </div>`;
    }
    
    function renderCards() {
        const filtered = getFilteredCards();
        const grid = document.getElementById('card-grid');
        document.getElementById('card-count').textContent = `${filtered.length} cards`;
        grid.innerHTML = filtered.map(c => buildCard(c)).join('');
    }
    
    function openModal(id) {
        const card = CARDS.find(c => c.id === id);
        if (!card) return;
        const _primaryFac = factions(card)[0];
        const factionClass = card.type === 'HQ' ? 'hq'
                : _primaryFac === 'force' ? 'force'
                        : _primaryFac === 'bounty-hunter' ? 'bounty'
                                : _primaryFac === 'separatist' ? 'cis'
                                        : _primaryFac === 'new-jedi-order' ? 'njo'
                                                : _primaryFac;
        
        let statsHtml = '';
        if (card.hp !== undefined) statsHtml += buildStatBox('HP',''+card.hp,'stat-hp');
        if (card.atk !== undefined) statsHtml += buildStatBox('ATK',''+card.atk,'stat-atk');
        if (card.fs !== undefined) statsHtml += buildStatBox('FS',''+card.fs,'stat-fs');
        if (card.dur !== undefined) statsHtml += buildStatBox('DUR',''+card.dur,'stat-dur');
        if (card.range) statsHtml += buildStatBox('RANGE', card.range === 'Ranged' ? 'RNG' : 'MEL','stat-range');
        if (card.slots) statsHtml += buildStatBox('SLOTS',''+card.slots,'stat-slots');
        if (card.cost !== undefined) statsHtml += buildStatBox('COST',''+card.cost,'stat-fs');
        if (card.timing) statsHtml += buildStatBox('TIMING',card.timing.substring(0,4).toUpperCase(),'stat-range');
        
        let hqSection = '';
        if (card.type === 'HQ') {
            hqSection = `
      <div class="modal-effect"><div style="margin-bottom:8px;font-family:&quot;Share Tech Mono&quot;,monospace;font-size:10px;color:var(--gold-dim);letter-spacing:1px;">FACTION BONUS</div>${esc(card.factionBonus)}</div>
      <div class="modal-effect"><div style="margin-bottom:8px;font-family:&quot;Share Tech Mono&quot;,monospace;font-size:10px;color:var(--gold-dim);letter-spacing:1px;">PASSIVE</div>${esc(card.passive)}</div>
      <div class="modal-effect"><div style="margin-bottom:8px;font-family:&quot;Share Tech Mono&quot;,monospace;font-size:10px;color:var(--gold-dim);letter-spacing:1px;">ACTIVE</div>${esc(card.active)}</div>`;
        }
        
        const keywords = (card.keywords||[]).map(k => {
            const cls = k==='Legendary' ? 'tag-legendary' : k==='Evolution' ? 'tag-evolution' : k==='Duelist' ? 'tag-duelist' : 'tag-keyword';
            return `<span class="tag ${cls}" style="margin-right:4px;">${esc(k)}</span>`;
        }).join('');
        
        const nameColor = card.type==='HQ' ? 'var(--gold)' : card.faction==='rebel' ? '#E8E8E8' : card.faction==='empire' ? '#C8DCF0' : card.faction==='bounty-hunter' ? '#E8C49A' : '#D4B0E8';
        const factionTagModal = factionTagsHtml(card, true);
        
        const setName = card.set === 'new-hope' ? 'A New Hope' : card.set === 'shadows' ? 'Shadows of the Empire' : card.set === 'power' ? 'Power of the Force' : card.set === 'force-training' ? 'Force Training' : card.set === 'most-wanted' ? 'Most Wanted' : card.set === 'revenge-promo' ? 'Revenge of the Jedi (Promo)' : card.set === 'dark-forces-promo' ? 'Dark Forces (Promo)' : card.set === 'phantom-promo' ? 'The Phantom Menace (Promo)' : card.set === 'aotc-promo' ? 'Attack of the Clones (Promo)' : card.set === 'return-jedi' ? 'Return of the Jedi' : card.set === 'tales-galaxy' ? 'Tales of the Galaxy' : card.set === 'heir-empire' ? 'Heir to the Empire' : card.set === 'phantom-menace' ? 'The Phantom Menace' : card.set === 'new-jedi-order' ? 'The New Jedi Order' : card.set === 'attack-clones' ? 'Children of Kamino' : card.set === 'deck-exclusive' ? (card.deckExclusive === 'empire-strikes-back' ? 'ESB Promo Deck' : 'Deck Exclusive') : '';
        const setTag = setName ? `<span class="tag tag-type" style="border-color:rgba(241,196,15,0.3);color:var(--gold-dim);">${esc(setName)}</span>` : '';
        
        const src = cardSource(card);
        const sourceBlock = src ? `<div class="modal-source"><span class="ms-label">SOURCE</span>${esc(src)}</div>` : '';
        
        // Evolution stages (for Evolution-keyword cards)
        let evolutionBlock = '';
        if (card.evolution && card.evolution.length) {
            const stageColors = ['#7FB3D5', '#E8A87C', '#82E0AA'];
            evolutionBlock = `<div class="evo-track">
      <div class="evo-label">⮞ EVOLUTION — ${card.evolution.length} STAGES</div>` +
                    card.evolution.map((st, i) => {
                        const col = stageColors[i % stageColors.length];
                        const statline = [
                            st.hp!==undefined?`HP ${st.hp}`:null,
                            st.atk!==undefined?`ATK ${st.atk}`:null,
                            st.fs!==undefined?`FS ${st.fs}`:null
                        ].filter(Boolean).join(' · ');
                        return `<div class="evo-stage" style="border-left-color:${col}">
          <div class="evo-stage-head"><span class="evo-stage-num" style="background:${col}">${st.stage}</span>
          <span class="evo-stage-name" style="color:${col}">${esc(st.name)}</span>
          <span class="evo-stage-stats">${esc(statline)}</span></div>
          <div class="evo-stage-effect">${escEffectBold(st.effect)}</div>
        </div>`;
                    }).join('') +
                    `</div>`;
        }
        
        document.getElementById('modal-body').innerHTML =
                `<div style="margin-bottom:4px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">${factionTagModal}<span class="tag tag-type">${esc(card.subtype||card.type)}</span>${setTag}${keywords}</div>
    <h2 style="color:${nameColor};margin-top:12px;">${esc(card.name)}</h2>
    <div class="modal-sub">${esc(card.type.toUpperCase())} &middot; FORCE COST: ${card.cost}</div>
    <div class="modal-stats">${statsHtml}</div>
    ${hqSection}
    ${card.effect ? `<div class="modal-effect">${escEffectBold(card.effect)}</div>` : ''}
    ${evolutionBlock}
    ${sourceBlock}
    ${card.lore ? `<div class="modal-lore">&ldquo;${esc(card.lore)}&rdquo;</div>` : ''}
    <div class="faction-stripe ${factionClass}" style="margin-top:20px;height:3px;border-radius:2px;"></div>`;
        
        document.getElementById('modal').classList.add('open');
    }
    
    function closeModal(e) { if (e.target === document.getElementById('modal')) closeModalDirect(); }
    function closeModalDirect() { document.getElementById('modal').classList.remove('open'); }
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModalDirect(); });
    
    // ═══ DECK RENDERING ═══
    function showDeck(deckId) {
        const deck = DECKS[deckId];
        if (!deck) return;
        const hq = CARDS.find(c => c.id === deck.hqId);
        
        const header = document.getElementById('deck-header');
        header.className = 'deck-header ' + deck.faction;
        document.getElementById('deck-title').textContent = deck.name;
        document.getElementById('deck-release').textContent = deck.release ? ('Released ' + deck.release) : '';
        document.getElementById('deck-sub').textContent = deck.sub;
        
        // Build the card list with quantities
        const entries = Object.entries(deck.cards).map(([id,qty]) => ({ card: CARDS.find(c=>c.id===id), qty }))
                .filter(e => e.card);
        
        const totalCards = entries.reduce((s,e)=>s+e.qty,0);
        const unitCount = entries.filter(e=>e.card.type==='Unit').reduce((s,e)=>s+e.qty,0);
        const locCount = entries.filter(e=>e.card.type==='Location').reduce((s,e)=>s+e.qty,0);
        const vehEquipCount = entries.filter(e=>e.card.type==='Vehicle'||e.card.type==='Equipment').reduce((s,e)=>s+e.qty,0);
        const fpCount = entries.filter(e=>e.card.type==='Force Power').reduce((s,e)=>s+e.qty,0);
        
        document.getElementById('deck-stats').innerHTML = `
    <div class="deck-stat"><div class="ds-num">${totalCards}</div><div class="ds-lbl">Deck Cards</div></div>
    <div class="deck-stat"><div class="ds-num">${unitCount}</div><div class="ds-lbl">Units</div></div>
    <div class="deck-stat"><div class="ds-num">${locCount}</div><div class="ds-lbl">Locations</div></div>
    <div class="deck-stat"><div class="ds-num">${vehEquipCount}</div><div class="ds-lbl">Veh / Equip</div></div>
    <div class="deck-stat"><div class="ds-num">${fpCount}</div><div class="ds-lbl">Force Powers</div></div>
  `;
        
        // Group by type for display
        const order = ['HQ','Unit','Location','Vehicle','Equipment','Force Power'];
        const labels = {'HQ':'Headquarters','Unit':'Units','Location':'Locations','Vehicle':'Vehicles','Equipment':'Equipment','Force Power':'Force Powers'};
        let html = '';
        
        // HQ section first
        html += `<div class="deck-section-title">${labels['HQ']}</div>`;
        html += `<div class="grid">${buildCard(hq)}</div>`;
        
        order.slice(1).forEach(type => {
            const group = entries.filter(e => e.card.type === type)
                    .sort((a,b)=> (b.card.deckExclusive?1:0)-(a.card.deckExclusive?1:0) || (a.card.cost-b.card.cost));
            if (!group.length) return;
            const cnt = group.reduce((s,e)=>s+e.qty,0);
            html += `<div class="deck-section-title">${labels[type]} <span style="color:var(--text-dim);font-size:11px;">(${cnt})</span></div>`;
            html += `<div class="grid">${group.map(e => buildCard(e.card, e.qty)).join('')}</div>`;
        });
        
        // Promo cards — shown separately, not part of the 40-card deck
        if (deck.promoCards && deck.promoCards.length) {
            const promos = deck.promoCards.map(id => CARDS.find(c => c.id === id)).filter(Boolean);
            html += `<div class="deck-section-title" style="margin-top:32px;">
      Promotional Preview Cards
      <span style="font-family:'Share Tech Mono',monospace;font-size:10px;color:var(--rebel-orange);font-weight:400;letter-spacing:1px;margin-left:8px;">— Not part of the 40-card playable deck</span>
    </div>`;
            html += `<div style="position:relative;z-index:5;max-width:1500px;margin:0 auto;padding:0 24px 8px;font-family:'Rajdhani',sans-serif;font-size:14px;color:rgba(236,240,241,0.55);line-height:1.6;">
      These cards are included in the box as a preview of what is coming in the next film.
      They cannot be added to a legal 40-card deck until an official booster featuring them is released.
    </div>`;
            html += `<div class="grid">${promos.map(c => buildCard(c)).join('')}</div>`;
        }
        
        document.getElementById('deck-content').innerHTML = html;
        showView('deck');
    }
    
    // ═══ INIT ═══
    function initCounts() {
        const nh = CARDS.filter(c => c.set==='new-hope').length;
        const sh = CARDS.filter(c => c.set==='shadows').length;
        const pw = CARDS.filter(c => c.set==='power').length;
        document.getElementById('count-newhope').textContent = nh + ' cards';
        document.getElementById('count-shadows').textContent = sh + ' cards';
        document.getElementById('count-power').textContent = pw + ' cards';
        const ft = CARDS.filter(c => c.set==='force-training').length;
        document.getElementById('count-force-training').textContent = ft + ' cards';
        const mw = CARDS.filter(c => c.set==='most-wanted').length;
        document.getElementById('count-most-wanted').textContent = mw + ' cards';
        const rp = CARDS.filter(c => c.set==='revenge-promo').length;
        document.getElementById('count-revenge-promo').textContent = rp + ' cards';
        const df = CARDS.filter(c => c.set==='dark-forces-promo').length;
        document.getElementById('count-dark-forces-promo').textContent = df + ' cards';
        const tpm = CARDS.filter(c => c.set==='phantom-promo').length;
        document.getElementById('count-phantom-promo').textContent = tpm + ' cards';
        const aotc = CARDS.filter(c => c.set==='aotc-promo').length;
        document.getElementById('count-aotc-promo').textContent = aotc + ' cards';
        const rj = CARDS.filter(c => c.set==='return-jedi').length;
        document.getElementById('count-return-jedi').textContent = rj + ' cards';
        const tg = CARDS.filter(c => c.set==='tales-galaxy').length;
        document.getElementById('count-tales-galaxy').textContent = tg + ' cards';
        const hte = CARDS.filter(c => c.set==='heir-empire').length;
        document.getElementById('count-heir-empire').textContent = hte + ' cards';
        const ep1 = CARDS.filter(c => c.set==='phantom-menace').length;
        document.getElementById('count-phantom-menace').textContent = ep1 + ' cards';
        const njo = CARDS.filter(c => c.set==='new-jedi-order').length;
        document.getElementById('count-new-jedi-order').textContent = njo + ' cards';
        const ac = CARDS.filter(c => c.set==='attack-clones').length;
        document.getElementById('count-attack-clones').textContent = ac + ' cards';
    }
    initCounts();
