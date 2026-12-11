// Rewards and rooms between fights: card drafts (deckbuilding!), the pearl
// shop, rest, treasure and flood events. Choices that cost later.
import { CARDS, cardPrice } from './cards-data.js';
import { ENEMIES, BOSSES } from './enemies-data.js';
import { KEEPSAKES, FLASKS, keepsakeById } from './keepsakes-data.js';
import { rngInt, rngPick, rngShuffle } from './rng.js';
import { keepsakeValue } from './combat.js';

export function rollRarity(rng, elite) {
  const roll = rng();
  if (elite) return roll < 0.35 ? 'rare' : roll < 0.8 ? 'uncommon' : 'common';
  return roll < 0.08 ? 'rare' : roll < 0.42 ? 'uncommon' : 'common';
}

export function draftChoices(G, elite) {
  const count = 3 + keepsakeValue(G, 'draftExtra');
  const picks = [];
  const used = new Set();
  while (picks.length < count) {
    const rarity = rollRarity(G.rng, elite);
    const pool = CARDS.filter((c) => c.rarity === rarity && !used.has(c.id));
    const card = rngPick(G.rng, pool);
    used.add(card.id);
    picks.push(card);
  }
  return picks;
}

export function randomCardOfRarity(G, rarity) {
  return rngPick(G.rng, CARDS.filter((c) => c.rarity === rarity));
}

export function gainKeepsake(G, id) {
  if (G.keepsakes.includes(id)) { G.pearls += 35; return 'Already yours — sold for 35 Pearls.'; }
  G.keepsakes.push(id);
  const def = keepsakeById(id);
  if (def.hook === 'maxHp') { G.maxHp += def.value; G.hp += def.value; }
  if (def.hook === 'pearlsNow') G.pearls += def.value;
  return `${def.icon} ${def.name}: ${def.text}`;
}

export function randomKeepsake(G) {
  const pool = KEEPSAKES.filter((k) => !G.keepsakes.includes(k.id));
  return pool.length ? rngPick(G.rng, pool) : null;
}

export function randomFlask(G) {
  return rngPick(G.rng, FLASKS);
}

export function encounterFor(G, node) {
  if (node.type === 'boss') return [BOSSES[G.act - 1]];
  const pool = ENEMIES.filter((e) => e.act <= G.act);
  const scale = 1 + (G.act - 1) * 0.16 + node.floor * 0.008 + (G.depth || 0) * 0.08;
  const count = node.type === 'elite' ? rngInt(G.rng, 1, 2)
    : node.floor < 5 ? rngInt(G.rng, 1, 2) : rngInt(G.rng, 2, 3);
  const foes = [];
  for (let i = 0; i < count; i++) {
    const def = { ...rngPick(G.rng, pool) };
    def.hp = Math.round(def.hp * scale * (node.type === 'elite' ? 1.5 : 1));
    foes.push(def);
  }
  return foes;
}

export function fightRewards(G, node) {
  const base = node.type === 'boss' ? 90 : node.type === 'elite' ? 55 : 24;
  return {
    pearls: base + rngInt(G.rng, 0, 14) + keepsakeValue(G, 'pearlsBonus'),
    draft: draftChoices(G, node.type === 'elite' || node.type === 'boss'),
    keepsake: node.type === 'elite' || node.type === 'boss' ? randomKeepsake(G) : null,
    flask: G.rng() < 0.3 ? randomFlask(G) : null,
  };
}

export function shopStock(G) {
  const discount = 1 - keepsakeValue(G, 'shopDiscount') / 100;
  const cards = rngShuffle(G.rng, CARDS.filter((c) => c.rarity !== 'starter'))
    .slice(0, 4)
    .map((card) => ({ card, price: Math.round(cardPrice(card) * discount) }));
  const keepsakes = rngShuffle(G.rng, KEEPSAKES.filter((k) => !G.keepsakes.includes(k.id)))
    .slice(0, 2)
    .map((def) => ({ def, price: Math.round(140 * discount) }));
  return {
    cards, keepsakes,
    flask: { def: randomFlask(G), price: Math.round(45 * discount) },
    removePrice: Math.round(60 * discount),
  };
}

export function applyEventFx(G, fx) {
  const notes = [];
  if (fx.hurt) { G.hp = Math.max(1, G.hp - fx.hurt); notes.push(`Lost ${fx.hurt} HP.`); }
  if (fx.heal) { G.hp = Math.min(G.maxHp, G.hp + fx.heal); notes.push(`Healed ${fx.heal} HP.`); }
  if (fx.maxHp) { G.maxHp += fx.maxHp; G.hp += fx.maxHp; notes.push(`+${fx.maxHp} max HP.`); }
  if (fx.pearls) {
    G.pearls = Math.max(0, G.pearls + fx.pearls);
    notes.push(fx.pearls > 0 ? `+${fx.pearls} Pearls.` : `Paid ${-fx.pearls} Pearls.`);
  }
  if (fx.card) {
    const card = randomCardOfRarity(G, fx.card);
    G.deck.push({ id: card.id, up: false });
    notes.push(`Added ${card.name} to your deck.`);
  }
  if (fx.keepsake) {
    const def = randomKeepsake(G);
    if (def) notes.push(gainKeepsake(G, def.id));
  }
  if (fx.flask && G.flasks.length < 3) {
    const flask = randomFlask(G);
    G.flasks.push(flask);
    notes.push(`Gained ${flask.name}.`);
  }
  return notes;
}
