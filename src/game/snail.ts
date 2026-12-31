// The snail. It wanders the wall leaving a silver line, tires, and looks for
// somewhere soft. Take it in and the moss closes over it while it sleeps; when
// it wakes it goes off toward something you have not found yet.
import * as THREE from 'three';
import { clamp, ease, mix, noise, smooth } from './math';
import { cushionGeometry, type Moss } from './moss';
import { under, type Shade } from './shade';
import type { Surface } from './textures';
import { U_LIMIT, frameAt, makeFrame, stand } from './wallshape';

export type SnailMood = 'wandering' | 'tired' | 'settling' | 'asleep';

const SPEED = 0.62;
const NAP = 17;

export class Snail {
  u = 6;
  v = 3;
  mood: SnailMood = 'wandering';
  /** Times it has slept in the moss this run. */
  naps = 0;
  /** 0 to 1 while the moss is closing over it. */
  settled = 0;
  readonly position = new THREE.Vector3();

  private heading = 0;
  private goalU = 2;
  private goalV = 5;
  private timer = 0;
  private walked = 0;
  private tucked = 0;
  private pace = 0;
  private frame = makeFrame();
  private turn = new THREE.Quaternion();
  private group = new THREE.Group();
  private body: THREE.Mesh;
  private rest: Float32Array;
  private shell = new THREE.Group();
  private horns: THREE.Group[] = [];
  private nest = new THREE.Group();
  private shadow: THREE.Mesh;
  private blankets: THREE.Mesh[] = [];

