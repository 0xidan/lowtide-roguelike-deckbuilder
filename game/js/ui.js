// LOWTIDE controller: title, tower map, combat, drafts, shop, rest, flood
// events, victory and defeat. The sea rises one step every turn: enemies
// standing in the water take double damage, but the tide drowns your
// cheapest card each turn. 72 cards · 30 Keepsakes · 20 drowned foes ·
// 12 flood events · 10 Flasks · 3 bosses · a 45-room tower.
import { CARDS, cardById, startingDeck } from './cards-data.js';
import { BOSSES } from './enemies-data.js';
import { KEEPSAKES, FLASKS, keepsakeById, flaskById } from './keepsakes-data.js';
import { EVENTS } from './events-data.js';
import { generateActMap, nodeById, ROOM_LABEL } from './map-gen.js';
import { startCombat, playCard, useFlask, endTurn, keepsakeValue } from './combat.js';
import { encounterFor, fightRewards, shopStock, applyEventFx, gainKeepsake, randomKeepsake, randomFlask } from './rewards.js';
import { combatHtml, cardHtml } from './render-combat.js';
import { mapHtml } from './render-map.js';
import { makeRng, rngInt, rngPick, seedFromText } from './rng.js';
import { loadHistory, recordRun } from './save.js';
import { sfx } from './audio.js';

const app = document.getElementById('app');
const shotMode = new URLSearchParams(location.search).get('shot');

let G = null;

function newRun(seed, depth) {
  const rng = makeRng(seed);
  G = {
    rng, seed, depth: depth || 0, screen: 'map', act: 1, floor: 0,
    hp: 72, maxHp: 72, pearls: 80, deck: startingDeck(),
    keepsakes: [], flasks: [flaskById('flask-foam')],
    keepsakeDefs: Object.fromEntries(KEEPSAKES.map((k) => [k.id, k])),
    map: generateActMap(rng, 1), currentNode: null, reachable: [],
    selectedCard: -1, targetIdx: 0, node: null, rewards: null, shop: null,
    event: null, message: '', kills: 0, cardsPlayed: 0, startedAt: Date.now(),
  };
  G.reachable = G.map[0].map((n) => n.id);
  return G;
}

function topBar() {
  if (!G) return '';
  const keeps = G.keepsakes.map((id) => {
    const k = keepsakeById(id);
    return `<span class="keep-icon" title="${k.name}: ${k.text}">${k.icon}</span>`;
  }).join('');
  return `<header class="topbar">
    <div class="logo">🌊 LOWTIDE</div>
    <div class="stat">❤ ${G.hp}/${G.maxHp}</div>
    <div class="stat">🦪 ${G.pearls} Pearls</div>
    <div class="stat">Act ${G.act}/3 · Floor ${G.floor + 1}/15</div>
    <button class="stat deck-btn" data-action="view-deck">🂠 Deck ${G.deck.length}</button>
    <div class="keeps">${keeps || '<span class="no-keep">no Keepsakes yet</span>'}</div>
    <div class="stat seed">seed ${G.seed}${G.depth ? ` · Depth ${G.depth}` : ''}</div>
  </header>`;
}

function titleHtml() {
  const history = loadHistory();
  return `<section class="title-screen">
    <div class="title-water"></div>
    <h1>LOWTIDE</h1>
    <p class="tagline">The sea rises one step every turn. Foes standing in the water
    take <b>double damage</b> — but the tide <b>drowns your cheapest card</b> each turn.</p>
    <p class="counts">72 cards · 30 Keepsakes · 20 drowned foes · 12 flood events ·
    10 Flasks · 3 bosses · a 45-room tower · 4 Depth levels</p>
    <p class="story">You are the last bell-keeper of a drowned brass-and-teal temple.
    Climb room by room, draft a deck from the flood, and ring the great bell
    before the water takes the tower — and you.</p>
    <div class="depth-row">Depth (difficulty):
      ${[0, 1, 2, 3].map((d) => `<button class="depth-btn ${d === (G?.depth || 0) ? 'on' : ''}" data-action="set-depth" data-depth="${d}">${d}</button>`).join('')}
    </div>
    <button class="big-btn" data-action="start-run">🏮 Begin the climb</button>
    <p class="history">${history.runs
      ? `Runs ${history.runs} · Victories ${history.wins} · Best floor ${history.bestFloor}/45${history.last ? ` · Last: ${history.last}` : ''}`
      : 'No runs yet. The water is patient.'}</p>
    <p class="howto">How to play: click a glowing room on the map. In a fight, click a card
    then a foe. Breath is your energy, Brace is your shield. Watch the intent bubbles,
    soak foes for double damage, and spend cheap cards before they drown.</p>
  </section>`;
}

