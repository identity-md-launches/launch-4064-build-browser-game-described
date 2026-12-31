// Moss: a day in the life of a patch of moss on an old stone wall.
//
// One thing leads to the next. Drips and dew give water. Water sets buds, and
// rain opens them. Moths go to open flowers and leave seeds. A seed set in the
// moss grows into a fern, toadflax or harebells, which keeps the stone around it
// wet, gives the snail a bed and lets go another seed. The snail, when it has
// slept, leaves a seed and goes to look for something lost. In the evening
// fireflies gather where things have grown, and their light opens the last buds.
// The day ends at dusk whatever is done with it, and nothing can go wrong.
//
// This file is the rules of the day. What the player is told is in guide.ts and
// aims.ts, the summary in ending.ts. The wall's shape is in wallshape.ts, its look
// in wall.ts, the rest of the place in garden.ts, light and weather in daylight.ts.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { Air, type Perch } from './air';
import { Aims, hourName } from './aims';
import { createSound } from './audio';
import { daylight, forecast, makeDaylight, rainbow, weather, type Shower } from './daylight';
import { Dew } from './dew';
import { DRIPS, Drips, type Drip, type DripEvents } from './drips';
import { summary } from './ending';
import { Finds } from './finds';
import { FIREFLIES, Fireflies } from './fireflies';
import { Flowers } from './flowers';
import { buildGarden } from './garden';
import { Notes, control, objective } from './guide';
import { layMist } from './haze';
import { clamp, ease, seeded, smooth } from './math';
import { Moss } from './moss';
import { clearOverlay, drawOverlay, type Mark } from './overlay';
import { PLANT_DAMP, PLANTS_MOST, Plants, type Plant } from './plants';
import { Pulses } from './pulse';
import { Seeds } from './seeds';
import { Shade } from './shade';
import { Snail } from './snail';
import { Swallows } from './swallows';
import { barkSurface, featherSurface, glowTexture, grassCard, leafCard, mossSurface, skyReflection, softPatch, stoneSurface, turfSurface } from './textures';
import { Tip } from './tip';
import { Picture, View } from './view';
import { buildWall } from './wall';
import { FACE, U_LIMIT, V_MAX, V_MIN, topness } from './wallshape';
import { Wren } from './wren';

const START = { u: -7.6, v: 4.2 };
/** Seconds. Just over five minutes and well inside eight, so a slow machine cannot carry a day outside them. */
const SHORT_DAY = 306;
const LONG_DAY = 420;
/** As far left as the moss goes, short of the gatepost. */
const U_LEFT = -U_LIMIT + 1.4;
/** Units a second with no water at all, and how much a full store adds. */
const CREEP = 0.66;
const CREEP_WET = 0.42;
/** It slips along faster over stone it has already covered. */
const OVER_MOSS = 1.75;
const BLOOM_REACH = 2.3;
const BLOOM_EVERY = 0.17;
const SHELTER_REACH = 3;
/** When in the day the wren comes, and when the fireflies do. */
const WREN_AT = [0.085, 0.47, 0.72];
const EVENING = 0.78;
const WATER_COLOR = new THREE.Color(0xcfeaf0);
const GOLD = new THREE.Color(0xffd98a);
const CREAM = new THREE.Color(0xfff6e4);
const LEAF = new THREE.Color(0xc4e36a);
const GLOW = new THREE.Color(0xd8ff7a);
const PLANT_NAMES = { fern: 'fern', toadflax: 'toadflax', harebell: 'harebells' };

