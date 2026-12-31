// What grows from the seeds the moss is given. Where a seed is set decides what
// comes up: a fern where the stone is damp, toadflax hanging from the dry face,
// harebells along the top. A grown plant keeps the stone around it wet, gives
// the snail a bed, lets go a seed of its own, and is where the fireflies meet.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, seeded } from './math';
import type { Moss } from './moss';
import { PULSE_GLSL, type PulseUniforms } from './pulse';
import { Sprig } from './sprig';
import { letLightThrough } from './leaflight';
import type { Surface } from './textures';
import { V_TOP, frameAt, makeFrame } from './wallshape';

export type PlantKind = 'fern' | 'toadflax' | 'harebell';

export interface Plant {
  kind: PlantKind;
  u: number;
  v: number;
  /** The heart of the plant, a little off the stone. */
  at: THREE.Vector3;
  /** 0 when set, 1 when full grown. */
  growth: number;
  /** Seconds until it lets go its one seed, once grown. */
  seedIn: number;
  slot: number;
}

export interface PlantUniforms extends PulseUniforms { uTime: { value: number }; uWind: { value: number } }

/** The most the wall can hold, and the room each one wants. */
export const PLANTS_MOST = 14;
export const PLANT_ROOM = 2.1;
/** How far a grown plant keeps the stone damp. */
export const PLANT_DAMP = 2.7;
/** Seconds from seed to full grown with nothing to help it. */
const GROWING = 64;

const KINDS: PlantKind[] = ['fern', 'toadflax', 'harebell'];

interface Bed { mesh: THREE.InstancedMesh; grow: THREE.InstancedBufferAttribute; count: number }

export class Plants {
  readonly list: Plant[] = [];
  private beds = new Map<PlantKind, Bed>();
  private frame = makeFrame();
  private matrix = new THREE.Matrix4();
  private basis = new THREE.Matrix4();
  private turn = new THREE.Quaternion();
  private spin = new THREE.Quaternion();
  private size = new THREE.Vector3();
  private x = new THREE.Vector3();
  private y = new THREE.Vector3();
  private z = new THREE.Vector3();
  private tint = new THREE.Color();
  private dampIn = 0;

