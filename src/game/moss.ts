// The moss: a map of how thickly each patch of stone is covered, the green the
// wall's shader paints from it, and the tufts and cushions that stand on it.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, mix, noise, smooth } from './math';
import { PULSE_GLSL, type PulseUniforms } from './pulse';
import type { Surface } from './textures';
import { HALF, V_BACK, V_MAX, V_MIN, frameAt, makeFrame, stand } from './wallshape';

const COLS = 208;
const ROWS = 86;
const CELL_U = (HALF * 2) / COLS;
const CELL_V = V_BACK / ROWS;
/** Thick enough to count as moss. */
const GROWN = 0.35;

export interface MossUniforms extends PulseUniforms { uTime: { value: number }; uWind: { value: number } }

/** Scales each instance up from nothing after its own `aBorn`, and lets it nod. */
export function growing(material: THREE.MeshStandardMaterial, uniforms: MossUniforms, seconds: number, nod: number): void {
  const pace = (1 / seconds).toFixed(4);
  const lean = nod.toFixed(4);
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uWind = uniforms.uWind;
    shader.uniforms.uPulse = uniforms.uPulse;
    shader.uniforms.uPulseColor = uniforms.uPulseColor;
    shader.vertexShader = `uniform float uTime;\nuniform float uWind;\nattribute float aBorn;\n${PULSE_GLSL}\n${shader.vertexShader}`.replace('#include <begin_vertex>', `#include <begin_vertex>
  float age = clamp((uTime - aBorn) * ${pace}, 0.0, 1.0);
  transformed *= 1.0 - pow(1.0 - age, 3.0);
  float nodding = sin(uTime * 1.6 + instanceMatrix[3].x * 1.3 + instanceMatrix[3].y * 0.9) * (0.4 + uWind) * ${lean} * position.y;
  transformed.x += nodding;
  vec3 lit = pulseLight(instanceMatrix[3].xyz);
  transformed *= 1.0 + min(0.3, (lit.r + lit.g + lit.b) * 0.07);
  vColor.rgb *= 1.0 + lit * 1.5;`);
  };
  material.customProgramCacheKey = () => `growing ${pace} ${lean}`;
}

export class Moss {
  readonly texture: THREE.DataTexture;
  /** Patches grown so far, and the share of the reachable wall they make. */
  grown = 0;
  readonly reachable: number;

  private cover = new Float32Array(COLS * ROWS);
  private wet = new Float32Array(COLS * ROWS);
  private silver = new Float32Array(COLS * ROWS);
  private data = new Uint8Array(COLS * ROWS * 4);
  private dirty = true;
  private sinceUpload = 0;
  private edge: number[] = [];

  private tufts: THREE.InstancedMesh;
  private tuftBorn: THREE.InstancedBufferAttribute;
  private tuftCount = 0;
  private cushions: THREE.InstancedMesh;
  private cushionBorn: THREE.InstancedBufferAttribute;
  private cushionCount = 0;
  private frame = makeFrame();
  private matrix = new THREE.Matrix4();
  private turn = new THREE.Quaternion();
  private size = new THREE.Vector3();
  private tint = new THREE.Color();