  constructor(scene: THREE.Scene, pile: Surface, stone: Surface, private moss: Moss, shade: Shade) {
    this.shadow = shade.patch();
    const skin = new THREE.MeshStandardMaterial({ map: stone.map, bumpMap: pile.relief, bumpScale: 0.9, color: 0xc4ab8c, roughness: 0.32, envMapIntensity: 1.4 });
    const foot = new THREE.SphereGeometry(1, 28, 16);
    const at = foot.attributes.position;
    for (let i = 0; i < at.count; i += 1) {
      const x = at.getX(i);
      const y = at.getY(i);
      const z = at.getZ(i);
      // Long and low, tapering to a tail behind (-x) and rearing to a head in front.
      const front = smooth(0.35, 1, x);
      const tail = smooth(0, -1, x);
      const width = 0.27 * (1 - tail * 0.62) * (1 - front * 0.22);
      at.setXYZ(i, x * 0.95, (y > 0 ? y * mix(0.27, 0.06, tail) : y * 0.05) + front * 0.2 * (y > -0.3 ? 1 : 0.4) + 0.05, z * width * (y < 0 ? 1.15 : 1));
    }
    foot.computeVertexNormals();
    // The skin's fine grain, laid flat along the body.
    const uv = foot.attributes.uv;
    for (let i = 0; i < uv.count; i += 1) uv.setXY(i, at.getX(i) * 0.7, at.getZ(i) * 0.9 + at.getY(i) * 0.5);
    this.rest = Float32Array.from(at.array);
    this.body = new THREE.Mesh(foot, skin);
    this.body.castShadow = true;
    this.body.receiveShadow = true;
    this.group.add(this.body);

    const shell = new THREE.Mesh(shellGeometry(), new THREE.MeshStandardMaterial({ vertexColors: true, map: stone.map, bumpMap: stone.relief, bumpScale: 0.7, roughness: 0.3, envMapIntensity: 1.5, side: THREE.DoubleSide }));
    shell.castShadow = true;
    shell.receiveShadow = true;
    this.shell.add(shell);
    this.shell.scale.setScalar(1.3);
    this.shell.position.set(-0.14, 0.56, 0);
    this.group.add(this.shell);

    const dark = new THREE.MeshStandardMaterial({ color: 0x1c1712, roughness: 0.15, bumpMap: stone.relief, bumpScale: 0.1 });
    const horn = (x: number, z: number, long: number, eye: boolean): void => {
      const g = new THREE.Group();
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.034, long, 8).translate(0, long / 2, 0), skin);
      stalk.castShadow = true;
      g.add(stalk);
      const bead = new THREE.Mesh(new THREE.SphereGeometry(eye ? 0.044 : 0.024, 12, 8), eye ? dark : skin);
      bead.position.y = long;
      g.add(bead);
      g.position.set(x, 0.33, z);
      this.group.add(g);
      this.horns.push(g);
    };
    horn(0.8, 0.09, 0.4, true);
    horn(0.8, -0.09, 0.4, true);
    horn(0.92, 0.07, 0.16, false);
    horn(0.92, -0.07, 0.16, false);
    this.group.scale.setScalar(1.15);
    scene.add(this.group);

    // The moss that closes over it.
    const quilt = new THREE.MeshStandardMaterial({ map: pile.map, bumpMap: pile.relief, bumpScale: 3.4, color: 0x9fbe45, roughness: 0.88 });
    const dome = cushionGeometry();
    for (let i = 0; i < 11; i += 1) {
      const a = (i / 11) * Math.PI * 2;
      const pad = new THREE.Mesh(dome, quilt);
      pad.position.set(Math.cos(a) * 1.4, 0, Math.sin(a) * 1.16);
      pad.rotation.set(Math.sin(a) * -0.5, a, Math.cos(a) * 0.5);
      pad.castShadow = true;
      pad.receiveShadow = true;
      this.nest.add(pad);
      this.blankets.push(pad);
    }
    scene.add(this.nest);
  }

  clear(): void {
    this.u = 1.6; this.v = 1.9; this.goalU = 5.2; this.goalV = 4.6;
    this.mood = 'wandering'; this.naps = 0; this.settled = 0; this.timer = 110; this.tucked = 0; this.heading = 0.6;
  }

  /** One step toward sleep. Returns true on the step it drops off. */
  shelter(dt: number): boolean {
    if (this.mood === 'asleep') return false;
    this.mood = 'settling';
    this.settled = Math.min(1, this.settled + dt / 2.2);
    if (this.settled < 1) return false;
    this.mood = 'asleep';
    this.naps += 1;
    this.timer = NAP;
    return true;
  }

  /** Lets go of a half-made bed. */
  release(): void { if (this.mood === 'settling') this.mood = 'tired'; }

  /**
   * `tipU`, `tipV`: where the player is, which it comes to when it is tired.
   * `next` says where to wander after a nap. `bed` is the nearest grown plant, where it can put itself
   * to sleep; `late` keeps it asleep until morning. Says what happened, on the step that it did.
   */
  update(dt: number, clock: number, tipU: number, tipV: number, next: () => { u: number; v: number }, bed: { u: number; v: number } | null, late: boolean): 'tired' | 'woke' | 'slept' | null {
    let happened: 'tired' | 'woke' | 'slept' | null = null;
    let want = 0;
    if (this.mood === 'wandering') {
      this.timer -= dt;
      want = SPEED;
      if (Math.hypot(this.goalU - this.u, this.goalV - this.v) < 0.5) {
        want = 0;
        this.timer -= dt * 1.5; // rests sooner when it has got where it was going
      }
      if (this.timer <= 0) { this.mood = 'tired'; happened = 'tired'; }
    } else if (this.mood === 'tired') {
      // It makes for the moss by itself, if there is any near enough to smell, or else for a grown plant.
      const away = Math.hypot(tipU - this.u, tipV - this.v);
      const toBed = bed ? Math.hypot(bed.u - this.u, bed.v - this.v) : Infinity;
      if (away < 7) {
        this.settled = Math.max(0, this.settled - dt * 0.5);
        if (away > 1.7) { this.goalU = tipU; this.goalV = tipV; want = SPEED * 0.8; }
      } else if (bed && toBed > 1) {
        this.settled = Math.max(0, this.settled - dt * 0.5);
        this.goalU = bed.u; this.goalV = bed.v; want = SPEED;
      } else if (bed) {
        this.settled = Math.min(1, this.settled + dt / 4 + dt * 0.35);
        if (this.settled >= 1) { this.mood = 'asleep'; this.naps += 1; this.timer = NAP; happened = 'slept'; }
      }
    } else if (this.mood === 'asleep') {
      if (!late) this.timer -= dt;
      if (this.timer <= 0) {
        const to = next();
        this.goalU = clamp(to.u, -U_LIMIT + 1, U_LIMIT - 1);
        this.goalV = clamp(to.v, 1, 17.6);
        this.mood = 'wandering';
        this.timer = 26;
        happened = 'woke';
      }
    }
    if (this.mood === 'wandering' || this.mood === 'tired') this.settled = Math.max(0, this.settled - dt * 0.35);

    this.pace += (want - this.pace) * ease(2, dt);
    if (this.pace > 0.02 && this.settled < 0.5) {
      const aim = Math.atan2(this.goalV - this.v, this.goalU - this.u) + (noise(clock * 0.25, 3) - 0.5) * 1.1;
      let turn = aim - this.heading;
      while (turn > Math.PI) turn -= Math.PI * 2;
      while (turn < -Math.PI) turn += Math.PI * 2;
      this.heading += clamp(turn, -1, 1) * dt * 1.4;
      this.u += Math.cos(this.heading) * this.pace * dt;
      this.v = clamp(this.v + Math.sin(this.heading) * this.pace * dt, 0.8, 18.6);
      this.walked += this.pace * dt;
      this.moss.trail(this.u - Math.cos(this.heading) * 0.6, this.v - Math.sin(this.heading) * 0.6);
    }

    // Draws itself in: a little when tired, right into the shell when asleep.
    const tuck = this.mood === 'asleep' ? 1 : this.mood === 'settling' ? this.settled * 0.8 : this.mood === 'tired' && this.pace < 0.1 ? 0.35 : 0;
    this.tucked += (tuck - this.tucked) * ease(2.2, dt);
    this.pose(clock);
    return happened;
  }

  private pose(clock: number): void {
    frameAt(this.u, this.v, this.frame, true, 0.1);
    this.position.copy(this.frame.position);
    this.group.position.copy(this.frame.position);
    stand(this.frame, this.heading, this.turn);
    this.group.quaternion.copy(this.turn);
    under(this.shadow, this.frame, this.turn, 1.55 - this.tucked * 0.4, 0.85);
    const at = this.body.geometry.attributes.position;
    for (let i = 0; i < at.count; i += 1) {
      const x = this.rest[i * 3];
      const y = this.rest[i * 3 + 1];
      const wave = Math.sin(x * 9 - this.walked * 11) * 0.016 * clamp(this.pace * 3, 0, 1);
      at.setXYZ(i, x * (1 - this.tucked * 0.52) + Math.sin(clock * 0.9) * 0.012, y * (1 - this.tucked * 0.25) + wave, this.rest[i * 3 + 2]);
    }
    at.needsUpdate = true;
    this.shell.position.y = 0.56 - this.tucked * 0.1 + Math.sin(this.walked * 7) * 0.012;
    // Carried tipped over to one side, so the coil shows from in front of the wall.
    this.shell.rotation.set(-0.95 + Math.sin(this.walked * 5) * 0.05, 0, 0.12 + Math.sin(clock * 0.8) * 0.02);
    this.horns.forEach((horn, i) => {
      const side = i % 2 === 0 ? 1 : -1;
      horn.scale.setScalar(Math.max(0.02, 1 - this.tucked * 1.25));
      horn.position.x = (i < 2 ? 0.8 : 0.92) * (1 - this.tucked * 0.5);
      horn.rotation.set(side * (0.28 + Math.sin(clock * 0.7 + i) * 0.12), 0, -0.42 + Math.sin(clock * 0.5 + i * 2) * 0.16);
    });
    const breath = this.mood === 'asleep' ? 1 + Math.sin(clock * 1.3) * 0.04 : 1;
    this.nest.visible = this.settled > 0.01;
    this.nest.position.copy(this.frame.position).addScaledVector(this.frame.normal, -0.16);
    this.nest.quaternion.copy(this.turn);
    const s = smooth(0, 1, this.settled);
    this.blankets.forEach((pad, i) => { const r = 0.56 + (i % 3) * 0.12; pad.scale.set(r * s, r * 1.25 * s * breath, r * s); });
  }
}