  constructor(kit: Kit, scene: THREE.Scene, private moss: Moss, private uniforms: PlantUniforms, turf: Surface) {
    const rand = seeded(808);
    for (const kind of KINDS) {
      const shape = kind === 'fern' ? fern(rand) : kind === 'toadflax' ? toadflax(rand) : harebell(rand);
      const grow = new THREE.InstancedBufferAttribute(new Float32Array(PLANTS_MOST), 1).setUsage(THREE.DynamicDrawUsage);
      shape.setAttribute('aGrow', grow);
      const material = new THREE.MeshStandardMaterial({ map: turf.map, bumpMap: turf.relief, bumpScale: 0.8, vertexColors: true, side: THREE.DoubleSide, roughness: 0.62, envMapIntensity: 1.1 });
      const shade = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide });
      this.unfold(material, true);
      this.unfold(shade, false);
      const mesh = new THREE.InstancedMesh(shape, material, PLANTS_MOST);
      mesh.setColorAt(0, this.tint.set(0xffffff));
      mesh.customDepthMaterial = shade;
      mesh.count = 0;
      mesh.frustumCulled = false;
      mesh.castShadow = kit.quality !== 'low';
      mesh.receiveShadow = true;
      scene.add(mesh);
      this.beds.set(kind, { mesh, grow, count: 0 });
    }
  }

  private unfold(material: THREE.MeshStandardMaterial | THREE.MeshDepthMaterial, lit: boolean): void {
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = this.uniforms.uTime;
      shader.uniforms.uWind = this.uniforms.uWind;
      shader.uniforms.uPulse = this.uniforms.uPulse;
      shader.uniforms.uPulseColor = this.uniforms.uPulseColor;
      shader.vertexShader = `uniform float uTime;\nuniform float uWind;\nattribute vec3 aHub;\nattribute float aWhen;\nattribute float aGrow;\n${PULSE_GLSL}\n${shader.vertexShader}`.replace('#include <begin_vertex>', `#include <begin_vertex>
  float opened = clamp((aGrow * 1.22 - aWhen) / 0.22, 0.0, 1.0);
  opened = 1.0 - pow(1.0 - opened, 3.0);
  transformed = mix(aHub, transformed, opened) * (0.4 + 0.6 * aGrow);
  float far = length(aHub);
  float gust = sin(uTime * 1.2 + instanceMatrix[3].x * 0.4 + far) + 0.5 * sin(uTime * 2.6 + far * 1.7);
  transformed.x += gust * (0.35 + uWind) * 0.028 * far * far;
  ${lit ? 'vColor.rgb *= 1.0 + pulseLight(instanceMatrix[3].xyz + transformed) * 1.3;' : ''}`);
      if (lit) shader.fragmentShader = letLightThrough(shader.fragmentShader, 0.75);
    };
    material.customProgramCacheKey = () => (lit ? 'unfold lit' : 'unfold depth');
  }

  clear(): void {
    this.list.length = 0;
    for (const bed of this.beds.values()) { bed.count = 0; bed.mesh.count = 0; }
  }

  get grown(): number { return this.list.filter((p) => p.growth >= 1).length; }

  /** True where there is room for one more. */
  roomAt(u: number, v: number): boolean { return this.list.every((p) => Math.hypot(p.u - u, p.v - v) > PLANT_ROOM); }

  /** The nearest full-grown plant, or null when there is none within `reach`. */
  nearestGrown(u: number, v: number, reach: number): Plant | null {
    let best: Plant | null = null;
    let near = reach;
    for (const p of this.list) {
      const d = Math.hypot(p.u - u, p.v - v);
      if (p.growth >= 1 && d < near) { near = d; best = p; }
    }
    return best;
  }

  set(u: number, v: number, damp: boolean, growth = 0): Plant | null {
    if (this.list.length >= PLANTS_MOST) return null;
    const kind: PlantKind = v > V_TOP - 0.7 ? 'harebell' : damp ? 'fern' : 'toadflax';
    const bed = this.beds.get(kind);
    if (!bed) return null;
    const f = frameAt(u, v, this.frame, true, kind === 'toadflax' ? 0.18 : 0.02);
    this.y.copy(f.up);
    if (kind === 'fern') this.y.multiplyScalar(0.62).addScaledVector(f.normal, 0.8);
    if (kind === 'harebell') this.y.set(0, 1, 0);
    this.y.normalize();
    this.x.copy(f.along).addScaledVector(this.y, -f.along.dot(this.y)).normalize();
    this.z.crossVectors(this.x, this.y);
    this.basis.makeBasis(this.x, this.y, this.z);
    this.turn.setFromRotationMatrix(this.basis);
    const swing = kind === 'toadflax' ? (Math.random() - 0.5) * 0.3 : Math.random() * 6.28;
    this.spin.setFromAxisAngle(kind === 'toadflax' ? this.size.set(0, 0, 1) : this.size.set(0, 1, 0), swing);
    const s = 0.88 + Math.random() * 0.3;
    this.matrix.compose(f.position, this.turn.multiply(this.spin), this.size.set(s, s, s));
    bed.mesh.setMatrixAt(bed.count, this.matrix);
    bed.mesh.setColorAt(bed.count, this.tint.setHSL(0.16 + Math.random() * 0.1, 0.08, 0.94));
    bed.mesh.instanceMatrix.needsUpdate = true;
    if (bed.mesh.instanceColor) bed.mesh.instanceColor.needsUpdate = true;
    const at = f.position.clone().addScaledVector(f.normal, 0.8);
    if (kind === 'toadflax') at.y -= 0.7; else at.y += 0.7;
    const plant: Plant = { kind, u, v, at, growth, seedIn: 24, slot: bed.count };
    this.list.push(plant);
    bed.grow.setX(bed.count, growth);
    bed.grow.needsUpdate = true;
    bed.count += 1;
    bed.mesh.count = bed.count;
    return plant;
  }

  /**
   * `help` says how much faster than its own pace a plant is growing just now.
   * `grew` is called once for each on the step it is full grown, `seeded` once when it lets go its seed.
   */
  update(dt: number, help: (plant: Plant) => number, grew: (plant: Plant) => void, letGo: (plant: Plant) => void): void {
    this.dampIn -= dt;
    const wet = this.dampIn <= 0;
    if (wet) this.dampIn = 1.5;
    for (const p of this.list) {
      if (p.growth < 1) {
        p.growth = clamp(p.growth + (dt / GROWING) * help(p), 0, 1);
        const bed = this.beds.get(p.kind);
        if (bed) { bed.grow.setX(p.slot, p.growth); bed.grow.needsUpdate = true; }
        if (p.growth >= 1) grew(p);
        continue;
      }
      if (wet) this.moss.moisten(p.u, p.v, PLANT_DAMP, 0.8);
      if (p.seedIn > 0) { p.seedIn -= dt; if (p.seedIn <= 0) letGo(p); }
    }
  }
}

