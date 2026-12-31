// The wall itself: two sheets of displaced stone, the broken ends, and a
// material that turns green, wet or silvery wherever the cover map says so.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { fbm, mix, noise, seeded, smooth } from './math';
import { PULSE_GLSL, type PulseUniforms } from './pulse';
import type { Surface } from './textures';
import { FACE, HALF, ROUND, V_BACK, V_END, crown, relief, surface, type Relief } from './wallshape';

/** What the wall's shader is told every frame. */
export interface WallUniforms extends PulseUniforms {
  uCover: { value: THREE.Texture };
  uWet: { value: number };
  /** 1 on the low setting: the fine relief is left out. */
  uPlain: { value: number };
}

const STONES = [0xb3aea2, 0x98968f, 0xbdb29c, 0x868d90, 0xa49f92, 0xc6beac].map((c) => new THREE.Color(c));
const JOINT = new THREE.Color(0x4c483d);
const LICHEN = new THREE.Color(0xc9cdb0);
const RUST = new THREE.Color(0xc2a35c);

function sheet(v0: number, v1: number, step: number): THREE.BufferGeometry {
  const nu = Math.round((HALF * 2) / step);
  const nv = Math.round((v1 - v0) / step);
  const count = (nu + 1) * (nv + 1);
  const position = new Float32Array(count * 3);
  const color = new Float32Array(count * 3);
  const uv = new Float32Array(count * 2);
  const cell = new Float32Array(count * 2);
  const index: number[] = [];
  const p = new THREE.Vector3();
  const c = new THREE.Color();
  const r: Relief = { h: 0, tone: 0, joint: 0 };
  for (let j = 0; j <= nv; j += 1) {
    const v = mix(v0, v1, j / nv);
    for (let i = 0; i <= nu; i += 1) {
      const u = mix(-HALF, HALF, i / nu);
      const k = j * (nu + 1) + i;
      surface(u, v, p).toArray(position, k * 3);
      relief(u, v, r);
      c.copy(STONES[Math.floor(r.tone * STONES.length) % STONES.length]);
      c.multiplyScalar(0.8 + (r.tone * 13.7 % 1) * 0.36);
      const patch = noise(u * 0.55 + 20, v * 0.55 + 4);
      c.lerp(LICHEN, smooth(0.62, 0.72, patch + (noise(u * 3, v * 3) - 0.5) * 0.24) * 0.6);
      c.lerp(RUST, smooth(0.68, 0.78, fbm(u * 0.8 + 90, v * 0.8, 3)) * 0.5);
      c.lerp(JOINT, r.joint * 0.85);
      c.multiplyScalar(0.72 + 0.28 * smooth(0, 2.4, p.y)); // damp and dark near the ground
      c.toArray(color, k * 3);
      uv[k * 2] = u / 4.5;
      uv[k * 2 + 1] = v / 4.5;
      cell[k * 2] = (u + HALF) / (HALF * 2);
      cell[k * 2 + 1] = v / V_BACK;
      if (i < nu && j < nv) index.push(k, k + 1, k + nu + 1, k + 1, k + nu + 2, k + nu + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(position, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(color, 3));
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geometry.setAttribute('aCell', new THREE.BufferAttribute(cell, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

/** The flat of stone seen where the wall stops. */
function endFace(u: number): THREE.BufferGeometry {
  const position: number[] = [u, FACE * 0.5 * crown(u), 0];
  const uv: number[] = [0, 0.5];
  const index: number[] = [];
  const p = new THREE.Vector3();
  const steps = 60;
  for (let i = 0; i <= steps; i += 1) {
    surface(u, (V_END * i) / steps, p);
    position.push(p.x, p.y, p.z);
    uv.push(p.z / 5, p.y / 5);
    if (i < steps) { if (u > 0) index.push(0, i + 2, i + 1); else index.push(0, i + 1, i + 2); }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

/** A rough block: any geometry pushed about by noise. */
export function rough(geometry: THREE.BufferGeometry, amount: number, scale: number, seed: number): THREE.BufferGeometry {
  const at = geometry.attributes.position;
  for (let i = 0; i < at.count; i += 1) {
    const x = at.getX(i);
    const y = at.getY(i);
    const z = at.getZ(i);
    const n = (fbm(x * scale + seed + z * 0.7, y * scale + seed * 2, 3) + fbm(z * scale + seed * 3, x * scale + y * 0.8, 3) - 1) * amount;
    const l = Math.hypot(x, y, z) || 1;
    at.setXYZ(i, x + (x / l) * n, y + (y / l) * n, z + (z / l) * n);
  }
  geometry.computeVertexNormals();
  return geometry;
}

/** Lays a texture flat on each side of a rough thing, so it is never drawn out or pinched. */
export function wrap(geometry: THREE.BufferGeometry, scale: number): THREE.BufferGeometry {
  const g = geometry.index ? geometry.toNonIndexed() : geometry;
  const at = g.attributes.position;
  const uv = new Float32Array(at.count * 2);
  const [a, b, c] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  for (let i = 0; i < at.count; i += 3) {
    a.fromBufferAttribute(at, i);
    b.fromBufferAttribute(at, i + 1).sub(a);
    c.fromBufferAttribute(at, i + 2).sub(a);
    b.cross(c);
    const [x, y, z] = [Math.abs(b.x), Math.abs(b.y), Math.abs(b.z)];
    for (let k = i; k < i + 3; k += 1) {
      const px = at.getX(k);
      const py = at.getY(k);
      const pz = at.getZ(k);
      const flat = y >= x && y >= z;
      uv[k * 2] = (flat ? px : x > z ? pz : px) / scale;
      uv[k * 2 + 1] = (flat ? pz : py) / scale;
    }
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}

export function buildWall(kit: Kit, scene: THREE.Scene, stone: Surface, moss: Surface, uniforms: WallUniforms): void {
  const material = new THREE.MeshStandardMaterial({ map: stone.map, bumpMap: stone.relief, bumpScale: 1.7, roughness: 0.92, metalness: 0, vertexColors: true });
  const pile = { value: moss.map };
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uCover = uniforms.uCover;
    shader.uniforms.uWet = uniforms.uWet;
    shader.uniforms.uPlain = uniforms.uPlain;
    shader.uniforms.uPile = pile;
    shader.uniforms.uPulse = uniforms.uPulse;
    shader.uniforms.uPulseColor = uniforms.uPulseColor;
    shader.vertexShader = `attribute vec2 aCell;\nvarying vec2 vCell;\nvarying vec3 vStone;\n${shader.vertexShader}`
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n  vCell = aCell;\n  vStone = position;');
    shader.fragmentShader = `uniform sampler2D uCover;\nuniform sampler2D uPile;\nuniform float uWet;\nuniform float uPlain;\nvarying vec2 vCell;\nvarying vec3 vStone;\n${PULSE_GLSL}\n${shader.fragmentShader}`
      // The stone's own pattern is laid from whichever side each part faces, so it is not drawn out where one stone curves in to the next.
      .replace('#include <map_fragment>', `
  vec3 stepX = dFdx(vStone);
  vec3 stepY = dFdy(vStone);
  vec3 faces = abs(cross(stepX, stepY));
  bool level = faces.y > faces.x * 1.2 && faces.y > faces.z * 1.2;
  bool sideways = !level && faces.x > faces.z * 1.2;
  vec2 stoneAt = (level ? vStone.xz : sideways ? vStone.zy : vStone.xy) / 4.5;
  vec2 stoneX = (level ? stepX.xz : sideways ? stepX.zy : stepX.xy) / 4.5;
  vec2 stoneY = (level ? stepY.xz : sideways ? stepY.zy : stepY.xy) / 4.5;
  diffuseColor *= textureGrad(map, stoneAt, stoneX, stoneY);`)
      .replace('#include <color_fragment>', `#include <color_fragment>
  vec4 cover = texture2D(uCover, vCell);
  // The same grain again, finer, so the stone holds up close to.
  float fine = textureGrad(map, stoneAt.yx * 6.3, stoneX.yx * 6.3, stoneY.yx * 6.3).g * 0.6 + textureGrad(map, stoneAt * 17.0, stoneX * 17.0, stoneY * 17.0).g * 0.4;
  diffuseColor.rgb *= 0.42 + fine * 0.78;
  vec3 pile = texture2D(uPile, vMapUv * 2.4).rgb;
  float green = smoothstep(0.16, 0.5, cover.r + (pile.g - 0.55) * 0.35);
  float damp = clamp(max(cover.g * 0.95, uWet * 0.75), 0.0, 1.0);
  float silver = cover.b * (0.55 + 0.45 * sin(vMapUv.x * 90.0 + vMapUv.y * 70.0));
  float seep = smoothstep(0.12, 0.95, cover.g + (pile.g - 0.6) * 0.55) * step(0.02, cover.g);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.5, 0.57, 0.45), seep * (1.0 - green));
  diffuseColor.rgb *= mix(1.0, 0.6, uWet * (1.0 - green * 0.7));
  diffuseColor.rgb = mix(diffuseColor.rgb, pile * vec3(0.17, 0.27, 0.06), green);
  diffuseColor.rgb += vec3(0.16, 0.18, 0.2) * silver * (1.0 - green);`)
      // Relief at two sizes: the lie of the stone, and grit on it; or the heads of the moss where it is green.
      // The fine part is read from what the colour already looked up, so it costs nothing more.
      .replace('#include <normal_fragment_maps>', `
  {
    float close = smoothstep(40.0, 7.0, length(vViewPosition)) * (1.0 - uPlain);
    float height = mix(textureGrad(bumpMap, stoneAt, stoneX, stoneY).x * bumpScale + fine * 1.7 * close, pile.g * 2.0 * close, green);
    normal = perturbNormalArb(-vViewPosition, normal, vec2(dFdx(height), dFdy(height)), faceDirection);
  }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  totalEmissiveRadiance += pulseLight(vStone) * (0.05 + green * 0.3) * pile;`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
  roughnessFactor = mix(roughnessFactor, 0.3, damp * (1.0 - green) * 0.85);
  roughnessFactor = mix(roughnessFactor, 0.2, silver * (1.0 - green));`);
  };
  const step = kit.quality === 'high' ? 0.15 : kit.quality === 'medium' ? 0.19 : 0.26;
  for (const [v0, v1, s] of [[0, V_BACK + 0.6, step], [V_BACK + 0.6, V_END, 0.6]]) {
    const mesh = new THREE.Mesh(sheet(v0, v1, s), material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.renderOrder = -5; // first, so nothing behind it is painted only to be covered
    scene.add(mesh);
  }

  const plain = new THREE.MeshStandardMaterial({ map: stone.map, bumpMap: stone.relief, bumpScale: 2.5, roughness: 0.95, color: 0xaaa08e });
  const add = (geometry: THREE.BufferGeometry, x: number, y: number, z: number, tidy = false): THREE.Mesh => {
    const mesh = new THREE.Mesh(tidy ? geometry : wrap(geometry, 4.5), plain);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  };
  add(endFace(HALF), 0, 0, 0, true);
  add(endFace(-HALF), 0, 0, 0, true);

  // The left end meets an old gatepost with a ball on it.
  add(rough(new THREE.BoxGeometry(6, 5.4, 9, 10, 10, 14), 0.5, 0.35, 3), -28.6, 2.4, 0);
  add(rough(new THREE.BoxGeometry(5.7, 5.4, 8.6, 10, 10, 14), 0.5, 0.35, 11), -28.5, 7.7, 0.1);
  add(rough(new THREE.BoxGeometry(5.8, 5.2, 8.7, 10, 10, 14), 0.5, 0.35, 19), -28.6, 12.9, -0.1);
  add(rough(new THREE.BoxGeometry(7.4, 1.3, 10.4, 12, 3, 16), 0.35, 0.4, 23), -28.6, 16.1, 0);
  add(rough(new THREE.CylinderGeometry(1.5, 2.3, 1.2, 24, 2), 0.1, 0.6, 5), -28.6, 17.2, 0);
  add(rough(new THREE.SphereGeometry(2.6, 32, 20), 0.25, 0.4, 8), -28.6, 19.9, 0);

  // The right end came down long ago and lies where it fell.
  const rand = seeded(91);
  const fallen: Array<[number, number, number, number]> = [
    [28.3, 1.9, 0.6, 2.9], [28, 5.2, -1.2, 2.3], [31.4, 1.2, 2.6, 2.1], [30.6, 1.4, -2.6, 2.5], [27.6, 7.3, 0.9, 1.4],
    [33.8, 0.8, -0.6, 1.6], [29.6, 3.9, 1.6, 1.5], [27.4, 0.8, 5.2, 1.3], [35.6, 0.5, 3.4, 1.1], [24.8, 0.4, 6.6, 0.9], [31.2, 0.4, 6.8, 1.2],
  ];
  for (const [x, y, z, r] of fallen) {
    const mesh = add(rough(new THREE.BoxGeometry(r * 1.7, r * 1.2, r * 1.5, 8, 7, 8), r * 0.42, 0.9 / r, x), x, y, z);
    mesh.rotation.set((rand() - 0.5) * 0.9, rand() * 3, (rand() - 0.5) * 0.9);
  }
}

/** How high the coping stands at u, for whatever has to clear it. */
export const copingHeight = (u: number): number => (FACE + ROUND) * crown(u);
