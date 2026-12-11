// LOWTIDE card pool: 72 cards in four schools. The sea rises every turn,
// soaked foes take double damage, and the tide drowns your cheapest card.
// fx keys are resolved by combat.js: dmg, hits, aoe, block (Brace), draw,
// breath (energy), heal, mark, surge, tide, ebb, ring, exhaust, pearls.
export const CARD_SCHOOLS = ['Tidecaller', 'Bellringer', 'Diver', 'Keeper'];

export const CARDS = [
  // ---- Starter deck cards (the bell-keeper's own kit) ----
  { id: 'brass-hook', name: 'Brass Hook', cost: 1, rarity: 'starter', school: 'Keeper', kind: 'attack', icon: '⚓', text: 'Deal 6 damage.', fx: { dmg: 6 } },
  { id: 'hold-breath', name: 'Hold Breath', cost: 1, rarity: 'starter', school: 'Keeper', kind: 'skill', icon: '🫧', text: 'Gain 5 Brace.', fx: { block: 5 } },
  { id: 'lantern-swing', name: 'Lantern Swing', cost: 1, rarity: 'starter', school: 'Keeper', kind: 'attack', icon: '🏮', text: 'Deal 5. Draw 1 card.', fx: { dmg: 5, draw: 1 } },
  { id: 'wet-rope', name: 'Wet Rope', cost: 0, rarity: 'starter', school: 'Keeper', kind: 'skill', icon: '🪢', text: 'Gain 3 Brace. The tide loves cheap cards.', fx: { block: 3 } },

  // ---- Common Tidecaller: soak synergy, raise the water ----
  { id: 'splash', name: 'Splash', cost: 0, rarity: 'common', school: 'Tidecaller', kind: 'attack', icon: '💦', text: 'Deal 3. Raise the tide by 1.', fx: { dmg: 3, tide: 1 } },
  { id: 'undertow', name: 'Undertow', cost: 1, rarity: 'common', school: 'Tidecaller', kind: 'attack', icon: '🌊', text: 'Deal 7. If the foe is SOAKED, deal 7 again.', fx: { dmg: 7, soakedBonus: 7 } },
  { id: 'call-the-rain', name: 'Call the Rain', cost: 1, rarity: 'common', school: 'Tidecaller', kind: 'skill', icon: '🌧', text: 'Raise the tide by 2. Draw 1.', fx: { tide: 2, draw: 1 } },
  { id: 'salt-in-the-wound', name: 'Salt in the Wound', cost: 1, rarity: 'common', school: 'Tidecaller', kind: 'attack', icon: '🧂', text: 'Deal 5. Apply 2 Mark (takes +2 per hit).', fx: { dmg: 5, mark: 2 } },
  { id: 'drench', name: 'Drench', cost: 1, rarity: 'common', school: 'Tidecaller', kind: 'skill', icon: '🪣', text: 'Drag a foe one step lower into the water. Draw 1.', fx: { lower: 1, draw: 1 } },
  { id: 'ebb-tide', name: 'Ebb Tide', cost: 0, rarity: 'common', school: 'Tidecaller', kind: 'skill', icon: '🌙', text: 'Lower the tide by 2. Gain 1 Breath.', fx: { ebb: 2, breath: 1 } },
  { id: 'wave-slap', name: 'Wave Slap', cost: 2, rarity: 'common', school: 'Tidecaller', kind: 'attack', icon: '🖐', text: 'Deal 11 damage.', fx: { dmg: 11 } },
  { id: 'foam-shield', name: 'Foam Shield', cost: 1, rarity: 'common', school: 'Tidecaller', kind: 'skill', icon: '🫧', text: 'Gain 7 Brace. Raise the tide by 1.', fx: { block: 7, tide: 1 } },

  // ---- Common Bellringer: exhaust and ring the drowned bells ----
  { id: 'small-bell', name: 'Small Bell', cost: 1, rarity: 'common', school: 'Bellringer', kind: 'attack', icon: '🔔', text: 'Deal 6. Ring 1 (every 3 rings: 9 to ALL).', fx: { dmg: 6, ring: 1 } },
  { id: 'toll', name: 'Toll', cost: 0, rarity: 'common', school: 'Bellringer', kind: 'skill', icon: '🔔', text: 'Ring 1. Exhaust.', fx: { ring: 1, exhaust: 1 } },
  { id: 'clapper', name: 'Clapper', cost: 1, rarity: 'common', school: 'Bellringer', kind: 'attack', icon: '🥄', text: 'Deal 4 twice.', fx: { dmg: 4, hits: 2 } },
  { id: 'funeral-note', name: 'Funeral Note', cost: 2, rarity: 'common', school: 'Bellringer', kind: 'attack', icon: '🎵', text: 'Deal 13. Ring 1.', fx: { dmg: 13, ring: 1 } },
  { id: 'muffle', name: 'Muffle', cost: 1, rarity: 'common', school: 'Bellringer', kind: 'skill', icon: '🧣', text: 'Gain 8 Brace. Exhaust a card in hand.', fx: { block: 8, exhaustHand: 1 } },
  { id: 'echo', name: 'Echo', cost: 1, rarity: 'common', school: 'Bellringer', kind: 'skill', icon: '🔁', text: 'Draw 2. Exhaust.', fx: { draw: 2, exhaust: 1 } },
  { id: 'bronze-voice', name: 'Bronze Voice', cost: 2, rarity: 'common', school: 'Bellringer', kind: 'power', icon: '🗣', text: 'Gain 2 Surge (attacks deal +2).', fx: { surge: 2 } },
  { id: 'ash-and-brine', name: 'Ash and Brine', cost: 1, rarity: 'common', school: 'Bellringer', kind: 'attack', icon: '🌋', text: 'Deal 8. Exhaust.', fx: { dmg: 8, exhaust: 1 } },

  // ---- Common Diver: cheap-card swarm, beat the drowning ----
  { id: 'quick-knife', name: 'Quick Knife', cost: 0, rarity: 'common', school: 'Diver', kind: 'attack', icon: '🔪', text: 'Deal 4 damage.', fx: { dmg: 4 } },
  { id: 'duck-under', name: 'Duck Under', cost: 0, rarity: 'common', school: 'Diver', kind: 'skill', icon: '🤿', text: 'Gain 4 Brace.', fx: { block: 4 } },
  { id: 'second-wind', name: 'Second Wind', cost: 0, rarity: 'common', school: 'Diver', kind: 'skill', icon: '💨', text: 'Gain 1 Breath. Exhaust.', fx: { breath: 1, exhaust: 1 } },
  { id: 'pearl-knife', name: 'Pearl Knife', cost: 1, rarity: 'common', school: 'Diver', kind: 'attack', icon: '🦪', text: 'Deal 6. Gain 4 Pearls if this kills.', fx: { dmg: 6, pearlsOnKill: 4 } },
  { id: 'kick-off', name: 'Kick Off', cost: 1, rarity: 'common', school: 'Diver', kind: 'attack', icon: '🦵', text: 'Deal 5. Gain 5 Brace.', fx: { dmg: 5, block: 5 } },
  { id: 'deep-breath', name: 'Deep Breath', cost: 1, rarity: 'common', school: 'Diver', kind: 'skill', icon: '🌬', text: 'Draw 2 cards.', fx: { draw: 2 } },
  { id: 'harpoon', name: 'Harpoon', cost: 2, rarity: 'common', school: 'Diver', kind: 'attack', icon: '🎯', text: 'Deal 14 damage.', fx: { dmg: 14 } },
  { id: 'slippery', name: 'Slippery', cost: 1, rarity: 'common', school: 'Diver', kind: 'skill', icon: '🐟', text: 'Gain 6 Brace. Draw 1.', fx: { block: 6, draw: 1 } },

  // ---- Common Keeper: honest lantern work ----
  { id: 'trim-the-wick', name: 'Trim the Wick', cost: 1, rarity: 'common', school: 'Keeper', kind: 'skill', icon: '🕯', text: 'Gain 5 Brace. Draw 1.', fx: { block: 5, draw: 1 } },
  { id: 'oil-slick', name: 'Oil Slick', cost: 1, rarity: 'common', school: 'Keeper', kind: 'skill', icon: '🛢', text: 'Apply 3 Mark to ALL foes.', fx: { markAll: 3 } },
  { id: 'steady-hand', name: 'Steady Hand', cost: 2, rarity: 'common', school: 'Keeper', kind: 'attack', icon: '✋', text: 'Deal 9. Gain 6 Brace.', fx: { dmg: 9, block: 6 } },
  { id: 'bandage', name: 'Dry Bandage', cost: 1, rarity: 'common', school: 'Keeper', kind: 'skill', icon: '🩹', text: 'Heal 4. Exhaust.', fx: { heal: 4, exhaust: 1 } },

  // ---- Uncommon Tidecaller ----
  { id: 'riptide', name: 'Riptide', cost: 2, rarity: 'uncommon', school: 'Tidecaller', kind: 'attack', icon: '🌀', text: 'Deal 8 to ALL foes. Soaked foes take double.', fx: { aoe: 8 } },
  { id: 'moon-pulls', name: 'The Moon Pulls', cost: 2, rarity: 'uncommon', school: 'Tidecaller', kind: 'power', icon: '🌕', text: 'The tide rises twice as fast. Draw 1.', fx: { tideRate: 1, draw: 1 } },
  { id: 'drowning-grip', name: 'Drowning Grip', cost: 2, rarity: 'uncommon', school: 'Tidecaller', kind: 'attack', icon: '✊', text: 'Deal 10. Drag the foe 2 steps lower.', fx: { dmg: 10, lower: 2 } },
  { id: 'brine-armor', name: 'Brine Armor', cost: 2, rarity: 'uncommon', school: 'Tidecaller', kind: 'skill', icon: '🐚', text: 'Gain 12 Brace. Raise the tide by 1.', fx: { block: 12, tide: 1 } },
  { id: 'whirlpool', name: 'Whirlpool', cost: 3, rarity: 'uncommon', school: 'Tidecaller', kind: 'attack', icon: '🌪', text: 'Deal 16. Apply 3 Mark.', fx: { dmg: 16, mark: 3 } },
  { id: 'low-water', name: 'Low Water', cost: 1, rarity: 'uncommon', school: 'Tidecaller', kind: 'skill', icon: '🏖', text: 'Lower the tide by 3. Draw 2.', fx: { ebb: 3, draw: 2 } },
  { id: 'kelp-snare', name: 'Kelp Snare', cost: 1, rarity: 'uncommon', school: 'Tidecaller', kind: 'skill', icon: '🌿', text: 'A foe skips its next attack. Exhaust.', fx: { stun: 1, exhaust: 1 } },
  { id: 'storm-glass', name: 'Storm Glass', cost: 1, rarity: 'uncommon', school: 'Tidecaller', kind: 'skill', icon: '🔮', text: 'Draw 3. Discard nothing — the sea decides. Exhaust.', fx: { draw: 3, exhaust: 1 } },

  // ---- Uncommon Bellringer ----
  { id: 'great-bell', name: 'Great Bell', cost: 3, rarity: 'uncommon', school: 'Bellringer', kind: 'attack', icon: '🔔', text: 'Deal 12 to ALL. Ring 2.', fx: { aoe: 12, ring: 2 } },
  { id: 'peal', name: 'Peal', cost: 2, rarity: 'uncommon', school: 'Bellringer', kind: 'skill', icon: '🎶', text: 'Ring 3 at once.', fx: { ring: 3 } },
  { id: 'cracked-bell', name: 'Cracked Bell', cost: 1, rarity: 'uncommon', school: 'Bellringer', kind: 'attack', icon: '💥', text: 'Deal 6 three times.', fx: { dmg: 6, hits: 3 } },
  { id: 'requiem', name: 'Requiem', cost: 2, rarity: 'uncommon', school: 'Bellringer', kind: 'power', icon: '🕊', text: 'Whenever a card is exhausted, gain 3 Brace.', fx: { exhaustBrace: 3 } },
  { id: 'bell-foundry', name: 'Bell Foundry', cost: 2, rarity: 'uncommon', school: 'Bellringer', kind: 'skill', icon: '🏭', text: 'Exhaust your hand. Gain 4 Brace per card.', fx: { exhaustHandAll: 4 } },
  { id: 'last-note', name: 'Last Note', cost: 0, rarity: 'uncommon', school: 'Bellringer', kind: 'attack', icon: '🎼', text: 'Deal 9. Exhaust.', fx: { dmg: 9, exhaust: 1 } },
  { id: 'chorus', name: 'Drowned Chorus', cost: 2, rarity: 'uncommon', school: 'Bellringer', kind: 'skill', icon: '👥', text: 'Draw 2. Ring 1. Gain 1 Breath.', fx: { draw: 2, ring: 1, breath: 1 } },
  { id: 'iron-tongue', name: 'Iron Tongue', cost: 2, rarity: 'uncommon', school: 'Bellringer', kind: 'attack', icon: '👅', text: 'Deal 15. If SOAKED, draw 2.', fx: { dmg: 15, drawIfSoaked: 2 } },

  // ---- Uncommon Diver ----
  { id: 'flurry', name: 'Flurry of Knives', cost: 1, rarity: 'uncommon', school: 'Diver', kind: 'attack', icon: '🗡', text: 'Deal 3 four times.', fx: { dmg: 3, hits: 4 } },
  { id: 'hold-your-breath', name: 'Hold Your Breath!', cost: 2, rarity: 'uncommon', school: 'Diver', kind: 'power', icon: '⏱', text: 'Gain 1 Breath every turn.', fx: { breathPerTurn: 1 } },
  { id: 'salvage', name: 'Salvage', cost: 1, rarity: 'uncommon', school: 'Diver', kind: 'skill', icon: '🧲', text: 'Gain 12 Pearls. Exhaust.', fx: { pearls: 12, exhaust: 1 } },
  { id: 'eel-skin', name: 'Eel Skin', cost: 1, rarity: 'uncommon', school: 'Diver', kind: 'skill', icon: '⚡', text: 'Gain 9 Brace. Gain 1 Breath.', fx: { block: 9, breath: 1 } },
  { id: 'spear-fishing', name: 'Spear Fishing', cost: 2, rarity: 'uncommon', school: 'Diver', kind: 'attack', icon: '🔱', text: 'Deal 12. If SOAKED, gain 10 Pearls.', fx: { dmg: 12, pearlsIfSoaked: 10 } },
  { id: 'tide-pool', name: 'Tide Pool', cost: 1, rarity: 'uncommon', school: 'Diver', kind: 'skill', icon: '🦀', text: 'Heal 6. Draw 1.', fx: { heal: 6, draw: 1 } },
  { id: 'backflip', name: 'Backflip off the Rail', cost: 1, rarity: 'uncommon', school: 'Diver', kind: 'skill', icon: '🤸', text: 'Gain 7 Brace. Draw 2.', fx: { block: 7, draw: 2 } },
  { id: 'pressure', name: 'Pressure', cost: 2, rarity: 'uncommon', school: 'Diver', kind: 'attack', icon: '🫧', text: 'Deal 6, plus 3 for each card in hand.', fx: { dmg: 6, dmgPerHand: 3 } },

  // ---- Rare: the temple's drowned treasures ----
  { id: 'the-sea-answers', name: 'The Sea Answers', cost: 3, rarity: 'rare', school: 'Tidecaller', kind: 'attack', icon: '🌊', text: 'Deal 10 to ALL, twice. Raise the tide by 2.', fx: { aoe: 10, hits: 2, tide: 2 } },
  { id: 'floodgate', name: 'Open the Floodgate', cost: 2, rarity: 'rare', school: 'Tidecaller', kind: 'skill', icon: '🚪', text: 'Raise the tide to the top step. Draw 2.', fx: { tideMax: 1, draw: 2 } },
  { id: 'leviathan-tooth', name: 'Leviathan Tooth', cost: 3, rarity: 'rare', school: 'Tidecaller', kind: 'attack', icon: '🦷', text: 'Deal 26 damage.', fx: { dmg: 26 } },
  { id: 'still-water', name: 'Still Water', cost: 2, rarity: 'rare', school: 'Tidecaller', kind: 'power', icon: '🪞', text: 'The tide no longer drowns your cards.', fx: { drownImmune: 1 } },
  { id: 'bell-of-the-deep', name: 'Bell of the Deep', cost: 3, rarity: 'rare', school: 'Bellringer', kind: 'attack', icon: '🔔', text: 'Ring 6. Gain 10 Brace.', fx: { ring: 6, block: 10 } },
  { id: 'final-toll', name: 'Final Toll', cost: 3, rarity: 'rare', school: 'Bellringer', kind: 'attack', icon: '⚰', text: 'Deal 20 to ALL. Exhaust.', fx: { aoe: 20, exhaust: 1 } },
  { id: 'voice-of-bronze', name: 'Voice of Bronze', cost: 3, rarity: 'rare', school: 'Bellringer', kind: 'power', icon: '📯', text: 'Gain 4 Surge. Ring 2.', fx: { surge: 4, ring: 2 } },
  { id: 'thousand-cuts', name: 'A Thousand Cuts', cost: 2, rarity: 'rare', school: 'Diver', kind: 'attack', icon: '✂', text: 'Deal 2 seven times.', fx: { dmg: 2, hits: 7 } },
  { id: 'golden-lung', name: 'Golden Lung', cost: 2, rarity: 'rare', school: 'Diver', kind: 'power', icon: '🫁', text: 'Draw 2 extra cards every turn.', fx: { drawPerTurn: 2 } },
  { id: 'heart-of-pearl', name: 'Heart of Pearl', cost: 3, rarity: 'rare', school: 'Diver', kind: 'skill', icon: '🤍', text: 'Heal 14. Gain 20 Pearls. Exhaust.', fx: { heal: 14, pearls: 20, exhaust: 1 } },
  { id: 'keepers-oath', name: "Keeper's Oath", cost: 2, rarity: 'rare', school: 'Keeper', kind: 'power', icon: '✋', text: 'Gain 6 Brace at the start of every turn.', fx: { bracePerTurn: 6 } },
  { id: 'lighthouse', name: 'Lighthouse', cost: 3, rarity: 'rare', school: 'Keeper', kind: 'skill', icon: '🗼', text: 'Gain 18 Brace. Draw 2.', fx: { block: 18, draw: 2 } },
  { id: 'anchor-drop', name: 'Anchor Drop', cost: 3, rarity: 'rare', school: 'Keeper', kind: 'attack', icon: '⚓', text: 'Deal 18. Drag the foe to the lowest step.', fx: { dmg: 18, lower: 9 } },
  { id: 'storm-lantern', name: 'Storm Lantern', cost: 2, rarity: 'rare', school: 'Keeper', kind: 'attack', icon: '🏮', text: 'Deal 7 to ALL. Apply 2 Mark to ALL.', fx: { aoe: 7, markAll: 2 } },
  { id: 'second-bell', name: 'The Second Bell', cost: 1, rarity: 'rare', school: 'Bellringer', kind: 'skill', icon: '🔔', text: 'Gain 2 Breath. Ring 1. Exhaust.', fx: { breath: 2, ring: 1, exhaust: 1 } },
  { id: 'king-tide', name: 'King Tide', cost: 3, rarity: 'rare', school: 'Tidecaller', kind: 'attack', icon: '👑', text: 'Deal 8, plus 6 for each SOAKED foe.', fx: { dmg: 8, dmgPerSoaked: 6 } },
];

export const JUNK_CARD = { id: 'silt', name: 'Silt', cost: 1, rarity: 'junk', school: 'Keeper', kind: 'skill', icon: '🟤', text: 'Useless. The sea put this in your deck. Exhaust.', fx: { exhaust: 1 } };

export function cardById(id) {
  if (id === 'silt') return JUNK_CARD;
  return CARDS.find((c) => c.id === id);
}

export function startingDeck() {
  return ['brass-hook', 'brass-hook', 'brass-hook', 'brass-hook',
    'hold-breath', 'hold-breath', 'hold-breath', 'hold-breath',
    'lantern-swing', 'wet-rope'].map((id) => ({ id, up: false }));
}

export function upgradedFx(card) {
  const fx = { ...card.fx };
  if (fx.dmg) fx.dmg += 3;
  if (fx.aoe) fx.aoe += 3;
  if (fx.block) fx.block += 3;
  if (fx.heal) fx.heal += 3;
  if (fx.soakedBonus) fx.soakedBonus += 3;
  return fx;
}

export function cardPrice(card) {
  return { common: 45, uncommon: 75, rare: 150, starter: 30, junk: 10 }[card.rarity] || 50;
}
