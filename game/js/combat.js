// Combat engine: turns, Breath (energy), Brace (block), intents, the tide.
// Cards combine into plans: soak a foe, mark it, ring bells, spend cheap
// cards before the water takes them.
import { cardById, upgradedFx } from './cards-data.js';
import { isSoaked, soakedMultiplier, cheapestCardIndex, TIDE_MAX } from './tide.js';
import { rngShuffle, rngInt } from './rng.js';
import { sfx } from './audio.js';

export function keepsakeValue(G, hook) {
  let total = 0;
  for (const id of G.keepsakes) {
    const k = G.keepsakeDefs[id];
    if (k && k.hook === hook) total += k.value;
  }
  return total;
}

export function startCombat(G, enemyDefs) {
  const C = {
    enemies: enemyDefs.map((def) => ({
      ...def, maxHp: def.hp, block: 0, mark: keepsakeValue(G, 'markStart'),
      surge: 0, turnIdx: 0, stunned: false, phase: 1,
      perch: Math.max(0, def.perch - keepsakeValue(G, 'lowerStart')),
    })),
    hand: [], drawPile: rngShuffle(G.rng, G.deck.map((c) => ({ ...c }))),
    discard: [], exhausted: [], breath: 0, brace: keepsakeValue(G, 'startBrace'),
    surge: keepsakeValue(G, 'surgeStart'), rings: keepsakeValue(G, 'ringStart'),
    tide: Math.min(TIDE_MAX, keepsakeValue(G, 'startTide')), turn: 0,
    powers: {}, log: [], floaters: [], firstAttackDone: false, cheapDrawUsed: false,
    over: false, won: false,
  };
  G.combat = C;
  logLine(G, `The water is rising. ${C.enemies.map((e) => e.name).join(', ')} block the stairs.`);
  beginPlayerTurn(G);
  return C;
}

export function logLine(G, text) {
  G.combat.log.push(text);
  if (G.combat.log.length > 7) G.combat.log.shift();
}

function floater(G, target, text, cls) {
  G.combat.floaters.push({ target, text, cls, id: Math.random().toString(36).slice(2) });
}

export function beginPlayerTurn(G) {
  const C = G.combat;
  C.turn += 1;
  C.brace = C.turn === 1 ? C.brace : 0;
  C.breath = 3 + keepsakeValue(G, 'breath') + (C.powers.breathPerTurn || 0)
    + (C.turn === 1 ? keepsakeValue(G, 'breathFirstTurn') : 0);
  C.cheapDrawUsed = false;
  if (C.powers.bracePerTurn) gainBrace(G, C.powers.bracePerTurn);
  gainBrace(G, keepsakeValue(G, 'bracePerTurn'));
  const drawCount = 5 + keepsakeValue(G, 'draw') + (C.powers.drawPerTurn || 0)
    + (C.turn === 1 ? keepsakeValue(G, 'drawFirstTurn') : 0);
  drawCards(G, drawCount);
  logLine(G, `Turn ${C.turn}. Breath ${C.breath}. The tide is at step ${C.tide}.`);
}

export function drawCards(G, n) {
  const C = G.combat;
  for (let i = 0; i < n; i++) {
    if (C.hand.length >= 10) return;
    if (!C.drawPile.length) {
      if (!C.discard.length) return;
      C.drawPile = rngShuffle(G.rng, C.discard);
      C.discard = [];
      logLine(G, 'Discard shuffled back into the deck.');
    }
    C.hand.push(C.drawPile.pop());
  }
}

export function gainBrace(G, n) {
  if (n > 0) { G.combat.brace += n; floater(G, 'player', `🛡 +${n}`, 'brace'); }
}

