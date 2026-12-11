// 30 Keepsakes (relics) that bend the tide, and 10 Flasks (potions).
// hook/value are read generically by combat.js and ui.js.
export const KEEPSAKES = [
  { id: 'cork-float', name: 'Cork Float', icon: '🛟', hook: 'drownEveryOther', value: 1, text: 'The tide only drowns a card every other turn.' },
  { id: 'brass-lung', name: 'Brass Lung', icon: '🫁', hook: 'breath', value: 1, text: '+1 Breath every turn.' },
  { id: 'wide-net', name: 'Wide Net', icon: '🕸', hook: 'draw', value: 1, text: 'Draw 1 extra card every turn.' },
  { id: 'pearl-purse', name: 'Pearl Purse', icon: '👛', hook: 'pearlsBonus', value: 6, text: '+6 Pearls after every fight.' },
  { id: 'salt-heart', name: 'Salt Heart', icon: '🧂', hook: 'maxHp', value: 12, text: '+12 max HP. Heal 12.' },
  { id: 'tide-chart', name: 'Tide Chart', icon: '🗺', hook: 'startTide', value: 1, text: 'Fights start with the tide 1 step higher.' },
  { id: 'dry-pocket', name: 'Dry Pocket', icon: '🧥', hook: 'startBrace', value: 8, text: 'Start each fight with 8 Brace.' },
  { id: 'bell-hammer', name: 'Bell Hammer', icon: '🔨', hook: 'ringDamage', value: 4, text: 'Bell rings deal +4 damage.' },
  { id: 'shark-tooth', name: 'Shark Tooth', icon: '🦷', hook: 'soakedBonus', value: 3, text: 'SOAKED foes take +3 more per hit.' },
  { id: 'lantern-oil', name: 'Lantern Oil', icon: '🏮', hook: 'healAfterFight', value: 3, text: 'Heal 3 after every fight.' },
  { id: 'iron-boots', name: 'Iron Boots', icon: '🥾', hook: 'bracePerTurn', value: 3, text: 'Gain 3 Brace every turn.' },
  { id: 'moon-coin', name: 'Moon Coin', icon: '🌙', hook: 'shopDiscount', value: 20, text: 'Shop prices are 20% lower.' },
  { id: 'glass-eye', name: 'Glass Eye', icon: '👁', hook: 'draftExtra', value: 1, text: 'Card drafts offer a 4th card.' },
  { id: 'rope-ladder', name: 'Rope Ladder', icon: '🪜', hook: 'restHeal', value: 10, text: 'Resting heals 10 more.' },
  { id: 'crab-claw', name: 'Crab Claw', icon: '🦀', hook: 'firstAttack', value: 5, text: 'Your first attack each fight deals +5.' },
  { id: 'eel-battery', name: 'Eel Battery', icon: '🔋', hook: 'breathFirstTurn', value: 2, text: '+2 Breath on turn 1 of each fight.' },
  { id: 'siren-shell', name: 'Siren Shell', icon: '🐚', hook: 'markStart', value: 2, text: 'All foes start with 2 Mark.' },
  { id: 'anchor-charm', name: 'Anchor Charm', icon: '⚓', hook: 'lowerStart', value: 1, text: 'All foes start one step lower.' },
  { id: 'storm-bell', name: 'Storm Bell', icon: '⛈', hook: 'ringStart', value: 1, text: 'Start each fight with 1 ring counted.' },
  { id: 'drowned-key', name: 'Drowned Key', icon: '🗝', hook: 'treasureBonus', value: 40, text: 'Treasure rooms hold +40 Pearls.' },
  { id: 'wax-earplugs', name: 'Wax Earplugs', icon: '🕯', hook: 'hexImmune', value: 1, text: 'Silt hexes cannot enter your deck.' },
  { id: 'tide-stone', name: 'Tide Stone', icon: '🪨', hook: 'tideSlow', value: 1, text: 'The tide rises every other turn instead.' },
  { id: 'pearl-crown', name: 'Pearl Crown', icon: '👑', hook: 'maxHp', value: 8, text: '+8 max HP. Heal 8.' },
  { id: 'second-lantern', name: 'Second Lantern', icon: '🏮', hook: 'drawFirstTurn', value: 2, text: 'Draw 2 extra cards on turn 1.' },
  { id: 'barnacle-shield', name: 'Barnacle Shield', icon: '🛡', hook: 'braceWhenHit', value: 2, text: 'When hurt, gain 2 Brace.' },
  { id: 'gull-feather', name: 'Gull Feather', icon: '🪶', hook: 'cheapDraw', value: 1, text: 'Playing a 0-cost card draws 1 (once a turn).' },
  { id: 'deep-pearl', name: 'Deep Pearl', icon: '⚪', hook: 'pearlsNow', value: 60, text: 'Gain 60 Pearls right now.' },
  { id: 'bell-rope', name: 'Bell Rope', icon: '🪢', hook: 'ringEveryTurn', value: 1, text: 'Ring 1 at the end of every turn.' },
  { id: 'flood-mark', name: 'Flood Mark', icon: '🌊', hook: 'soakedMult', value: 1, text: 'SOAKED foes take triple damage instead of double.' },
  { id: 'keepers-ring', name: "Keeper's Ring", icon: '💍', hook: 'surgeStart', value: 1, text: 'Start each fight with 1 Surge.' },
];

export const FLASKS = [
  { id: 'flask-breath', name: 'Flask of Breath', icon: '🫧', text: 'Gain 2 Breath.', fx: { breath: 2 } },
  { id: 'flask-ember', name: 'Ember Flask', icon: '🔥', text: 'Deal 12 to a foe.', fx: { dmg: 12 } },
  { id: 'flask-foam', name: 'Foam Flask', icon: '🫧', text: 'Gain 14 Brace.', fx: { block: 14 } },
  { id: 'flask-moon', name: 'Moonwater', icon: '🌙', text: 'Raise the tide by 3.', fx: { tide: 3 } },
  { id: 'flask-ebb', name: 'Ebb Draught', icon: '🏖', text: 'Lower the tide by 3. Draw 2.', fx: { ebb: 3, draw: 2 } },
  { id: 'flask-bell', name: 'Bell Tonic', icon: '🔔', text: 'Ring 3 at once.', fx: { ring: 3 } },
  { id: 'flask-heal', name: 'Warm Broth', icon: '🍲', text: 'Heal 12.', fx: { heal: 12 } },
  { id: 'flask-mark', name: 'Ink Flask', icon: '🦑', text: 'Apply 4 Mark to ALL foes.', fx: { markAll: 4 } },
  { id: 'flask-draw', name: 'Clearwater', icon: '💧', text: 'Draw 3 cards.', fx: { draw: 3 } },
  { id: 'flask-storm', name: 'Storm in a Bottle', icon: '⛈', text: 'Deal 9 to ALL foes.', fx: { aoe: 9 } },
];

export function keepsakeById(id) { return KEEPSAKES.find((k) => k.id === id); }
export function flaskById(id) { return FLASKS.find((f) => f.id === id); }
