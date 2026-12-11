# LOWTIDE — the sea rises every turn

[![make.fun · best-roguelike-deckbuilder-game-20261211-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261211-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600/0xidan/lowtide-roguelike-deckbuilder/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261211-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600/0xidan/lowtide-roguelike-deckbuilder/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261211-1600)

A roguelike deckbuilder built for the
[make.fun bounty](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600)
"Make the best roguelike deckbuilder game".

**The hook:** the sea rises one step every turn. Enemies standing in the
water are SOAKED and take double damage — but the tide drowns your
cheapest card each turn. Play cheap cards now or lose them; stall to soak
the room while your hand shrinks; route the tower trading HP for Keepsakes
that bend the tide.

**The content:** 72 cards in 4 schools (Tidecaller soak synergy,
Bellringer exhaust-and-ring, Diver cheap-card swarm, Keeper lantern work),
30 Keepsakes, 20 drowned foes plus 3 bosses with phase-two intent
patterns, 12 flood events, 10 Flasks, card upgrades, and a 45-room
branching tower across 3 acts with 4 Depth difficulty levels.

**Play it:** serve `game/` with any static server and open `index.html`
in desktop Chrome — no build step, no network requests. Click a glowing
room on the map; in a fight click a card, then a foe. Breath is your
energy, Brace is your shield, and the intent bubbles tell you exactly
what hits you next.

**Hand it in:** `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
copies `game/` and `screenshots/` to `out/` and writes `out/dossier.json`.

MIT licensed. Original names, art (inline SVG + CSS), sounds (WebAudio
synth) and design throughout.