function setup(kit: Kit): Game {
  layMist();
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
  const pulses = new Pulses();
  const uFocus = { value: new THREE.Vector3() };
  const live = { uTime, uWind, uFocus, uPulse: pulses.uniforms.uPulse, uPulseColor: pulses.uniforms.uPulseColor };
  const stone = stoneSurface(kit);
  const pile = mossSurface(kit);
  const turf = turfSurface(kit);
  const glow = glowTexture(kit);
  const shade = new Shade(scene, softPatch(kit));
  const garden = buildGarden(kit, scene, live, { turf, bark: barkSurface(kit), stone, leaves: leafCard(kit), grass: grassCard(kit) }, shade);
  const moss = new Moss(kit, scene, pile, live);
  const wall = { uCover: { value: moss.texture }, uWet: { value: 0 }, uPlain: { value: 0 }, uPulse: live.uPulse, uPulseColor: live.uPulseColor };
  buildWall(kit, scene, stone, pile, wall);
  const flowers = new Flowers(kit, scene, moss, live, pile.relief);
  const drips = new Drips(scene, moss, glow, stone.relief);
  const dew = new Dew(kit, scene, stone, START);
  const finds = new Finds(scene, stone, glow, shade);
  const plants = new Plants(kit, scene, moss, live, turf);
  const seeds = new Seeds(scene, pile);
  const snail = new Snail(scene, pile, stone, moss, shade);
  const wren = new Wren(scene, featherSurface(kit), shade);
  const swallows = new Swallows(scene, pile);
  const fireflies = new Fireflies(scene);
  const tip = new Tip(scene, pile);
  const air = new Air(kit, scene, pile.relief);
  const sound = createSound(kit);
  const notes = new Notes(kit.hud);
  const aims = new Aims();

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
  const picture = new Picture(kit, scene, camera, sun);

  // ---- the day -------------------------------------------------------------
  const day = makeDaylight();
  let showers: Shower[] = forecast(seeded(1));
  let length = SHORT_DAY;
  let time = 0;
  let clock = 0;
  let progress = 0;
  let playing = false;
  let over = false;
  let u = START.u;
  let v = START.v;
  const speed = new THREE.Vector2();
  const want = new THREE.Vector2();
  const drawn = new THREE.Vector2();
  let water = 0.5;
  let bloomIn = 0;
  let passiveIn = 0;
  let creepIn = 0;
  let quietUntil = 0;
  let crept = 0;
  let drunk = 0;
  let budsSet = 0;
  let planted = 0;
  let visits = 0;
  let mothSeedAt = 0;
  let lightIn = 0;
  let raining = false;
  let hourShown = '';
  /** Which of the day's announcements have been made. */
  const said = new Set<string>();
  const once = (what: string): boolean => { if (said.has(what)) return false; said.add(what); return true; };

  const reached = (): number => drips.list.filter((d) => d.reached).length;
  const score = (): number => Math.round(moss.grown / 4 + reached() * 150 + flowers.opened * 5 + planted * 60 + plants.grown * 120 + snail.naps * 200 + finds.count * 100 + fireflies.following * 40 + aims.met * 250);
  const evening = (): boolean => playing && progress > EVENING;

  /** Flowers take their colour from the nearest drip the moss has reached. */
  const colorHere = (): THREE.Color => drips.nearest(u, v, (d) => d.reached)?.color ?? CREAM;

  /** One answer in light for anything good: a ring through the moss, sparks, and a breath from the tip. */
  const answer = (at: THREE.Vector3, color: THREE.Color, power: number, sparks: number): void => {
    pulses.send(at, color, power * (kit.reducedMotion ? 0.5 : 1));
    tip.puff();
    if (sparks > 0) air.burst(at, sparks, 1.8, 1.4, 0.14, color, 0.8);
  };

  const opened = (bud: { x: number; y: number; z: number }): void => {
    sound.play('open');
    air.spark(bud.x, bud.y + 0.1, bud.z + 0.1, 0, 0.5, 0.2, 1.1, 0.16, CREAM, -0.1, 0.7);
  };
  const landing: DripEvents = {
    land(drip) {
      const away = drip.at.distanceTo(camera.position);
      const side = clamp((drip.at.x - camera.position.x) / 14, -0.9, 0.9);
      sound.drip(drip.note, clamp(1.25 - away / 26, 0, 1) * (playing ? 1 : 0.35), side);
      if (away < 40) air.burst(drip.at, 5, 1.5, 0.45, 0.09, WATER_COLOR, 6);
    },
  };

  const reach = (drip: Drip): void => {
    drip.reached = true;
    sound.play('join');
    answer(drip.at, WATER_COLOR, 1.1, 34);
    moss.spread(drip.u, drip.v, 2.4, 0.75);
    if (reached() === DRIPS) notes.say('That was the last of the drips. The whole wall has water now.', 6);
    else notes.say(`You drink from a drip. Flowers set near it will be ${drip.shade}.`, 5);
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

  // ---- seeds and what comes of them ------------------------------------------
  const dropSeed = (su: number, sv: number, from: THREE.Vector3): void => {
    seeds.send(su, sv, from, 1.8);
    air.burst(from, 6, 0.6, 1.1, 0.08, CREAM, 0.2);
  };

  /** A moth has been to a flower. Now and then a seed comes loose. */
  const visited = (at: Perch): void => {
    if (!playing || progress > EVENING + 0.06 || seeds.loose > 3 || time < mothSeedAt) return;
    mothSeedAt = time + 11;
    dropSeed(at.u + (Math.random() - 0.5), at.v + 0.5, new THREE.Vector3(at.x, at.y + 0.3, at.z + 0.2));
    if (once('moth')) notes.say('A moth has been to one of your flowers, and a seed has come loose.', 5);
  };

  const isDamp = (): boolean => v < 3 || drips.list.some((d) => d.reached && Math.hypot(d.u - u, d.v - v) < 4.4);

  const plant = (): void => {
    if (seeds.carried === 0) {
      sound.play('empty');
      tip.puff();
      if (time > quietUntil) { quietUntil = time + 5; notes.now(seeds.loose > 0 ? 'No seed to plant yet. There is one lying nearby: creep over it.' : 'No seed to plant yet. Moths leave them where flowers are open.', 4); }
      return;
    }
    if (!plants.roomAt(u, v)) {
      sound.play('empty');
      tip.puff();
      if (time > quietUntil) { quietUntil = time + 4; notes.now('Something is growing here already. Creep a little further along.', 4); }
      return;
    }
    const grown = plants.set(u, v, isDamp());
    if (!grown) { sound.play('empty'); notes.now('The wall has all the plants it can hold.', 4); return; }
    planted += 1;
    seeds.sow(tip.frame.position);
    sound.play('plant');
    answer(tip.frame.position, LEAF, 1, 16);
    moss.spread(u, v, 1.9, 1);
    if (planted === 1) notes.now(grown.kind === 'fern' ? 'Planted. The stone is damp here, so this will be a fern.' : grown.kind === 'harebell' ? 'Planted. Up in the light on the top, this will be harebells.' : 'Planted. On the dry face, this will be toadflax. It hangs.', 6);
    else if (planted === 2) notes.say(`This one will be ${grown.kind === 'fern' ? 'a fern' : PLANT_NAMES[grown.kind]}. Stay close, and it drinks from you and grows faster.`, 5);
    else if (planted === 3) notes.say('What comes up depends on the stone: damp, dry, or the top.', 5);
  };

  /** Rain, wet stone and the moss's own water all bring a plant on. */
  const helped = (p: Plant): number => {
    const close = Math.hypot(p.u - u, p.v - v) < 2.2 && water > 0.05;
    return (1 + weather(progress, showers).rain * 1.4 + (p.kind === 'fern' ? 0.25 : 0) + (close ? 1.6 : 0)) * (playing ? 1 : 0);
  };
  const grew = (p: Plant): void => {
    sound.play('grown');
    pulses.send(p.at, LEAF, 1);
    air.burst(p.at, 26, 1.5, 1.7, 0.13, p.kind === 'harebell' ? new THREE.Color(0xb9c0ff) : LEAF, 0.4);
    moss.spread(p.u, p.v, 3, 1);
    if (plants.grown === 1) notes.say(`The ${PLANT_NAMES[p.kind]} ${p.kind === 'harebell' ? 'are' : 'is'} full grown. The stone around stays wet now, and the snail may sleep there.`, 6, 20);
    else notes.say(p.kind === 'fern' ? 'A fern has opened.' : p.kind === 'toadflax' ? 'Toadflax hangs in flower.' : 'The harebells are out.', 4);
  };
  const letGo = (p: Plant): void => {
    if (!playing || progress > EVENING + 0.06) return;
    dropSeed(p.u + (Math.random() < 0.5 ? -2.4 : 2.4), p.v + (Math.random() - 0.3) * 2, p.at);
  };

  const joined = (at: THREE.Vector3): void => {
    sound.play('firefly');
    answer(at, GLOW, 0.55, 9);
    if (fireflies.following === 1) notes.say('It comes along with you. Buds that are still closed open in its light.', 5);
  };

  /** How far off the nearest running water is, for the ear. */
  const nearestWater = (): number => {
    const drip = drips.nearest(u, v, () => true);
    return drip ? Math.hypot(drip.u - u, drip.v - v) : 99;
  };

  /** Everything that lives whether or not a day is being played. */
  const animate = (dt: number): void => {
    clock += dt;
    uTime.value = clock;
    const now = weather(progress, showers);
    daylight(progress, now.cloud, day);
    uWind.value += (0.25 + now.rain * 0.5 + Math.sin(clock * 0.21) * 0.15 - uWind.value) * ease(1, dt);
    wall.uWet.value += (now.rain - wall.uWet.value) * ease(now.rain > wall.uWet.value ? 0.7 : 0.09, dt);
    wall.uPlain.value = kit.quality === 'low' ? 1 : 0;
    haze.color.copy(day.horizon).lerp(day.zenith, 0.22);
    haze.density = 0.0036 + now.cloud * 0.0035 + (1 - Math.min(1, progress * 7)) * 0.0075 + day.night * 0.002;
    sun.color.copy(day.sunColor);
    sun.intensity = day.sunPower;
    sun.target.position.copy(tip.frame.position);
    sun.position.copy(tip.frame.position).addScaledVector(day.sun, 85);
    sky.color.copy(day.zenith).lerp(day.horizon, 0.45);
    sky.groundColor.copy(day.bounce);
    sky.intensity = day.fill * 1.25;
    scene.environmentIntensity = 0.42 * (0.3 + 0.7 * (1 - day.night)) * (1 - now.cloud * 0.25);

    // Warm at the two ends of the day, a little cool in the rain, blue once the sun has gone.
    const golden = (1 - smooth(0.04, 0.22, progress)) * 0.6 + smooth(0.68, 0.84, progress) * (1 - day.night);
    picture.grade.tint.setRGB(1 + golden * 0.05 - now.cloud * 0.03 - day.night * 0.05, 1, 1 - golden * 0.06 + now.cloud * 0.02 + day.night * 0.07);
    picture.grade.corners = 0.34 + day.night * 0.14;

    pulses.update(dt);
    tip.update(dt, clock, u, v, speed.x, speed.y, water, Math.max(day.night, now.cloud * 0.25));
    uFocus.value.copy(tip.frame.position);
    drips.update(dt, clock, now.rain, landing);
    dew.update(dt, progress);
    finds.update(dt, clock);
    flowers.update(dt, now.rain, opened);
    plants.update(dt, helped, grew, letGo);
    seeds.update(dt, clock, tip.frame);
    moss.update(dt);
    garden.update(day, now.cloud, rainbow(progress, showers), camera);
    swallows.update(dt, clock, progress > 0.24 && progress < 0.93 && now.cloud < 0.4);
    kit.renderer.getDrawingBufferSize(drawn);
    fireflies.update(dt, clock, tip.frame, playing ? 2.5 : 0, drawn.y, camera.fov, joined);
    air.update(dt, clock, now.rain, (1 - now.cloud) * (1 - day.night * 0.8), day.sunColor, camera, drawn.y, day.night > 0.6 ? 0 : flowers.opened, () => flowers.anyOpen(u, v), visited);
    sound.update(dt, {
      day: progress, rain: now.rain, creep: clamp(speed.length(), 0, 1),
      life: clamp(reached() / DRIPS * 0.4 + flowers.opened / 600 + plants.grown * 0.06, 0, 1), asleep: snail.mood === 'asleep',
      water: clamp(1.3 - nearestWater() / 5, 0, 1), flowers: clamp(flowers.opened / 120, 0, 1),
    });
    const bird = wren.update(dt, clock);
    if (bird === 'sang') sound.play('wren');
    else if (bird === 'left') sound.play('wings');
  };

  const snailSteps = (dt: number): void => {
    const what = snail.update(dt, clock, u, v, wander, plants.nearestGrown(snail.u, snail.v, 12), progress > 0.86 || over);
    if (!playing || what === null) return;
    if (what === 'tired') notes.say('The snail is tired. It would like somewhere soft to sleep.', 5, 14);
    else if (what === 'slept') { sound.play('tuck'); pulses.send(snail.position, LEAF, 0.8); notes.say('The snail has found your plant by itself, and gone to sleep under it.', 5); }
    else {
      sound.play('wake');
      if (progress < EVENING) dropSeed(snail.u + 0.6, snail.v + 0.7, snail.position);
      notes.say(finds.count < finds.list.length ? 'The snail wakes, leaves you a seed, and goes to look for something lost.' : 'The snail wakes, leaves you a seed, and sets off along the wall.', 5);
    }
  };

  /** A little moss for the title screen to show. The day itself starts from almost none. */
  const dress = (): void => {
    for (const [du, dv, r] of [[0, 0, 2.6], [2.6, 1.4, 2.2], [-3, 0.6, 1.8], [4.6, 3.2, 1.7], [0.6, 3, 1.6], [-5.2, -0.8, 1.3], [7, 5, 1.2]]) moss.spread(START.u + du, START.v + dv, r, 1);
    const shades = [CREAM, new THREE.Color(0xffb3cf), new THREE.Color(0xffe07a)];
    for (let i = 0; i < 46; i += 1) flowers.setBud(START.u + 1.2, START.v + 1.2, 4.4, shades[i % 3]);
    flowers.openNear(START.u, START.v, 9, () => undefined);
    plants.set(START.u + 2.6, START.v + 1.2, true, 1);
    plants.set(START.u - 2.5, START.v + 2.4, false, 1);
  };

  /** What is said at the hours, and what comes and goes with them. */
  const hours = (input: InputState, rain: number, cloud: number): void => {
    if (time > 0.3 && once('dawn')) notes.now('Dawn. Creep along the stone, and it turns green behind you.', 5);
    if (time > 9 && once('dew')) notes.say('The beads on the stone are dew. Creep through them to drink.', 5);
    if (time > 19 && reached() === 0 && once('drip')) notes.say('More water comes out of the wall in places. Grow toward the drips.', 5);
    if (time > 40 && budsSet < 5 && rain < 0.1 && once('buds')) notes.say(`Hold ${control(input, 'bloom')} to set buds in the moss, ready for rain.`, 6);
    if (time > 60 && once('aims')) notes.say('The numbers are small aims for the day. Take up any you like.', 6, 20);
    if (visits < WREN_AT.length && progress > WREN_AT[visits] && rain < 0.1) {
      visits += 1;
      const side = u > U_LIMIT - 5 ? -1 : 1;
      sound.play('wings');
      wren.visit(u + side * 2.7, v > FACE - 1 ? v + 0.8 : Math.min(v + 1.3, FACE - 1.6));
    }
    if (cloud > 0.5 && rain < 0.1 && !raining && once(progress < 0.5 ? 'cloud1' : 'cloud2')) {
      notes.say(flowers.waiting > 12 ? 'The sky is clouding over. Your buds will open when it rains.' : `The sky is clouding over. Hold ${control(input, 'bloom')} now, and the rain will open what you set.`, 6);
    }
    if (rain > 0.2 && !raining) {
      raining = true;
      notes.now(flowers.waiting > 0 ? 'Rain. The buds are opening.' : `Rain. Hold ${control(input, 'bloom')}, and flowers open at once.`, 5);
    } else if (rain < 0.05 && raining) {
      raining = false;
      if (progress > 0.6 && once('bow')) notes.now(`The rain is over, and there is a rainbow. Hold ${control(input, 'gaze')} to see it.`, 6);
    }
    if (progress > EVENING && once('evening')) {
      fireflies.comeOut(plants.list, u, v);
      sound.play('dusk');
      notes.say(plants.list.length > 0 ? 'Evening. Fireflies come out where things have grown. Go up to one, and it follows.' : 'Evening. Fireflies are coming out along the wall. Go up to one, and it follows.', 6, 16);
    }
    if (progress > 0.945 && once('dusk')) { sound.play('dusk'); notes.now('The light is going. Settle wherever you are.', 6); }
  };

  const game: Game = {
    scene,
    camera,
    render: (renderer) => picture.draw(renderer),
    start(options: RunOptions) {
      length = options.day === 'long' ? LONG_DAY : SHORT_DAY;
      showers = forecast(Math.random);
      time = 0; progress = 0; over = false; playing = true; raining = false;
      u = START.u; v = START.v; speed.set(0, 0); water = 0.5;
      bloomIn = 0; passiveIn = 0; creepIn = 0; quietUntil = 0;
      crept = 0; drunk = 0; budsSet = 0; planted = 0; visits = 0; mothSeedAt = 0; lightIn = 0; hourShown = '';
      said.clear();
      moss.clear(); flowers.clear(); drips.clear(); finds.clear(); snail.clear(); air.clear();
      dew.clear(); plants.clear(); seeds.clear(); wren.clear(); fireflies.clear(); pulses.clear(); aims.clear(); notes.clear();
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
      const { rain, cloud } = weather(progress, showers);

      // ---- creeping -----------------------------------------------------------
      view.turn(input.look.x, input.look.y, v);
      const resting = snail.mood === 'settling';
      const pace = (CREEP + CREEP_WET * water) * (moss.coverAt(u, v) > 0.8 && speed.length() > 0.05 && moss.coverAt(u + speed.x * 0.7, v + speed.y * 0.7) > 0.8 ? OVER_MOSS : 1);
      view.steer(input.move.x, input.move.y, tip.frame, v, want).multiplyScalar(pace * (resting ? 0.3 : 1));
      speed.lerp(want, ease(5, dt));
      u = clamp(u + speed.x * dt, U_LEFT, U_LIMIT);
      v = clamp(v + speed.y * dt, V_MIN, V_MAX);
      crept += speed.length() * dt;
      const fresh = moss.spread(u, v, 0.95 + water * 0.5, dt * (speed.length() > 0.15 ? 2.6 : 0.7));
      if (fresh > 0 && Math.random() < 0.25) air.spark(tip.frame.position.x + (Math.random() - 0.5), tip.frame.position.y + 0.3, tip.frame.position.z + 0.4, (Math.random() - 0.5) * 0.6, 0.6, 0.4, 1, 0.07, LEAF, 0.3, 0.6);
      creepIn -= dt;
      if (creepIn <= 0) { creepIn = 0.5; moss.creep(rain > 0.2 ? 5 : 2); }

      // ---- water --------------------------------------------------------------
      let source = false;
      for (const drip of drips.list) {
        const away = Math.hypot(drip.u - u, drip.v - v);
        if (!drip.reached && (away < 1.5 || moss.coverAt(drip.u, drip.v) > 0.75)) reach(drip);
        if (drip.reached && away < 2.4) source = true;
      }
      if (plants.nearestGrown(u, v, PLANT_DAMP)) source = true;
      dew.drink(u, v, 1.25, (at, size) => {
        drunk += 1;
        if (time > 5.5 && once('dew')) notes.say('Dew. Each bead on the stone is a sip of water.', 5);
        water = Math.min(1, water + 0.012 + size * 0.02);
        sound.play('dew');
        air.burst(at, 4, 0.9, 0.6, 0.08, WATER_COLOR, 1.5);
        if (drunk % 4 === 0) pulses.send(at, WATER_COLOR, 0.3);
      });
      const feeding = plants.list.some((p) => p.growth < 1 && Math.hypot(p.u - u, p.v - v) < 2.2);
      water = clamp(water - fresh * 0.0011 + dt * (0.005 + rain * 0.12 + (source ? 0.24 : 0) - (feeding ? 0.02 : 0)), 0, 1);

      // ---- buds and flowers -----------------------------------------------------
      bloomIn -= dt;
      if (input.held('primary') && bloomIn <= 0) {
        bloomIn = BLOOM_EVERY;
        const wet = rain > 0.2;
        const bud = wet || water > 0.02 ? flowers.setBud(u, v, BLOOM_REACH, colorHere()) : null;
        if (bud) {
          budsSet += 1;
          air.spark(bud.x, bud.y + 0.15, bud.z + 0.1, 0, 0.45, 0.25, 0.8, 0.1, LEAF, 0.2, 0.8);
          if (wet) flowers.openNear(bud.u, bud.v, 0.5, opened);
          else {
            water = Math.max(0, water - 0.012);
            sound.play('bud');
            if (once('buds')) notes.say('Buds. They will open when the rain comes.', 5);
          }
        } else if (wet) {
          flowers.openNear(u, v, BLOOM_REACH, opened);
        } else if (time > quietUntil) {
          quietUntil = time + 7;
          sound.play('empty');
          notes.say(water > 0.02 ? 'No room for more buds here. Creep on a little.' : 'No water left for buds. Rest by a drip, or wait for rain.', 4, 1);
        }
      }
      if (input.pressed('primary')) { tip.puff(); pulses.send(tip.frame.position, LEAF, 0.35); }
      if (rain > 0.3) {
        passiveIn -= dt;
        if (passiveIn <= 0) { passiveIn = 1.3; flowers.setBud(u, v, 7, colorHere()); }
      }

      // ---- seeds and plants -------------------------------------------------------
      seeds.gather(u, v, 1.45, (at) => {
        sound.play('seed');
        answer(at, CREAM, 0.6, 12);
        if (once('gathered')) notes.now(`A seed. ${input.device === 'touch' ? 'Tap' : 'Press'} ${control(input, 'plant')} to plant it, anywhere you have made green.`, 6);
      });
      if (input.pressed('jump')) plant();

      // ---- the snail --------------------------------------------------------------
      const snailAway = Math.hypot(snail.u - u, snail.v - v);
      const canShelter = snailAway < SHELTER_REACH && snail.mood !== 'asleep';
      if (input.held('use') && canShelter) {
        if (snail.shelter(dt)) {
          sound.play('tuck');
          moss.spread(snail.u, snail.v, 1.7, 1);
          answer(snail.position, LEAF, 1, 18);
          notes.now(snail.naps === 1 ? 'The moss closes over the snail, and it sleeps.' : 'The snail is asleep again, warm and damp.', 5);
        }
      } else {
        snail.release();
        if (input.pressed('use')) {
          tip.puff();
          pulses.send(tip.frame.position, LEAF, 0.35);
          if (time > quietUntil) {
            quietUntil = time + 4;
            sound.play('empty');
            notes.now(snail.mood === 'asleep' ? 'Hush. The snail is asleep.' : 'The snail is too far off. Creep closer to give it shelter.', 4);
          }
        }
      }
      snailSteps(dt);

      // ---- things in the wall -------------------------------------------------------
      for (const find of finds.list) {
        if (find.found || Math.hypot(find.u - u, find.v - v) > 1.35) continue;
        find.found = true;
        sound.play('found');
        answer(find.at, GOLD, 0.9, 22);
        notes.now(find.line, 5);
      }

      // ---- the hours ------------------------------------------------------------------
      hours(input, rain, cloud);
      if (fireflies.following > 0) {
        lightIn -= dt;
        if (lightIn <= 0) { lightIn = 0.5; flowers.openNearest(u, v, 2.4 + fireflies.following * 0.12, opened); }
      }

      const gaze = input.held('secondary') || progress > 0.97;
      view.back += ((gaze ? 1 : 0) - view.back) * ease(progress > 0.97 ? 0.75 : 2.6, dt);
      const perched = wren.about;
      animate(dt);
      if (wren.about && !perched) {
        dropSeed(wren.u - 0.9, wren.v - 0.9, wren.position);
        notes.say(visits === 1 ? 'A wren. It has let a seed fall beside you.' : 'The wren is back, with another seed.', 5);
      }
      view.place(dt, tip.frame, v, false);
      view.frameIn(dt, kit.hud.layout());

      // ---- what the player is told ------------------------------------------------------
      const hud = kit.hud;
      const wantsBed = snail.mood === 'tired' || snail.mood === 'settling';
      const next = drips.nearest(u, v, (d) => !d.reached);
      const seed = seeds.nearest(u, v, 11);
      const flies = evening();
      const leads = snail.mood === 'wandering' && snail.naps > 0 && finds.count < finds.list.length;
      for (const aim of aims.update({ drips: reached(), flowers: flowers.opened, plants: planted, naps: snail.naps, fireflies: fireflies.following }, hud)) {
        sound.play('aim');
        answer(tip.frame.position, GOLD, 1.4, 30);
        notes.say(aims.met === aims.list.length ? 'That is every aim for the day. The rest of it is yours.' : aim.line, 5, 16);
      }
      hud.objective(objective({
        progress, time, rain, crept, dew: drunk, buds: budsSet, drips: reached(), dripsLeft: DRIPS - reached(),
        dripsMet: aims.isMet('drips'), flowersMet: aims.isMet('flowers'), plantsMet: aims.isMet('plants'),
        carried: seeds.carried, seedNear: seed !== null, canPlant: plants.roomAt(u, v) && plants.list.length < PLANTS_MOST,
        snailWants: wantsBed, snailInReach: canShelter, snailNear: snailAway < 14, snailLeads: leads && progress < 0.8,
        fireflies: flies && fireflies.following < FIREFLIES, firefliesMet: aims.isMet('fireflies'), canLight: fireflies.following > 0 && flowers.waiting > 0,
      }, input));
      hud.meter('water', 'Water', water);
      const hourNow = hourName(progress);
      if (hourNow !== hourShown) { hourShown = hourNow; hud.meter('day', '', null); }
      hud.meter('day', hourNow, progress);
      notes.update(dt);

      const marks: Mark[] = [];
      const fade = 1 - view.back;
      const bead = drunk < 4 && crept > 1.6 ? dew.nearest(u, v) : null;
      if (bead && progress < 0.14) marks.push({ at: bead, kind: 'drip', strength: fade * 0.75 });
      else if (next && !flies) marks.push({ at: next.at, kind: 'drip', strength: fade * clamp((Math.hypot(next.u - u, next.v - v) - 1.5) / 1.2, 0, 0.9) });
      if (((wantsBed && snail.mood !== 'settling') || leads) && !flies) marks.push({ at: snail.position, kind: 'snail', strength: fade * 0.95 });
      if (seed && !flies) marks.push({ at: seed.at, kind: 'seed', strength: fade * 0.95 });
      const fly = flies && !aims.isMet('fireflies') ? fireflies.nearest(tip.frame.position) : null;
      if (fly) marks.push({ at: fly, kind: 'firefly', strength: fade * 0.85 * smooth(2, 4, fly.distanceTo(tip.frame.position)) });
      drawOverlay(hud.canvas, hud.layout(), camera, marks, snail.mood === 'settling' ? { at: snail.position, part: snail.settled } : null, clock, kit.reducedMotion);

      if (progress >= 1 && !over) {
        over = true;
        playing = false;
        notes.clear();
        kit.end(summary({
          aimsMet: aims.met, aims: aims.list.length, share: moss.share, flowers: flowers.opened, planted, grown: plants.grown, naps: snail.naps,
          drips: reached(), dripsAll: DRIPS, finds: finds.count, findsAll: finds.list.length, fireflies: fireflies.following, snailAsleep: snail.mood === 'asleep',
        }));
      }
    },
    idle(dt: number) {
      // The title and the end of the day: the garden goes on, seen from further off.
      playing = false;
      const drift = kit.reducedMotion ? 0 : Math.sin(clock * 0.07);
      speed.multiplyScalar(1 - ease(3, dt));
      view.yaw += ((over ? 0.1 : -0.5) + drift * 0.22 - view.yaw) * ease(0.5, dt);
      view.pitch += ((over ? 0.06 : 0.02) - view.pitch) * ease(0.5, dt);
      view.back += ((over ? 1 : 0.16) - view.back) * ease(0.8, dt);
      view.makeRoom(dt, true);
      snailSteps(dt);
      animate(dt);
      view.place(dt, tip.frame, v, false);
      view.frameIn(dt, null);
      clearOverlay(kit.hud.canvas);
    },
    snapshot() {
      return {
        score: score(),
        progress,
        health: 1,
        stats: {
          covered: moss.grown, drips: reached(), flowers: flowers.opened, buds: flowers.waiting, naps: snail.naps, finds: finds.count,
          dew: drunk, seeds: seeds.carried, loose: seeds.loose, plants: planted, grown: plants.grown, fireflies: fireflies.following, aims: aims.met,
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
  briefing: 'You are a patch of moss. Creep to the drips, bloom in the rain, plant the seeds you are given, and shelter a tired snail. The day runs from dawn to dusk. Nothing hurries you, and nothing can go wrong.',
  theme: { accent: '#a9cf4f', ink: '#f3f3e6', surface: '#141c12' },
  actions: { primary: 'Bloom', secondary: 'Gaze', jump: 'Plant', use: 'Shelter' },
  options: [
    { id: 'day', label: 'Day length', choices: [{ id: 'short', label: '5 minutes' }, { id: 'long', label: '7 minutes' }] },
  ],
  setup,
};