export function damageEnemy(G, enemy, base, opts = {}) {
  const C = G.combat;
  if (!enemy || enemy.hp <= 0) return 0;
  let dmg = base + (opts.noSurge ? 0 : C.surge) + enemy.mark;
  const soaked = isSoaked(enemy, C.tide);
  if (soaked) dmg = dmg * soakedMultiplier(G.keepsakes) + keepsakeValue(G, 'soakedBonus');
  const blocked = Math.min(enemy.block, dmg);
  enemy.block -= blocked;
  const dealt = dmg - blocked;
  enemy.hp -= dealt;
  floater(G, `enemy-${C.enemies.indexOf(enemy)}`,
    soaked ? `${dealt} SOAKED ×${soakedMultiplier(G.keepsakes)}` : `${dealt}`,
    soaked ? 'soaked' : 'hit');
  if (soaked) sfx.soakedHit(); else sfx.hit();
  if (enemy.boss && enemy.phase === 1 && enemy.hp > 0 && enemy.hp <= enemy.maxHp / 2) {
    enemy.phase = 2;
    enemy.turnIdx = 0;
    logLine(G, `${enemy.name} changes its rhythm — phase two!`);
    floater(G, `enemy-${C.enemies.indexOf(enemy)}`, 'PHASE 2', 'soaked');
  }
  if (enemy.hp <= 0) {
    logLine(G, `${enemy.name} sinks beneath the water.`);
    if (opts.pearlsOnKill) { G.pearls += opts.pearlsOnKill; sfx.pearl(); }
  }
  return dealt;
}

export function damagePlayer(G, n, source) {
  const C = G.combat;
  const blocked = Math.min(C.brace, n);
  C.brace -= blocked;
  const dealt = n - blocked;
  G.hp -= dealt;
  floater(G, 'player', dealt > 0 ? `-${dealt} HP` : 'Brace holds!', dealt > 0 ? 'hurt' : 'brace');
  if (dealt > 0) {
    sfx.hurt();
    const back = keepsakeValue(G, 'braceWhenHit');
    if (back) gainBrace(G, back);
    logLine(G, `${source} hits you for ${dealt}.`);
  } else {
    logLine(G, `${source} breaks against your Brace.`);
  }
  return dealt;
}

export function ringBells(G, n) {
  const C = G.combat;
  C.rings += n;
  while (C.rings >= 3) {
    C.rings -= 3;
    const dmg = 9 + keepsakeValue(G, 'ringDamage');
    logLine(G, `The drowned bells toll: ${dmg} to ALL foes!`);
    sfx.bell();
    for (const e of [...C.enemies]) damageEnemy(G, e, dmg, { noSurge: true });
  }
}

export function raiseTide(G, n) {
  const C = G.combat;
  const before = C.tide;
  C.tide = Math.max(0, Math.min(TIDE_MAX, C.tide + n));
  if (C.tide !== before) {
    sfx.splash();
    logLine(G, n > 0 ? `The sea rises to step ${C.tide}.` : `The water falls to step ${C.tide}.`);
  }
}

function exhaustFromHand(G, inst) {
  const C = G.combat;
  C.exhausted.push(inst);
  if (C.powers.exhaustBrace) gainBrace(G, C.powers.exhaustBrace);
}