/** A tube wound about its own axis, growing as it goes, with a brown band. */
function shellGeometry(): THREE.BufferGeometry {
  const at: number[] = [];
  const color: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  const turns = 3.1;
  const rings = 110;
  const sides = 16;
  const cream = new THREE.Color(0xe6c48c);
  const band = new THREE.Color(0x7a4526);
  const c = new THREE.Color();
  for (let i = 0; i <= rings; i += 1) {
    const t = i / rings;
    const a = t * turns * Math.PI * 2;
    const grow = Math.pow(0.5, turns * (1 - t));
    const r = 0.36 * grow;
    const tube = 0.225 * grow * (0.9 + 0.1 * Math.sin(a * 9));
    const drift = (1 - grow) * 0.2;
    for (let j = 0; j <= sides; j += 1) {
      const b = (j / sides) * Math.PI * 2;
      const out = r + Math.cos(b) * tube;
      at.push(-Math.cos(a + 2.4) * out, Math.sin(a + 2.4) * out, Math.sin(b) * tube * 1.15 + drift);
      const stripe = smooth(0.35, 0.75, Math.cos(b - 0.5)) * 0.85 + noise(a * 5, b * 0.6) * 0.25;
      c.copy(cream).lerp(band, clamp(stripe, 0, 1)).multiplyScalar(0.86 + 0.2 * t);
      c.toArray(color, color.length);
      uv.push(t * 4, j / sides);
      if (i < rings && j < sides) {
        const k = i * (sides + 1) + j;
        index.push(k, k + sides + 1, k + 1, k + 1, k + sides + 1, k + sides + 2);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}
