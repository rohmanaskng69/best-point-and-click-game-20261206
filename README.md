[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/rohmanaskng69/best-point-and-click-game-20261206/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/rohmanaskng69/best-point-and-click-game-20261206/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

# The Lantern Keeper

A cozy point-and-click tale for make.fun's best-point-and-click-game-20261206-2000 bounty. Mira, the lantern-keeper's apprentice, must light the old brass lantern in her study before night falls — but the drawer is locked, and the key is hiding somewhere in the room.

The whole scene is painted in code on a canvas: a dusk-lit study with an arched window, a lighthouse on the point, a bookshelf, a cat asleep on the rug, and the brass lantern waiting on the desk. No images, no network, no libraries — just layered shapes, gradients and a seeded flicker.

## The story

1. **Find the key.** Something in the room is hiding it — try the painting.
2. **Open the drawer.** The brass key fits the locked drawer; the matches are inside.
3. **Light the lantern.** With matches in her satchel, Mira can light the brass lantern, and the room glows warm.

Ember the cat watches it all, and remembers how far you have got — click her and she answers differently as the story moves on.

## How to play

Click anything that catches your eye. The cursor turns into a pointer over something usable, and a small label names it. Mira talks back in the dialogue box at the bottom, and her satchel (the strip under it) holds up to two objects: the brass key and the matches.

- **Brass lantern** — the goal. Cold until you have matches.
- **Locked drawer** — needs the brass key.
- **Painting of the lighthouse** — it hides more than a view.
- **Ember the cat** — the room's memory. Pet her.

Keyboard: Tab moves between the hotspots, Enter uses the focused one.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `game/index.html` directly in a browser (the game is plain static files; it works from `file://` too).

To stage a screenshot, add a query: `game/index.html?shot=start&seed=1` (shots: `start`, `key`, `drawer`, `lit`). Each shot paints the same frame twice and sets `window.__shotReady` for a screenshot tool.

To build the entry dossier locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Design

The source is split into files with one job each, loaded in order as classic scripts (so the game runs from `file://` as well as over HTTP):

- `game/src/config.js` — every tuning number, colour and layout rect.
- `game/src/random.js` — a seeded RNG (mulberry32) for the dust motes and the flame's flicker, so screenshots repeat exactly.
- `game/src/state.js` — the story's flags, the inventory, the hotspots and the puzzle's rules.
- `game/src/art.js` — the painted room: window, bookshelf, painting, desk, lantern, Mira and Ember.
- `game/src/render.js` — a frame: the scene, the hover ring and label, the dialogue box, the inventory strip and the ending banner.
- `game/src/input.js` — mouse, touch and keyboard; the cursor that says what answers back.
- `game/src/shots.js` — the four staged moments, reached by playing the same clicks a player would.
- `game/src/main.js` — boot, the render loop, `?shot` handling and `window.__shotReady`.

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored make.fun library. `vendor/makefun-game.ts` is the kit's file, unchanged.

## Screenshots

Four moments, in story order: `1-start.jpg` (the study at dusk), `2-key.jpg` (the key behind the painting), `3-drawer.jpg` (the drawer open, matches in hand), `4-lit.jpg` (the lantern lit, the room warm).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
