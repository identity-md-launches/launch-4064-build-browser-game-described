// The growing tip: the part of the moss the player steers. A bright young
// cushion with a crown of spore stalks that lean the way it is going.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ease, noise, seeded } from './math';
import { cushionGeometry } from './moss';
import type { Surface } from './textures';
import { frameAt, makeFrame, stand, topness, type Frame } from './wallshape';

interface Stalk { pivot: THREE.Group; phase: number; reach: number }

export class Tip {
  readonly group = new THREE.Group();
  readonly frame: Frame = makeFrame();
  readonly light = new THREE.PointLight(0xe8ff9a, 0, 9, 2);
  private stalks: Stalk[] = [];
  private pads: THREE.Mesh[] = [];
  private leanX = 0;
  private leanZ = 0;
  private swell = 0;
  private turn = new THREE.Quaternion();
  private caps: THREE.MeshStandardMaterial;

  constructor(scene: THREE.Scene, pile: Surface) {
    const rand = seeded(55);
    const green = new THREE.MeshStandardMaterial({ map: pile.map, bumpMap: pile.relief, bumpScale: 3, color: 0xb9d84a, roughness: 0.8, emissive: 0x4a6412, emissiveIntensity: 0.35 });
    const dome = cushionGeometry();
    const pads: Array<[number, number, number]> = [[0, 0, 0.62], [0.55, 0.2, 0.4], [-0.48, 0.34, 0.42], [0.1, -0.56, 0.44], [-0.44, -0.36, 0.34], [0.5, -0.4, 0.3], [0.06, 0.62, 0.34]];
    for (const [x, z, s] of pads) {
      const pad = new THREE.Mesh(dome, green);
      pad.position.set(x, 0.02, z);
      pad.rotation.y = rand() * 6;
      pad.scale.set(s, s * 0.82, s);
      pad.castShadow = true;
      pad.receiveShadow = true;
      this.group.add(pad);
      this.pads.push(pad);
    }
    const stalkMaterial = new THREE.MeshStandardMaterial({ color: 0xc0603a, roughness: 0.5, bumpMap: pile.relief, bumpScale: 0.3 });
    this.caps = new THREE.MeshStandardMaterial({ color: 0xb9742f, roughness: 0.42, bumpMap: pile.relief, bumpScale: 0.3, emissive: 0xffb347, emissiveIntensity: 0.25 });
    const cap = mergeGeometries([new THREE.SphereGeometry(0.05, 10, 8).scale(1, 2.1, 1), new THREE.ConeGeometry(0.03, 0.12, 8).translate(0, 0.14, 0)]);
    for (let i = 0; i < 22; i += 1) {
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * 0.62;
      const tall = 0.75 + rand() * 0.7;
      const pivot = new THREE.Group();
      pivot.position.set(Math.cos(a) * r, 0.28, Math.sin(a) * r);
      const stem = new THREE.CylinderGeometry(0.012, 0.02, tall, 6, 5).translate(0, tall / 2, 0);
      const at = stem.attributes.position;
      for (let k = 0; k < at.count; k += 1) {
        const t = at.getY(k) / tall;
        at.setX(k, at.getX(k) + Math.cos(a) * t * t * 0.2);
        at.setZ(k, at.getZ(k) + Math.sin(a) * t * t * 0.2);
      }
      const line = new THREE.Mesh(stem, stalkMaterial);
      const head = new THREE.Mesh(cap, this.caps);
      head.position.set(Math.cos(a) * 0.2, tall, Math.sin(a) * 0.2);
      head.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5);
      line.castShadow = true;
      head.castShadow = true;
      pivot.add(line, head);
      this.group.add(pivot);
      this.stalks.push({ pivot, phase: rand() * 6, reach: 0.7 + rand() * 0.6 });
    }
    scene.add(this.group);
    scene.add(this.light);
  }

  /** A quick breath outward, when something good has happened. */
  puff(): void { this.swell = 1; }

  /** `du`, `dv`: how fast it is creeping along and up the wall. `glow`: 0 by day, 1 at night. */
  update(dt: number, clock: number, u: number, v: number, du: number, dv: number, water: number, glow: number): void {
    frameAt(u, v, this.frame, true, 0.02);
    this.group.position.copy(this.frame.position);
    stand(this.frame, 0, this.turn);
    this.group.quaternion.slerp(this.turn, ease(9, dt));
    this.leanX += (du - this.leanX) * ease(4, dt);
    this.leanZ += (-dv - this.leanZ) * ease(4, dt);
    this.swell = Math.max(0, this.swell - dt * 1.4);
    const pop = Math.sin(this.swell * Math.PI) * 0.28;
    this.pads.forEach((pad, i) => {
      const breath = 1 + Math.sin(clock * 1.5 + i * 1.1) * 0.035 + pop;
      pad.scale.y = pad.scale.x * 0.82 * breath * (0.82 + water * 0.24);
    });
    // On the face the stalks bend up toward the light.
    const rise = -0.8 * (1 - topness(v));
    for (const s of this.stalks) {
      const wind = noise(clock * 0.5 + s.phase, s.phase) - 0.5;
      s.pivot.rotation.z = -this.leanX * 0.34 * s.reach + wind * 0.25 + Math.sin(clock * 2.2 + s.phase) * 0.04;
      s.pivot.rotation.x = rise * (0.75 + s.reach * 0.25) + this.leanZ * 0.34 * s.reach + (noise(s.phase, clock * 0.5) - 0.5) * 0.25;
      s.pivot.scale.y = 1 + pop * 0.8;
    }
    this.caps.emissiveIntensity = 0.06 + glow * 0.8 + pop;
    this.light.position.copy(this.frame.position).addScaledVector(this.frame.normal, 2.2);
    this.light.intensity = 0.7 + glow * 9 + pop * 9;
  }
}