const GREEN = new THREE.Color(0x5f9a34);
const DEEP = new THREE.Color(0x3f7430);
const YOUNG = new THREE.Color(0xa8cf52);
const WINE = new THREE.Color(0x8a4a44);
/** Brighter than the turf map they are seen through, so the petals keep their colour. */
const LILAC = new THREE.Color(0xc9a6ff).multiplyScalar(1.7);
const LEMON = new THREE.Color(0xffdf5c).multiplyScalar(1.4);
const BLUE = new THREE.Color(0x7d84f4).multiplyScalar(1.5);
const PALE = new THREE.Color(0xc3caff).multiplyScalar(1.5);

/** Arching fronds, each a rib with leaflets down both sides that shorten to its tip. */
function fern(rand: () => number): THREE.BufferGeometry {
  const s = new Sprig();
  const dir = new THREE.Vector3();
  const across = new THREE.Vector3();
  const tint = new THREE.Color();
  const fronds = 10;
  for (let f = 0; f < fronds; f += 1) {
    const a = (f / fronds) * Math.PI * 2 + rand() * 0.4;
    const long = 1.75 + rand() * 0.85;
    const late = rand() * 0.16;
    const lean = 0.72 + rand() * 0.3;
    const rib: THREE.Vector3[] = [];
    const steps = 22;
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const out = Math.pow(t, 0.9) * long * lean;
      rib.push(new THREE.Vector3(Math.cos(a) * out, Math.sin(t * 2.15) * long * 0.62, Math.sin(a) * out));
    }
    s.stem(rib, 0.026, 0.008, late, late + 0.6, DEEP);
    for (let i = 2; i < steps; i += 1) {
      const t = i / steps;
      const size = Math.sin(Math.min(1, t * 0.98 + 0.12) * Math.PI) * 0.6 + 0.04;
      dir.copy(rib[i + 1]).sub(rib[i - 1]).normalize();
      tint.copy(DEEP).lerp(YOUNG, t * 0.7 + rand() * 0.15);
      for (const hand of [-1, 1]) {
        across.set(-Math.sin(a) * hand, -0.16, Math.cos(a) * hand).addScaledVector(dir, 0.42).normalize();
        s.leaf(rib[i], across, dir, size, 0.055 + size * 0.05, -0.1 * hand, late + t * 0.6 + 0.12, tint);
      }
    }
  }
  return s.build();
}