  constructor(kit: Kit, scene: THREE.Scene, pile: Surface, private uniforms: MossUniforms) {
    this.texture = new THREE.DataTexture(this.data, COLS, ROWS, THREE.RGBAFormat);
    this.texture.magFilter = THREE.LinearFilter;
    this.texture.minFilter = THREE.LinearFilter;
    this.reachable = Math.round(COLS * ((V_MAX - V_MIN) / V_BACK) * ROWS);

    const share = kit.quality === 'high' ? 1 : kit.quality === 'medium' ? 0.65 : 0.36;
    const tuftMax = Math.round(21000 * share);
    const tuftMaterial = new THREE.MeshStandardMaterial({ map: pile.map, bumpMap: pile.relief, bumpScale: 0.4, vertexColors: true, side: THREE.DoubleSide, roughness: 0.82, envMapIntensity: 0.7 });
    growing(tuftMaterial, uniforms, 4, 0.12);
    const star = starGeometry();
    this.tufts = new THREE.InstancedMesh(star, tuftMaterial, tuftMax);
    this.tuftBorn = new THREE.InstancedBufferAttribute(new Float32Array(tuftMax), 1);
    star.setAttribute('aBorn', this.tuftBorn);

    const cushionMax = Math.round(1500 * share);
    const cushionMaterial = new THREE.MeshStandardMaterial({ map: pile.map, bumpMap: pile.relief, bumpScale: 5, roughness: 0.92, envMapIntensity: 0.6 });
    growing(cushionMaterial, uniforms, 9, 0);
    const dome = cushionGeometry();
    this.cushions = new THREE.InstancedMesh(dome, cushionMaterial, cushionMax);
    this.cushionBorn = new THREE.InstancedBufferAttribute(new Float32Array(cushionMax), 1);
    dome.setAttribute('aBorn', this.cushionBorn);
    this.tufts.setColorAt(0, this.tint.set(0xffffff));
    this.cushions.setColorAt(0, this.tint);
    for (const mesh of [this.tufts, this.cushions]) {
      mesh.frustumCulled = false;
      mesh.receiveShadow = true;
      mesh.count = 0;
      scene.add(mesh);
    }
    this.cushions.castShadow = true;
  }

  clear(): void {
    this.cover.fill(0);
    this.wet.fill(0);
    this.silver.fill(0);
    this.edge.length = 0;
    this.grown = 0;
    this.tuftCount = 0;
    this.cushionCount = 0;
    this.tufts.count = 0;
    this.cushions.count = 0;
    this.dirty = true;
  }

  private index(u: number, v: number): number {
    const i = Math.floor((u + HALF) / CELL_U);
    const j = Math.floor(v / CELL_V);
    return i < 0 || j < 0 || i >= COLS || j >= ROWS ? -1 : j * COLS + i;
  }

  coverAt(u: number, v: number): number {
    const k = this.index(u, v);
    return k < 0 ? 0 : this.cover[k];
  }

  /** Calls `at` for every cell within `radius`, with 1 at the middle falling to 0 at the rim. */
  private within(u: number, v: number, radius: number, at: (k: number, near: number, cu: number, cv: number) => void): void {
    const i0 = Math.max(0, Math.floor((u - radius + HALF) / CELL_U));
    const i1 = Math.min(COLS - 1, Math.floor((u + radius + HALF) / CELL_U));
    const j0 = Math.max(0, Math.floor((v - radius) / CELL_V));
    const j1 = Math.min(ROWS - 1, Math.floor((v + radius) / CELL_V));
    for (let j = j0; j <= j1; j += 1) {
      for (let i = i0; i <= i1; i += 1) {
        const cu = (i + 0.5) * CELL_U - HALF;
        const cv = (j + 0.5) * CELL_V;
        const ragged = 0.72 + noise(cu * 1.9 + 31, cv * 1.9) * 0.56;
        const near = 1 - Math.hypot(cu - u, cv - v) / (radius * ragged);
        if (near > 0) at(j * COLS + i, near, cu, cv);
      }
    }
  }

  /** Thickens the moss around a place. Returns how many patches took hold for the first time. */
  spread(u: number, v: number, radius: number, amount: number): number {
    let fresh = 0;
    this.within(u, v, radius, (k, near, cu, cv) => {
      const was = this.cover[k];
      if (was >= 1) return;
      const now = Math.min(1, was + amount * smooth(0, 0.55, near));
      this.cover[k] = now;
      this.dirty = true;
      if (was < GROWN && now >= GROWN) {
        fresh += 1;
        this.grown += 1;
        this.edge.push(k);
        this.plant(cu, cv);
      }
    });
    return fresh;
  }

