// The drips: seven places where water comes out of the wall (one falls from the
// apple bough onto the coping). Each lets go a drop every few seconds, which
// runs down the stone and rings a note. Reached by the moss, a drip keeps it
// wet and gives its flowers a colour.
import * as THREE from 'three';
import { TWIG } from './garden';
import { ease } from './math';
import type { Moss } from './moss';
import { FACE, ROUND, frameAt, makeFrame, softSurface, stand } from './wallshape';

export interface Drip {
  /** Where the water lands, which is where the moss wants to be. */
  u: number;
  v: number;
  at: THREE.Vector3;
  color: THREE.Color;
  /** The colour in a word, for the line that says it was reached. */
  shade: string;
  note: number;
  reached: boolean;
}

export interface DripEvents {
  /** A drop has landed. */
  land(drip: Drip): void;
}

const PLACES: Array<{ u: number; from: number; to: number; color: number; shade: string }> = [
  { u: -4.4, from: 9.4, to: 6.2, color: 0xffffff, shade: 'white' },
  { u: 5.6, from: 11.6, to: 8.8, color: 0xffb3cf, shade: 'pink' },
  { u: -13.4, from: 7.6, to: 4.2, color: 0xffe07a, shade: 'yellow' },
  { u: 3, from: 16.7, to: 16.7, color: 0xb9ccff, shade: 'pale blue' },
  { u: 14.4, from: 7.8, to: 4.6, color: 0xff9d7d, shade: 'coral' },
  { u: -20.6, from: 12.4, to: 9.9, color: 0xc9a2f2, shade: 'violet' },
  { u: 21.8, from: 9.9, to: 7.4, color: 0xf07fa8, shade: 'rose' },
];

export const DRIPS = PLACES.length;

interface Working { drip: Drip; from: number; drop: THREE.Mesh; ring: THREE.Mesh; ringMaterial: THREE.MeshBasicMaterial; glint: THREE.Sprite; glintMaterial: THREE.SpriteMaterial; clock: number; every: number; sinceLanding: number; swell: number }

const SWELL = 1.5;

export class Drips {
  readonly list: Drip[] = [];
  private parts: Working[] = [];
  private frame = makeFrame();
  private turn = new THREE.Quaternion();

