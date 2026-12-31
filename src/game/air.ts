// What is in the air: rain, drifting pollen and seeds, small splashes and
// sparkles, and the white moths that come once there are flowers.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { ease, mix, noise } from './math';

const RAIN_VERTEX = `
attribute vec3 aSeed;
attribute float aEnd;
uniform vec3 uAt;
uniform float uTime;
uniform float uRain;
varying float vAlpha;
void main() {
  vec3 box = vec3(34.0, 26.0, 34.0);
  float speed = 30.0 + aSeed.x * 9.0;
  vec3 p = aSeed * box;
  p.y -= uTime * speed;
  p.x -= uTime * 2.4;
  p = mod(p - uAt, box) - box * 0.5 + uAt;
  p += vec3(0.055, 0.72, 0.0) * aEnd * (0.7 + aSeed.z * 0.6);
  float shown = step(fract(aSeed.y * 7.13 + aSeed.x * 3.7), uRain);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vAlpha = shown * (0.12 + 0.2 * aEnd) * smoothstep(1.2, 4.0, -mv.z);
  gl_Position = projectionMatrix * mv;
}`;
const RAIN_FRAGMENT = `
uniform vec3 uTint;
varying float vAlpha;
void main() {
  if (vAlpha < 0.004) discard;
  gl_FragColor = vec4(uTint, vAlpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const MOTE_VERTEX = `