function draftHtml() {
  const r = G.rewards;
  return `<section class="reward-screen">
    <h2>🏆 The way up is clear — draft a card</h2>
    <p class="reward-sub">+${r.pearls} Pearls${r.flask ? ` · found ${r.flask.icon} ${r.flask.name}` : ''}
    ${r.keepsake ? ` · Keepsake: ${r.keepsake.icon} <b>${r.keepsake.name}</b> — ${r.keepsake.text}` : ''}
    · your deck holds ${G.deck.length} cards</p>
    <div class="draft-row">${r.draft.map((card, i) =>
      cardHtml({ id: card.id, up: false }, { index: i, action: 'draft-card' })).join('')}</div>
    <button class="big-btn ghost" data-action="skip-draft">Skip — a thinner deck drowns slower</button>
    <p class="counts">Your deck so far: ${G.deck.map((inst) => cardById(inst.id).icon).join(' ')}
    · Keepsakes ${G.keepsakes.length}/30 · Act ${G.act} of 3</p>
  </section>`;
}

function shopHtml() {
  const s = G.shop;
  return `<section class="shop-screen">
    <h2>🦪 The Pearl Shop</h2>
    <p class="reward-sub">You hold ${G.pearls} Pearls. Thin the deck or feed it — both cost.</p>
    <div class="draft-row">${s.cards.map((item, i) => `
      <div class="shop-item">${cardHtml({ id: item.card.id, up: false }, { index: i, action: 'buy-card' })}
      <div class="price ${G.pearls < item.price ? 'cant' : ''}">🦪 ${item.price}</div></div>`).join('')}</div>
    <div class="shop-row">
      ${s.keepsakes.map((item, i) => `<button class="shop-keep" data-action="buy-keepsake" data-index="${i}">
        ${item.def.icon} <b>${item.def.name}</b><br><small>${item.def.text}</small><br>🦪 ${item.price}</button>`).join('')}
      <button class="shop-keep" data-action="buy-flask">${s.flask.def.icon} <b>${s.flask.def.name}</b>
        <br><small>${s.flask.def.text}</small><br>🦪 ${s.flask.price}</button>
      <button class="shop-keep" data-action="buy-remove">✂ <b>Cut a card</b>
        <br><small>Remove one card from your deck for good.</small><br>🦪 ${s.removePrice}</button>
    </div>
    <p class="message">${G.message}</p>
    <button class="big-btn" data-action="leave-room">Climb on ↑</button>
  </section>`;
}

function restHtml() {
  const heal = Math.round(G.maxHp * 0.3) + keepsakeValue(G, 'restHeal');
  return `<section class="room-screen">
    <div class="room-icon">🏮</div>
    <h2>A dry landing</h2>
    <p>For once, the water is below your boots. The lantern burns steady.</p>
    <div class="choice-row">
      <button class="choice" data-action="rest-heal">Rest<br><small>Heal ${heal} HP (${G.hp}/${G.maxHp})</small></button>
      <button class="choice" data-action="rest-upgrade">Tend the bell<br><small>Upgrade a card in your deck</small></button>
    </div>
  </section>`;
}

function eventHtml() {
  const ev = G.event;
  return `<section class="room-screen">
    <div class="room-icon">${ev.icon}</div>
    <h2>${ev.name}</h2>
    <p>${ev.text}</p>
    ${G.message ? `<p class="message">${G.message}</p>
      <button class="big-btn" data-action="leave-room">Climb on ↑</button>`
    : `<div class="choice-row">${ev.choices.map((c, i) =>
      `<button class="choice" data-action="event-choice" data-index="${i}">${c.label}</button>`).join('')}</div>`}
  </section>`;
}

function treasureHtml() {
  return `<section class="room-screen">
    <div class="room-icon">🎁</div>
    <h2>A drowned strongbox</h2>
    <p class="message">${G.message}</p>
    <button class="big-btn" data-action="leave-room">Climb on ↑</button>
  </section>`;
}

