// The fireflies. They come out in the evening, first around whatever has been
// grown. Go up to one and it follows; with a few about you, any bud still
// closed opens in their light.
import * as THREE from 'three';
import { clamp, ease, noise } from './math';
import { U_LIMIT, frameAt, makeFrame, type Frame } from './wallshape';

export const FIREFLIES = 14;
const LAMPS = 2;

const VERTEX = `
attribute float aSize;
attribute float aGlow;
uniform float uScale;
varying float vGlow;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vGlow = aGlow;
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`;
const FRAGMENT = `
varying float vGlow;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float halo = pow(max(0.0, 1.0 - d), 2.2);
  float core = smoothstep(0.2, 0.08, d);
  float a = (halo * 0.55 + core) * vGlow;
  if (a < 0.004) discard;
  gl_FragColor = vec4(mix(vec3(0.66, 0.95, 0.16), vec3(0.95, 1.0, 0.6), core) * 1.25, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

interface Fly { at: THREE.Vector3; home: THREE.Vector3; phase: number; here: number; from: number; following: boolean }

export class Fireflies {
  /** How many are going about with the moss. */
  following = 0;
  private flies: Fly[] = [];
  private place = new Float32Array(FIREFLIES * 3);
  private size = new Float32Array(FIREFLIES);
  private glow = new Float32Array(FIREFLIES);
  private attributes: THREE.BufferAttribute[] = [];
  private uniforms = { uScale: { value: 600 } };
  private points: THREE.Points;
  private lamps: THREE.PointLight[] = [];
  private want = new THREE.Vector3();
  private out = false;

  constructor(scene: THREE.Scene) {
    const g = new THREE.BufferGeometry();
    const add = (name: string, data: Float32Array, each: number): void => {
      const attribute = new THREE.BufferAttribute(data, each).setUsage(THREE.DynamicDrawUsage);
      this.attributes.push(attribute);
      g.setAttribute(name, attribute);
    };
    add('position', this.place, 3);
    add('aSize', this.size, 1);
    add('aGlow', this.glow, 1);
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    scene.add(this.points);
    for (let i = 0; i < FIREFLIES; i += 1) this.flies.push({ at: new THREE.Vector3(), home: new THREE.Vector3(), phase: i * 1.7, here: 0, from: i * 1.1, following: false });
    for (let i = 0; i < LAMPS; i += 1) { const lamp = new THREE.PointLight(0xcdf56a, 0, 6, 2); this.lamps.push(lamp); scene.add(lamp); }
  }

  clear(): void {
    this.following = 0;
    this.out = false;
    for (const f of this.flies) { f.here = 0; f.following = false; }
  }

  /** Evening: each one finds a place, by the plants first, then near the moss, then along the wall. */
  comeOut(plants: ReadonlyArray<{ at: THREE.Vector3 }>, u: number, v: number): void {
    this.out = true;
    const frame = makeFrame();
    this.flies.forEach((f, i) => {
      f.following = false;
      f.from = i * 1.1 + Math.random();
      if (i % 2 === 0 && plants.length > 0) {
        f.home.copy(plants[(i / 2) % plants.length].at);
        f.home.x += (Math.random() - 0.5) * 1.4;
        f.home.y += 0.3 + Math.random() * 0.6;
      } else {
        const a = Math.random() * 6.28;
        const r = 3 + i * 0.75;
        frameAt(clamp(u + Math.cos(a) * r * 1.3, -U_LIMIT + 1, U_LIMIT - 1), clamp(v + Math.sin(a) * r * 0.6, 1.4, 17), frame, true, 1.1);
        f.home.copy(frame.position);
      }
      f.at.copy(f.home);
    });
  }

  nearest(at: THREE.Vector3): THREE.Vector3 | null {
    let best: THREE.Vector3 | null = null;
    let near = Infinity;
    for (const f of this.flies) {
      const d = f.at.distanceTo(at);
      if (!f.following && f.here > 0.4 && d < near) { near = d; best = f.at; }
    }
    return best;
  }

  /** `join` is called for each one that begins to follow. `reach` 0 leaves them be. */
  update(dt: number, clock: number, tip: Frame, reach: number, viewHeight: number, fov: number, join: (at: THREE.Vector3) => void): void {
    this.points.visible = this.out;
    if (!this.out) { for (const lamp of this.lamps) lamp.intensity = 0; return; }
    this.uniforms.uScale.value = viewHeight / (2 * Math.tan((fov * Math.PI) / 360));
    this.flies.forEach((f, i) => {
      f.from -= dt;
      f.here += ((f.from <= 0 ? 1 : 0) - f.here) * ease(0.9, dt);
      if (f.following) {
        const a = clock * (0.7 + (i % 3) * 0.13) + f.phase;
        const wide = 1.1 + (i % 4) * 0.22;
        this.want.copy(tip.position).addScaledVector(tip.normal, 1.1 + Math.sin(clock * 0.9 + f.phase) * 0.35).addScaledVector(tip.along, Math.cos(a) * wide).addScaledVector(tip.up, Math.sin(a) * wide * 0.8 + 0.4);
        f.at.lerp(this.want, ease(2.4, dt));
      } else {
        this.want.copy(f.home);
        this.want.x += (noise(clock * 0.33, f.phase) - 0.5) * 2.4;
        this.want.y += (noise(f.phase, clock * 0.31) - 0.5) * 1.8;
        this.want.z += noise(clock * 0.27 + 9, f.phase) * 0.9;
        f.at.lerp(this.want, ease(1.4, dt));
        if (reach > 0 && f.here > 0.4 && f.at.distanceTo(tip.position) < reach) { f.following = true; this.following += 1; join(f.at); }
      }
      const blink = f.following ? 0.8 + Math.sin(clock * 2 + f.phase) * 0.2 : 0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(clock * 1.15 + f.phase), 1.6);
      f.at.toArray(this.place, i * 3);
      this.size[i] = 0.85;
      this.glow[i] = blink * f.here;
      if (i < LAMPS) { this.lamps[i].position.copy(f.at); this.lamps[i].intensity = this.glow[i] * 7; }
    });
    for (const attribute of this.attributes) attribute.needsUpdate = true;
  }
}
