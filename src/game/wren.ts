// The wren. It comes to the wall three times in the day, looks about, sings, and
// leaves a seed where it stood. It is as long as the moss's first patch is wide.
import * as THREE from 'three';
import { clamp, ease, mix, noise, smooth } from './math';
import { under, type Shade } from './shade';
import type { Surface } from './textures';
import { U_LIMIT, frameAt, makeFrame, stand, topness } from './wallshape';

const FLIGHT = 2.4;
const STAYS = 15;
const SIZE = 1.3;

export type WrenEvent = 'landed' | 'sang' | 'left' | null;

export class Wren {
  readonly position = new THREE.Vector3();
  u = 0;
  v = 0;
  private group = new THREE.Group();
  private head = new THREE.Group();
  private tail: THREE.Mesh;
  private wings: THREE.Group[] = [];
  private state: 'away' | 'coming' | 'here' | 'going' = 'away';
  private clock = 0;
  private from = new THREE.Vector3();
  private to = new THREE.Vector3();
  private frame = makeFrame();
  private singIn = 0;
  private hop = 0;
  private hopIn = 0;
  private facing = -1;
  private look = 0;

  private shadow: THREE.Mesh;
  private lie = new THREE.Quaternion();

  constructor(scene: THREE.Scene, pile: Surface, shade: Shade) {
    this.shadow = shade.patch();
    const plumage = new THREE.MeshStandardMaterial({ vertexColors: true, map: pile.map, bumpMap: pile.relief, bumpScale: 0.7, roughness: 0.85 });
    const horn = new THREE.MeshStandardMaterial({ color: 0x7a5a3c, roughness: 0.5, bumpMap: pile.relief, bumpScale: 0.1 });
    const eye = new THREE.MeshStandardMaterial({ color: 0x120d0a, roughness: 0.08, bumpMap: pile.relief, bumpScale: 0.02, envMapIntensity: 2 });
    const back = new THREE.Color(0xd8965a);
    const breast = new THREE.Color(0xfff0d0);
    const bar = new THREE.Color(0x5c3820);
    /** Paints a part: pale below, brown above, and barred where asked. */
    const feather = (g: THREE.BufferGeometry, bars: number, pale: number): THREE.BufferGeometry => {
      const at = g.attributes.position;
      const color = new Float32Array(at.count * 3);
      const c = new THREE.Color();
      g.computeBoundingBox();
      const low = g.boundingBox ? g.boundingBox.min.y : 0;
      const high = g.boundingBox ? g.boundingBox.max.y : 1;
      for (let i = 0; i < at.count; i += 1) {
        const h = (at.getY(i) - low) / Math.max(0.001, high - low);
        c.copy(back).lerp(breast, pale * (1 - smooth(0.25, 0.6, h + (noise(at.getX(i) * 9, i) - 0.5) * 0.12)));
        if (bars > 0) c.lerp(bar, smooth(0.35, 0.8, Math.sin(at.getX(i) * bars)) * 0.7);
        c.toArray(color, i * 3);
      }
      g.setAttribute('color', new THREE.BufferAttribute(color, 3));
      g.computeVertexNormals();
      return g;
    };
    const body = new THREE.SphereGeometry(0.34, 26, 18);
    const at = body.attributes.position;
    for (let i = 0; i < at.count; i += 1) {
      const x = at.getX(i) / 0.34;
      const taper = 1 - smooth(0.1, 1, -x) * 0.55;
      at.setXYZ(i, at.getX(i) * 1.3, at.getY(i) * taper * (1 + smooth(0, 1, x) * 0.08) + smooth(0.2, -1, x) * 0.06, at.getZ(i) * taper * 0.95);
    }
    const add = (parent: THREE.Object3D, g: THREE.BufferGeometry, material: THREE.Material): THREE.Mesh => {
      const mesh = new THREE.Mesh(g, material);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    };
    add(this.group, feather(body, 0, 1), plumage);
    this.head.position.set(0.32, 0.24, 0);
    add(this.head, feather(new THREE.SphereGeometry(0.215, 22, 16).scale(1.08, 0.95, 0.95), 0, 0.8), plumage);
    add(this.head, new THREE.ConeGeometry(0.036, 0.28, 8).rotateZ(-Math.PI / 2 - 0.06).translate(0.32, -0.01, 0), horn);
    for (const s of [-1, 1]) {
      add(this.head, new THREE.SphereGeometry(0.034, 12, 10).translate(0.12, 0.045, s * 0.172), eye);
      // The pale stripe over the eye.
      const brow = new THREE.SphereGeometry(0.05, 10, 6).scale(1.9, 0.34, 0.5).translate(0.06, 0.105, s * 0.165);
      const pale = new Float32Array(brow.attributes.position.count * 3);
      for (let i = 0; i < pale.length / 3; i += 1) breast.toArray(pale, i * 3);
      brow.setAttribute('color', new THREE.BufferAttribute(pale, 3));
      add(this.head, brow, plumage);
      const leg = new THREE.CylinderGeometry(0.014, 0.014, 0.3, 6).translate(0.05, -0.42, s * 0.1);
      add(this.group, leg, horn);
      for (const toe of [-0.5, 0, 0.5]) add(this.group, new THREE.CylinderGeometry(0.01, 0.012, 0.15, 5).rotateZ(Math.PI / 2).translate(0.07, 0, 0).rotateY(toe).translate(0.05, -0.565, s * 0.1), horn);
      const wing = new THREE.Group();
      wing.position.set(0.12, 0.12, s * 0.27);
      const blade = new THREE.SphereGeometry(0.3, 22, 10).scale(1.2, 0.62, 0.17).translate(-0.24, -0.06, 0);
      add(wing, feather(blade, 44, 0), plumage);
      this.group.add(wing);
      this.wings.push(wing);
    }
    this.head.children.forEach((c) => { c.castShadow = true; });
    this.group.add(this.head);
    // The tail, cocked straight up as a wren's is.
    this.tail = add(this.group, feather(new THREE.BoxGeometry(0.36, 0.035, 0.17, 12, 1, 3).translate(-0.17, 0, 0), 52, 0), plumage);
    this.tail.position.set(-0.36, 0.1, 0);
    this.group.scale.setScalar(SIZE);
    this.group.visible = false;
    scene.add(this.group);
  }