  constructor(scene: THREE.Scene, private moss: Moss, glow: THREE.Texture, relief: THREE.Texture) {
    const water = new THREE.MeshStandardMaterial({ color: 0xbfe0ea, roughness: 0.04, metalness: 0.35, transparent: true, opacity: 0.82, envMapIntensity: 2.6, emissive: 0x7fb4c4, emissiveIntensity: 0.25, bumpMap: relief, bumpScale: 0.05 });
    const dropShape = new THREE.SphereGeometry(0.12, 16, 12);
    const at = dropShape.attributes.position;
    for (let i = 0; i < at.count; i += 1) {
      const y = at.getY(i) / 0.12;
      const pinch = y > 0 ? 1 - y * y * 0.75 : 1;
      at.setXYZ(i, at.getX(i) * pinch, at.getY(i) * (y > 0 ? 1.7 : 1), at.getZ(i) * pinch);
    }
    dropShape.computeVertexNormals();
    const ringShape = new THREE.RingGeometry(0.93, 1, 48).rotateX(-Math.PI / 2);
    PLACES.forEach((place, i) => {
      const drip: Drip = { u: place.u, v: place.to, at: new THREE.Vector3(), color: new THREE.Color(place.color), shade: place.shade, note: i, reached: false };
      frameAt(place.u, place.to, this.frame, true);
      drip.at.copy(this.frame.position);
      stand(this.frame, 0, this.turn);
      const lay = (mesh: THREE.Object3D, lift: number): void => { mesh.position.copy(this.frame.position).addScaledVector(this.frame.normal, lift); mesh.quaternion.copy(this.turn); scene.add(mesh); };
      const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xdff3f5, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
      const ring = new THREE.Mesh(ringShape, ringMaterial);
      lay(ring, 0.24);
      const glintMaterial = new THREE.SpriteMaterial({ map: glow, color: 0xcfeef5, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
      const glint = new THREE.Sprite(glintMaterial);
      glint.position.copy(this.frame.position).addScaledVector(this.frame.normal, 0.5);
      scene.add(glint);
      const drop = new THREE.Mesh(dropShape, water);
      scene.add(drop);
      this.list.push(drip);
      this.parts.push({ drip, from: place.from, drop, ring, ringMaterial, glint, glintMaterial, clock: i * 0.9, every: 3 + (i % 3) * 0.55, sinceLanding: 9, swell: 0 });
    });
  }

  clear(): void {
    for (const drip of this.list) drip.reached = false;
    for (const part of this.parts) this.wetRun(part, 1);
  }

  private wetRun(part: Working, amount: number): void {
    const { drip, from } = part;
    for (let v = from; v > Math.max(0.2, drip.v - 3.4); v -= 0.3) this.moss.moisten(drip.u + Math.sin(v * 1.7) * 0.18, v, v > drip.v ? 0.7 : 1.05 - (drip.v - v) * 0.13, amount);
  }

  nearest(u: number, v: number, wanted: (drip: Drip) => boolean): Drip | null {
    let best: Drip | null = null;
    let distance = Infinity;
    for (const drip of this.list) {
      const d = Math.hypot(drip.u - u, drip.v - v);
      if (wanted(drip) && d < distance) { distance = d; best = drip; }
    }
    return best;
  }

  update(dt: number, clock: number, rain: number, events: DripEvents): void {
    for (const part of this.parts) {
      const { drip, drop } = part;
      part.clock += dt * (1 + rain * 0.8);
      const t = part.clock;
      const falling = t - SWELL;
      if (falling < 0) {
        // Gathering at the crack.
        const s = Math.max(0.01, t / SWELL);
        drop.scale.setScalar(s * s * (1 + Math.sin(clock * 9) * 0.04));
        this.placeDrop(part, 0);
      } else {
        const fall = Math.min(1, (falling * falling) / (part.from === drip.v ? 0.55 : 0.62));
        this.placeDrop(part, fall);
        drop.scale.set(0.9, 1.15, 0.9);
        if (fall >= 1) {
          part.clock = 0;
          part.clock -= Math.max(0, part.every - SWELL - 0.8);
          part.sinceLanding = 0;
          this.wetRun(part, 1);
          events.land(drip);
        }
      }
      drop.visible = part.clock > 0;
      part.sinceLanding += dt;
      const ripple = part.sinceLanding / 0.9;
      part.ring.visible = ripple < 1;
      if (ripple < 1) { part.ring.scale.setScalar(0.1 + ripple * 0.5); part.ringMaterial.opacity = (1 - ripple) * 0.4; }
      // Until the moss gets there it winks, so it can be seen from along the wall.
      const wink = drip.reached ? 0.12 : 0.3 + 0.5 * Math.exp(-part.sinceLanding * 2.4) + Math.sin(clock * 1.7 + drip.note) * 0.08;
      part.glintMaterial.opacity += (wink - part.glintMaterial.opacity) * ease(8, dt);
      part.glint.scale.setScalar(drip.reached ? 0.8 : 1.4);
    }
  }

  private placeDrop(part: Working, fall: number): void {
    const { drip, drop, from } = part;
    if (from === drip.v) {
      // From the bough, through the air.
      drop.position.set(TWIG.x, TWIG.y - 0.2 + (drip.at.y + 0.2 - TWIG.y) * fall, TWIG.z + (drip.at.z - TWIG.z) * fall);
      return;
    }
    const v = from + (drip.v - from) * fall;
    softSurface(drip.u + Math.sin(v * 1.7) * 0.18, v, drop.position, 0.16);
  }
}

/** The height of the flat of the coping, before it sags. */
export const COPING = FACE + ROUND;