/** Trailing stems over the face, small lobed leaves, and lilac flowers with a yellow lip. */
function toadflax(rand: () => number): THREE.BufferGeometry {
  const s = new Sprig();
  const facing = new THREE.Vector3();
  const spot = new THREE.Vector3();
  const tint = new THREE.Color();
  for (let n = 0; n < 10; n += 1) {
    const a = ((n + 0.5) / 10 - 0.5) * 3.3 + (rand() - 0.5) * 0.3;
    const long = 1.1 + rand() * 1.3 * Math.max(0.35, Math.cos(a));
    const wave = rand() * 6;
    const line: THREE.Vector3[] = [];
    const steps = 12;
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      line.push(new THREE.Vector3(
        Math.sin(a) * t * long * 0.95 + Math.sin(t * 7 + wave) * 0.09 * t,
        0.22 * Math.sin(t * 3.1) - Math.cos(a * 0.8) * t * t * long,
        0.08 + Math.sin(t * 2.7) * 0.42,
      ));
    }
    const late = rand() * 0.15;
    s.stem(line, 0.024, 0.01, late, late + 0.6, WINE);
    for (let i = 1; i <= steps; i += 1) {
      const t = i / steps;
      for (const hand of [-1, 1]) {
        spot.set(line[i].x + hand * (0.13 + rand() * 0.09), line[i].y + (rand() - 0.3) * 0.16, line[i].z + 0.07 + rand() * 0.07);
        facing.set(hand * 0.25 + (rand() - 0.5) * 0.4, 0.35 + rand() * 0.4, 1).normalize();
        tint.copy(GREEN).lerp(YOUNG, rand() * 0.6);
        s.round(line[i], spot, facing, (0.16 + rand() * 0.06) * (1.1 - t * 0.45), 5, 0.24, 0.12, late + t * 0.58 + 0.1, tint, tint);
      }
      if (i > 3 && rand() < 0.55) {
        spot.set(line[i].x + (rand() - 0.5) * 0.16, line[i].y + 0.16 + rand() * 0.1, line[i].z + 0.2);
        facing.set((rand() - 0.5) * 0.5, 0.25, 1).normalize();
        s.round(line[i], spot, facing, 0.115, 5, 0.42, 0.1, 0.8 + rand() * 0.18, LEMON, LILAC);
      }
    }
  }
  return s.build();
}

/** Wiry stems that nod at the top, each with a few blue bells. */
function harebell(rand: () => number): THREE.BufferGeometry {
  const s = new Sprig();
  const dir = new THREE.Vector3();
  const across = new THREE.Vector3();
  const base = new THREE.Vector3();
  for (let n = 0; n < 16; n += 1) {
    const a = rand() * 6.28;
    base.set(Math.cos(a) * 0.12, 0, Math.sin(a) * 0.12);
    dir.set(Math.cos(a) * 0.7, 0.9, Math.sin(a) * 0.7).normalize();
    across.set(-Math.sin(a), 0, Math.cos(a));
    s.leaf(base, dir, across, 0.55 + rand() * 0.6, 0.035, -0.3, 0.05 + rand() * 0.2, GREEN);
  }
  for (let n = 0; n < 10; n += 1) {
    const a = (n / 10) * 6.28 + rand() * 0.5;
    const tall = 1.4 + rand() * 1.15;
    const out = 0.35 + rand() * 0.5;
    const line: THREE.Vector3[] = [];
    const steps = 14;
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const over = Math.max(0, t - 0.72) * 1.7;
      line.push(new THREE.Vector3(Math.cos(a) * (out * t * t + over * 0.5), tall * (t - over * over * 0.75), Math.sin(a) * (out * t * t + over * 0.5)));
    }
    const late = rand() * 0.2;
    s.stem(line, 0.018, 0.009, late, late + 0.6, GREEN);
    const bells = 1 + Math.floor(rand() * 3);
    for (let b = 0; b < bells; b += 1) {
      const i = steps - b * 2;
      dir.set(Math.cos(a) * 0.4 + (rand() - 0.5) * 0.5, -1, Math.sin(a) * 0.4 + (rand() - 0.5) * 0.5).normalize();
      s.bell(line[i], dir, 0.12, 0.29 - b * 0.03, 0.8 + rand() * 0.18, BLUE, PALE);
    }
  }
  return s.build();
}