function deckHtml() {
  const sorted = [...G.deck].sort((a, b) => cardById(a.id).cost - cardById(b.id).cost);
  return `<section class="deck-screen">
    <h2>Your deck — ${G.deck.length} cards</h2>
    <div class="deck-grid">${sorted.map((inst, i) =>
      cardHtml(inst, { index: i, action: G.pickMode ? 'pick-deck-card' : 'noop' })).join('')}</div>
    ${G.pickMode ? `<p class="hint">${G.pickMode === 'remove'
      ? 'Click a card to cut it from your deck forever.'
      : 'Click a card to upgrade it (+3 damage / Brace / heal).'}</p>`
    : '<button class="big-btn" data-action="close-deck">Back</button>'}
  </section>`;
}

function endHtml(won) {
  const floorReached = (G.act - 1) * 15 + G.floor + 1;
  return `<section class="room-screen end-screen">
    <div class="room-icon">${won ? '🔔' : '🌊'}</div>
    <h2>${won ? 'The great bell rings!' : 'The water takes you'}</h2>
    <p>${won
      ? 'Dawn over a drowned temple. The tide, for once, goes out.'
      : `You reached floor ${floorReached} of 45, Act ${G.act}. ${G.deathCause || 'The flood was faster.'}`}</p>
    <p class="counts">Deck ${G.deck.length} cards · Keepsakes ${G.keepsakes.length} ·
    Pearls ${G.pearls} · Foes sunk ${G.kills} · Cards played ${G.cardsPlayed}</p>
    <button class="big-btn" data-action="start-run">🏮 New run (instant restart)</button>
    <button class="big-btn ghost" data-action="to-title">Title</button>
  </section>`;
}

function render() {
  const screens = {
    title: titleHtml, map: () => mapHtml(G), combat: () => combatHtml(G),
    draft: draftHtml, shop: shopHtml, rest: restHtml, event: eventHtml,
    treasure: treasureHtml, deck: deckHtml,
    victory: () => endHtml(true), defeat: () => endHtml(false),
  };
  app.innerHTML = (G && G.screen !== 'title' ? topBar() : '') + screens[G ? G.screen : 'title']();
  positionFloaters();
}

function positionFloaters() {
  document.querySelectorAll('.floater').forEach((el) => {
    const target = el.dataset.floater;
    const anchor = target === 'player'
      ? document.querySelector('.keeper')
      : document.querySelector(`[data-enemy="${target.replace('enemy-', '')}"]`)
        || document.querySelectorAll('.enemy')[Number(target.replace('enemy-', ''))];
    if (anchor) {
      const r = anchor.getBoundingClientRect();
      el.style.left = `${r.left + r.width / 2}px`;
      el.style.top = `${r.top + 6}px`;
    }
    setTimeout(() => el.remove(), 1400);
  });
  if (G && G.combat) G.combat.floaters = [];
}

function afterRoom() {
  G.message = '';
  G.pickMode = null;
  if (G.node && G.node.type === 'boss') {
    if (G.act >= 3) { finishRun(true); return; }
    G.act += 1;
    G.floor = 0;
    G.map = generateActMap(G.rng, G.act);
    G.currentNode = null;
    G.reachable = G.map[0].map((n) => n.id);
    G.hp = Math.min(G.maxHp, G.hp + Math.round(G.maxHp * 0.25));
    G.screen = 'map';
    render();
    return;
  }
  G.screen = 'map';
  render();
}

function finishRun(won) {
  G.screen = won ? 'victory' : 'defeat';
  if (!shotMode) {
    recordRun(won, (G.act - 1) * 15 + G.floor + 1,
      won ? 'rang the great bell' : (G.deathCause || 'drowned'));
  }
  render();
}

function enterNode(node) {
  node.visited = true;
  G.currentNode = node.id;
  G.floor = node.floor;
  G.node = node;
  G.reachable = [...node.next];
  G.message = '';
  if (node.type === 'combat' || node.type === 'elite' || node.type === 'boss') {
    startCombat(G, encounterFor(G, node));
    G.selectedCard = -1;
    G.screen = 'combat';
  } else if (node.type === 'shop') {
    G.shop = shopStock(G);
    G.screen = 'shop';
  } else if (node.type === 'rest') {
    G.screen = 'rest';
  } else if (node.type === 'event') {
    G.event = rngPick(G.rng, EVENTS);
    G.screen = 'event';
  } else if (node.type === 'treasure') {
    const pearls = rngInt(G.rng, 30, 60) + keepsakeValue(G, 'treasureBonus');
    G.pearls += pearls;
    const def = randomKeepsake(G);
    G.message = `+${pearls} Pearls.` + (def ? ' ' + gainKeepsake(G, def.id) : '');
    sfx.pearl();
    G.screen = 'treasure';
  }
  render();
}

