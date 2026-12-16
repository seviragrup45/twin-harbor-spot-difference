# Twin Harbor — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/seviragrup45/twin-harbor-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/seviragrup45/twin-harbor-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Entry for the make.fun bounty **"Make the best spot the difference game"**:
https://make.fun/bounty/best-spot-the-difference-game-20261216-0400

Two near-identical picture-book scenes sit side by side — **ORIGINAL** and
**SPOT IT HERE TOO** — and the twin has quietly changed a few things. Find
them all before the clock runs out, across four places: **Harbor at Dawn**
(5 differences), **Market Morning** (7), **The Greenhouse** (8) and **Night
Station** (10, the sneaky ones: a clock hand, one letter of the sign, a
missing bench slat). Every scene is drawn live on a canvas — lighthouse,
sailboats, market stalls, potted flowers, a night train — with no images,
no network, no libraries and no sound.

## How to play

- **Click** a difference in *either* picture. A green ring with a ✓ stamps
  both panels, you score +100, and the big orange counter drops: `3 LEFT`.
- A **wrong click** flashes a red ✗, costs **−5 seconds** and −25 points.
  Clicking a ring you already found is free.
- **HINT** (or `H`) pulses an orange ring around one unfound difference,
  twice per level, for −50 points.
- The **timer bar** drains; at 10 seconds it turns red. Finish a level to
  bank +5 points per second left and move to a subtler scene. Run out of
  time and the level ends with how many were still hiding.
- `R` or **RESTART** restarts the level; `Enter` advances past the
  level-clear / win / time-up cards.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

Or open `game/index.html` through any static file server. Desktop Chrome,
mouse and keyboard, fully offline.

## Hand it in (make.fun)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with the
vendored `vendor/makefun-game.ts` library, unchanged from the kit.
Screenshot poses live at `?shot=play`, `?shot=hint`, `?shot=level4` and
`?shot=win` (see `shots.json`); they are real game states with a frozen
timer.

## Layout

- `game/index.html` — the page and canvas.
- `game/src/levels.js` — the four levels and every difference circle.
- `game/src/scene.js` — procedural drawing of the four scenes, both sides.
- `game/src/render.js` — HUD, counter, markers, hint ring, overlays.
- `game/src/main.js` — game state, clicking, timer, hints, screenshot poses.
- `main.ts`, `serve.ts`, `shots.json`, `screenshots/` — hand-in and serving.

MIT licensed.