  /** The moss's own slow creep: a few cells at its edge reach outward. */
  creep(cells: number): number {
    let fresh = 0;
    for (let n = 0; n < cells && this.edge.length > 0; n += 1) {
      const pick = Math.floor(Math.random() * this.edge.length);
      const k = this.edge[pick];
      const i = k % COLS;
      const j = Math.floor(k / COLS);
      const u = (i + 0.5 + (Math.random() - 0.5) * 3) * CELL_U - HALF;
      const v = (j + 0.5 + (Math.random() - 0.5) * 3) * CELL_V;
      if (v < V_MIN || v > V_MAX) continue;
      const added = this.spread(u, v, 0.42, 0.5);
      fresh += added;
      if (added === 0 && Math.random() < 0.3) { this.edge[pick] = this.edge[this.edge.length - 1]; this.edge.pop(); }
    }
    return fresh;
  }

  moisten(u: number, v: number, radius: number, amount: number): void {
    this.within(u, v, radius, (k, near) => { this.wet[k] = Math.max(this.wet[k], amount * smooth(0, 0.9, near)); });
    this.dirty = true;
  }

  /** The snail's silver line. */
  trail(u: number, v: number): void {
    const k = this.index(u, v);
    if (k >= 0) { this.silver[k] = 1; this.dirty = true; }
  }

  private plant(u: number, v: number): void {
    const now = this.uniforms.uTime.value;
    const place = this.frame;
    const lush = noise(u * 0.5 + 12, v * 0.5 + 40);
    if (this.tuftCount < this.tufts.instanceMatrix.count) {
      const pu = u + (Math.random() - 0.5) * CELL_U * 1.5;
      const pv = v + (Math.random() - 0.5) * CELL_V * 1.5;
      frameAt(pu, pv, place, false, -0.02);
      stand(place, Math.random() * Math.PI * 2, this.turn);
      const s = mix(0.22, 0.38, lush) * (0.75 + Math.random() * 0.5);
      this.matrix.compose(place.position, this.turn, this.size.set(s, s * (0.8 + Math.random() * 0.5), s));
      this.tufts.setMatrixAt(this.tuftCount, this.matrix);
      this.tufts.setColorAt(this.tuftCount, this.tint.setHSL(0.2 + noise(u * 0.7, v * 0.7 + 9) * 0.075 + Math.random() * 0.012, 0.62, 0.36 + lush * 0.14 + Math.random() * 0.06));
      this.tuftBorn.setX(this.tuftCount, now + Math.random() * 1.2);
      this.tufts.instanceMatrix.addUpdateRange(this.tuftCount * 16, 16);
      this.tuftBorn.addUpdateRange(this.tuftCount, 1);
      this.tufts.instanceColor?.addUpdateRange(this.tuftCount * 3, 3);
      this.tuftCount += 1;
      this.tufts.count = this.tuftCount;
      this.tufts.instanceMatrix.needsUpdate = true;
      this.tuftBorn.needsUpdate = true;
      if (this.tufts.instanceColor) this.tufts.instanceColor.needsUpdate = true;
    }
    if (this.cushionCount < this.cushions.instanceMatrix.count && Math.random() < 0.05 + lush * 0.11) {
      frameAt(u, v, place, false, -0.12);
      stand(place, Math.random() * Math.PI * 2, this.turn);
      const s = mix(0.24, 0.66, lush * lush) * (0.7 + Math.random() * 0.7);
      this.matrix.compose(place.position, this.turn, this.size.set(s, s * (0.46 + Math.random() * 0.24), s * (0.85 + Math.random() * 0.45)));
      this.cushions.setMatrixAt(this.cushionCount, this.matrix);
      this.cushions.setColorAt(this.cushionCount, this.tint.setHSL(0.205 + Math.random() * 0.06, 0.58, 0.24 + Math.random() * 0.12));
      this.cushionBorn.setX(this.cushionCount, now);
      this.cushions.instanceMatrix.addUpdateRange(this.cushionCount * 16, 16);
      this.cushionBorn.addUpdateRange(this.cushionCount, 1);
      this.cushions.instanceColor?.addUpdateRange(this.cushionCount * 3, 3);
      this.cushionCount += 1;
      this.cushions.count = this.cushionCount;
      this.cushions.instanceMatrix.needsUpdate = true;
      this.cushionBorn.needsUpdate = true;
      if (this.cushions.instanceColor) this.cushions.instanceColor.needsUpdate = true;
    }
  }

