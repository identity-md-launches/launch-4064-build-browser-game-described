// The camera and the drawing. In play the camera keeps a little way off the
// moss and turns about it; the wall never comes between them. It can also be
// drawn right back to take in the garden, which is how the title and the end
// of the day are seen.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Kit } from '../platform/kit/types';
import { groundHeight } from './garden';
import { clamp, ease, mix, smooth } from './math';
import { FACE, topness, type Frame } from './wallshape';
import { copingHeight } from './wall';

const UP = new THREE.Vector3(0, 1, 0);

export class View {
  readonly camera = new THREE.PerspectiveCamera(50, 16 / 9, 0.15, 1100);
  yaw = 0;
  pitch = 0;
  /** 0 close by, 1 drawn right back. */
  back = 0;
  private focus = new THREE.Vector3(0, 4, 4);
  private wanted = new THREE.Vector3();
  private look = new THREE.Vector3();
  private aside = 0;

  /** Puts the camera behind a new run, without a glide from wherever it was. */
  begin(frame: Frame, v: number): void {
    this.yaw = -0.36;
    this.pitch = 0.17;
    this.place(0, frame, v, true);
  }

  turn(x: number, y: number, v: number): void {
    const limit = mix(1.12, 3.1, topness(v));
    this.yaw = clamp(this.yaw - x, -Math.max(limit, Math.min(Math.abs(this.yaw), 3.1)), Math.max(limit, Math.min(Math.abs(this.yaw), 3.1)));
    this.pitch = clamp(this.pitch - y, -0.62, 1.05);
  }

  /** Where "up" and "right" on the screen lead along the wall, as steps in (u, v). */
  steer(moveX: number, moveY: number, frame: Frame, v: number, out: THREE.Vector2): THREE.Vector2 {
    const t = topness(v);
    const rx = Math.cos(this.yaw);
    const rz = -Math.sin(this.yaw);
    let au = rx * frame.along.x + rz * frame.along.z;
    let av = rx * frame.up.x + rz * frame.up.z;
    const al = Math.hypot(au, av) || 1;
    au /= al; av /= al;
    // Up the screen is up the face, and on the coping it is away from the camera.
    const fx = -Math.sin(this.yaw) * t;
    const fz = -Math.cos(this.yaw) * t;
    const fy = 1 - t;
    let bu = fx * frame.along.x + fy * frame.along.y + fz * frame.along.z;
    let bv = fx * frame.up.x + fy * frame.up.y + fz * frame.up.z;
    const bl = Math.hypot(bu, bv) || 1;
    bu /= bl; bv /= bl;
    out.set(au * moveX + bu * moveY, av * moveX + bv * moveY);
    if (out.length() > 1) out.normalize();
    return out;
  }

  place(dt: number, frame: Frame, v: number, snap: boolean): void {
    const t = topness(v);
    const limit = mix(1.12, 3.1, t);
    this.yaw += (clamp(this.yaw, -limit, limit) - this.yaw) * (snap ? 1 : ease(3, dt));
    const tall = this.camera.aspect < 1;
    const near = tall ? 11 : 9;
    const far = tall ? 34 : 25;
    const back = smooth(0, 1, this.back);
    const distance = mix(near, far, back);
    this.wanted.copy(frame.position).addScaledVector(frame.normal, 0.7).addScaledVector(UP, 0.35);
    this.look.set(frame.position.x * 0.75, 9, 1.5);
    this.wanted.lerp(this.look, back);
    if (snap) this.focus.copy(this.wanted); else this.focus.lerp(this.wanted, ease(6, dt));
    const rise = clamp(this.pitch + t * 0.36, mix(-0.55, 0.13, t), 1.15);
    const c = this.camera.position;
    c.set(
      this.focus.x + Math.sin(this.yaw) * Math.cos(rise) * distance,
      this.focus.y + Math.sin(rise) * distance,
      this.focus.z + Math.cos(this.yaw) * Math.cos(rise) * distance,
    );
    // Never inside the stone, never under the grass.
    if (c.y < copingHeight(clamp(c.x, -26, 26)) + 1.1 && this.focus.z > 0) c.z = Math.max(c.z, 3.4 + (FACE - Math.min(c.y, FACE)) * 0.06 + 1.4);
    c.y = Math.max(c.y, Math.max(0, groundHeight(c.x, c.z)) + mix(0.9, 3, back));
    this.look.copy(this.focus);
    this.look.y += mix(0.45, 0.8, back) + this.aside * back * (tall ? 0 : 3.2);
    if (this.aside > 0.001) {
      // On a wide screen the menus sit on the left, so the moss is framed to the right of them. Upright, it is framed above.
      if (tall) this.look.y -= distance * 0.33 * this.aside;
      else {
        this.look.x -= Math.cos(this.yaw) * distance * 0.26 * this.aside;
        this.look.z += Math.sin(this.yaw) * distance * 0.26 * this.aside;
      }
    }
    this.camera.lookAt(this.look);
  }

  /** How far to frame the scene aside for a menu panel. */
  makeRoom(dt: number, wanted: boolean): void {
    const to = wanted ? 1 : 0;
    this.aside = dt === 0 ? to : this.aside + (to - this.aside) * ease(2, dt);
  }
}

/** Draws through a light bloom, or straight to the screen on the low setting. */
export function makeRenderer(kit: Kit, scene: THREE.Scene, camera: THREE.PerspectiveCamera): (renderer: THREE.WebGLRenderer) => void {
  let composer: EffectComposer | null = null;
  const size = new THREE.Vector2();
  let drawnAt = '';
  return (renderer) => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(size);
    if (!composer) {
      composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 2 }));
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.26, 0.6, 0.95));
      composer.addPass(new OutputPass());
    }
    const key = `${size.x}x${size.y}`;
    if (key !== drawnAt) { drawnAt = key; composer.setPixelRatio(1); composer.setSize(size.x, size.y); }
    composer.render();
  };
}
