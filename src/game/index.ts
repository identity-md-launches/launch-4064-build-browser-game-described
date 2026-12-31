// Moss: a day in the life of a patch of moss on an old stone wall.
//
// Creep over the stone and it greens behind you. Water comes from seven drips;
// each one reached gives the flowers another colour. Set buds whenever you
// like, and they open when it rains. A snail goes about the wall and wants a
// soft place to sleep. From dawn to dusk, nothing can go wrong.
//
// This file is the rules of the day. The wall's shape is in wallshape.ts and its
// look in wall.ts, the rest of the place in garden.ts, the light and the weather
// in daylight.ts. The moss is moss.ts, its growing tip tip.ts.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { Air } from './air';
import { createSound } from './audio';
import { daylight, forecast, makeDaylight, weather, type Shower } from './daylight';
import { DRIPS, Drips, type Drip, type DripEvents } from './drips';
import { Finds } from './finds';
import { Flowers } from './flowers';
import { buildGarden } from './garden';
import { clamp, ease, seeded } from './math';
import { Moss } from './moss';
import { clearOverlay, drawOverlay, type Mark } from './overlay';
import { Snail } from './snail';
import { barkSurface, glowTexture, mossSurface, skyReflection, stoneSurface, turfSurface } from './textures';
import { Tip } from './tip';
import { View, makeRenderer } from './view';
import { buildWall } from './wall';
import { U_LIMIT, V_MAX, V_MIN, topness } from './wallshape';

