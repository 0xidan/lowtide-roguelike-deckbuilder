// The tower map: a branching graph of rooms climbing to the act boss.
// Visited path lit in lantern amber, reachable rooms pulsing.
import { ROOM_ICON, ROOM_LABEL, FLOORS_PER_ACT } from './map-gen.js';

export function mapHtml(G) {
  const floors = G.map;
  const reachable = new Set(G.reachable || []);
  const rows = [...floors].reverse().map((row) => {
    const nodes = row.map((node) => {
      const cls = [
        'map-node', `room-${node.type}`,
        node.visited ? 'visited' : '',
        reachable.has(node.id) ? 'reachable' : '',
        G.currentNode === node.id ? 'current' : '',
      ].join(' ');
      return `<button class="${cls}" data-action="enter-node" data-id="${node.id}"
        ${reachable.has(node.id) ? '' : 'disabled'}
        title="${ROOM_LABEL[node.type]} — floor ${node.floor + 1}">
        <span class="node-icon">${ROOM_ICON[node.type]}</span>
        <span class="node-label">${node.type === 'boss' ? 'BOSS' : ''}</span>
      </button>`;
    }).join('<span class="map-link"></span>');
    return `<div class="map-row"><span class="floor-num">${row[0].floor + 1}</span>${nodes}</div>`;
  }).join('');
  return `<section class="map-screen">
    <h2>Act ${G.act} of 3 — climb before the flood does</h2>
    <p class="map-sub">45 rooms, 3 bosses. Every route trades HP for cards, Keepsakes and Pearls.
    The boss waits at floor ${FLOORS_PER_ACT}; the run ends at the top of Act 3.</p>
    <div class="map-legend">
      <span>⚔ Fight</span><span>💀 Elite</span><span>🏮 Rest</span><span>🦪 Shop</span>
      <span>❓ Flood event</span><span>🎁 Treasure</span><span>👑 Boss</span>
    </div>
    <div class="tower-map">${rows}</div>
    <p class="hint">Click a glowing room to enter it.</p>
  </section>`;
}
