# Moss: design and validation

Moss is a calm browser game. The player is a patch of moss on an old stone wall, for one day
from dawn to dusk. This file describes what stage 1 implements, taken from the final source, and
records how it was checked. The game is `src/game`; everything else in the repository is the
protected template. How to install, preview and rebuild is in [README.md](README.md).

## Overview

- **Character.** Macro scale: one unit is about ten centimetres, so stones are boulders and a snail
  is a neighbour. Warm stone, saturated green, small bright flowers, soft weather.
- **One goal at a time.** The top-left objective names a single thing to do. Nothing is timed except
  the day, and no line of text scolds.
- **Two layers of interface.** The kit draws the menus and read-outs. The game adds only small marks
  toward the next drip and the tired snail, and a ring while the snail settles.

### How a day works

| Part | Rule | Source |
| --- | --- | --- |
| Creep | Move grows moss behind the tip. Water makes it faster and wider; going over grown moss is faster still. | `src/game/index.ts`, `moss.ts` |
| Drips | Seven. Reaching one refills water and gives flowers set near it that drip's colour. | `drips.ts` |
| Bloom | Sets buds for a little water at any time. Rain opens them; in rain they open at once. | `flowers.ts` |
| Snail | Wanders, tires, comes to nearby moss. Shelter puts it to sleep; it wakes and heads for something not yet found. | `snail.ts` |
| Lost things | Six, found by growing up to them. | `finds.ts` |
| Gaze | Draws the camera back to the whole wall while held. | `view.ts` |
| Day | 300 or 600 seconds, two showers, always ends with `kit.end({ won: true })`. | `daylight.ts`, `index.ts` |

A player who does nothing still sees the moss creep, flowers open in the rain, and the dusk.

## Colors

The menus take three values from `gameDefinition.theme` in `src/game/index.ts`:

| Token | Value | Job |
| --- | --- | --- |
| `accent` | `#a9cf4f` | Meters, objective rule, main touch button, the dot by the tagline |
| `ink` | `#f3f3e6` | Text over the game |
| `surface` | `#141c12` | Base tone behind touch buttons |

The menu card's own colours (`--t-bg`, `--t-panel`, `--t-card`, `--t-line`, `--t-ink`, `--t-mute`)
belong to `src/platform/shell.css`.

World colour roles:

- **Overlay marks** (`overlay.ts`): water `#d9f3f7`, snail `#ffe2ad`, progress ring `#cbe86b`, on a
  `rgba(16, 24, 14, 0.55)` disc so they read over any stone. Shape differs as well as colour.
- **Stone** (`STONES` in `wall.ts`): six greys and buffs, with `LICHEN`, `RUST` and `JOINT` over them.
- **Flowers** (`PLACES` in `drips.ts`): white `#ffffff`, pink `#ffb3cf`, yellow `#ffe07a`, pale blue
  `#b9ccff`, coral `#ff9d7d`, violet `#c9a2f2`, rose `#f07fa8`. Cream before any drip is reached.
- **Hours** (`HOURS` in `daylight.ts`): seven keys of zenith, horizon, sun colour, sun power and fill,
  blended by the share of the day gone by. Rain mixes toward grey.

## Typography

All type is the kit's (`src/platform/shell.css`); the game draws no text of its own. Menus use Rubik,
embedded in the stylesheet, weights 400 to 800. In-play read-outs use the system sans stack. The
title is `clamp(34px, 5.4vw, 58px)` at 800 on a wide view and `clamp(32px, 10vw, 44px)` on an upright
phone; menu body is 15px with a 46ch measure. Counters use tabular figures.

Game copy is sentence case and plain. Hints name the control for the device in use
(`press` in `index.ts`).

## Layout

| Kit shape | When | What the game does |
| --- | --- | --- |
| `wide` | Desktop, tablet | Camera 9 units off; menus left, moss framed to the right |
| `upright` | 600 wide or less, portrait | Camera 11 units off; title moss framed above the card |
| `short` | 500 tall or less, landscape | As wide, with smaller marks |

`drawOverlay` reads `kit.hud.layout()` every frame and clamps marks to `free`, with a 34px margin
(24px on phones). Marks that would coincide are stacked. Action names are kept short ("Gaze") so the
touch buttons stay beside the notice on a phone. `View.place` keeps the camera out of the stone and
above the grass.

## Elevation and depth

- One directional sun casts shadows, in front of the wall all day so its face is always lit; it
  rakes from the right at dawn and the left at dusk. A hemisphere light fills, and a small point
  light at the growing tip strengthens at night.