export function applyFx(G, fx, target, cardName) {
  const C = G.combat;
  const alive = () => C.enemies.filter((e) => e.hp > 0);
  const first = target && target.hp > 0 ? target : alive()[0];
  if (fx.tide) raiseTide(G, fx.tide);
  if (fx.tideMax) raiseTide(G, TIDE_MAX);
  if (fx.ebb) raiseTide(G, -fx.ebb);
  if (fx.lower && first) {
    first.perch = Math.max(0, first.perch - fx.lower);
    logLine(G, `${first.name} is dragged to step ${first.perch}.`);
  }
  if (fx.mark && first) { first.mark += fx.mark; floater(G, `enemy-${C.enemies.indexOf(first)}`, `Mark +${fx.mark}`, 'mark'); }
  if (fx.markAll) for (const e of alive()) e.mark += fx.markAll;
  if (fx.stun && first) { first.stunned = true; logLine(G, `${first.name} is snared in kelp!`); }
  if (fx.surge) { C.surge += fx.surge; logLine(G, `Surge +${fx.surge}: your attacks hit harder.`); }
  if (fx.tideRate) C.powers.tideRate = (C.powers.tideRate || 0) + fx.tideRate;
  if (fx.drownImmune) C.powers.drownImmune = 1;
  if (fx.exhaustBrace) C.powers.exhaustBrace = (C.powers.exhaustBrace || 0) + fx.exhaustBrace;
  if (fx.breathPerTurn) C.powers.breathPerTurn = (C.powers.breathPerTurn || 0) + fx.breathPerTurn;
  if (fx.drawPerTurn) C.powers.drawPerTurn = (C.powers.drawPerTurn || 0) + fx.drawPerTurn;
  if (fx.bracePerTurn) C.powers.bracePerTurn = (C.powers.bracePerTurn || 0) + fx.bracePerTurn;
  if (fx.block) { gainBrace(G, fx.block); sfx.brace(); }
  if (fx.heal) { G.hp = Math.min(G.maxHp, G.hp + fx.heal); floater(G, 'player', `+${fx.heal} HP`, 'heal'); }
  if (fx.pearls) { G.pearls += fx.pearls; sfx.pearl(); }
  if (fx.breath) C.breath += fx.breath;
  if (fx.ring) ringBells(G, fx.ring);
  const hits = fx.hits || 1;
  if (fx.aoe) {
    for (let h = 0; h < hits; h++) for (const e of alive()) damageEnemy(G, e, fx.aoe);
  }
  if (fx.dmg && first) {
    let base = fx.dmg;
    if (fx.dmgPerHand) base += fx.dmgPerHand * C.hand.length;
    if (fx.dmgPerSoaked) base += fx.dmgPerSoaked * alive().filter((e) => isSoaked(e, C.tide)).length;
    if (!C.firstAttackDone) { base += keepsakeValue(G, 'firstAttack'); C.firstAttackDone = true; }
    const wasSoaked = isSoaked(first, C.tide);
    for (let h = 0; h < hits && first.hp > 0; h++) {
      damageEnemy(G, first, base, { pearlsOnKill: fx.pearlsOnKill });
    }
    if (fx.soakedBonus && wasSoaked && first.hp > 0) damageEnemy(G, first, fx.soakedBonus);
    if (fx.drawIfSoaked && wasSoaked) drawCards(G, fx.drawIfSoaked);
    if (fx.pearlsIfSoaked && wasSoaked) { G.pearls += fx.pearlsIfSoaked; sfx.pearl(); }
  }
  if (fx.exhaustHand && C.hand.length) {
    const idx = cheapestCardIndex(C.hand, cardById);
    const [gone] = C.hand.splice(idx, 1);
    exhaustFromHand(G, gone);
    logLine(G, `${cardById(gone.id).name} is muffled away.`);
  }
  if (fx.exhaustHandAll) {
    const count = C.hand.length;
    while (C.hand.length) exhaustFromHand(G, C.hand.pop());
    gainBrace(G, fx.exhaustHandAll * count);
  }
  if (fx.draw) drawCards(G, fx.draw);
  if (cardName) logLine(G, `You play ${cardName}.`);
}

export function playCard(G, handIdx, targetIdx) {
  const C = G.combat;
  const inst = C.hand[handIdx];
  if (!inst || C.over) return false;
  const card = cardById(inst.id);
  if (card.cost > C.breath) { logLine(G, 'Not enough Breath.'); return false; }
  C.breath -= card.cost;
  C.hand.splice(handIdx, 1);
  const target = C.enemies[targetIdx] && C.enemies[targetIdx].hp > 0
    ? C.enemies[targetIdx] : C.enemies.find((e) => e.hp > 0);
  sfx.card();
  applyFx(G, inst.up ? upgradedFx(card) : card.fx, target, card.name + (inst.up ? '+' : ''));
  // Powers stay in play for the fight: they exhaust instead of cycling.
  if (card.fx.exhaust || card.kind === 'power') exhaustFromHand(G, inst);
  else C.discard.push(inst);
  if (card.cost === 0 && keepsakeValue(G, 'cheapDraw') && !C.cheapDrawUsed) {
    C.cheapDrawUsed = true;
    drawCards(G, 1);
  }
  checkCombatEnd(G);
  return true;
}

export function useFlask(G, flaskIdx, targetIdx) {
  const flask = G.flasks[flaskIdx];
  if (!flask || G.combat.over) return false;
  G.flasks.splice(flaskIdx, 1);
  const target = G.combat.enemies[targetIdx] || G.combat.enemies.find((e) => e.hp > 0);
  applyFx(G, flask.fx, target, flask.name);
  checkCombatEnd(G);
  return true;
}

export function currentIntent(enemy) {
  const pattern = enemy.phase === 2 && enemy.phase2 ? enemy.phase2 : enemy.pattern;
  return pattern[enemy.turnIdx % pattern.length];
}

