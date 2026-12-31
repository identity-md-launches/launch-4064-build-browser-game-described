// Six small lost things, each lying in the wall where somebody left it. The
// moss finds one by growing up to it.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ease } from './math';
import { under, type Shade } from './shade';
import type { Surface } from './textures';
import { frameAt, makeFrame, stand } from './wallshape';

export interface Find { u: number; v: number; line: string; found: boolean; at: THREE.Vector3 }

interface Kept { find: Find; group: THREE.Group; glint: THREE.SpriteMaterial; home: THREE.Vector3; normal: THREE.Vector3; rise: number }

export class Finds {
  readonly list: Find[] = [];
  private kept: Kept[] = [];

  constructor(scene: THREE.Scene, stone: Surface, glow: THREE.Texture, shade: Shade) {
    const relief = stone.relief;
    const metal = (color: number, roughness: number): THREE.MeshStandardMaterial => new THREE.MeshStandardMaterial({ color, metalness: 0.85, roughness, bumpMap: relief, bumpScale: 0.5, envMapIntensity: 1.8 });
    const matte = (color: number, roughness: number): THREE.MeshStandardMaterial => new THREE.MeshStandardMaterial({ color, roughness, map: stone.map, bumpMap: relief, bumpScale: 0.5, envMapIntensity: 1.2 });
    const brass = metal(0xd2a24c, 0.34);
    const silver = metal(0xc9ccd0, 0.3);

    const marble = [
      new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 24), new THREE.MeshStandardMaterial({ color: 0x2f78b8, roughness: 0.05, metalness: 0.15, bumpMap: relief, bumpScale: 0.02, envMapIntensity: 2.2, emissive: 0x0d3a66, emissiveIntensity: 0.5 })),
      new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.055, 10, 40, 4).rotateX(0.6), new THREE.MeshStandardMaterial({ color: 0xf2f4ea, roughness: 0.12, bumpMap: relief, bumpScale: 0.02 })),
    ];
    const key = [new THREE.Mesh(mergeGeometries([
      new THREE.TorusGeometry(0.26, 0.06, 10, 28).translate(-0.62, 0, 0), new THREE.CylinderGeometry(0.055, 0.055, 1.05, 12).rotateZ(Math.PI / 2).translate(0.14, 0, 0),
      new THREE.BoxGeometry(0.11, 0.24, 0.06).translate(0.6, -0.14, 0), new THREE.BoxGeometry(0.1, 0.18, 0.06).translate(0.42, -0.11, 0), new THREE.TorusGeometry(0.075, 0.03, 8, 16).rotateY(Math.PI / 2).translate(-0.3, 0, 0),
    ]).rotateX(-Math.PI / 2), brass)];
    const disc = new THREE.Shape();
    disc.absarc(0, 0, 0.42, 0, Math.PI * 2);
    for (const [x, y] of [[0.11, 0.11], [-0.11, 0.11], [0.11, -0.11], [-0.11, -0.11]]) { const hole = new THREE.Path(); hole.absarc(x, y, 0.055, 0, Math.PI * 2); disc.holes.push(hole); }
    const button = [
      new THREE.Mesh(new THREE.ExtrudeGeometry(disc, { depth: 0.05, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 32 }).rotateX(-Math.PI / 2), matte(0xc9423a, 0.35)),
      new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.05, 10, 40).rotateX(-Math.PI / 2).translate(0, 0.08, 0), matte(0xd9564a, 0.35)),
    ];
    const acorn = [
      new THREE.Mesh(new THREE.SphereGeometry(0.27, 20, 16).scale(1, 1.35, 1), matte(0xb9803c, 0.36)),
      new THREE.Mesh(new THREE.SphereGeometry(0.32, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.46).scale(1, 0.8, 1).translate(0, 0.1, 0), matte(0x6d5334, 0.95)),
      new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.045, 0.2, 8).translate(0, 0.43, 0), matte(0x6d5334, 0.95)),
    ];
    for (const m of acorn) m.rotation.z = 1.15;
    const thimble = [new THREE.Mesh(new THREE.LatheGeometry([[0, 0.62], [0.17, 0.6], [0.24, 0.5], [0.29, 0.2], [0.32, 0.02], [0.36, 0], [0.34, -0.05], [0.29, -0.02], [0.24, 0.3]].map(([x, y]) => new THREE.Vector2(x, y)), 28), silver)];
    const bell = [
      new THREE.Mesh(new THREE.LatheGeometry([[0, 0.5], [0.12, 0.48], [0.2, 0.36], [0.24, 0.14], [0.36, 0], [0.34, -0.03], [0.2, 0.1]].map(([x, y]) => new THREE.Vector2(x, y)), 28), brass),
      new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.03, 8, 18).translate(0, 0.56, 0), brass),
      new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 10).translate(0, -0.04, 0), silver),
    ];

    const lay = (u: number, v: number, turn: number, lift: number, parts: THREE.Mesh[], line: string): void => {
      const frame = frameAt(u, v, makeFrame(), true, lift);
      const group = new THREE.Group();
      for (const part of parts) { part.castShadow = true; part.receiveShadow = true; group.add(part); }
      group.position.copy(frame.position);
      stand(frame, turn, group.quaternion);
      const glint = new THREE.SpriteMaterial({ map: glow, color: 0xffe2a0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
      const sprite = new THREE.Sprite(glint);
      sprite.position.set(0, 0.55, 0);
      sprite.scale.setScalar(1.3);
      group.add(sprite);
      scene.add(group);
      under(shade.patch(), frameAt(u, v, makeFrame(), true, 0.02), group.quaternion, 0.8, 0.7);
      const find: Find = { u, v, line, found: false, at: frame.position.clone() };
      this.list.push(find);
      this.kept.push({ find, group, glint, home: frame.position.clone(), normal: frame.normal.clone(), rise: 0 });
    };
    lay(-8.6, 9.6, 0.4, 0.2, marble, 'A blue glass marble, lost one summer and never missed.');
    lay(10.2, 3.1, -0.5, 0.05, key, 'A small brass key. Nothing left for it to open.');
    lay(-17.2, 5.6, 0.2, 0.24, button, 'A red coat button, still bright.');
    lay(8.8, 17.4, 1.1, 0.2, acorn, 'An acorn, put here by somebody who forgot.');
    lay(18.8, 6.3, 0.3, 0, thimble, 'A silver thimble. The rain has filled it.');
    lay(-14.6, 16.4, 0.8, 0.02, bell, 'A tiny bell from the collar of a cat.');
  }

  clear(): void { for (const k of this.kept) { k.find.found = false; k.rise = 0; } }

  get count(): number { return this.list.filter((f) => f.found).length; }

  update(dt: number, clock: number): void {
    this.kept.forEach((k, i) => {
      k.rise += ((k.find.found ? 1 : 0) - k.rise) * ease(1.6, dt);
      k.group.position.copy(k.home).addScaledVector(k.normal, k.rise * 0.32);
      const wink = Math.pow(Math.max(0, Math.sin(clock * 0.8 + i * 1.7)), 12);
      k.glint.opacity = k.find.found ? 0.12 : 0.1 + wink * 0.75;
    });
  }
}
