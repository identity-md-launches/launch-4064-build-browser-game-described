// Dew: beads of water left on the stone by the night. The first thing there is
// to do in the day. It dries when the sun is well up, and nothing is lost by it.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, noise, seeded, smooth } from './math';
import type { Surface } from './textures';
import { U_LIMIT, V_MAX, V_MIN, frameAt, makeFrame, stand } from './wallshape';

interface Bead { u: number; v: number; at: THREE.Vector3; turn: THREE.Quaternion; size: number; drunk: number }

export class Dew {
  private beads: Bead[] = [];
  private mesh: THREE.InstancedMesh;
  private matrix = new THREE.Matrix4();
  private size = new THREE.Vector3();
  private stale = true;
  private dry = 0;

  constructor(kit: Kit, scene: THREE.Scene, stone: Surface, around: { u: number; v: number }) {
    const rand = seeded(313);
    const most = kit.quality === 'low' ? 120 : 190;
    const material = new THREE.MeshStandardMaterial({ color: 0xd6ecf2, roughness: 0.03, metalness: 0.35, transparent: true, opacity: 0.78, envMapIntensity: 3, emissive: 0x9cc4d0, emissiveIntensity: 0.18, bumpMap: stone.relief, bumpScale: 0.02 });
    this.mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.13, 14, 10), material, most);
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);
    const frame = makeFrame();
    for (let tries = 0; tries < most * 12 && this.beads.length < most; tries += 1) {
      const near = this.beads.length < most * 0.3;
      const u = near ? around.u + (rand() + rand() - 1) * 8 : (rand() * 2 - 1) * U_LIMIT;
      const v = near ? around.v + (rand() + rand() - 1) * 4 : V_MIN + rand() * (V_MAX - V_MIN);
      if (Math.abs(u) > U_LIMIT || v < V_MIN || noise(u * 0.8 + 3, v * 0.8) < 0.42) continue;
      if (Math.hypot(u - around.u, v - around.v) < 1.5) continue;
      frameAt(u, v, frame, false, 0.04);
      this.beads.push({ u, v, at: frame.position.clone(), turn: stand(frame, 0, new THREE.Quaternion()), size: 0.45 + rand() * rand() * 1.05, drunk: 0 });
    }
    this.mesh.count = this.beads.length;
  }

  clear(): void { for (const b of this.beads) b.drunk = 0; this.stale = true; this.dry = 0; }

  /** What is left within reach goes into the moss. `each` is told where, and how big a bead it was. */
  drink(u: number, v: number, reach: number, each: (at: THREE.Vector3, size: number) => void): void {
    if (this.dry > 0.9) return;
    for (const b of this.beads) if (b.drunk === 0 && Math.hypot(b.u - u, b.v - v) < reach) { b.drunk = 0.001; each(b.at, b.size); }
  }

  /** The nearest bead still there, for a mark to point at. */
  nearest(u: number, v: number): THREE.Vector3 | null {
    let best: THREE.Vector3 | null = null;
    let near = 12;
    for (const b of this.beads) {
      const d = Math.hypot(b.u - u, b.v - v);
      if (b.drunk === 0 && b.size > 0.7 && d < near) { near = d; best = b.at; }
    }
    return best;
  }

  update(dt: number, day: number): void {
    const dry = smooth(0.15, 0.25, day);
    if (dry !== this.dry) { this.dry = dry; this.stale = true; }
    this.mesh.visible = dry < 1;
    if (!this.mesh.visible) return;
    this.beads.forEach((b, i) => {
      if (b.drunk > 0 && b.drunk < 1) { b.drunk = Math.min(1, b.drunk + dt * 4); this.stale = true; }
      if (!this.stale) return;
      const s = b.size * clamp(1 - b.drunk + Math.sin(b.drunk * Math.PI) * 0.5, 0.001, 2) * Math.max(0.001, 1 - dry);
      this.matrix.compose(b.at, b.turn, this.size.set(s, s * 0.72, s));
      this.mesh.setMatrixAt(i, this.matrix);
    });
    if (this.stale) { this.mesh.instanceMatrix.needsUpdate = true; this.stale = false; }
  }
}