function enemyAct(G, enemy) {
  const C = G.combat;
  if (enemy.hp <= 0) return;
  if (enemy.stunned) {
    enemy.stunned = false;
    logLine(G, `${enemy.name} struggles in the kelp and loses its turn.`);
    enemy.turnIdx += 1;
    return;
  }
  const intent = currentIntent(enemy);
  enemy.turnIdx += 1;
  if (intent.k === 'attack') damagePlayer(G, intent.n + enemy.surge, enemy.name);
  else if (intent.k === 'block') { enemy.block += intent.n; logLine(G, `${enemy.name} braces (+${intent.n}).`); }
  else if (intent.k === 'surge') { enemy.surge += intent.n; logLine(G, `${enemy.name} gathers strength (+${intent.n}).`); }
  else if (intent.k === 'mend') {
    enemy.hp = Math.min(enemy.maxHp, enemy.hp + intent.n);
    logLine(G, `${enemy.name} mends ${intent.n} HP.`);
  } else if (intent.k === 'hex') {
    if (keepsakeValue(G, 'hexImmune')) logLine(G, 'Your wax earplugs shrug off the silt hex.');
    else { C.discard.push({ id: 'silt', up: false }); logLine(G, `${enemy.name} silts up your deck!`); }
  } else if (intent.k === 'drown') {
    if (C.hand.length) {
      const idx = rngInt(G.rng, 0, C.hand.length - 1);
      const [gone] = C.hand.splice(idx, 1);
      C.discard.push(gone);
      logLine(G, `${enemy.name} drags ${cardById(gone.id).name} under!`);
    }
    raiseTide(G, 1);
  } else if (intent.k === 'tidecall') raiseTide(G, intent.n);
  else if (intent.k === 'steal') {
    const taken = Math.min(G.pearls, intent.n);
    G.pearls -= taken;
    logLine(G, `${enemy.name} steals ${taken} Pearls!`);
  }
}

export function endTurn(G) {
  const C = G.combat;
  if (C.over) return;
  // The tide takes its price: your cheapest card drowns.
  const drownImmune = C.powers.drownImmune
    || (keepsakeValue(G, 'drownEveryOther') && C.turn % 2 === 0);
  if (C.hand.length && !drownImmune) {
    const idx = cheapestCardIndex(C.hand, cardById);
    const [gone] = C.hand.splice(idx, 1);
    exhaustFromHand(G, gone);
    logLine(G, `🌊 The tide drowns your ${cardById(gone.id).name}.`);
    sfx.splash();
  }
  while (C.hand.length) C.discard.push(C.hand.pop());
  if (keepsakeValue(G, 'ringEveryTurn')) ringBells(G, 1);
  checkCombatEnd(G);
  if (C.over) return;
  if (C.turn >= 10) {
    // Long fights enrage the drowned: no stalemate survives the flood.
    for (const enemy of C.enemies) if (enemy.hp > 0) enemy.surge += 1;
    logLine(G, 'The drowned grow frantic (+1 Surge to all foes).');
  }
  for (const enemy of C.enemies) {
    enemy.block = 0;
    enemyAct(G, enemy);
    if (G.hp <= 0) break;
  }
  checkCombatEnd(G);
  if (C.over) return;
  const slow = keepsakeValue(G, 'tideSlow') && C.turn % 2 === 1;
  if (!slow) raiseTide(G, 1 + (C.powers.tideRate || 0));
  if (C.tide >= TIDE_MAX) {
    // Neck-deep water finishes fights: nobody stalls a flood.
    logLine(G, '🌊 The flood itself tears at every foe!');
    for (const e of [...C.enemies]) damageEnemy(G, e, 4, { noSurge: true });
    checkCombatEnd(G);
    if (C.over) return;
  }
  beginPlayerTurn(G);
}

export function checkCombatEnd(G) {
  const C = G.combat;
  if (C.over) return;
  if (G.hp <= 0) {
    G.hp = 0;
    C.over = true;
    C.won = false;
    sfx.lose();
  } else if (C.enemies.every((e) => e.hp <= 0)) {
    C.over = true;
    C.won = true;
    sfx.win();
  }
}
