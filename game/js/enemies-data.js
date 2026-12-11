// The drowned temple's inhabitants: 20 foe kinds and 3 bosses.
// perch = the temple step a foe stands on (0 lowest .. 3 highest); when the
// rising tide reaches that step the foe is SOAKED and takes double damage.
// pattern = its intent cycle, shown above its head before it acts.
export const ENEMIES = [
  { id: 'barnacle-crab', name: 'Barnacle Crab', hp: 24, perch: 0, shape: 'crab', hue: 18, act: 1, pattern: [{ k: 'attack', n: 6 }, { k: 'block', n: 6 }, { k: 'attack', n: 8 }] },
  { id: 'gutter-eel', name: 'Gutter Eel', hp: 18, perch: 0, shape: 'eel', hue: 150, act: 1, pattern: [{ k: 'attack', n: 5 }, { k: 'attack', n: 5 }, { k: 'surge', n: 2 }] },
  { id: 'drowned-acolyte', name: 'Drowned Acolyte', hp: 22, perch: 1, shape: 'ghost', hue: 190, act: 1, pattern: [{ k: 'hex', n: 1 }, { k: 'attack', n: 7 }, { k: 'attack', n: 7 }] },
  { id: 'lantern-fish', name: 'Lantern Fish', hp: 20, perch: 0, shape: 'fish', hue: 45, act: 1, pattern: [{ k: 'attack', n: 8 }, { k: 'block', n: 5 }, { k: 'attack', n: 8 }] },
  { id: 'silt-golem', name: 'Silt Golem', hp: 34, perch: 1, shape: 'golem', hue: 35, act: 1, pattern: [{ k: 'block', n: 9 }, { k: 'attack', n: 10 }, { k: 'attack', n: 6 }] },
  { id: 'bell-rat', name: 'Bell Rat', hp: 15, perch: 2, shape: 'rat', hue: 280, act: 1, pattern: [{ k: 'attack', n: 4 }, { k: 'attack', n: 4 }, { k: 'drown', n: 1 }] },
  { id: 'tide-wraith', name: 'Tide Wraith', hp: 26, perch: 2, shape: 'ghost', hue: 210, act: 1, pattern: [{ k: 'tidecall', n: 1 }, { k: 'attack', n: 9 }, { k: 'attack', n: 6 }] },
  { id: 'coral-knight', name: 'Coral Knight', hp: 38, perch: 1, shape: 'knight', hue: 340, act: 1, pattern: [{ k: 'attack', n: 9 }, { k: 'block', n: 10 }, { k: 'attack', n: 12 }] },
  { id: 'urchin-priest', name: 'Urchin Priest', hp: 28, perch: 2, shape: 'urchin', hue: 260, act: 2, pattern: [{ k: 'mend', n: 8 }, { k: 'attack', n: 8 }, { k: 'hex', n: 1 }] },
  { id: 'glass-jelly', name: 'Glass Jelly', hp: 30, perch: 0, shape: 'jelly', hue: 320, act: 2, pattern: [{ k: 'attack', n: 7 }, { k: 'surge', n: 2 }, { k: 'attack', n: 11 }] },
  { id: 'rust-shark', name: 'Rust Shark', hp: 44, perch: 0, shape: 'shark', hue: 200, act: 2, pattern: [{ k: 'attack', n: 12 }, { k: 'attack', n: 8 }, { k: 'attack', n: 12 }] },
  { id: 'choir-of-silt', name: 'Choir of Silt', hp: 36, perch: 3, shape: 'ghost', hue: 170, act: 2, pattern: [{ k: 'hex', n: 1 }, { k: 'attack', n: 10 }, { k: 'tidecall', n: 2 }] },
  { id: 'brass-sentinel', name: 'Brass Sentinel', hp: 52, perch: 2, shape: 'golem', hue: 42, act: 2, pattern: [{ k: 'block', n: 14 }, { k: 'attack', n: 14 }, { k: 'attack', n: 10 }] },
  { id: 'morrow-eel', name: 'Morrow Eel', hp: 34, perch: 1, shape: 'eel', hue: 120, act: 2, pattern: [{ k: 'drown', n: 1 }, { k: 'attack', n: 9 }, { k: 'attack', n: 13 }] },
  { id: 'pearl-thief', name: 'Pearl Thief', hp: 32, perch: 3, shape: 'rat', hue: 50, act: 2, pattern: [{ k: 'attack', n: 8 }, { k: 'steal', n: 15 }, { k: 'attack', n: 10 }] },
  { id: 'deep-organist', name: 'Deep Organist', hp: 58, perch: 3, shape: 'knight', hue: 230, act: 3, pattern: [{ k: 'surge', n: 3 }, { k: 'attack', n: 13 }, { k: 'attack', n: 16 }] },
  { id: 'hull-breaker', name: 'Hull Breaker', hp: 66, perch: 1, shape: 'crab', hue: 8, act: 3, pattern: [{ k: 'attack', n: 16 }, { k: 'block', n: 12 }, { k: 'attack', n: 20 }] },
  { id: 'widow-of-foam', name: 'Widow of Foam', hp: 54, perch: 2, shape: 'jelly', hue: 290, act: 3, pattern: [{ k: 'hex', n: 1 }, { k: 'attack', n: 14 }, { k: 'mend', n: 12 }] },
  { id: 'anchor-warden', name: 'Anchor Warden', hp: 72, perch: 2, shape: 'knight', hue: 190, act: 3, pattern: [{ k: 'block', n: 16 }, { k: 'attack', n: 15 }, { k: 'drown', n: 1 }] },
  { id: 'last-lamprey', name: 'Last Lamprey', hp: 48, perch: 0, shape: 'eel', hue: 0, act: 3, pattern: [{ k: 'attack', n: 10 }, { k: 'attack', n: 10 }, { k: 'surge', n: 3 }] },
];