const START = { u: -7.6, v: 4.2 };
const SHORT_DAY = 300;
const LONG_DAY = 600;
/** Units a second with no water at all, and how much a full store adds. */
const CREEP = 0.72;
const CREEP_WET = 0.55;
/** It slips along faster over stone it has already covered. */
const OVER_MOSS = 1.75;
const BLOOM_REACH = 2.3;
const BLOOM_EVERY = 0.17;
const SHELTER_REACH = 3;
const WATER_COLOR = new THREE.Color(0xcfeaf0);
const GOLD = new THREE.Color(0xffd98a);
const CREAM = new THREE.Color(0xfff6e4);
const LEAF = new THREE.Color(0xc4e36a);

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const view = new View();
  const camera = view.camera;
  kit.renderer.toneMappingExposure = 1.02;
  scene.environment = skyReflection(kit);
  scene.environmentIntensity = 0.4;
  const haze = new THREE.FogExp2(0xffffff, 0.0042);
  scene.fog = haze;

  const uTime = { value: 0 };
  const uWind = { value: 0.3 };
  const live = { uTime, uWind };
  const stone = stoneSurface(kit);
  const pile = mossSurface(kit);
  const turf = turfSurface(kit);
  const glow = glowTexture(kit);
  const garden = buildGarden(kit, scene, live, turf, barkSurface(kit));
  const moss = new Moss(kit, scene, pile, live);
  const wall = { uCover: { value: moss.texture }, uWet: { value: 0 } };
  buildWall(kit, scene, stone, pile, wall);
  const flowers = new Flowers(kit, scene, moss, live, pile.relief);
  const drips = new Drips(scene, moss, glow, stone.relief);
  const finds = new Finds(scene, stone, glow);
  const snail = new Snail(scene, pile, stone, moss);
  const tip = new Tip(scene, pile);
  const air = new Air(kit, scene, pile.relief);
  const sound = createSound(kit);
  const render = makeRenderer(kit, scene, camera);

  const sun = new THREE.DirectionalLight(0xffffff, 3);
  sun.castShadow = true;
  const shadowSize = kit.quality === 'high' ? 2048 : 1024;
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  sun.shadow.camera.left = -25; sun.shadow.camera.right = 25; sun.shadow.camera.top = 25; sun.shadow.camera.bottom = -25;
  sun.shadow.camera.near = 5; sun.shadow.camera.far = 170;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.05;
  scene.add(sun, sun.target);
  const sky = new THREE.HemisphereLight(0xffffff, 0x445522, 1);
  scene.add(sky);

  // ---- the day -------------------------------------------------------------
  const day = makeDaylight();
  let showers: Shower[] = forecast(seeded(1));
  let length = SHORT_DAY;
  let time = 0;
  let clock = 0;
  let progress = 0;
  let over = false;
  let u = START.u;
  let v = START.v;
  const speed = new THREE.Vector2();
  const want = new THREE.Vector2();
  const drawn = new THREE.Vector2();
  let water = 0.6;
  let bloomIn = 0;
  let passiveIn = 0;
  let creepIn = 0;
  let dryNote = 0;
  let hintBuds = 0;
  let raining = false;
  let dusk = false;
  let shown = 0;
  let next: Drip | null = null;

  const reached = (): number => drips.list.filter((d) => d.reached).length;
  const score = (): number => Math.round(moss.grown / 4 + reached() * 150 + flowers.opened * 6 + snail.naps * 200 + finds.count * 100);
  const press = (input: InputState, action: string, key: string, button: string): string =>
    (input.device === 'touch' ? `Hold ${action}` : `Hold ${input.device === 'gamepad' ? button : key}`);

  /** Flowers take their colour from the nearest drip the moss has reached. */
  const colorHere = (): THREE.Color => drips.nearest(u, v, (d) => d.reached)?.color ?? CREAM;

  const opened = (bud: { x: number; y: number; z: number }): void => {
    sound.play('open');
    air.spark(bud.x, bud.y + 0.1, bud.z + 0.1, 0, 0.5, 0.2, 1.1, 0.16, CREAM, -0.1, 0.7);
  };
  const landing: DripEvents = {
    land(drip) {
      const away = drip.at.distanceTo(camera.position);
      const side = clamp((drip.at.x - camera.position.x) / 14, -0.9, 0.9);
      sound.drip(drip.note, clamp(1.25 - away / 26, 0, 1) * (over || time === 0 ? 0.35 : 1), side);
      if (away < 40) air.burst(drip.at, 5, 1.5, 0.45, 0.09, WATER_COLOR, 6);
    },
  };

  const reach = (drip: Drip): void => {
    drip.reached = true;
    sound.play('join');
    tip.puff();
    air.burst(drip.at, 34, 2.2, 1.5, 0.15, WATER_COLOR, 1.4);
    moss.spread(drip.u, drip.v, 2.4, 0.75);
    const left = DRIPS - reached();
    if (left === 0) kit.hud.say('That was the last of the drips. The whole wall has water now.', 6);
    else kit.hud.say(`You drink from a drip. Flowers set near it will be ${drip.shade}.`, 5);
  };

  /** Where the snail goes after a nap: toward something nobody has found yet. */
  const wander = (): { u: number; v: number } => {
    let best = { u: snail.u + (Math.random() - 0.5) * 16, v: 2 + Math.random() * 12 };
    let near = 24;
    for (const f of finds.list) {
      const d = Math.hypot(f.u - snail.u, f.v - snail.v);
      if (!f.found && d < near) { near = d; best = { u: f.u + 0.9, v: f.v - 0.3 }; }
    }
    return best;
  };

  /** Everything that lives whether or not a day is being played. */
  const animate = (dt: number): void => {
    clock += dt;
    uTime.value = clock;
    const sky1 = weather(progress, showers);
    daylight(progress, sky1.cloud, day);
    uWind.value += (0.25 + sky1.rain * 0.5 + Math.sin(clock * 0.21) * 0.15 - uWind.value) * ease(1, dt);
    wall.uWet.value += (sky1.rain - wall.uWet.value) * ease(sky1.rain > wall.uWet.value ? 0.7 : 0.09, dt);
    haze.color.copy(day.horizon).lerp(day.zenith, 0.22);
    haze.density = 0.0036 + sky1.cloud * 0.0035 + (1 - Math.min(1, progress * 7)) * 0.0045 + day.night * 0.002;
    sun.color.copy(day.sunColor);
    sun.intensity = day.sunPower;
    sun.target.position.copy(tip.frame.position);
    sun.position.copy(tip.frame.position).addScaledVector(day.sun, 85);
    sky.color.copy(day.zenith).lerp(day.horizon, 0.45);
    sky.groundColor.copy(day.bounce);
    sky.intensity = day.fill * 1.25;
    scene.environmentIntensity = 0.42 * (0.35 + 0.65 * (1 - day.night)) * (1 - sky1.cloud * 0.25);

    tip.update(dt, clock, u, v, speed.x, speed.y, water, Math.max(day.night, sky1.cloud * 0.25));
    drips.update(dt, clock, sky1.rain, landing);
    finds.update(dt, clock);
    flowers.update(dt, sky1.rain, opened);
    moss.update(dt);
    garden.update(dt, clock, day, sky1.cloud, camera);
    kit.renderer.getDrawingBufferSize(drawn);
    air.update(dt, clock, sky1.rain, (1 - sky1.cloud) * (1 - day.night * 0.8), day.sunColor, camera, drawn.y, flowers.opened, () => flowers.anyOpen());
    sound.update(dt, {
      day: progress, rain: sky1.rain, creep: clamp(speed.length(), 0, 1),
      life: clamp(reached() / DRIPS * 0.6 + flowers.opened / 500, 0, 1), asleep: snail.mood === 'asleep',
    });
  };

  const snailSteps = (dt: number): void => {
    const what = snail.update(dt, clock, u, v, wander);
    if (over || time === 0) return;
    if (what === 'tired') kit.hud.say('The snail is tired. It would like somewhere soft to sleep.', 5);
    else if (what === 'woke') { sound.play('wake'); kit.hud.say('The snail wakes, thanks you, and sets off to look at something.', 5); }
  };

  /** A little moss for the title screen to show. The day itself starts from almost none. */
  const dress = (): void => {
    for (const [du, dv, r] of [[0, 0, 2.6], [2.6, 1.4, 2.2], [-3, 0.6, 1.8], [4.6, 3.2, 1.7], [0.6, 3, 1.6], [-5.2, -0.8, 1.3], [7, 5, 1.2]]) moss.spread(START.u + du, START.v + dv, r, 1);
    const shades = [CREAM, new THREE.Color(0xffb3cf), new THREE.Color(0xffe07a)];
    for (let i = 0; i < 46; i += 1) flowers.setBud(START.u + 1.2, START.v + 1.2, 4.4, shades[i % 3]);
    flowers.openNear(START.u, START.v, 9, () => undefined);
  };

  const game: Game = {
    scene,
    camera,
    render,
    start(options: RunOptions) {
      length = options.day === 'long' ? LONG_DAY : SHORT_DAY;
      showers = forecast(Math.random);
      time = 0; progress = 0; over = false; raining = false; dusk = false; shown = 0;
      u = START.u; v = START.v; speed.set(0, 0); water = 0.6;
      bloomIn = 0; passiveIn = 0; creepIn = 0; dryNote = 0; hintBuds = 26; next = null;
      moss.clear(); flowers.clear(); drips.clear(); finds.clear(); snail.clear(); air.clear();
      wall.uWet.value = 0;
      moss.spread(u, v, 1.5, 1);
      view.back = 0;
      view.makeRoom(0, false);
      animate(0);
      view.begin(tip.frame, v);
    },
    update(dt: number, input: InputState) {
      time += dt;
      progress = clamp(time / length, 0, 1);
      const { rain } = weather(progress, showers);

      // ---- creeping -----------------------------------------------------------
      view.turn(input.look.x, input.look.y, v);
      const resting = snail.mood === 'settling';
      const pace = (CREEP + CREEP_WET * water) * (moss.coverAt(u, v) > 0.8 && speed.length() > 0.05 && moss.coverAt(u + speed.x * 0.7, v + speed.y * 0.7) > 0.8 ? OVER_MOSS : 1);
      view.steer(input.move.x, input.move.y, tip.frame, v, want).multiplyScalar(pace * (resting ? 0.3 : 1));
      speed.lerp(want, ease(5, dt));
      u = clamp(u + speed.x * dt, -U_LIMIT, U_LIMIT);
      v = clamp(v + speed.y * dt, V_MIN, V_MAX);
      const fresh = moss.spread(u, v, 0.95 + water * 0.5, dt * (speed.length() > 0.15 ? 2.6 : 0.7));
      if (fresh > 0 && Math.random() < 0.25) air.spark(tip.frame.position.x + (Math.random() - 0.5), tip.frame.position.y + 0.3, tip.frame.position.z + 0.4, (Math.random() - 0.5) * 0.6, 0.6, 0.4, 1, 0.07, LEAF, 0.3, 0.6);
      creepIn -= dt;
      if (creepIn <= 0) { creepIn = 0.5; moss.creep(rain > 0.2 ? 5 : 2); }

      // ---- water --------------------------------------------------------------
      let atDrip = false;
      for (const drip of drips.list) {
        const away = Math.hypot(drip.u - u, drip.v - v);
        if (!drip.reached && (away < 1.15 || moss.coverAt(drip.u, drip.v) > 0.75)) reach(drip);
        if (drip.reached && away < 2.4) atDrip = true;
      }
      water = clamp(water - fresh * 0.0011 + dt * (0.008 + rain * 0.12 + (atDrip ? 0.3 : 0)), 0, 1);

      // ---- buds and flowers -----------------------------------------------------
      bloomIn -= dt;
      if (input.held('primary') && bloomIn <= 0) {
        bloomIn = BLOOM_EVERY;
        if (rain > 0.2) {
          const bud = flowers.setBud(u, v, BLOOM_REACH, colorHere());
          if (bud) flowers.openNear(bud.u, bud.v, 0.5, opened);
          else flowers.openNear(u, v, BLOOM_REACH, opened);
        } else if (water > 0.02) {
          const bud = flowers.setBud(u, v, BLOOM_REACH, colorHere());
          if (bud) {
            water = Math.max(0, water - 0.012);
            sound.play('bud');
            if (hintBuds > -1e6) { hintBuds = -1e7; kit.hud.say('Buds. They will open when the rain comes.', 5); }
          }
        } else if (time > dryNote) {
          dryNote = time + 7;
          sound.play('empty');
          kit.hud.say('No water left for buds. Rest by a drip, or wait for rain.', 4);
        }
        if (input.pressed('primary')) tip.puff();
      }
      if (rain > 0.3) {
        passiveIn -= dt;
        if (passiveIn <= 0) { passiveIn = 0.8; flowers.setBud(u, v, 7, colorHere()); }
      }

      // ---- the snail --------------------------------------------------------------
      const snailAway = Math.hypot(snail.u - u, snail.v - v);
      const canShelter = snailAway < SHELTER_REACH && snail.mood !== 'asleep';
      if (input.held('use') && canShelter) {
        if (snail.shelter(dt)) {
          sound.play('tuck');
          tip.puff();
          moss.spread(snail.u, snail.v, 1.7, 1);
          air.burst(snail.position, 18, 1.2, 1.6, 0.13, LEAF, 0.4);
          kit.hud.say(snail.naps === 1 ? 'The moss closes over the snail, and it sleeps.' : 'The snail is asleep again, warm and damp.', 5);
        }
      } else {
        snail.release();
      }
      snailSteps(dt);

      // ---- things in the wall -------------------------------------------------------
      for (const find of finds.list) {
        if (find.found || Math.hypot(find.u - u, find.v - v) > 1.35) continue;
        find.found = true;
        sound.play('found');
        tip.puff();
        air.burst(find.at, 22, 1.7, 1.4, 0.14, GOLD, 0.8);
        kit.hud.say(find.line, 5);
      }

      // ---- the hours ------------------------------------------------------------------
      if (rain > 0.2 && !raining) {
        raining = true;
        kit.hud.say(flowers.waiting > 0 ? 'Rain. The buds are opening.' : `Rain. ${press(input, 'Bloom', 'the left mouse button', 'the right trigger')} and flowers will open.`, 6);
      } else if (rain < 0.05 && raining) {
        raining = false;
      }
      if (time > 1 && shown === 0) { shown = 1; kit.hud.say('Dawn. Creep along the stone, and it turns green behind you.', 6); }
      if (time > 11 && shown === 1) { shown = 2; if (reached() === 0) kit.hud.say('Water comes out of the wall in places. Grow toward the drips.', 6); }
      if (hintBuds > 0 && time > hintBuds && rain < 0.1) { hintBuds = 0; kit.hud.say(`${press(input, 'Bloom', 'the left mouse button', 'the right trigger')} to set buds in the moss, ready for rain.`, 6); }
      if (progress > 0.93 && !dusk) { dusk = true; sound.play('dusk'); kit.hud.say('The light is going. Settle wherever you are.', 7); }

      const gaze = input.held('secondary') || progress > 0.975;
      view.back += ((gaze ? 1 : 0) - view.back) * ease(progress > 0.975 ? 0.8 : 2.6, dt);
      animate(dt);
      view.place(dt, tip.frame, v, false);

      // ---- what the player is told ------------------------------------------------------
      const hud = kit.hud;
      const wantsBed = snail.mood === 'tired' || snail.mood === 'settling';
      next = drips.nearest(u, v, (d) => !d.reached);
      if (wantsBed && canShelter) hud.objective(input.device === 'touch' ? 'Hold Shelter for the snail' : `${press(input, 'Shelter', 'E', 'X')} to shelter the snail`);
      else if (rain > 0.2) hud.objective('Bloom while it rains');
      else if (wantsBed && snailAway < 14) hud.objective('Find the tired snail');
      else if (next) hud.objective('Grow to the next drip');
      else hud.objective('Green the wall until dusk');
      hud.meter('water', 'Water', water);
      hud.meter('day', 'Day', progress);
      hud.counter('drips', 'Drips', `${reached()}/${DRIPS}`);
      hud.counter('flowers', 'Flowers', String(flowers.opened));
      hud.counter('naps', 'Snail naps', String(snail.naps));

      const marks: Mark[] = [];
      const fade = 1 - view.back;
      if (next) marks.push({ at: next.at, kind: 'drip', strength: fade * clamp((Math.hypot(next.u - u, next.v - v) - 1.6) / 2, 0, 0.9) });
      if (wantsBed && snail.mood !== 'settling') marks.push({ at: snail.position, kind: 'snail', strength: fade * 0.95 });
      drawOverlay(hud.canvas, hud.layout(), camera, marks, snail.mood === 'settling' ? { at: snail.position, part: snail.settled } : null, clock, kit.reducedMotion);

      if (progress >= 1 && !over) {
        over = true;
        const drunk = reached();
        const share = Math.round(moss.share * 100);
        kit.end({
          won: true,
          title: drunk === DRIPS ? 'Green from end to end' : flowers.opened > 150 ? 'A wall in flower' : snail.naps > 2 ? 'Good company' : 'A quiet day',
          reason: snail.mood === 'asleep'
            ? 'The sun is down, the stone is still warm, and the snail is asleep in the moss.'
            : 'The sun is down and the stone is still warm. The moss holds on to the last of the day.',
          results: [
            { label: 'Wall covered', value: `${share}%` },
            { label: 'Drips reached', value: `${drunk} of ${DRIPS}` },
            { label: 'Flowers opened', value: String(flowers.opened) },
            { label: 'Snail naps', value: String(snail.naps) },
            { label: 'Lost things found', value: `${finds.count} of ${finds.list.length}` },
          ],
        });
      }
    },
    idle(dt: number) {
      // The title and the end of the day: the garden goes on, seen from further off.
      const drift = kit.reducedMotion ? 0 : Math.sin(clock * 0.07);
      speed.multiplyScalar(1 - ease(3, dt));
      view.yaw += ((over ? 0.1 : -0.5) + drift * 0.22 - view.yaw) * ease(0.5, dt);
      view.pitch += ((over ? 0.06 : 0.02) - view.pitch) * ease(0.5, dt);
      view.back += ((over ? 1 : 0.16) - view.back) * ease(0.8, dt);
      view.makeRoom(dt, true);
      snailSteps(dt);
      animate(dt);
      view.place(dt, tip.frame, v, false);
      clearOverlay(kit.hud.canvas);
    },
    snapshot() {
      return {
        score: score(),
        progress,
        health: 1,
        stats: {
          covered: moss.grown, drips: reached(), flowers: flowers.opened, buds: flowers.waiting, naps: snail.naps, finds: finds.count,
          water: Math.round(water * 100) / 100, along: Math.round(u * 10) / 10, height: Math.round(v * 10) / 10, onTop: topness(v) > 0.9 ? 1 : 0,
        },
      };
    },
  };

  // The title: early morning, with a few flowers already out.
  snail.clear();
  drips.clear();
  progress = 0.1;
  dress();
  clock = 30; // long enough ago that everything set just now is full grown
  animate(0.016);
  view.yaw = -0.5;
  view.pitch = 0.02;
  view.back = 0.16;
  view.makeRoom(0, true);
  view.place(0, tip.frame, v, true);
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Moss',
  tagline: 'One slow day on an old stone wall',
  briefing: 'You are a patch of moss. Creep over the stone to find the drips, open flowers in the rain, and give a tired snail somewhere soft to sleep. The day lasts from dawn to dusk, and nothing can go wrong.',
  theme: { accent: '#a9cf4f', ink: '#f3f3e6', surface: '#141c12' },
  actions: { primary: 'Bloom', secondary: 'Gaze', use: 'Shelter' },
  options: [
    { id: 'day', label: 'Day length', choices: [{ id: 'short', label: '5 minutes' }, { id: 'long', label: '10 minutes' }] },
  ],
  setup,
};
