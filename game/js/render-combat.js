// Combat rendering: fanned bone-white cards, intent bubbles over drowned
// foes, the climbing waterline with SOAKED tags, Breath orbs, deck counts.
import { cardById } from './cards-data.js';
import { INTENT_LABEL } from './enemies-data.js';
import { currentIntent } from './combat.js';
import { isSoaked, tideLabel, waterlinePercent, cheapestCardIndex } from './tide.js';

export function enemyArt(enemy) {
  const h = enemy.hue;
  const body = `hsl(${h} 55% 42%)`;
  const dark = `hsl(${h} 60% 26%)`;
  const light = `hsl(${h} 70% 68%)`;
  const eyes = '<circle cx="42" cy="46" r="6" fill="#fff8e7"/><circle cx="58" cy="46" r="6" fill="#fff8e7"/>'
    + '<circle cx="42" cy="47" r="3" fill="#10222b"/><circle cx="58" cy="47" r="3" fill="#10222b"/>';
  const shapes = {
    crab: `<ellipse cx="50" cy="62" rx="34" ry="24" fill="${body}"/><circle cx="14" cy="44" r="13" fill="${dark}"/><circle cx="86" cy="44" r="13" fill="${dark}"/><path d="M20 82 L8 94 M34 86 L28 98 M66 86 L72 98 M80 82 L92 94" stroke="${dark}" stroke-width="5" stroke-linecap="round"/>`,
    eel: `<path d="M14 78 Q34 30 52 58 Q68 82 88 40" stroke="${body}" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M14 78 Q34 30 52 58" stroke="${light}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    ghost: `<path d="M26 92 L26 48 Q26 18 50 18 Q74 18 74 48 L74 92 L62 80 L50 92 L38 80 Z" fill="${light}" opacity="0.92"/>`,
    fish: `<ellipse cx="46" cy="58" rx="34" ry="24" fill="${body}"/><path d="M76 58 L96 40 L96 76 Z" fill="${dark}"/><path d="M40 36 Q44 14 60 10" stroke="${dark}" stroke-width="4" fill="none"/><circle cx="63" cy="10" r="8" fill="#ffd166"/>`,
    golem: `<rect x="24" y="34" width="52" height="52" rx="10" fill="${body}"/><rect x="8" y="44" width="16" height="34" rx="7" fill="${dark}"/><rect x="76" y="44" width="16" height="34" rx="7" fill="${dark}"/><circle cx="50" cy="24" r="14" fill="${dark}"/>`,
    rat: `<ellipse cx="48" cy="66" rx="32" ry="22" fill="${body}"/><circle cx="30" cy="40" r="10" fill="${light}"/><circle cx="66" cy="40" r="10" fill="${light}"/><path d="M78 74 Q96 84 92 96" stroke="${light}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    knight: `<path d="M28 92 L32 44 Q50 26 68 44 L72 92 Z" fill="${body}"/><rect x="38" y="14" width="24" height="26" rx="8" fill="${dark}"/><path d="M72 50 L90 30" stroke="#d9e6ea" stroke-width="6" stroke-linecap="round"/>`,
    urchin: `<circle cx="50" cy="58" r="26" fill="${dark}"/><path d="M50 12 L50 34 M22 26 L36 44 M78 26 L64 44 M14 58 L34 58 M86 58 L66 58 M26 90 L40 74 M74 90 L60 74" stroke="${body}" stroke-width="6" stroke-linecap="round"/>`,
    jelly: `<path d="M22 56 Q22 20 50 20 Q78 20 78 56 Q64 46 50 56 Q36 46 22 56Z" fill="${light}" opacity="0.95"/><path d="M32 58 Q28 78 34 94 M50 58 Q46 80 52 96 M68 58 Q64 78 70 94" stroke="${body}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    shark: `<path d="M8 62 Q40 30 78 48 L94 34 L90 60 Q94 78 78 74 Q40 92 8 62Z" fill="${body}"/><path d="M44 40 L56 18 L64 42Z" fill="${dark}"/><path d="M20 68 L26 76 L32 68 L38 76 L44 68" stroke="#fff8e7" stroke-width="4" fill="none"/>`,
  };
  return `<svg viewBox="0 0 100 104" class="enemy-art" aria-hidden="true">${shapes[enemy.shape] || shapes.ghost}${eyes}</svg>`;
}

export function cardHtml(inst, opts = {}) {
  const card = cardById(inst.id);
  const name = card.name + (inst.up ? '+' : '');
  const drown = opts.drowns ? '<div class="drown-tag">🌊 DROWNS THIS TURN</div>' : '';
  const selected = opts.selected ? ' selected' : '';
  const afford = opts.unaffordable ? ' unaffordable' : '';
  return `<button class="card rarity-${card.rarity}${selected}${afford}" data-action="${opts.action || 'play-card'}"
    data-index="${opts.index ?? ''}" style="--tilt:${opts.tilt || 0}deg">
    <span class="card-cost">${card.cost}</span>
    <span class="card-name">${name}</span>
    <span class="card-icon">${card.icon}</span>
    <span class="card-kind">${card.school} · ${card.kind}</span>
    <span class="card-text">${card.text}</span>
    ${drown}
  </button>`;
}

function enemyHtml(G, enemy, idx) {
  const C = G.combat;
  if (enemy.hp <= 0) return `<div class="enemy dead" data-enemy="${idx}"><div class="sunk">🫧 sunk</div></div>`;
  const intent = currentIntent(enemy);
  const soaked = isSoaked(enemy, C.tide);
  const hpPct = Math.max(0, Math.round((enemy.hp / enemy.maxHp) * 100));
  const intentText = enemy.stunned ? '🕸 SNARED' : INTENT_LABEL[intent.k](intent.n);
  return `<button class="enemy ${soaked ? 'soaked' : ''} ${enemy.boss ? 'boss' : ''}" data-action="target-enemy" data-index="${idx}">
    <span class="intent ${intent.k === 'attack' ? 'intent-attack' : ''}">${intentText}</span>
    ${enemyArt(enemy)}
    <span class="enemy-name">${enemy.name}</span>
    <span class="hpbar"><span style="width:${hpPct}%"></span></span>
    <span class="enemy-hp">❤ ${enemy.hp}/${enemy.maxHp}${enemy.block ? ` · 🛡 ${enemy.block}` : ''}${enemy.mark ? ` · Mark ${enemy.mark}` : ''}${enemy.surge ? ` · Surge +${enemy.surge}` : ''}</span>
    <span class="perch">step ${enemy.perch} ${soaked ? '<b class="soaked-tag">SOAKED ×2</b>' : ''}</span>
  </button>`;
}

export function combatHtml(G) {
  const C = G.combat;
  const drownIdx = C.powers.drownImmune ? -1 : cheapestCardIndex(C.hand, cardById);
  const breathOrbs = Array.from({ length: Math.max(C.breath, 3) }, (_, i) =>
    `<span class="orb ${i < C.breath ? 'lit' : ''}"></span>`).join('');
  const hand = C.hand.map((inst, i) => cardHtml(inst, {
    index: i,
    tilt: (i - (C.hand.length - 1) / 2) * 3,
    drowns: i === drownIdx,
    selected: G.selectedCard === i,
    unaffordable: cardById(inst.id).cost > C.breath,
  })).join('');
  const floaters = C.floaters.map((f) =>
    `<span class="floater ${f.cls}" data-floater="${f.target}">${f.text}</span>`).join('');
  return `<section class="combat">
    <div class="water" style="height:${waterlinePercent(C.tide)}%">
      <div class="waterline"><span>🌊 TIDE step ${C.tide} — ${tideLabel(C.tide)} · soaked foes take DOUBLE damage</span></div>
    </div>
    <div class="battlefield">
      <div class="keeper">
        <div class="keeper-art">🏮</div>
        <div class="keeper-name">You, the Bell-Keeper</div>
        <div class="keeper-hp">❤ ${G.hp}/${G.maxHp}${C.brace ? ` · 🛡 Brace ${C.brace}` : ''}${C.surge ? ` · Surge +${C.surge}` : ''}</div>
        <div class="rings">${'🔔'.repeat(C.rings)}${'·'.repeat(Math.max(0, 3 - C.rings))} rings</div>
      </div>
      <div class="enemies">${C.enemies.map((e, i) => enemyHtml(G, e, i)).join('')}</div>
    </div>
    ${floaters}
    <div class="combat-log">${C.log.slice(-3).map((l) => `<div>${l}</div>`).join('')}</div>
    <div class="hand-row">
      <div class="pile deck-pile">🂠<b>${C.drawPile.length}</b><small>DECK</small></div>
      <div class="breath-box">
        <div class="breath-label">BREATH ${C.breath}</div>
        <div class="orbs">${breathOrbs}</div>
        <div class="flasks">${G.flasks.map((f, i) =>
          `<button class="flask" data-action="use-flask" data-index="${i}" title="${f.name}: ${f.text}">${f.icon}</button>`).join('') || '<span class="no-flask">no flasks</span>'}</div>
      </div>
      <div class="hand">${hand || '<div class="empty-hand">Hand empty — end the turn.</div>'}</div>
      <div class="pile discard-pile">🗑<b>${C.discard.length}</b><small>DISCARD</small></div>
      <button class="end-turn" data-action="end-turn">END<br>TURN ⏎</button>
    </div>
    <div class="hint">Click a card, then a foe · keys 1–9 select, ←/→ aim, Space play, E end turn · cheapest card drowns at end of turn</div>
  </section>`;
}