attribute vec3 aSeed;
uniform vec3 uAt;
uniform float uTime;
uniform float uScale;
uniform float uAmount;
varying float vAlpha;
void main() {
  vec3 box = vec3(26.0, 16.0, 26.0);
  vec3 p = aSeed * box + vec3(uTime * 0.35 + sin(uTime * 0.4 + aSeed.y * 40.0) * 0.6, sin(uTime * 0.3 + aSeed.x * 50.0) * 0.8, cos(uTime * 0.33 + aSeed.z * 40.0) * 0.6);
  p = mod(p - uAt, box) - box * 0.5 + uAt;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float glitter = 0.5 + 0.5 * sin(uTime * (0.8 + aSeed.x) + aSeed.z * 30.0);
  vAlpha = uAmount * glitter * smoothstep(0.8, 3.0, -mv.z) * smoothstep(15.0, 8.0, -mv.z);
  gl_PointSize = (0.035 + aSeed.y * 0.05) * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`;
const MOTE_FRAGMENT = `
uniform vec3 uTint;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.1, d) * vAlpha;
  if (a < 0.004) discard;
  gl_FragColor = vec4(uTint, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const SPARK_VERTEX = `
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vTint;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vTint = aColor;
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`;
const SPARK_FRAGMENT = `
varying vec4 vTint;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  if (a * vTint.a < 0.004) discard;
  gl_FragColor = vec4(vTint.rgb, a * a * vTint.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const SPARKS = 420;

/** A flower to visit: where it is, and where on the wall. */
export interface Perch { x: number; y: number; z: number; u: number; v: number }

interface Moth { flower: Perch | null; group: THREE.Group; left: THREE.Mesh; right: THREE.Mesh; at: THREE.Vector3; goal: THREE.Vector3; rest: number; phase: number; here: number }

export class Air {
  private rain = { uAt: { value: new THREE.Vector3() }, uTime: { value: 0 }, uRain: { value: 0 }, uTint: { value: new THREE.Color() } };
  private motes = { uAt: { value: new THREE.Vector3() }, uTime: { value: 0 }, uScale: { value: 600 }, uAmount: { value: 0 }, uTint: { value: new THREE.Color() } };
  private sparks = { uScale: { value: 600 } };
  private rainLines: THREE.LineSegments;
  private place = new Float32Array(SPARKS * 3);
  private speed = new Float32Array(SPARKS * 3);
  private size = new Float32Array(SPARKS);
  private tint = new Float32Array(SPARKS * 4);
  private life = new Float32Array(SPARKS);
  private span = new Float32Array(SPARKS).fill(1);
  private fall = new Float32Array(SPARKS);
  private next = 0;
  private placeAttribute: THREE.BufferAttribute;
  private sizeAttribute: THREE.BufferAttribute;
  private tintAttribute: THREE.BufferAttribute;
  private shown = new Float32Array(SPARKS);
  private moths: Moth[] = [];

  constructor(kit: Kit, scene: THREE.Scene, relief: THREE.Texture) {
    const share = kit.quality === 'low' ? 0.4 : 1;
    const drops = Math.round(1500 * share);
    const seed = new Float32Array(drops * 6);
    const end = new Float32Array(drops * 2);
    for (let i = 0; i < drops; i += 1) {
      const s = [Math.random(), Math.random(), Math.random()];
      seed.set(s, i * 6);
      seed.set(s, i * 6 + 3);
      end[i * 2 + 1] = 1;
    }
    const lines = new THREE.BufferGeometry();
    lines.setAttribute('position', new THREE.BufferAttribute(new Float32Array(drops * 6), 3));
    lines.setAttribute('aSeed', new THREE.BufferAttribute(seed, 3));
    lines.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
    this.rainLines = new THREE.LineSegments(lines, new THREE.ShaderMaterial({ uniforms: this.rain, vertexShader: RAIN_VERTEX, fragmentShader: RAIN_FRAGMENT, transparent: true, depthWrite: false }));
    this.rainLines.frustumCulled = false;
    scene.add(this.rainLines);

    const count = Math.round(320 * share);
    const float = new THREE.BufferGeometry();
    const seeds = new Float32Array(count * 3);
    for (let i = 0; i < seeds.length; i += 1) seeds[i] = Math.random();
    float.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    float.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
    const cloud = new THREE.Points(float, new THREE.ShaderMaterial({ uniforms: this.motes, vertexShader: MOTE_VERTEX, fragmentShader: MOTE_FRAGMENT, transparent: true, depthWrite: false }));
    cloud.frustumCulled = false;
    scene.add(cloud);

    const burst = new THREE.BufferGeometry();
    this.placeAttribute = new THREE.BufferAttribute(this.place, 3).setUsage(THREE.DynamicDrawUsage);
    this.sizeAttribute = new THREE.BufferAttribute(this.shown, 1).setUsage(THREE.DynamicDrawUsage);
    this.tintAttribute = new THREE.BufferAttribute(this.tint, 4).setUsage(THREE.DynamicDrawUsage);
    burst.setAttribute('position', this.placeAttribute);
    burst.setAttribute('aSize', this.sizeAttribute);
    burst.setAttribute('aColor', this.tintAttribute);
    const points = new THREE.Points(burst, new THREE.ShaderMaterial({ uniforms: this.sparks, vertexShader: SPARK_VERTEX, fragmentShader: SPARK_FRAGMENT, transparent: true, depthWrite: false }));
    points.frustumCulled = false;
    points.renderOrder = 4;
    scene.add(points);

    const wing = new THREE.Shape();
    wing.moveTo(0, 0);
    wing.bezierCurveTo(0.1, 0.26, 0.42, 0.36, 0.44, 0.16);
    wing.bezierCurveTo(0.46, 0.02, 0.3, -0.02, 0.24, -0.02);
    wing.bezierCurveTo(0.36, -0.1, 0.28, -0.3, 0.14, -0.26);
    wing.bezierCurveTo(0.06, -0.22, 0.02, -0.1, 0, 0);
    const wingShape = new THREE.ShapeGeometry(wing, 8).rotateX(-Math.PI / 2);
    const mirrored = wingShape.clone().scale(-1, 1, 1);
    const paper = new THREE.MeshStandardMaterial({ color: 0xfaf3df, roughness: 0.7, side: THREE.DoubleSide, bumpMap: relief, bumpScale: 0.3, emissive: 0xfaf3df, emissiveIntensity: 0.12 });
    const fur = new THREE.MeshStandardMaterial({ color: 0x5c4a38, roughness: 0.9, bumpMap: relief, bumpScale: 0.3 });
    for (let i = 0; i < 4; i += 1) {
      const group = new THREE.Group();
      const right = new THREE.Mesh(wingShape, paper);
      const left = new THREE.Mesh(mirrored, paper);
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.028, 0.26, 4, 8).rotateX(Math.PI / 2), fur);
      group.add(right, left, body);
      group.scale.setScalar(0.95);
      group.visible = false;
      for (const m of [right, left, body]) m.castShadow = true;
      scene.add(group);
      this.moths.push({ flower: null, group, left, right, at: new THREE.Vector3(-20 + i * 13, 17, 10), goal: new THREE.Vector3(0, 12, 6), rest: 0, phase: i * 2.1, here: 0 });
    }
  }

  spark(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, size: number, color: THREE.Color, fall: number, alpha = 1): void {
    const i = this.next;
    this.next = (this.next + 1) % SPARKS;
    this.place.set([x, y, z], i * 3);
    this.speed.set([vx, vy, vz], i * 3);
    this.life[i] = life;
    this.span[i] = life;
    this.size[i] = size;
    this.fall[i] = fall;
    this.tint.set([color.r, color.g, color.b, alpha], i * 4);
  }

  burst(at: THREE.Vector3, amount: number, speed: number, life: number, size: number, color: THREE.Color, fall: number): void {
    for (let i = 0; i < amount; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const s = speed * (0.4 + Math.random() * 0.6);
      this.spark(at.x, at.y, at.z, Math.cos(a) * s, (0.3 + Math.random() * 0.8) * s, Math.sin(a) * s * 0.5 + 0.3 * s, life * (0.6 + Math.random() * 0.5), size * (0.6 + Math.random() * 0.7), color, fall);
    }
  }

  clear(): void { this.life.fill(0); }

  /** `flower` gives a moth an open flower to visit, or null when there is none. `visited` is told when one has settled on it. */
  update(dt: number, clock: number, rain: number, sunlit: number, light: THREE.Color, camera: THREE.PerspectiveCamera, viewHeight: number, bloomed: number, flower: () => Perch | null, visited: (at: Perch) => void): void {
    const scale = viewHeight / (2 * Math.tan((camera.fov * Math.PI) / 360));
    this.rain.uAt.value.copy(camera.position);
    this.rain.uTime.value = clock % 1000;
    this.rain.uRain.value = rain;
    this.rain.uTint.value.setRGB(0.72, 0.8, 0.86);
    this.rainLines.visible = rain > 0.01;
    this.motes.uAt.value.copy(camera.position);
    this.motes.uTime.value = clock % 1000;
    this.motes.uScale.value = scale;
    this.motes.uAmount.value = sunlit * 0.75;
    this.motes.uTint.value.copy(light).multiplyScalar(1.5);
    this.sparks.uScale.value = scale;

    for (let i = 0; i < SPARKS; i += 1) {
      if (this.life[i] <= 0) { this.shown[i] = 0; continue; }
      this.life[i] -= dt;
      this.speed[i * 3 + 1] -= this.fall[i] * dt;
      for (let k = 0; k < 3; k += 1) this.place[i * 3 + k] += this.speed[i * 3 + k] * dt;
      const t = Math.max(0, this.life[i] / this.span[i]);
      this.shown[i] = this.size[i] * (0.4 + t * 0.6) * Math.min(1, t * 4);
    }
    this.placeAttribute.needsUpdate = true;
    this.sizeAttribute.needsUpdate = true;
    this.tintAttribute.needsUpdate = true;

    this.moths.forEach((m, i) => {
      const wanted = bloomed > 4 + i * 16 && rain < 0.15 ? 1 : 0;
      m.here += (wanted - m.here) * ease(0.5, dt);
      m.group.visible = m.here > 0.03;
      if (!m.group.visible) return;
      m.rest -= dt;
      const near = m.at.distanceTo(m.goal) < 0.25;
      if (m.rest <= 0 && (near || Math.random() < dt * 0.05)) {
        if (near && m.flower && m.here > 0.6) visited(m.flower);
        const f = flower();
        m.flower = f;
        if (f) m.goal.set(f.x, f.y + 0.3, f.z + 0.12);
        m.rest = near ? 2.5 + Math.random() * 3 : 0;
      }
      const sitting = near && m.rest > 0;
      if (!sitting) {
        const d = m.at.distanceTo(m.goal);
        const flutter = Math.min(1, d);
        const step = Math.min(1, (dt * 2.3) / Math.max(0.3, d));
        const dx = m.goal.x - m.at.x;
        const dz = m.goal.z - m.at.z;
        m.at.x += dx * step + (noise(clock * 1.6, m.phase) - 0.5) * dt * 3.4 * flutter;
        m.at.y += (m.goal.y - m.at.y) * step + (Math.sin(clock * 5 + m.phase) * 0.5 + 0.12) * dt * 2.4 * flutter;
        m.at.z += dz * step + ((noise(m.phase, clock * 1.6) - 0.5) * 2 + 0.55 * flutter) * dt * 1.6;
        m.group.rotation.y += Math.sin(Math.atan2(-dx, -dz) - m.group.rotation.y) * ease(4, dt);
      }
      m.group.position.copy(m.at);
      const beat = sitting ? 0.75 + Math.sin(clock * 1.6 + m.phase) * 0.5 : Math.sin(clock * 21 + m.phase) * 0.95 + 0.25;
      m.right.rotation.z = beat;
      m.left.rotation.z = -beat;
      m.group.scale.setScalar(mix(0.01, 0.95, m.here));
    });
  }
}
