# word-game-01

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/595cc/-word-game-01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/595cc/-word-game-01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Word Catch, a word game for make.fun's "Build a Word Game People Want to Play" bounty ($100 in USDC).
A meaning shows at the top of the screen, words fall, and you move a net to catch the word
that matches it. A wrong catch costs one of three lives; a right one scores, builds a streak,
and starts a new round. The words get harder as the levels climb.

## How it plays

- Read the definition in the banner: "CATCH THE WORD THAT MEANS — a dry land where almost no rain falls".
- Move the net with ← → or A D, or slide it with the mouse (or a finger on touch).
- Catch the matching word. Catching any other word costs a life, and the streak breaks.
- A word that reaches the ground falls again — only a wrong catch costs a life, so reading
  beats rushing.
- Every 5 catches is a new level: words fall faster, more distractors join the fall, and the
  word bank moves from everyday words (tier 1) through keen-reader words (tier 2) to words
  worth learning (tier 3). 127 words in all, each with a definition written for this game.
- Points: 10 per catch, +2 per streak step (up to +20), +1 per level. Best score is kept in
  the browser between visits.
- P pauses, Space or a click starts and restarts, and leaving the tab pauses the game.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only, deterministic) copies `game/` and `screenshots/`
to the output directory and writes `dossier.json`. Or serve `game/` with any static server
and open `game/index.html` in a desktop browser: the game is plain static files, no network,
no build step.

## Layout

- `main.ts` — entrypoint: game + screenshots in, dossier out
- `vendor/makefun-game.ts` — make.fun's dossier library (vendored, unchanged)
- `game/index.html` — the page: one canvas, one status line for screen readers
- `game/src/config.js` — every tuning number and colour
- `game/src/words.js` — the 127-word bank in three tiers, and the round dealer
- `game/src/world.js` — the rules: rounds, catches, streaks, lives, levels
- `game/src/input.js` — keyboard and pointer input
- `game/src/render.js` — canvas drawing: banner, falling words, net, HUD, panels
- `game/src/shots.js` — the staged scenes behind `?shot=start|play|end`
- `game/src/main.js` — boot and the one fixed-step loop
- `game/src/random.js` — seeded random (mulberry32), so `?seed=N` replays a game
- `screenshots/` — title, mid-play and game-over views of the game

---

Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards
