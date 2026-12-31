// Buds and flowers. A bud can be set on the moss at any time; it opens when the
// rain comes. Everything about its growing and opening is worked out on the
// graphics card from two moments: when it was set, and when it opened.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Moss, MossUniforms } from './moss';
import { letLightThrough } from './leaflight';
import { clamp } from './math';
import { V_MAX, V_MIN, frameAt, makeFrame, stand } from './wallshape';

const SPACING = 0.44;
const NEVER = 1e6;

interface Bud { x: number; y: number; z: number; u: number; v: number; opensIn: number; open: boolean }

export class Flowers {
  opened = 0;
  private buds: Bud[] = [];
  private closed: number[] = [];
  private taken = new Set<number>();
  private stems: THREE.InstancedMesh;
  private heads: THREE.InstancedMesh;
  private born: THREE.InstancedBufferAttribute;
  private openAt: THREE.InstancedBufferAttribute;
  private readonly most: number;
  private frame = makeFrame();
  private matrix = new THREE.Matrix4();
  private turn = new THREE.Quaternion();
  private size = new THREE.Vector3();
  private tint = new THREE.Color();

  constructor(kit: Kit, scene: THREE.Scene, private moss: Moss, private uniforms: MossUniforms, relief: THREE.Texture) {
    this.most = kit.quality === 'low' ? 1000 : 1600;
    this.born = new THREE.InstancedBufferAttribute(new Float32Array(this.most), 1).setUsage(THREE.DynamicDrawUsage);
    this.openAt = new THREE.InstancedBufferAttribute(new Float32Array(this.most), 1).setUsage(THREE.DynamicDrawUsage);

    const stem = stemGeometry();
    const head = headGeometry();
    for (const g of [stem, head]) { g.setAttribute('aBorn', this.born); g.setAttribute('aOpen', this.openAt); }
    const stemMaterial = new THREE.MeshStandardMaterial({ color: 0x7f9a3c, roughness: 0.8, bumpMap: relief, bumpScale: 0.4 });
    const headMaterial = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, side: THREE.DoubleSide, bumpMap: relief, bumpScale: 0.3 });
    this.blooming(stemMaterial, false);
    this.blooming(headMaterial, true);
    this.stems = new THREE.InstancedMesh(stem, stemMaterial, this.most);
    this.heads = new THREE.InstancedMesh(head, headMaterial, this.most);
    this.heads.setColorAt(0, this.tint.set(0xffffff));
    for (const mesh of [this.stems, this.heads]) { mesh.count = 0; mesh.frustumCulled = false; mesh.receiveShadow = true; scene.add(mesh); }
    this.heads.castShadow = false;
  }

  private blooming(material: THREE.MeshStandardMaterial, head: boolean): void {
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = this.uniforms.uTime;
      shader.uniforms.uWind = this.uniforms.uWind;
      // Closed, the petals (position.y above the stalk) fold up into a point; open, they lie flat.
      const petals = head ? `
  float open = clamp((uTime - aOpen) * 0.55, 0.0, 1.0);
  open = open * open * (3.0 - 2.0 * open);
  float over = sin(open * 3.1416) * 0.18;
  vec3 folded = vec3(position.x * 0.16, 1.0 + length(position.xz) * 0.62, position.z * 0.16);
  transformed = mix(folded, position, open) ;
  transformed.xz *= 1.0 + over;
  transformed.y += (open - 1.0) * 0.12;` : '';
      shader.vertexShader = `uniform float uTime;\nuniform float uWind;\nattribute float aBorn;\nattribute float aOpen;\n${shader.vertexShader}`.replace('#include <begin_vertex>', `#include <begin_vertex>${petals}
  float age = clamp((uTime - aBorn) * 0.7, 0.0, 1.0);
  float nodding = sin(uTime * 2.1 + instanceMatrix[3].x * 3.1 + instanceMatrix[3].y * 2.3) * (0.05 + uWind * 0.12) * transformed.y;
  transformed.x += nodding;
  transformed *= 1.0 - pow(1.0 - age, 3.0);`);
      if (head) shader.fragmentShader = letLightThrough(shader.fragmentShader, 0.8);
      if (head) shader.vertexShader = shader.vertexShader.replace('#include <color_vertex>', '#include <color_vertex>\n  vColor.rgb = mix(color, vColor.rgb, step(0.9, color.b));');
    };
    material.customProgramCacheKey = () => (head ? 'bloom head' : 'bloom stem');
  }

  clear(): void {
    this.opened = 0;
    this.buds.length = 0;
    this.closed.length = 0;
    this.taken.clear();
    this.stems.count = 0;
    this.heads.count = 0;
  }

  get waiting(): number { return this.closed.length; }

  /** Tries to set one bud somewhere within `radius`. Returns where, or null when there was no room. */
  setBud(u: number, v: number, radius: number, color: THREE.Color): Bud | null {
    if (this.buds.length >= this.most) return null;
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * radius;
      const bu = u + Math.cos(a) * r;
      const bv = v + Math.sin(a) * r;
      if (bv < V_MIN || bv > V_MAX || this.moss.coverAt(bu, bv) < 0.6) continue;
      const key = Math.floor((bu + 40) / SPACING) * 1000 + Math.floor(bv / SPACING);
      if (this.taken.has(key)) continue;
      this.taken.add(key);
      const i = this.buds.length;
      frameAt(bu, bv, this.frame, false, 0.12);
      // Flowers on the face turn a little way up toward the light.
      this.frame.normal.y += 0.85;
      this.frame.normal.normalize();
      this.frame.along.crossVectors(this.frame.up, this.frame.normal).normalize();
      this.frame.up.crossVectors(this.frame.normal, this.frame.along).normalize();
      stand(this.frame, Math.random() * 6.28, this.turn);
      const s = 0.4 + Math.random() * 0.24;
      this.matrix.compose(this.frame.position, this.turn, this.size.set(s, s * (0.85 + Math.random() * 0.5), s));
      this.stems.setMatrixAt(i, this.matrix);
      this.heads.setMatrixAt(i, this.matrix);
      this.tint.copy(color).offsetHSL((Math.random() - 0.5) * 0.03, 0, (Math.random() - 0.5) * 0.08);
      this.heads.setColorAt(i, this.tint);
      this.born.setX(i, this.uniforms.uTime.value);
      this.openAt.setX(i, NEVER);
      const p = this.frame.position;
      const bud: Bud = { x: p.x, y: p.y, z: p.z, u: bu, v: bv, opensIn: 0.4 + Math.random() * 9, open: false };
      this.buds.push(bud);
      this.closed.push(i);
      this.stems.count = this.buds.length;
      this.heads.count = this.buds.length;
      this.stems.instanceMatrix.needsUpdate = true;
      this.heads.instanceMatrix.needsUpdate = true;
      if (this.heads.instanceColor) this.heads.instanceColor.needsUpdate = true;
      this.born.needsUpdate = true;
      this.openAt.needsUpdate = true;
      return bud;
    }
    return null;
  }

  private openOne(slot: number): Bud {
    const i = this.closed[slot];
    this.closed[slot] = this.closed[this.closed.length - 1];
    this.closed.pop();
    const bud = this.buds[i];
    bud.open = true;
    this.openAt.setX(i, this.uniforms.uTime.value);
    this.openAt.needsUpdate = true;
    this.opened += 1;
    return bud;
  }

  /** Opens the buds within reach at once. */
  openNear(u: number, v: number, radius: number, each: (bud: Bud) => void): void {
    for (let s = this.closed.length - 1; s >= 0; s -= 1) {
      const bud = this.buds[this.closed[s]];
      if (Math.hypot(bud.u - u, bud.v - v) < radius) each(this.openOne(s));
    }
  }

  /** In the rain every bud opens in its own time. */
  update(dt: number, rain: number, each: (bud: Bud) => void): void {
    if (rain < 0.2) return;
    for (let s = this.closed.length - 1; s >= 0; s -= 1) {
      const bud = this.buds[this.closed[s]];
      bud.opensIn -= dt * clamp(rain * 1.4, 0, 1);
      if (bud.opensIn <= 0) each(this.openOne(s));
    }
  }

  /** Opens the one closed bud nearest to (u, v), if there is one within reach. */
  openNearest(u: number, v: number, radius: number, each: (bud: Bud) => void): boolean {
    let best = -1;
    let near = radius;
    for (let s = 0; s < this.closed.length; s += 1) {
      const bud = this.buds[this.closed[s]];
      const d = Math.hypot(bud.u - u, bud.v - v);
      if (d < near) { near = d; best = s; }
    }
    if (best < 0) return false;
    each(this.openOne(best));
    return true;
  }

  /** An open flower for something to fly to: chosen at random, but sooner one near (u, v). */
  anyOpen(u: number, v: number): Bud | null {
    if (this.opened === 0) return null;
    let best: Bud | null = null;
    let near = Infinity;
    for (let i = 0; i < 9; i += 1) {
      const bud = this.buds[Math.floor(Math.random() * this.buds.length)];
      const d = Math.hypot(bud.u - u, bud.v - v) + Math.random() * 6;
      if (bud.open && d < near) { near = d; best = bud; }
    }
    return best;
  }
}

