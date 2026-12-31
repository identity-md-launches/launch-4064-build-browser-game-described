// Seeds on their silk. They come on the morning wind, from the wren, from
// flowers a moth has been to, from the snail and from grown plants. Creep over
// one and it goes with you, until you set it.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp, ease, mix, noise, smooth } from './math';
import type { Surface } from './textures';
import { U_LIMIT, V_MIN, frameAt, makeFrame, type Frame } from './wallshape';

const MOST = 20;

interface Seed { state: 'coming' | 'resting' | 'carried' | 'sown'; u: number; v: number; at: THREE.Vector3; from: THREE.Vector3; to: THREE.Vector3; age: number; lasts: number; phase: number }

export class Seeds {
  private list: Seed[] = [];
  private mesh: THREE.InstancedMesh;
  private frame = makeFrame();
  private matrix = new THREE.Matrix4();
  private turn = new THREE.Quaternion();
  private tilt = new THREE.Euler();
  private size = new THREE.Vector3();
  private want = new THREE.Vector3();

  constructor(scene: THREE.Scene, pile: Surface) {
    const material = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.6, bumpMap: pile.relief, bumpScale: 0.1, emissive: 0xfff3d6, emissiveIntensity: 0.32 });
    this.mesh = new THREE.InstancedMesh(fluff(), material, MOST);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    scene.add(this.mesh);
  }

  clear(): void { this.list.length = 0; this.mesh.count = 0; }

  get carried(): number { return this.list.filter((s) => s.state === 'carried').length; }
  /** Lying about, or on their way. */
  get loose(): number { return this.list.filter((s) => s.state === 'resting' || s.state === 'coming').length; }

  /** A seed sets off at a point in the air and comes down at (u, v). */
  send(u: number, v: number, from: THREE.Vector3, seconds: number): void {
    if (this.list.length >= MOST) return;
    const su = clamp(u, -U_LIMIT + 0.5, U_LIMIT - 0.5);
    const sv = clamp(v, V_MIN + 0.6, 17.6);
    const f = frameAt(su, sv, this.frame, true, 0.62);
    this.list.push({ state: 'coming', u: su, v: sv, at: from.clone(), from: from.clone(), to: f.position.clone(), age: 0, lasts: seconds, phase: Math.random() * 6 });
  }

  nearest(u: number, v: number, reach: number): { at: THREE.Vector3; away: number } | null {
    let best: { at: THREE.Vector3; away: number } | null = null;
    for (const s of this.list) {
      if (s.state !== 'resting') continue;
      const away = Math.hypot(s.u - u, s.v - v);
      if (away < reach && (!best || away < best.away)) best = { at: s.at, away };
    }
    return best;
  }

  /** Picks up what is within reach of the tip. */
  gather(u: number, v: number, reach: number, each: (at: THREE.Vector3) => void): void {
    for (const s of this.list) if (s.state === 'resting' && Math.hypot(s.u - u, s.v - v) < reach) { s.state = 'carried'; each(s.at); }
  }

  /** Lets one carried seed go down into the moss at `to`. */
  sow(to: THREE.Vector3): boolean {
    const seed = this.list.find((s) => s.state === 'carried');
    if (!seed) return false;
    seed.state = 'sown';
    seed.from.copy(seed.at);
    seed.to.copy(to);
    seed.age = 0;
    seed.lasts = 0.7;
    return true;
  }

  update(dt: number, clock: number, tip: Frame): void {
    let held = 0;
    for (let i = this.list.length - 1; i >= 0; i -= 1) if (this.list[i].state === 'sown' && this.list[i].age >= this.list[i].lasts) this.list.splice(i, 1);
    const carried = Math.max(1, this.carried);
    this.list.forEach((s, i) => {
      let scale = 0.85;
      let lean = Math.sin(clock * 1.1 + s.phase) * 0.18;
      if (s.state === 'coming') {
        s.age += dt;
        const t = smooth(0, 1, s.age / s.lasts);
        s.at.lerpVectors(s.from, s.to, t);
        const free = Math.sin(t * Math.PI);
        s.at.x += (noise(clock * 0.5, s.phase) - 0.5) * 2.6 * free;
        s.at.y += (noise(s.phase, clock * 0.5) - 0.3) * 2.2 * free;
        s.at.z += free * 1.6;
        lean += free * 0.4;
        if (s.age >= s.lasts) s.state = 'resting';
      } else if (s.state === 'resting') {
        s.at.copy(s.to);
        s.at.y += Math.sin(clock * 1.4 + s.phase) * 0.07;
        scale = 1.05;
      } else if (s.state === 'carried') {
        const a = clock * 0.6 + (held / carried) * Math.PI * 2;
        held += 1;
        this.want.copy(tip.position).addScaledVector(tip.normal, 1 + Math.sin(clock * 1.3 + s.phase) * 0.12).addScaledVector(tip.along, Math.cos(a) * 0.95).addScaledVector(tip.up, Math.sin(a) * 0.55 + 0.75);
        s.at.lerp(this.want, ease(4.5, dt));
        scale = 0.62;
      } else {
        s.age += dt;
        const t = Math.min(1, s.age / s.lasts);
        s.at.lerpVectors(s.from, s.to, t * t);
        scale = mix(0.62, 0.05, t * t);
      }
      this.tilt.set(lean * 0.6 + 0.25, s.phase + clock * 0.2, lean);
      this.matrix.compose(s.at, this.turn.setFromEuler(this.tilt), this.size.setScalar(scale));
      this.mesh.setMatrixAt(i, this.matrix);
    });
    this.mesh.count = this.list.length;
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/** A brown seed on a stalk under a round of fine silk. */
function fluff(): THREE.BufferGeometry {
  const colored = (g: THREE.BufferGeometry, color: THREE.Color): THREE.BufferGeometry => {
    const c = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < c.length / 3; i += 1) color.toArray(c, i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    return g;
  };
  const white = new THREE.Color(0xfffbf0);
  const brown = new THREE.Color(0x9a6a38);
  const parts: THREE.BufferGeometry[] = [
    colored(new THREE.SphereGeometry(0.05, 8, 6).scale(1, 2.2, 1).translate(0, -0.34, 0), brown),
    colored(new THREE.CylinderGeometry(0.008, 0.008, 0.36, 4).translate(0, -0.14, 0), white),
  ];
  for (let i = 0; i < 34; i += 1) {
    const a = i * 2.399;
    const down = 0.15 + (i / 34) * 1.15;
    const hair = new THREE.PlaneGeometry(0.013, 0.42).translate(0, 0.21, 0);
    hair.rotateY(a * 1.7).rotateX(down).rotateY(a);
    hair.translate(0, 0.04, 0);
    parts.push(colored(hair, white));
    const tuft = new THREE.OctahedronGeometry(0.02, 0).translate(0, 0.42, 0).rotateX(down).rotateY(a).translate(0, 0.04, 0);
    const order: number[] = [];
    for (let k = 0; k < tuft.attributes.position.count; k += 1) order.push(k);
    tuft.setIndex(order);
    parts.push(colored(tuft, white));
  }
  return mergeGeometries(parts);
}
