# Moss: design and validation

Moss is a calm browser game. The player is a patch of moss on an old stone wall, for one day
from dawn to dusk. This file describes what stages 1 and 2 implement, taken from the final source,
and records how it was checked. The game is `src/game`; everything else in the repository is the
protected template. How to install, run and rebuild is in [README.md](README.md); to look at the
built export, run `npx vite preview` after `npm run build`.

## Overview

- **Character.** Macro scale: one unit is about ten centimetres, so stones are boulders and a snail
  is a neighbour. Warm stone, saturated green, small bright flowers, soft weather.
- **One goal at a time.** The top-left objective names a single thing to do. Nothing is timed except
  the day, and no line of text scolds.
- **Two layers of interface.** The kit draws the menus and read-outs. The game adds only small marks
  toward the next drip, the snail, a seed or a firefly, and a ring while the snail
  settles.

### How a day works

One thing leads to the next: water sets buds, rain opens them, moths at open flowers leave seeds,
seeds grow into plants, and plants give back water, a bed for the snail and another seed.

| Part | Rule | Source |
| --- | --- | --- |
| Creep | Move grows moss behind the tip. Water makes it faster and wider; going over grown moss is faster still. | `src/game/index.ts`, `moss.ts` |
| Dew | Beads near the start and along the wall in the morning. Each is a sip of water. Dry by a quarter of the day. | `dew.ts` |
| Drips | Seven. Reaching one refills water and gives flowers set near it that drip's colour. | `drips.ts` |
| Bloom | Sets buds for a little water at any time. Rain opens them; in rain they open at once. | `flowers.ts` |
| Seeds | From the wren (three visits), moths on open flowers, the snail when it wakes, and each grown plant once. Creep over one to carry it. | `seeds.ts`, `wren.ts`, `air.ts` |
| Plant | Sets a carried seed in the moss: a fern on damp stone, toadflax on dry stone, harebells on top. Rain and staying close (it drinks the moss's water) speed it up. | `plants.ts` |
| Grown plant | Keeps the stone around it wet, so the moss drinks there; the snail can put itself to bed under it; the first fireflies gather at it. At most 14. | `plants.ts`, `snail.ts`, `fireflies.ts` |
| Snail | Wanders, tires, comes to nearby moss. Shelter puts it to sleep. Waking, it leaves a seed and heads for something not yet found. | `snail.ts` |
| Lost things | Six, found by growing up to them. | `finds.ts` |
| Fireflies | From 78% of the day. Go up to one and it follows; closed buds near the moss then open in their light. | `fireflies.ts` |
| Gaze | Draws the camera back to the whole wall while held. | `view.ts` |

### The hours

| Share of the day | What changes |
| --- | --- |
| 0 to 0.10, dawn | Low sun, mist, dew, birdsong. The objective asks for one small thing after another: creep, drink, reach a drip, set buds |
| 0.10 to 0.32, morning | The wren brings the first seed at 0.085. Dew dries. First shower at about 0.25 to 0.43 |
| 0.32 to 0.76, midday and afternoon | High sun, swallows, moths on open flowers. Second shower at about 0.55 to 0.74, then a rainbow |
| 0.76 to 0.93, evening | Gold, then rose. Crickets, fireflies |
| 0.93 to 1, dusk | Moon and stars. The view draws back, and the day ends with `kit.end({ won: true })` |

A day is 306 or 420 seconds (`SHORT_DAY`, `LONG_DAY`). A player who does nothing still sees the moss
creep, flowers open in the rain, and the dusk.

### Aims

Five, in `aims.ts`: 5 drips, 150 flowers, 4 plants, 2 snail naps, 5 fireflies. Each is a counter on
screen all day. Meeting one gives a ring of light, a chord and a line; missing one is never mentioned.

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

- **Overlay marks** (`overlay.ts`): `COLOURS` holds water `#d9f3f7`, snail `#ffe2ad`, seed
  `#fff8e6`, firefly `#dcff8a`; the progress ring is `#cbe86b`. Marks stand on a
  `rgba(16, 24, 14, 0.55)` disc so they read over any stone. Shape differs as well as colour.
- **Stone** (`STONES` in `wall.ts`): six greys and buffs, with `LICHEN`, `RUST` and `JOINT` over them.
- **Flowers** (`PLACES` in `drips.ts`): white `#ffffff`, pink `#ffb3cf`, yellow `#ffe07a`, pale blue
  `#b9ccff`, coral `#ff9d7d`, violet `#c9a2f2`, rose `#f07fa8`. Cream before any drip is reached.
- **Plants** (`plants.ts`): `DEEP`, `GREEN` and `YOUNG` leaves; `LILAC` with a `LEMON` heart on toadflax;
  `BLUE` to `PALE` on harebells. Petal colours are lifted above 1 because the leaf map darkens them.
- **Answers in light** (`index.ts`): `WATER_COLOR` for water, `LEAF` for growing, `CREAM` for seeds, `GOLD`
  for finds and aims, `GLOW` for fireflies.
- **Hours** (`HOURS` in `daylight.ts`): seven keys of zenith, horizon, sun colour, sun power and fill,
  blended by the share of the day gone by. Rain mixes toward grey.

## Typography

All type is the kit's (`src/platform/shell.css`); the game draws no text of its own. Menus use Rubik,
embedded in the stylesheet, weights 400 to 800. In-play read-outs use the system sans stack. The
title is `clamp(34px, 5.4vw, 58px)` at 800 on a wide view and `clamp(32px, 10vw, 44px)` on an upright
phone; menu body is 15px with a 46ch measure. Counters use tabular figures.

Game copy is sentence case and plain (the kit's read-outs show it in capitals). Hints name the control
for the device in use (`control` in `guide.ts`). `Notes` in `guide.ts` queues notices so one never wipes
out another half read.

## Layout

| Kit shape | When | What the game does |
| --- | --- | --- |
| `wide` | Desktop, tablet | Camera 9 units off; menus left, moss framed to the right |
| `upright` | 600 wide or less, portrait | Camera 11 units off; title moss framed above the card |
| `short` | 500 tall or less, landscape | As wide, with smaller marks |

`drawOverlay` reads `kit.hud.layout()` every frame and clamps marks to `free`, with a 34px margin
(30px on phones). Marks that would coincide are stacked. A met aim reads
"Drips done 7" on a wide view and "Drips 7/5" on a phone, where the longer label would wrap (`aims.ts`). Action names are kept short ("Gaze") so the
touch buttons stay beside the notice on a phone. `View.place` keeps the camera out of the stone and
above the grass.

## Elevation and depth

- One directional sun casts shadows, in front of the wall all day so its face is always lit; it
  rakes from the right at dawn and the left at dusk. A hemisphere light fills, and a small point
  light at the growing tip strengthens at night. Two of the fireflies carry point lights.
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
| Rings of light | `Pulses.send` in `pulse.ts`, `PULSE_GLSL` | A ring that runs through moss, stone and plants from a point |
| Plants that unfold | `Sprig` in `sprig.ts` | Stems, leaves, rounds and bells that open in order from one growth number |
| Notices | `Notes.say` (waits its turn), `Notes.now` (goes first) | Every line of text in play |
| Wind | `sway` in `garden.ts` | Anything rooted at `y = 0` |
| Sparks | `Air.spark`, `Air.burst` | Every small answer to an action |
| Sounds | `Sound.play`, `Sound.drip` in `audio.ts` | One pentatonic scale, so effects agree with the music |
| Marks | `drawOverlay` in `overlay.ts` | Add a `kind` with its own shape |

Quality scales tufts, cushions, grass, leaves, rain, shadow size and wall mesh, read once at setup.
Reduced motion stills the menu camera drift and the bobbing of marks, and halves the rings of light. There is no camera shake or
flash in the game.

## Do and don't

- Do place things on the wall with `frameAt` and `stand`, never by hand-set coordinates.
- Do answer an action with motion, sound and light together: `answer` in `index.ts`. An action with
  nothing to do still answers, with a small sound and a line saying where to go.
- Do give a new mark its own shape, not only a colour.
- Don't add anything that can hurt, hurry or shame the player.
- Don't put text on the overlay canvas; use the kit's notices.
- To add a new thing to find, add one `lay(...)` call in `finds.ts` with a line of copy. To add a
  plant, build it with `Sprig` and add its kind to `KINDS` in `plants.ts`.

## Validation

Checked on 31 December 2026 against the production export in `dist/`, served under a subpath to
headless Chromium with software rendering. Test scripts were scratch files and are not delivered.
Whole days were run with a stepped clock at 50 ms a frame by a small player script that reads the
objective line and the marks on screen and does what they say, so it also tests that they are true.
These runs do not measure real frame rate.

| Check | Result |
| --- | --- |
| `npm run build` | Passed; the publisher's source check found nothing to refuse |
| `npx tsc --noEmit` | Passed, no errors |
| A whole day, following the objective | Ended at 306 s with the summary. All five aims met in each run of the final build |
| A whole day with no input | Ended the same way at 306 s, no aim met, nothing lost, health 1 |
| Seven-minute day | Ended at 420 s |
| Progress and health | Progress never fell and health stayed 1 through a whole day |
| Water to plant | A planted seed drank the moss's water (0.65 to 0.34 over 21 s); once grown, the stone by it filled the moss to 1 |
| Fireflies to buds | Flowers went from 542 to 600 between 80% and 95% of a day, with no rain |
| Seeds and beds | Seen in run logs: seeds from the wren, moths and the waking snail; the snail asleep under a plant by itself |
| Touch buttons, emulated | Bloom sets buds; Plant and Shelter answer with a line when there is nothing to act on; Gaze draws the camera back |
| Pause, restart, play again | Pause holds the day still; both restarts begin from nothing |
| Read-outs at 320x640, 390x844, 844x390, 1024x700, 1440x900 | Over a whole day at each: no kit piece off the view or over another, no overlay mark over a piece, no sideways scroll |
| Low quality with reduced motion | A whole day ran and ended |
| Real clock, 9 seconds | Sound present, no console errors, no failed requests |
| Design probe `taste.mjs` | 14 of 16 passed; `chrome` and `share` failed, both in protected files (below) |

### Better Interface review

| Domain | Coverage | Finding and outcome |
| --- | --- | --- |
| Accessibility | Checked: native buttons, focus ring on the first screen, marks told apart by shape, reduced motion | None open in `src/game`. The kit's viewport tag turns pinch zoom off (`index.html:5`, protected) |
| Layout | Checked at the five views above | MEDIUM, fixed: "done" labels pushed the fifth aim onto a second row at 390 (`src/game/aims.ts`, `roomy`). LOW, fixed: a mark's arrow ran off the edge on a phone (`src/game/overlay.ts`, `margin`) |
| Writing | Checked: every line shown in the runs | MEDIUM, fixed: notices wiped each other out before they could be read (`src/game/guide.ts`, `Notes`). LOW, fixed: a rainbow notice that wrapped to one word |
| Typography | Checked in the probe | No finding. The game sets no type of its own |
| Colors | Partly checked: the probe measured menu text and passed | Read-out text over the moving scene was viewed, not measured |
| UI | Checked | LOW, open: the menu card has both a border and a shadow (`src/platform/shell.css`, protected) |

### Limitations

- `index.html` is protected by the job's rules, so it has no favicon, description, `og:title` or
  `og:image`, and its static title is "Game". The kit sets the title to "Moss" when the game starts.
  This is the probe's `share` failure; its `chrome` failure is the menu card above.
- `README.md` is outside `src/game` and was left as it is. It covers install, run and rebuild.
- Frame rate on a real graphics card, real phones, a real controller, a screen reader and native
  zoom were not tested. A full, planted wall on High draws about 1.3 million triangles a frame,
  shadows included.
- The kit counts at most a twentieth of a second per frame, so on a machine below about 13 frames a
  second the shorter day would run past eight minutes on the wall clock.
- Sound was measured (a signal is present) but not listened to.
- Changing the quality setting during play changes bloom and shadows at once; plant and rain counts
  follow after a reload.

Status: complete for stage 2, with the protected-file limits above.
