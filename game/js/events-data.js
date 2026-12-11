// 12 flood events: a choice, a cost, a consequence. fx keys are resolved
// by rewards.js (heal, hurt, pearls, card, keepsake, remove, upgrade, maxHp).
export const EVENTS = [
  { id: 'drowned-shrine', name: 'The Drowned Shrine', icon: '⛩', text: 'A shrine under black water. Coins of a dead kingdom glitter in its bowl.',
    choices: [
      { label: 'Take the coins (+45 Pearls, the water notices)', fx: { pearls: 45, hurt: 4 } },
      { label: 'Pray instead (heal 10)', fx: { heal: 10 } },
    ] },
  { id: 'bell-under-water', name: 'A Bell Under Water', icon: '🔔', text: 'You can hear it, muffled, still ringing the hours for nobody.',
    choices: [
      { label: 'Dive and ring it (lose 6 HP, gain a Keepsake)', fx: { hurt: 6, keepsake: 1 } },
      { label: 'Listen from the steps (upgrade a card)', fx: { upgrade: 1 } },
    ] },
  { id: 'pearl-diver', name: 'The Pearl Diver', icon: '🤿', text: 'An old diver surfaces, grinning, holding something that shines.',
    choices: [
      { label: 'Buy her find (50 Pearls, gain a Keepsake)', fx: { pearls: -50, keepsake: 1 } },
      { label: 'Trade stories (heal 6)', fx: { heal: 6 } },
    ] },
  { id: 'flooded-library', name: 'The Flooded Library', icon: '📚', text: 'Books float like pale fish. One is still dry, chained to a lectern.',
    choices: [
      { label: 'Read the dry book (gain a rare card)', fx: { card: 'rare' } },
      { label: 'Burn wet pages for warmth (heal 12)', fx: { heal: 12 } },
    ] },
  { id: 'crab-market', name: 'Crab Market', icon: '🦀', text: 'Crabs have set up stalls. Their prices are fair. Their claws are not.',
    choices: [
      { label: 'Sell a card from your deck (+35 Pearls)', fx: { remove: 1, pearls: 35 } },
      { label: 'Buy crab soup (25 Pearls, heal 14)', fx: { pearls: -25, heal: 14 } },
    ] },
  { id: 'the-low-door', name: 'The Low Door', icon: '🚪', text: 'A door at ankle height, breathing cold air. Something knocks from inside.',
    choices: [
      { label: 'Knock back (gain a card, lose 5 HP)', fx: { card: 'uncommon', hurt: 5 } },
      { label: 'Walk away whistling (+20 Pearls found)', fx: { pearls: 20 } },
    ] },
  { id: 'saint-of-foam', name: 'Saint of Foam', icon: '🕊', text: 'A statue weeping seawater. Pilgrims left their burdens at her feet.',
    choices: [
      { label: 'Leave a burden (remove a card)', fx: { remove: 1 } },
      { label: 'Take a burden (gain a Keepsake, lose 8 HP)', fx: { keepsake: 1, hurt: 8 } },
    ] },
  { id: 'tidal-clock', name: 'The Tidal Clock', icon: '🕰', text: 'It ticks with the waves. Its hands point at your name.',
    choices: [
      { label: 'Wind it (+6 max HP)', fx: { maxHp: 6 } },
      { label: 'Smash it for brass (+55 Pearls)', fx: { pearls: 55 } },
    ] },
  { id: 'ghost-ferry', name: 'The Ghost Ferry', icon: '⛴', text: 'It offers a shortcut up the tower. The fare is a memory.',
    choices: [
      { label: 'Pay the fare (remove a card, heal 8)', fx: { remove: 1, heal: 8 } },
      { label: 'Decline, politely (nothing happens)', fx: {} },
    ] },
  { id: 'oyster-bed', name: 'The Oyster Bed', icon: '🦪', text: 'A whole floor of oysters, opening and closing like slow applause.',
    choices: [
      { label: 'Pry them open (+40 Pearls, lose 4 HP)', fx: { pearls: 40, hurt: 4 } },
      { label: 'Eat one (heal 8, gain a Flask)', fx: { heal: 8, flask: 1 } },
    ] },
  { id: 'keeper-before-you', name: 'The Keeper Before You', icon: '🏮', text: 'Her lantern still burns. Her notes are pinned inside her coat.',
    choices: [
      { label: 'Read her notes (upgrade 2 cards)', fx: { upgrade: 2 } },
      { label: 'Take her lantern (gain a Keepsake)', fx: { keepsake: 1 } },
    ] },
  { id: 'the-quiet-pool', name: 'The Quiet Pool', icon: '🪞', text: 'Perfectly still water. Your reflection looks older, and kinder.',
    choices: [
      { label: 'Drink (heal 16)', fx: { heal: 16 } },
      { label: 'Look deeper (gain a rare card, lose 6 HP)', fx: { card: 'rare', hurt: 6 } },
    ] },
];