- `skyReflection` in `textures.ts` makes the one environment every surface reflects.
- Exponential fog thickens at dawn and in rain. A light bloom pass runs except on Low (`view.ts`).

## Shapes

- Rounded, slightly crooked stones: one height function, `relief` in `wallshape.ts`.
- Moss is three things together: green painted by the wall's shader from a cover map, instanced
  tufts, and low cushions.
- The player is a brighter cushion with red spore stalks that lean the way it is going.

## Components

| Component | Source | Reuse |
| --- | --- | --- |
| Wall coordinates | `wallshape.ts`: `frameAt`, `stand`, `surface`, `softSurface` | Place anything on the wall by `(u, v)` |
| Cover map | `Moss.spread`, `moisten`, `trail`, `coverAt` | Green, damp and silver on stone |
| Growing instances | `growing` in `moss.ts` | Instances that swell from nothing at `aBorn` |
| Wind | `sway` in `garden.ts` | Anything rooted at `y = 0` |
| Sparks | `Air.spark`, `Air.burst` | Every small answer to an action |
| Sounds | `Sound.play`, `Sound.drip` in `audio.ts` | One pentatonic scale, so effects agree with the music |
| Marks | `drawOverlay` in `overlay.ts` | Add a `kind` with its own shape |

Quality scales tufts, cushions, grass, leaves, rain, shadow size and wall mesh, read once at setup.
Reduced motion stills the menu camera drift and the bobbing of marks. There is no camera shake or
flash in the game.

## Do and don't

- Do place things on the wall with `frameAt` and `stand`, never by hand-set coordinates.
- Do answer an action with motion, sound and a spark together.
- Do give a new mark its own shape, not only a colour.
- Don't add anything that can hurt, hurry or shame the player.
- Don't put text on the overlay canvas; use the kit's notices.
- To add a new thing to find, add one `lay(...)` call in `finds.ts` with a line of copy.

## Validation

Checked on 31 December 2026 against the production export in `dist/`, served under a subpath to
Chromium with software rendering. Test scripts were scratch files and are not delivered. Whole days
were run with a stepped clock at 50 ms a frame, so they do not measure real frame rate.

| Check | Result |
| --- | --- |
| `npm run build` | Passed; the publisher's source check reports 18 files clean |
| `npx tsc --noEmit` | Passed, no errors |
| A whole day played by keyboard | Ended at 300 s; 7 drips, 6 lost things, several naps, over 900 flowers, about 40% covered; progress never fell; health stayed 1; no console errors |
| A whole day with no input | Ended the same way each time, score about 700, nothing lost |
| Play again, pause, quit to title | A new run starts from nothing; pause holds the day still |
| Touch, emulated | Stick moves, drag looks, Bloom sets buds |
| Controller, simulated | Left stick moves, right stick looks, triggers bloom and gaze |
| Mouse | Drag turns the view when capture is refused |
| Ten-minute day | Runs at half the pace |
| Views 320x640, 390x844, 844x390, 1440x900 | No sideways scroll, no button off screen, no overlay mark over a kit piece |
| Design probe `taste.mjs` | 14 of 16 passed |

### Better Interface review

| Domain | Coverage | Finding and outcome |
| --- | --- | --- |
| Accessibility | Checked: native buttons, focus ring on the first screen, Escape and Enter paths, marks told apart by shape | None open in `src/game`. The kit's viewport tag turns pinch zoom off (`index.html:5`, protected) |
| Layout | Checked at the four views above | MEDIUM, fixed: a long action name pushed the touch buttons into the notice on a phone (`src/game/index.ts`, `actions`) |
| Writing | Checked: every string shown in a run | LOW, fixed: "Hold Shelter to shelter the snail" on touch; day-length labels that wrapped at 390 |
| Typography | Checked in the probe | No finding |
| Colors | Partly checked: the probe measured menu text and passed | Text over the moving scene was viewed, not measured |
| UI | Checked | LOW, open: the menu card has both a border and a shadow (`src/platform/shell.css`, protected) |

### Limitations

- `index.html` is protected by the job's rules, so it has no favicon, description, `og:title` or
  `og:image`, and its static title is "Game". The kit sets the title to "Moss" when the game starts.
  This is the probe's `share` failure; its `chrome` failure is the menu card above.
- Frame rate on a real graphics card, real phones, a real controller, a screen reader and native
  zoom were not tested. A very green wall on High measured about 1.2 million triangles a frame,
  shadows included, before a later trim of the trees; it was not measured again.
- Sound was measured (a signal is present throughout play) but not listened to.
- Changing the quality setting during play changes bloom and shadows at once; plant and rain counts
  follow after a reload.

Status: complete for stage 1, with the protected-file limits above.
