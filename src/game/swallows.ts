// Swallows, high up and far off. They hunt over the pond from mid-morning until
// the light goes, and stay away in the rain.
import * as THREE from 'three';
import type { Surface } from './textures';
import { ease } from './math';

const COUNT = 9;

export class Swallows {
  private mesh: THREE.InstancedMesh;
  private uniforms = { uTime: { value: 0 } };
  private here = 0;
  private dummy = new THREE.Object3D();
  private ahead = new THREE.Vector3();

  constructor(scene: THREE.Scene, pile: Surface) {
    // Half of it, then the other: a body, a long swept wing, a forked tail.
    const at = [0.5, 0, 0, 0.1, 0.02, 0.09, -0.45, 0, 0.03, 0.22, 0.02, 0.07, -0.02, 0.02, 0.07, -0.1, 0.08, 0.62, 0.02, 0.06, 0.6, -0.55, 0.02, 1.25, -0.4, 0, 0, -0.95, 0, 0.2, -0.5, 0, 0.08];
    const tri = [0, 2, 1, 3, 4, 5, 3, 5, 6, 6, 5, 7, 8, 10, 9];
    const position: number[] = [];
    const index: number[] = [];
    for (const s of [1, -1]) {
      const base = position.length / 3;
      for (let i = 0; i < at.length; i += 3) position.push(at[i], at[i + 1], at[i + 2] * s);
      for (const t of tri) index.push(base + t);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((position.length / 3) * 2), 2));
    g.setIndex(index);
    g.computeVertexNormals();
    const material = new THREE.MeshStandardMaterial({ color: 0x232a3c, roughness: 0.6, side: THREE.DoubleSide, bumpMap: pile.relief, bumpScale: 0.1 });
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = this.uniforms.uTime;
      shader.vertexShader = `uniform float uTime;\n${shader.vertexShader}`.replace('#include <begin_vertex>', `#include <begin_vertex>
  float phase = float(gl_InstanceID) * 1.9;
  float beat = sin(uTime * 15.0 + phase) * smoothstep(-0.2, 0.5, sin(uTime * 0.9 + phase));
  transformed.y += abs(position.z) * (0.18 + beat * 0.6);`);
    };
    material.customProgramCacheKey = () => 'swallow';
    this.mesh = new THREE.InstancedMesh(g, material, COUNT);
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);
  }

  private path(t: number, i: number, out: THREE.Vector3): THREE.Vector3 {
    const a = t * (0.2 + (i % 4) * 0.018) + i * 0.75;
    return out.set(-6 + Math.sin(a) * (30 + (i % 3) * 7), 27 + Math.sin(a * 2.3 + i) * 7 + (i % 5), -42 + Math.sin(a * 2 + i * 0.4) * 17);
  }

  update(dt: number, clock: number, wanted: boolean): void {
    this.here += ((wanted ? 1 : 0) - this.here) * ease(0.35, dt);
    this.mesh.visible = this.here > 0.02;
    if (!this.mesh.visible) return;
    this.uniforms.uTime.value = clock;
    for (let i = 0; i < COUNT; i += 1) {
      this.path(clock, i, this.dummy.position);
      this.dummy.position.y += (1 - this.here) * 45;
      this.path(clock + 0.1, i, this.ahead);
      this.ahead.y += (1 - this.here) * 45;
      const dx = this.ahead.x - this.dummy.position.x;
      const dz = this.ahead.z - this.dummy.position.z;
      this.dummy.rotation.set(Math.sin(clock * 0.8 + i) * 0.6, Math.atan2(-dz, dx), Math.atan2(this.ahead.y - this.dummy.position.y, Math.hypot(dx, dz)), 'YZX');
      this.dummy.scale.setScalar(1.25);
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