function stemGeometry(): THREE.BufferGeometry {
  const g = new THREE.CylinderGeometry(0.025, 0.045, 1, 5, 2, true);
  g.translate(0, 0.5, 0);
  return g;
}

/** Five round petals about a gold middle, on top of a stalk one unit high. */
function headGeometry(): THREE.BufferGeometry {
  const at: number[] = [];
  const color: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  const add = (x: number, y: number, z: number, r: number, g: number, b: number): number => {
    at.push(x, y, z);
    color.push(r, g, b);
    uv.push(x + 0.5, z + 0.5);
    return at.length / 3 - 1;
  };
  for (let p = 0; p < 5; p += 1) {
    const a = (p / 5) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const put = (r: number, side: number, y: number): number => add(c * r - s * side, 1 + y, s * r + c * side, 1, 1, 1);
    const k = [put(0.05, 0, 0), put(0.24, -0.15, 0.05), put(0.24, 0.15, 0.05), put(0.42, -0.17, 0.09), put(0.42, 0.17, 0.09), put(0.54, 0, 0.1), put(0.32, 0, 0.02)];
    index.push(k[0], k[6], k[1], k[0], k[2], k[6], k[1], k[6], k[3], k[2], k[4], k[6], k[3], k[6], k[5], k[6], k[4], k[5]);
  }
  const hub = add(0, 1.13, 0, 1, 0.62, 0.06);
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    add(Math.cos(a) * 0.12, 1.05, Math.sin(a) * 0.12, 0.8, 0.4, 0.03);
    index.push(hub, hub + 1 + ((i + 1) % 8), hub + 1 + i);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}
