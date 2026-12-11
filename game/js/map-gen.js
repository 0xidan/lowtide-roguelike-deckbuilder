// The drowned tower: 3 acts of 15 floors each, a branching room graph
// that ends at each act's boss. 45 rooms to climb before the flood wins.
import { rngInt, rngPick } from './rng.js';

export const ACTS = 3;
export const FLOORS_PER_ACT = 15;
export const ROOM_ICON = {
  combat: '⚔', elite: '💀', rest: '🏮', shop: '🦪', event: '❓', treasure: '🎁', boss: '👑',
};
export const ROOM_LABEL = {
  combat: 'Fight', elite: 'Elite', rest: 'Rest', shop: 'Shop',
  event: 'Flood event', treasure: 'Treasure', boss: 'BOSS',
};

function roomTypeFor(rng, floor) {
  if (floor === FLOORS_PER_ACT - 1) return 'boss';
  if (floor === FLOORS_PER_ACT - 2) return 'rest';
  if (floor === 0) return 'combat';
  const roll = rng();
  if (floor > 3 && roll < 0.12) return 'elite';
  if (roll < 0.20) return 'event';
  if (roll < 0.30) return 'rest';
  if (roll < 0.40) return 'shop';
  if (roll < 0.46) return 'treasure';
  return 'combat';
}

export function generateActMap(rng, act) {
  const floors = [];
  for (let floor = 0; floor < FLOORS_PER_ACT; floor++) {
    const width = floor === FLOORS_PER_ACT - 1 ? 1 : rngInt(rng, 3, 4);
    const nodes = [];
    for (let col = 0; col < width; col++) {
      nodes.push({
        id: `a${act}f${floor}c${col}`, act, floor, col,
        type: roomTypeFor(rng, floor), next: [], visited: false,
      });
    }
    floors.push(nodes);
  }
  for (let floor = 0; floor < FLOORS_PER_ACT - 1; floor++) {
    const here = floors[floor];
    const above = floors[floor + 1];
    here.forEach((node, i) => {
      const near = above.filter((n) => Math.abs(n.col - i) <= 1);
      const targets = near.length ? near : above;
      node.next.push(rngPick(rng, targets).id);
      if (rng() < 0.45) {
        const extra = rngPick(rng, targets).id;
        if (!node.next.includes(extra)) node.next.push(extra);
      }
    });
    // Every node above must be reachable from somewhere below.
    for (const target of above) {
      if (!here.some((n) => n.next.includes(target.id))) {
        const nearest = here.reduce((a, b) =>
          Math.abs(b.col - target.col) < Math.abs(a.col - target.col) ? b : a);
        nearest.next.push(target.id);
      }
    }
  }
  return floors;
}

export function nodeById(floors, id) {
  for (const row of floors) for (const node of row) if (node.id === id) return node;
  return null;
}