export const BOSSES = [
  { id: 'mother-of-barnacles', name: 'Mother of Barnacles', hp: 110, perch: 1, shape: 'crab', hue: 16, act: 1, boss: true,
    pattern: [{ k: 'attack', n: 11 }, { k: 'block', n: 12 }, { k: 'attack', n: 14 }, { k: 'tidecall', n: 1 }],
    phase2: [{ k: 'attack', n: 15 }, { k: 'attack', n: 15 }, { k: 'surge', n: 2 }] },
  { id: 'the-sunken-choirmaster', name: 'The Sunken Choirmaster', hp: 150, perch: 3, shape: 'ghost', hue: 250, act: 2, boss: true,
    pattern: [{ k: 'hex', n: 1 }, { k: 'attack', n: 14 }, { k: 'mend', n: 14 }, { k: 'attack', n: 17 }],
    phase2: [{ k: 'drown', n: 1 }, { k: 'attack', n: 19 }, { k: 'attack', n: 19 }] },
  { id: 'the-sea-itself', name: 'The Sea Itself', hp: 210, perch: 2, shape: 'jelly', hue: 195, act: 3, boss: true,
    pattern: [{ k: 'tidecall', n: 2 }, { k: 'attack', n: 18 }, { k: 'block', n: 18 }, { k: 'attack', n: 22 }],
    phase2: [{ k: 'attack', n: 24 }, { k: 'drown', n: 1 }, { k: 'attack', n: 24 }, { k: 'surge', n: 3 }] },
];

export function enemyById(id) {
  return ENEMIES.find((e) => e.id === id) || BOSSES.find((e) => e.id === id);
}

export const INTENT_LABEL = {
  attack: (n) => `⚔ ${n}`,
  block: (n) => `🛡 Brace ${n}`,
  surge: (n) => `⬆ Surge +${n}`,
  hex: () => '☠ Silt!',
  drown: () => '🌊 Drown!',
  mend: (n) => `✚ Mend ${n}`,
  tidecall: (n) => `🌊 Tide +${n}`,
  steal: (n) => `🦪 Steal ${n}`,
};