  clear(): void { this.state = 'away'; this.group.visible = false; this.shadow.visible = false; }

  get about(): boolean { return this.state === 'here'; }

  /** Sets out for a place on the wall. */
  visit(u: number, v: number): void {
    if (this.state !== 'away') return;
    this.u = clamp(u, -U_LIMIT + 1, U_LIMIT - 1);
    this.v = clamp(v, 1.2, 17);
    this.perch();
    this.from.set(this.to.x + 16, this.to.y + 12, this.to.z + 13);
    this.state = 'coming';
    this.clock = 0;
    this.facing = -1;
    this.group.visible = true;
  }

  private perch(): void {
    const f = frameAt(this.u, this.v, this.frame, true, 0);
    const t = topness(this.v);
    // Its feet are 0.57 below it. On the face it stands out from the stone, on the toe-hold a joint gives.
    this.to.copy(f.position).addScaledVector(f.normal, mix(0.42, 0.57, t) * SIZE);
    this.to.y += mix(0.3, 0, t) * SIZE;
  }

  update(dt: number, clock: number): WrenEvent {
    if (this.state === 'away') return null;
    let happened: WrenEvent = null;
    this.clock += dt;
    let flap = 0;
    if (this.state === 'coming' || this.state === 'going') {
      const t = clamp(this.clock / FLIGHT, 0, 1);
      const k = this.state === 'coming' ? 1 - Math.pow(1 - t, 2.2) : t * t;
      this.position.lerpVectors(this.state === 'coming' ? this.from : this.to, this.state === 'coming' ? this.to : this.from, k);
      this.position.y += Math.sin(k * Math.PI) * 1.6 + Math.sin(clock * 9) * 0.12 * Math.sin(k * Math.PI);
      flap = this.state === 'coming' ? 1 - smooth(0.9, 1, t) : 1;
      if (t >= 1) {
        if (this.state === 'coming') { this.state = 'here'; this.clock = 0; this.singIn = 1.4; this.hopIn = 3; happened = 'landed'; }
        else { this.state = 'away'; this.group.visible = false; return null; }
      }
    } else {
      this.singIn -= dt;
      this.hopIn -= dt;
      if (this.singIn <= 0) { this.singIn = 4.6; this.look = 1; happened = 'sang'; }
      if (this.hopIn <= 0) { this.hopIn = 1.6 + Math.random() * 2.4; this.hop = 1; if (Math.random() < 0.5) this.facing = -this.facing; }
      this.position.copy(this.to);
      this.position.y += Math.sin(this.hop * Math.PI) * 0.22;
      if (this.clock > STAYS) { this.state = 'going'; this.clock = 0; this.facing = 1; this.from.set(this.to.x + 18, this.to.y + 10, this.to.z + 9); happened = 'left'; }
    }
    if (this.state === 'here') under(this.shadow, this.frame, stand(this.frame, 0, this.lie), 0.75, 0.6); else this.shadow.visible = false;
    this.hop = Math.max(0, this.hop - dt * 4);
    this.look = Math.max(0, this.look - dt * 0.55);
    this.group.position.copy(this.position);
    const turn = this.facing > 0 ? -0.5 : Math.PI + 0.5;
    this.group.rotation.y += (turn - this.group.rotation.y) * ease(9, dt);
    this.group.rotation.z = mix(0.2, 0.42, flap) + Math.sin(this.look * 26) * 0.03 * this.look;
    this.head.rotation.set(0, (noise(Math.floor(clock * 1.7), 2) - 0.5) * 1.3 * (1 - flap), this.look * 0.4 + (noise(Math.floor(clock * 1.3), 7) - 0.5) * 0.4);
    this.tail.rotation.z = mix(-1.15 - Math.sin(clock * 3) * 0.08 - this.look * 0.2, -0.1, flap);
    this.wings.forEach((w, i) => {
      const s = i === 0 ? -1 : 1;
      w.rotation.x = s * (flap * (0.9 + Math.sin(clock * 46) * 0.95) + 0.1 + this.look * 0.12 * Math.sin(clock * 38));
      w.scale.y = 1 + flap * 1.1;
      w.scale.x = 1 - flap * 0.2;
    });
    return happened;
  }
}
