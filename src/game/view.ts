// The camera and the drawing. In play the camera keeps a little way off the
// moss and turns about it; the wall never comes between them. It can also be
// drawn right back to take in the garden, which is how the title and the end
// of the day are seen.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { HudLayout, Kit } from '../platform/kit/types';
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
  /** How far up the picture is moved, in pixels of the view. */
  private lift = 0;
  private width = 1;
  private height = 1;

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
    // Never inside the stone, never under the grass, and never round the back of the gatepost at the left end.
    c.x = Math.max(c.x, mix(-23.4, -60, back));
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

  /**
   * On an upright phone the buttons take the lower part of the view, so the moss is held in the middle of what is
   * left above them, not in the middle of the whole. `layout` is null on the title and the end of the day.
   */
  frameIn(dt: number, layout: HudLayout | null): void {
    const to = layout && layout.shape === 'upright' ? layout.height / 2 - (layout.free.top + layout.free.bottom) / 2 : 0;
    this.lift = dt === 0 ? to : this.lift + (to - this.lift) * ease(3, dt);
    if (layout) { this.width = layout.width; this.height = layout.height; }
    if (Math.abs(this.lift) < 0.5) { if (this.camera.view?.enabled) this.camera.clearViewOffset(); return; }
    this.camera.setViewOffset(this.width, this.height, 0, this.lift, this.width, this.height);
  }

  /** How far to frame the scene aside for a menu panel. */
  makeRoom(dt: number, wanted: boolean): void {
    const to = wanted ? 1 : 0;
    this.aside = dt === 0 ? to : this.aside + (to - this.aside) * ease(2, dt);
  }
}

/** The last touch on the picture: how the hour colours it, and how far the corners fall away. The foot and head of the picture are a little darker, where the read-outs stand. */
export interface Grade { tint: THREE.Color; corners: number }

const GRADE_VERTEX = `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const GRADE_FRAGMENT = `
uniform sampler2D tDiffuse;
uniform vec3 uTint;
uniform float uCorners;
varying vec2 vUv;
void main() {
  vec4 c = texture2D(tDiffuse, vUv);
  float light = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
  c.rgb = mix(vec3(light), c.rgb, 1.07) * uTint;
  vec2 q = vUv - vec2(0.5, 0.53);
  float away = dot(q, q) * 2.0;
  c.rgb *= 1.0 - uCorners * smoothstep(0.18, 1.05, away) - 0.46 * smoothstep(0.24, 0.02, vUv.y) - 0.16 * smoothstep(0.86, 1.0, vUv.y);
  gl_FragColor = vec4(max(c.rgb, 0.0), c.a);
}`;

/** Frames longer than this, in milliseconds, for this many seconds together, and a little is taken off the drawing. */
const SLOW = 36;
const PATIENCE = 4;

/**
 * Draws through bloom and a light grade, or straight to the screen on the low setting. It also keeps an eye on
 * the time a frame takes. If that stays long, it refreshes the shadows less often and smooths edges less, and then
 * no longer smooths them. The glow stays, and what is in the world never changes.
 */
export class Picture {
  readonly grade: Grade = { tint: new THREE.Color(1, 1, 1), corners: 0.4 };
  private uniforms = { tDiffuse: { value: new THREE.Texture() }, uTint: { value: new THREE.Color(1, 1, 1) }, uCorners: { value: 0.4 } };
  private composer: EffectComposer | null = null;
  private target: THREE.WebGLRenderTarget | null = null;
  private size = new THREE.Vector2();
  private drawnAt = '';
  private quality = '';
  private step = 0;
  private last = 0;
  private usual = 24;
  private slowFor = 0;
  private frames = 0;

  constructor(private kit: Kit, private scene: THREE.Scene, private camera: THREE.PerspectiveCamera, private sun: THREE.DirectionalLight) {
    // The sun hardly moves between two frames, so its shadows are drawn on every second one.
    sun.shadow.autoUpdate = false;
    sun.shadow.needsUpdate = true;
  }

  private watch(): void {
    if (this.kit.quality !== this.quality) { this.quality = this.kit.quality; this.step = 0; this.slowFor = 0; this.usual = 24; this.drop(); }
    const now = performance.now();
    const took = now - this.last;
    this.last = now;
    if (took <= 0 || took > 400) return; // the first frame, or back from another tab
    this.usual += (took - this.usual) * 0.05;
    this.slowFor = this.usual > SLOW ? this.slowFor + took / 1000 : Math.max(0, this.slowFor - took / 500);
    if (this.slowFor < PATIENCE || this.step >= 2) return;
    this.step += 1;
    this.slowFor = 0;
    this.usual = 28;
    this.drop();
  }

  private drop(): void {
    this.composer?.dispose();
    this.target?.dispose();
    this.composer = null;
    this.target = null;
    this.drawnAt = '';
  }

  private build(renderer: THREE.WebGLRenderer): EffectComposer {
    const samples = this.step > 1 ? 0 : this.step === 1 || this.kit.quality === 'medium' ? 2 : 4;
    this.target = new THREE.WebGLRenderTarget(this.size.x, this.size.y, { type: THREE.HalfFloatType, samples });
    const composer = new EffectComposer(renderer, this.target);
    composer.addPass(new RenderPass(this.scene, this.camera));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(this.size.x / 2, this.size.y / 2), 0.28, 0.62, 0.95));
    composer.addPass(new ShaderPass(new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: GRADE_VERTEX, fragmentShader: GRADE_FRAGMENT, depthTest: false, depthWrite: false })));
    composer.addPass(new OutputPass());
    return composer;
  }

  draw(renderer: THREE.WebGLRenderer): void {
    this.watch();
    this.frames += 1;
    if (this.frames % (this.step > 0 ? 4 : 2) === 0) this.sun.shadow.needsUpdate = true;
    if (this.kit.quality === 'low') { renderer.render(this.scene, this.camera); return; }
    renderer.getDrawingBufferSize(this.size);
    this.composer ??= this.build(renderer);
    this.uniforms.uTint.value.copy(this.grade.tint);
    this.uniforms.uCorners.value = this.grade.corners;
    const key = `${this.size.x}x${this.size.y}`;
    if (key !== this.drawnAt) { this.drawnAt = key; this.composer.setPixelRatio(1); this.composer.setSize(this.size.x, this.size.y); }
    this.composer.render();
  }
}
