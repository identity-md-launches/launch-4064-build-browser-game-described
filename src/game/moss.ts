// The moss: a map of how thickly each patch of stone is covered, the green the
// wall's shader paints from it, and the tufts and cushions that stand on it.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, mix, noise, smooth } from './math';
import { PULSE_GLSL, type PulseUniforms } from './pulse';
import type { Surface } from './textures';
import { HALF, V_BACK, V_MAX, V_MIN, frameAt, makeFrame, softSurface, stand } from './wallshape';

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

/** The wall in blocks, so that what is behind the camera or far along the wall is not drawn. */
const BLOCKS_U = 8;
const BLOCKS_V = 2;
const BLOCK_CELLS = Math.ceil(COLS / BLOCKS_U) * Math.ceil(ROWS / BLOCKS_V);

/** One shape set in many places along the wall, each block of the wall drawn on its own. */
class Patches {
  private blocks: Array<{ mesh: THREE.InstancedMesh; born: THREE.InstancedBufferAttribute; count: number }> = [];

  constructor(scene: THREE.Scene, shape: THREE.BufferGeometry, material: THREE.Material, private most: number, shadow: boolean) {
    const white = new THREE.Color(0xffffff);
    const p = new THREE.Vector3();
    for (let j = 0; j < BLOCKS_V; j += 1) {
      for (let i = 0; i < BLOCKS_U; i += 1) {
        const own = shape.clone();
        const born = new THREE.InstancedBufferAttribute(new Float32Array(most), 1);
        own.setAttribute('aBorn', born);
        const mesh = new THREE.InstancedMesh(own, material, most);
        mesh.setColorAt(0, white);
        mesh.count = 0;
        mesh.castShadow = shadow;
        mesh.receiveShadow = true;
        // Everything it could ever hold, worked out once from the stone under it.
        const box = new THREE.Box3();
        for (let a = 0; a <= 4; a += 1) {
          for (let b = 0; b <= 6; b += 1) box.expandByPoint(softSurface(((i + a / 4) / BLOCKS_U) * HALF * 2 - HALF, ((j + b / 6) / BLOCKS_V) * V_BACK, p, 0));
        }
        mesh.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
        mesh.boundingSphere.radius += 1.2;
        scene.add(mesh);
        this.blocks.push({ mesh, born, count: 0 });
      }
    }
  }

  clear(): void { for (const block of this.blocks) { block.count = 0; block.mesh.count = 0; } }

  add(u: number, v: number, matrix: THREE.Matrix4, color: THREE.Color, born: number): void {
    const i = clamp(Math.floor(((u + HALF) / (HALF * 2)) * BLOCKS_U), 0, BLOCKS_U - 1);
    const j = clamp(Math.floor((v / V_BACK) * BLOCKS_V), 0, BLOCKS_V - 1);
    const block = this.blocks[j * BLOCKS_U + i];
    if (block.count >= this.most) return;
    const { mesh } = block;
    const k = block.count;
    mesh.setMatrixAt(k, matrix);
    mesh.setColorAt(k, color);
    block.born.setX(k, born);
    mesh.instanceMatrix.addUpdateRange(k * 16, 16);
    block.born.addUpdateRange(k, 1);
    mesh.instanceMatrix.needsUpdate = true;
    block.born.needsUpdate = true;
    if (mesh.instanceColor) { mesh.instanceColor.addUpdateRange(k * 3, 3); mesh.instanceColor.needsUpdate = true; }
    block.count = k + 1;
    mesh.count = block.count;
  }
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

  private tufts: Patches;
  private cushions: Patches;
  private frame = makeFrame();
  private matrix = new THREE.Matrix4();
  private turn = new THREE.Quaternion();
  private size = new THREE.Vector3();
  private tint = new THREE.Color();

  constructor(private kit: Kit, scene: THREE.Scene, pile: Surface, private uniforms: MossUniforms) {
    this.texture = new THREE.DataTexture(this.data, COLS, ROWS, THREE.RGBAFormat);
    this.texture.magFilter = THREE.LinearFilter;
    this.texture.minFilter = THREE.LinearFilter;
    this.reachable = Math.round(COLS * ((V_MAX - V_MIN) / V_BACK) * ROWS);

    const tuftMaterial = new THREE.MeshStandardMaterial({ map: pile.map, bumpMap: pile.relief, bumpScale: 0.4, vertexColors: true, side: THREE.DoubleSide, roughness: 0.82, envMapIntensity: 0.7 });
    growing(tuftMaterial, uniforms, 4, 0.12);
    this.tufts = new Patches(scene, starGeometry(), tuftMaterial, BLOCK_CELLS, false);
    const cushionMaterial = new THREE.MeshStandardMaterial({ map: pile.map, bumpMap: pile.relief, bumpScale: 5, roughness: 0.92, envMapIntensity: 0.6 });
    growing(cushionMaterial, uniforms, 9, 0);
    this.cushions = new Patches(scene, cushionGeometry(), cushionMaterial, 170, true);
  }

  clear(): void {
    this.cover.fill(0);
    this.wet.fill(0);
    this.silver.fill(0);
    this.edge.length = 0;
    this.grown = 0;
    this.tufts.clear();
    this.cushions.clear();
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

  /** The share of patches that carry a tuft, which is fewer on the lower settings but as even. */
  private get thick(): number { return this.kit.quality === 'high' ? 1 : this.kit.quality === 'medium' ? 0.7 : 0.42; }

  private plant(u: number, v: number): void {
    const now = this.uniforms.uTime.value;
    const place = this.frame;
    const lush = noise(u * 0.5 + 12, v * 0.5 + 40);
    if (Math.random() < this.thick) {
      const pu = u + (Math.random() - 0.5) * CELL_U * 1.5;
      const pv = v + (Math.random() - 0.5) * CELL_V * 1.5;
      frameAt(pu, pv, place, false, -0.02);
      stand(place, Math.random() * Math.PI * 2, this.turn);
      const s = mix(0.22, 0.38, lush) * (0.75 + Math.random() * 0.5) * (this.thick < 0.6 ? 1.25 : 1);
      this.matrix.compose(place.position, this.turn, this.size.set(s, s * (0.8 + Math.random() * 0.5), s));
      this.tint.setHSL(0.2 + noise(u * 0.7, v * 0.7 + 9) * 0.075 + Math.random() * 0.012, 0.62, 0.36 + lush * 0.14 + Math.random() * 0.06);
      this.tufts.add(u, v, this.matrix, this.tint, now + Math.random() * 1.2);
    }
    if (Math.random() < (0.05 + lush * 0.11) * this.thick) {
      frameAt(u, v, place, false, -0.12);
      stand(place, Math.random() * Math.PI * 2, this.turn);
      const s = mix(0.24, 0.66, lush * lush) * (0.7 + Math.random() * 0.7);
      this.matrix.compose(place.position, this.turn, this.size.set(s, s * (0.46 + Math.random() * 0.24), s * (0.85 + Math.random() * 0.45)));
      this.cushions.add(u, v, this.matrix, this.tint.setHSL(0.205 + Math.random() * 0.06, 0.58, 0.24 + Math.random() * 0.12), now);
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