function combatSettled() {
  const C = G.combat;
  if (!C.over) return false;
  G.kills += C.enemies.filter((e) => e.hp <= 0).length;
  if (!C.won) {
    const killer = C.enemies.find((e) => e.hp > 0);
    G.deathCause = killer ? `Sunk by ${killer.name} on Act ${G.act}, floor ${G.floor + 1}.` : 'Drowned.';
    setTimeout(() => finishRun(false), 900);
    return true;
  }
  G.rewards = fightRewards(G, G.node);
  G.pearls += G.rewards.pearls;
  const heal = 3 + keepsakeValue(G, 'healAfterFight'); // lantern warmth
  G.hp = Math.min(G.maxHp, G.hp + heal);
  if (G.rewards.keepsake) gainKeepsake(G, G.rewards.keepsake.id);
  if (G.rewards.flask && G.flasks.length < 3) G.flasks.push(G.rewards.flask);
  else G.rewards.flask = null;
  setTimeout(() => { G.screen = 'draft'; render(); }, 900);
  return true;
}

function tryPlay(handIdx, targetIdx) {
  const before = G.combat.hand.length;
  if (playCard(G, handIdx, targetIdx ?? G.targetIdx)) {
    G.cardsPlayed += 1;
    G.selectedCard = -1;
  } else if (before === G.combat.hand.length) {
    G.selectedCard = handIdx;
  }
  render();
  combatSettled();
}

