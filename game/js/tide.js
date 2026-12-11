// The tide: LOWTIDE's signature system. The sea rises one step every turn.
// A foe whose temple step is at or under the waterline is SOAKED and takes
// double damage; meanwhile the tide drowns the cheapest card in your hand.
export const TIDE_MAX = 4;

export function isSoaked(enemy, tideLevel) {
  return enemy.perch <= tideLevel;
}

export function soakedMultiplier(keepsakes) {
  return keepsakes.includes('flood-mark') ? 3 : 2;
}

export function cheapestCardIndex(hand, cardById) {
  let best = -1;
  let bestCost = Infinity;
  hand.forEach((inst, i) => {
    const cost = cardById(inst.id).cost;
    if (cost < bestCost) { bestCost = cost; best = i; }
  });
  return best;
}

export function tideLabel(level) {
  return ['Low water', 'Ankles wet', 'Knees deep', 'Waist deep', 'Neck deep — flood!'][level] || 'Flood!';
}

export function waterlinePercent(level) {
  // Where the animated water surface sits in the combat scene (from bottom).
  return [20, 36, 52, 66, 82][level] ?? 82;
}