  /** Sends the map to the wall a few times a second, and lets old silver and damp fade. */
  update(dt: number): void {
    this.sinceUpload += dt;
    if (this.sinceUpload < 0.1) return;
    const fade = this.sinceUpload;
    this.sinceUpload = 0;
    if (!this.dirty) return;
    for (let k = 0; k < this.cover.length; k += 1) {
      this.silver[k] = Math.max(0, this.silver[k] - fade / 45);
      this.wet[k] = Math.max(0, this.wet[k] - fade / 60);
      const o = k * 4;
      this.data[o] = this.cover[k] * 255;
      this.data[o + 1] = this.wet[k] * 255;
      this.data[o + 2] = this.silver[k] * 255;
      this.data[o + 3] = 255;
    }
    this.texture.needsUpdate = true;
  }

  get share(): number { return clamp(this.grown / this.reachable, 0, 1); }
}

/** One tuft: eleven narrow leaves bending outward, dark at the foot and bright at the tip. */
function starGeometry(): THREE.BufferGeometry {
  const at: number[] = [];
  const normal: number[] = [];
  const color: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  const leaves = 11;
  for (let i = 0; i < leaves; i += 1) {
    const a = (i / leaves) * Math.PI * 2 + (i % 2) * 0.3;
    const lean = i === 0 ? 0.1 : 0.3 + ((i * 7) % 5) * 0.13;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const w = 0.075;
    const k = at.length / 3;
    const add = (r: number, y: number, side: number, shade: number, t: number): void => {
      at.push(c * r - s * side, y, s * r + c * side);
      const n = new THREE.Vector3(c * 0.45, 1, s * 0.45).normalize();
      normal.push(n.x, n.y, n.z);
      color.push(shade * 0.92, shade, shade * 0.62);
      uv.push(0.5 + side, t);
    };
    add(0.02, 0, 0, 0.3, 0);
    add(lean * 0.42, 0.52, -w, 0.8, 0.55);
    add(lean * 0.42, 0.52, w, 0.8, 0.55);
    add(lean * 1.1, 1 - lean * 0.45, 0, 1.3, 1);
    index.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(index);
  return geometry;
}

/** One cushion: a soft uneven dome. */
export function cushionGeometry(): THREE.BufferGeometry {
  const geometry = new THREE.SphereGeometry(1, 13, 6, 0, Math.PI * 2, 0, Math.PI * 0.56);
  const at = geometry.attributes.position;
  for (let i = 0; i < at.count; i += 1) {
    const x = at.getX(i);
    const y = at.getY(i);
    const z = at.getZ(i);
    const n = 0.86 + noise(x * 2.1 + 5, z * 2.1 + 5 + y) * 0.28;
    at.setXYZ(i, x * n, y * n, z * n);
  }
  // The pile lies evenly from the crown down, without the pinch a sphere's own seams would give it.
  const uv = geometry.attributes.uv;
  for (let i = 0; i < uv.count; i += 1) {
    const x = at.getX(i);
    const z = at.getZ(i);
    const flat = Math.hypot(x, z) || 1;
    const arc = Math.atan2(flat, at.getY(i)) * 0.42;
    uv.setXY(i, 0.5 + (x / flat) * arc, 0.5 + (z / flat) * arc);
  }
  geometry.computeVertexNormals();
  return geometry;
}