const actions = {
  'set-depth': (el) => { if (!G) newRun(1, 0); G.depth = Number(el.dataset.depth); G.screen = 'title'; render(); },
  'start-run': () => {
    const depth = G ? G.depth : 0;
    newRun(Math.floor(Math.random() * 900000) + 1000, depth);
    if (depth > 0) { G.maxHp -= depth * 5; G.hp = G.maxHp; }
    sfx.bell();
    render();
  },
  'to-title': () => { G.screen = 'title'; render(); },
  'enter-node': (el) => {
    const node = nodeById(G.map, el.dataset.id);
    if (node && G.reachable.includes(node.id)) enterNode(node);
  },
  'play-card': (el) => {
    const idx = Number(el.dataset.index);
    const card = cardById(G.combat.hand[idx].id);
    const needsTarget = card.fx.dmg || card.fx.mark || card.fx.lower || card.fx.stun;
    if (needsTarget && G.combat.enemies.filter((e) => e.hp > 0).length > 1
      && G.selectedCard !== idx) {
      G.selectedCard = idx;
      render();
    } else {
      tryPlay(idx, G.targetIdx);
    }
  },
  'target-enemy': (el) => {
    G.targetIdx = Number(el.dataset.index);
    if (G.selectedCard >= 0) tryPlay(G.selectedCard, G.targetIdx);
    else render();
  },
  'use-flask': (el) => {
    if (useFlask(G, Number(el.dataset.index), G.targetIdx)) render();
    combatSettled();
  },
  'end-turn': () => { endTurn(G); G.selectedCard = -1; render(); combatSettled(); },
  'draft-card': (el) => {
    const card = G.rewards.draft[Number(el.dataset.index)];
    G.deck.push({ id: card.id, up: false });
    sfx.card();
    afterRoom();
  },
  'skip-draft': () => afterRoom(),
  'buy-card': (el) => {
    const item = G.shop.cards[Number(el.dataset.index)];
    if (!item || item.sold) return;
    if (G.pearls < item.price) { G.message = 'Not enough Pearls.'; render(); return; }
    G.pearls -= item.price;
    G.deck.push({ id: item.card.id, up: false });
    item.sold = true;
    G.message = `${item.card.name} joins your deck.`;
    sfx.pearl();
    render();
  },
  'buy-keepsake': (el) => {
    const item = G.shop.keepsakes[Number(el.dataset.index)];
    if (!item || item.sold) return;
    if (G.pearls < item.price) { G.message = 'Not enough Pearls.'; render(); return; }
    G.pearls -= item.price;
    item.sold = true;
    G.message = gainKeepsake(G, item.def.id);
    render();
  },
  'buy-flask': () => {
    const item = G.shop.flask;
    if (item.sold) return;
    if (G.flasks.length >= 3) { G.message = 'Your flask belt is full (3).'; render(); return; }
    if (G.pearls < item.price) { G.message = 'Not enough Pearls.'; render(); return; }
    G.pearls -= item.price;
    item.sold = true;
    G.flasks.push(item.def);
    G.message = `${item.def.name} on your belt.`;
    render();
  },
  'buy-remove': () => {
    if (G.pearls < G.shop.removePrice) { G.message = 'Not enough Pearls.'; render(); return; }
    G.pearls -= G.shop.removePrice;
    G.pickMode = 'remove';
    G.returnScreen = 'shop';
    G.screen = 'deck';
    render();
  },
  'leave-room': () => afterRoom(),
  'rest-heal': () => {
    const heal = Math.round(G.maxHp * 0.3) + keepsakeValue(G, 'restHeal');
    G.hp = Math.min(G.maxHp, G.hp + heal);
    afterRoom();
  },
  'rest-upgrade': () => {
    G.pickMode = 'upgrade';
    G.returnScreen = 'rest';
    G.screen = 'deck';
    render();
  },
  'event-choice': (el) => {
    const choice = G.event.choices[Number(el.dataset.index)];
    const fx = choice.fx;
    if (fx.pearls && fx.pearls < 0 && G.pearls < -fx.pearls) {
      G.message = 'You cannot afford that. The water shrugs.';
      render();
      return;
    }
    if (fx.remove || fx.upgrade) {
      G.pendingEventFx = { ...fx };
      G.pickMode = fx.remove ? 'remove' : 'upgrade';
      G.pickCount = fx.upgrade || 1;
      G.returnScreen = 'event';
      const rest = { ...fx };
      delete rest.remove;
      delete rest.upgrade;
      G.message = applyEventFx(G, rest).join(' ');
      G.screen = 'deck';
      render();
      return;
    }
    G.message = applyEventFx(G, fx).join(' ') || 'Nothing happens. The water waits.';
    render();
  },
  'view-deck': () => {
    if (G.screen === 'deck') return;
    G.returnScreen = G.screen;
    G.pickMode = null;
    G.screen = 'deck';
    render();
  },
  'close-deck': () => { G.screen = G.returnScreen || 'map'; render(); },
  'pick-deck-card': (el) => {
    // Deck view is sorted for display; match by position in the sorted list.
    const sorted = [...G.deck].sort((a, b) => cardById(a.id).cost - cardById(b.id).cost);
    const inst = sorted[Number(el.dataset.index)];
    const realIdx = G.deck.indexOf(inst);
    if (G.pickMode === 'remove') {
      G.deck.splice(realIdx, 1);
      G.message = `${cardById(inst.id).name} is cut from your deck.`;
      G.pickMode = null;
      G.screen = G.returnScreen === 'event' ? 'event' : 'shop';
      if (G.screen === 'shop') G.message = 'Cut. Your deck is leaner.';
    } else if (G.pickMode === 'upgrade') {
      inst.up = true;
      G.pickCount = (G.pickCount || 1) - 1;
      if (G.pickCount > 0) { render(); return; }
      G.pickMode = null;
      if (G.returnScreen === 'event') {
        G.screen = 'event';
        G.message = (G.message + ' Upgraded.').trim();
      } else {
        afterRoom();
        return;
      }
    }
    render();
  },
  noop: () => {},
};

app.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el || el.disabled) return;
  const fn = actions[el.dataset.action];
  if (fn) fn(el);
});

document.addEventListener('keydown', (event) => {
  if (!G || G.screen !== 'combat') return;
  if (event.key >= '1' && event.key <= '9') {
    const idx = Number(event.key) - 1;
    if (G.combat.hand[idx]) { G.selectedCard = idx; render(); }
  } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    const alive = G.combat.enemies.map((e, i) => (e.hp > 0 ? i : -1)).filter((i) => i >= 0);
    const pos = alive.indexOf(G.targetIdx);
    const step = event.key === 'ArrowRight' ? 1 : -1;
    G.targetIdx = alive[(pos + step + alive.length) % alive.length] ?? 0;
    render();
  } else if (event.key === ' ' || event.key === 'Enter') {
    event.preventDefault();
    if (G.selectedCard >= 0) tryPlay(G.selectedCard, G.targetIdx);
  } else if (event.key.toLowerCase() === 'e') {
    actions['end-turn']();
  }
});

