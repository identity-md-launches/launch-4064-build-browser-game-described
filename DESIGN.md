# Moss: design and validation

Moss is a calm browser game. The player is a patch of moss on an old stone wall, for one day
from dawn to dusk. This file describes the finished game, taken from the final source,
and records how it was checked. The game is `src/game`; everything else in the repository is the
protected template. How to install, run and rebuild is in [README.md](README.md):
`npm install`, `npm run dev`, `npm run build`. To preview the built export, run `npx vite preview`
after `npm run build`.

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
- **Meadow** (`MEADOW`, `PALE`, `WOOD`, `SOIL` in `garden.ts`): one function, `meadow(x, z)`, colours both the
  ground and the grass that stands on it.
- **Grade** (`Picture.grade` in `view.ts`): a tint near white, warm at dawn and before dusk, cooler in rain, blue
  after the sun has gone. The foot, head and corners of the picture are darker, so the read-outs stand out.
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
| `upright` | 600 wide or less, portrait | Camera 11 units off; title moss framed above the card. In play the picture is moved up so the moss sits in the middle of `free`, above the buttons (`View.frameIn`) |
| `short` | 500 tall or less, landscape | As wide, with smaller marks |

`drawOverlay` reads `kit.hud.layout()` every frame and clamps marks to `free`, with a 35px margin
(32px on phones, and 6px more for the snail's ring). Marks that would coincide are stacked. A met aim reads
"Drips done 7" on a wide view and "Drips 7/5" on a phone, where the longer label would wrap (`aims.ts`). Action names are kept short ("Gaze") so the
touch buttons stay beside the notice on a phone. `View.place` keeps the camera out of the stone,
above the grass and clear of the gatepost. Grass and leaves that would stand against the lens, or between
it and the growing tip, lie down (`sway` in `garden.ts`).

## Elevation and depth

- One directional sun casts shadows, in front of the wall all day so its face is always lit; it
  rakes from the right at dawn and the left at dusk. A hemisphere light fills, and a small point
  light at the growing tip strengthens at night. Two of the fireflies carry point lights.
- `skyReflection` in `textures.ts` makes the one environment every surface reflects.
- **Air** (`haze.ts`): fog that thickens with distance, lies low over the meadow at dawn and in rain, and takes
  the sun's colour when you look toward it. Every fogged material reads it.
- **Contact** (`shade.ts`): soft dark patches under trees, the snail, the wren and the lost things. They hold on
  Low, where there are no shadow maps.
- **Thin leaves** (`leaflight.ts`): grass, leaves, ferns and petals glow with the sun behind them.
- **Picture** (`view.ts`): bloom, then the grade, then output. Low draws straight to the screen.

## Shapes

- Rounded, slightly crooked stones: one height function, `relief` in `wallshape.ts`.
- Trees are a few lumps each: a dark heart with leaf cards over it, lit as one round crown (`foliage`).
- Rough stones take their pattern from the side each face looks to (`wrap` in `wall.ts`, and the wall's own
  shader), so it is never drawn out or pinched.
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
| Contact patches | `Shade.patch`, `Shade.spread`, `under` in `shade.ts` | Anything new that rests on the wall or ground |
| Light through leaves | `letLightThrough` in `leaflight.ts` | Any thin leaf or petal |
| Cut-out cards | `leafCard`, `grassCard` in `textures.ts` | Foliage seen from a distance |
| Sounds | `Sound.play`, `Sound.drip` in `audio.ts` | One pentatonic scale, so effects agree with the music |
| Marks | `drawOverlay` in `overlay.ts` | Add a `kind` with its own shape |

### Sound

Everything is made in `audio.ts` and meets in one limiter before `kit.audio.out`.

| Layer | When |
| --- | --- |
| Held chords, one every nine seconds | Always. A bright set by day, a darker one from 80% of the day |
| Small tunes, repeated with a changed ending, then a rest | Always. Wooden keys by day, a slower glassy voice at night; a second voice joins as more grows |
| Wind and leaves | Always, in gusts |
| Running water | Near a drip |
| Growing | While the moss creeps, in short grains |
| Rain: two sides of patter, a low wash, quiet drops in key | Showers |
| Birds, bees, crickets, an owl | Dawn chorus; midday once flowers are open; evening; dusk |
| A note or phrase each | Dew, drip, bud, flower, seed, planting, full growth, find, wren and its wings, snail asleep and awake, firefly, aim, dusk |

### Holding the frame rate

- The moss is drawn in 16 blocks (`Patches` in `moss.ts`) and the trees and meadow in 8 slices (`garden.ts`), so
  what the camera cannot see is not drawn. The wall is painted first and the sky last.
- The sun's shadows are refreshed on every second frame.
- `Picture` watches frame time. If frames stay over 36 ms, it refreshes shadows on every fourth frame and smooths
  edges less, then not at all. Bloom stays. The kit lowers the resolution by itself.
- Low has no bloom or shadow maps, about a third of the grass, fewer tufts and no fine stone relief. Grass, tufts,
  shadows and bloom follow the setting at once; plant, dew, rain and texture detail follow after a reload.

Reduced motion stills the menu camera drift and the bobbing of marks, and halves the rings of light. There is no camera shake or
flash in the game.

## Do and don't

- Do place things on the wall with `frameAt` and `stand`, never by hand-set coordinates.
- Do answer an action with motion, sound and light together: `answer` in `index.ts`. An action with
  nothing to do still answers, with a small sound and a line saying where to go.
- Do give a new mark its own shape, not only a colour.
- Don't add anything that can hurt, hurry or shame the player.
- Do put a patch from `shade.ts` under anything new that stands on something.
- Don't put text on the overlay canvas; use the kit's notices.
- To add a new thing to find, add one `lay(...)` call in `finds.ts` with a line of copy. To add a
  plant, build it with `Sprig` and add its kind to `KINDS` in `plants.ts`.

## Validation

Checked on 31 December 2026 against the production export in `dist/`, served under a subpath to
headless Chromium with software rendering. Test scripts were scratch files and are not delivered.
Whole days were run with a stepped clock at 50 ms a frame by a small player script that reads the
objective line and the marks on screen and does what they say, so it also tests that they are true.
Touch runs sent real touch pointer events to the kit's stick and buttons. Controller runs used an emulated pad.

| Check | Result |
| --- | --- |
| `npm run build` | Passed; the publisher's source check found nothing to refuse in 32 files |
| `npx tsc --noEmit` | Passed, no errors |
| A whole day on keyboard, on touch (390x844, 844x390, 320x640) and on a controller | Each ended at 305 s with all five aims met |
| A whole day on Low with reduced motion | Ended the same way, all five aims met |
| Seven-minute day, touch at 320x640 | Ended at 419 s, all five aims met |
| A whole day with no input | Ended the same way, no aim met, nothing lost |
| Read-outs and marks, checked once a second through each of those days | No kit piece off the view or over another, no mark under or over a piece or cut by an edge, no sideways scroll |
| Enter on Play, pause, change quality, resume, play again | All work; the day holds still while paused; a new day begins from nothing |
| Frames held at 60 ms | Drawing stepped down, bloom stayed, play went on |
| Triangles a frame, 1280x720 on High | At most about 0.92 million in a planted wall, 0.75 million on average (1.3 million in stage 2). Low: about 0.38 million |
| Script time a frame | 1.7 ms with drawing calls left out |
| A day of sound rendered offline | Peak 0.41 of full scale, no clipping, steady level from dawn to dusk, both showers and the evening voices visible in the spectrum |
| Real clock, 9 seconds | Sound present, no console errors, no request to anywhere |
| Design probe `taste.mjs` | 14 of 16 passed; `chrome` and `share` failed, both in protected files (below). Its screenshot time limit was raised from 30 to 120 seconds for software rendering; no check was changed |

Screenshots were looked at for the title, dawn, the top of the wall, rain, noon, the rainbow, evening, dusk and the
end screen at 1280x720, and for play at 390x844, 844x390 and 320x640.

### Better Interface review

| Domain | Coverage | Finding and outcome |
| --- | --- | --- |
| Accessibility | Checked: native buttons, keyboard start and pause, focus ring on the first screen, marks told apart by shape, reduced motion | None open in `src/game`. The kit's viewport tag turns pinch zoom off (`index.html:5`, protected) |
| Layout | Checked at the views above | HIGH, fixed: on an upright phone the moss stood just above the action buttons, and marks for things below it were pushed level with it (`src/game/view.ts`, `frameIn`). MEDIUM, fixed: the snail's ring touched the Bloom button (`src/game/overlay.ts`, `margin` and the ring's clamp). MEDIUM, fixed: grass hid the moss low on the wall (`src/game/garden.ts`, `sway`) and the gatepost hid it at the left end (`src/game/view.ts`, `place`) |
| Writing | Checked: the lines shown in the runs | LOW, fixed: a notice about planting wrapped to one word (`src/game/index.ts`, `plant`) |
| Typography | Checked in the probe | No finding. The game sets no type of its own |
| Colors | Partly checked: the probe measured menu text and passed | MEDIUM, improved: small read-out labels were hard to read over pale flowers, so the picture is darker at its foot and head (`src/game/view.ts`, `GRADE_FRAGMENT`). Viewed, not measured |
| UI | Checked | LOW, open: the menu card has both a border and a shadow (`src/platform/shell.css`, protected) |

### Limitations

- `index.html` is protected by the job's rules, so it has no favicon, description, `og:title` or
  `og:image`, and its static title is "Game". The kit sets the title to "Moss" when the game starts.
  This is the probe's `share` failure; its `chrome` failure is the menu card above.
- `README.md` is outside `src/game` and was left as it is. It covers install, run and rebuild.
- **30 frames a second on a mid-range laptop was not measured**: this machine has no graphics card. In software,
  a frame at 1280x720 takes about 1.2 to 1.4 times as long as in stage 2, because of the leaf and grass cards and the
  finer stone. The triangle counts and the step-down above are what stand behind the frame rate.
- Real phones, a real controller, a screen reader and native zoom were not tested.
- The kit counts at most a twentieth of a second per frame, so on a machine below about 13 frames a
  second the shorter day would run past eight minutes on the wall clock.
- Sound was measured and its spectrum viewed, but nobody listened to it.

Status: complete for stage 3, with the limits above.