// ---- Staged screenshot scenes: real game state, seeded, via ?shot= ----
function stageShot(name) {
  newRun(seedFromText('lowtide-' + name), 0);
  G.keepsakes = ['brass-lung', 'bell-hammer', 'salt-heart', 'tide-chart', 'pearl-purse'];
  G.maxHp = 84;
  if (name === 'cover') {
    G.act = 2; G.floor = 7; G.hp = 54; G.pearls = 137;
    G.deck = [...startingDeck(),
      ...['undertow', 'riptide', 'great-bell', 'flurry', 'drench', 'peal', 'harpoon', 'foam-shield']
        .map((id) => ({ id, up: false }))];
    G.flasks = [flaskById('flask-storm'), flaskById('flask-breath')];
    const foes = [
      { ...BOSSES[0], id: 'rust-shark', name: 'Rust Shark', hp: 31, perch: 0, shape: 'shark', hue: 200, boss: false,
        pattern: [{ k: 'attack', n: 12 }, { k: 'attack', n: 8 }] },
      { id: 'urchin-priest', name: 'Urchin Priest', hp: 22, perch: 2, shape: 'urchin', hue: 260,
        pattern: [{ k: 'mend', n: 8 }, { k: 'attack', n: 8 }, { k: 'hex', n: 1 }] },
      { id: 'glass-jelly', name: 'Glass Jelly', hp: 18, perch: 0, shape: 'jelly', hue: 320,
        pattern: [{ k: 'attack', n: 7 }, { k: 'surge', n: 2 }, { k: 'attack', n: 11 }] },
    ];
    startCombat(G, foes);
    const C = G.combat;
    C.enemies[0].maxHp = 44; C.enemies[1].maxHp = 28; C.enemies[1].turnIdx = 1;
    C.enemies[2].maxHp = 30; C.enemies[2].turnIdx = 2; C.enemies[2].mark = 2;
    C.tide = 2; C.turn = 4; C.breath = 2; C.brace = 9; C.surge = 1; C.rings = 2;
    C.hand = ['splash', 'undertow', 'foam-shield', 'riptide', 'small-bell']
      .map((id) => ({ id, up: id === 'undertow' }));
    C.log = ['Turn 4. The sea is at step 2 — every foe is SOAKED.',
      'Your cheapest card (Splash) drowns at end of turn. Spend it or lose it.'];
    G.selectedCard = 1;
    G.screen = 'combat';
  } else if (name === 'map') {
    G.act = 2; G.floor = 6; G.hp = 61; G.pearls = 92;
    G.map = generateActMap(makeRng(seedFromText('lowtide-map')), 2);
    let node = G.map[0][1];
    for (let floor = 0; floor <= 6; floor++) {
      node.visited = true;
      G.currentNode = node.id;
      G.reachable = [...node.next];
      if (floor < 6) node = nodeById(G.map, node.next[0]);
    }
    G.screen = 'map';
  } else if (name === 'draft') {
    G.act = 1; G.floor = 4; G.hp = 58; G.pearls = 121;
    G.rewards = {
      pearls: 38, flask: flaskById('flask-bell'),
      keepsake: keepsakeById('cork-float'),
      draft: ['the-sea-answers', 'flurry', 'drowning-grip'].map((id) => cardById(id)),
    };
    G.screen = 'draft';
  } else if (name === 'boss') {
    G.act = 3; G.floor = 14; G.hp = 39; G.pearls = 64;
    G.deck = [...startingDeck(),
      ...['undertow', 'riptide', 'great-bell', 'flurry', 'drench', 'peal', 'harpoon', 'foam-shield', 'leviathan-tooth', 'bell-of-the-deep']
        .map((id) => ({ id, up: false }))];
    G.flasks = [flaskById('flask-heal')];
    startCombat(G, [{ ...BOSSES[2], hp: 118 }]);
    const C = G.combat;
    C.enemies[0].maxHp = 210;
    C.enemies[0].phase = 2;
    C.enemies[0].turnIdx = 0;
    C.tide = 3; C.turn = 7; C.breath = 3; C.brace = 12; C.surge = 2; C.rings = 1;
    C.hand = ['leviathan-tooth', 'ebb-tide', 'lighthouse', 'undertow', 'toll']
      .map((id) => ({ id, up: id === 'undertow' }));
    C.log = ['The Sea Itself rises to phase two. Tide at step 3 — it is SOAKED.',
      'Ring the great bell, keeper. This is the last floor.'];
    G.screen = 'combat';
  }
  render();
}

if (shotMode) stageShot(shotMode);
else { newRun(1, 0); G.screen = 'title'; render(); }

export { CARDS, FLASKS };
