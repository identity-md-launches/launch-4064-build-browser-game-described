// Everything beyond the wall: sky, hills, trees, a pond, the grass at its foot
// and the old apple tree that leans over it and drips.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import type { Daylight } from './daylight';
import { clamp, fbm, mix, noise, seeded, smooth } from './math';
import type { Surface } from './textures';
import { rough } from './wall';
import { HALF } from './wallshape';

export interface GardenUniforms { uTime: { value: number }; uWind: { value: number } }

/** Where the bough's last twig hangs over the coping, and lets its drops go. */
export const TWIG = new THREE.Vector3(3, 21.4, 0.4);

const POND = { x: -34, z: -66, r: 24 };

export function groundHeight(x: number, z: number): number {
  const d = Math.hypot(x * 0.6, z);
  const roll = (fbm(x * 0.018 + 5, z * 0.018 + 3, 3) - 0.45) * 13 * smooth(14, 90, d);
  const pond = 1 - smooth(POND.r - 2, POND.r + 16, Math.hypot(x - POND.x, z - POND.z));
  return mix(roll + (noise(x * 0.3, z * 0.3) - 0.5) * 0.5, -1.6, pond);
}

/** Bends anything rooted at y = 0 in the wind. `amount` is the lean at height 1. */
export function sway(material: THREE.MeshStandardMaterial, uniforms: GardenUniforms, amount: number, power: number): void {
  const strength = amount.toFixed(4);
  const bend = power.toFixed(2);
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uWind = uniforms.uWind;
    shader.vertexShader = `uniform float uTime;\nuniform float uWind;\n${shader.vertexShader}`.replace('#include <begin_vertex>', `#include <begin_vertex>
  vec3 root = instanceMatrix[3].xyz;
  float gust = sin(uTime * 1.1 + root.x * 0.21 + root.z * 0.17) + 0.5 * sin(uTime * 2.7 + root.x * 0.9 + root.y);
  float lean = gust * (0.5 + uWind) * ${strength} * pow(max(position.y, 0.0), ${bend});
  transformed.x += lean;
  transformed.z += lean * 0.4;`);
  };
  material.customProgramCacheKey = () => `sway ${strength} ${bend}`;
}

/** A tube that thins from one end to the other. */
function limb(points: THREE.Vector3[], from: number, to: number, seed: number, finish = 8): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points);
  const rings = Math.max(8, points.length * finish);
  const sides = 10;
  const geometry = new THREE.TubeGeometry(curve, rings, 1, sides, false);
  const at = geometry.attributes.position;
  const centre = new THREE.Vector3();
  for (let i = 0; i <= rings; i += 1) {
    const t = i / rings;
    curve.getPointAt(t, centre);
    const radius = mix(from, to, Math.pow(t, 0.8));
    for (let j = 0; j <= sides; j += 1) {
      const k = i * (sides + 1) + j;
      const wide = radius * (0.88 + 0.26 * noise(t * 14 + seed, (j % sides) * 0.8));
      at.setXYZ(k, centre.x + (at.getX(k) - centre.x) * wide, centre.y + (at.getY(k) - centre.y) * wide, centre.z + (at.getZ(k) - centre.z) * wide);
    }
  }
  const uv = geometry.attributes.uv;
  for (let i = 0; i < uv.count; i += 1) uv.setXY(i, uv.getY(i) * 2, uv.getX(i) * curve.getLength() / 6);
  geometry.computeVertexNormals();
  return geometry;
}

/** Loose leafy cards over a crown, so its edge is ragged against the sky. */
function sprays(crown: THREE.BufferGeometry, count: number, rand: () => number): THREE.BufferGeometry {
  const from = crown.attributes.position;
  const facing = crown.attributes.normal;
  const position: number[] = [];
  const normal: number[] = [];
  const uv: number[] = [];
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const n = new THREE.Vector3();
  const p = new THREE.Vector3();
  for (let i = 0; i < count; i += 1) {
    const k = Math.floor(rand() * from.count);
    p.fromBufferAttribute(from, k);
    n.fromBufferAttribute(facing, k);
    a.set(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize();
    b.crossVectors(a, n).normalize().multiplyScalar(0.4 + rand() * 0.35);
    a.crossVectors(b, n).normalize().addScaledVector(n, 0.9).normalize().multiplyScalar(1.5 + rand() * 1.2);
    p.addScaledVector(n, -0.4);
    const corners = [[0, 0], [1, 0.5], [0, 1], [0, 0], [0, 1], [-1, 0.5]];
    for (const [side, out] of corners) {
      position.push(p.x + b.x * side + a.x * out, p.y + b.y * side + a.y * out, p.z + b.z * side + a.z * out);
      normal.push(n.x, n.y, n.z);
      uv.push((p.x + side) / 9, (p.y + out) / 9);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return g;
}

const SKY_VERTEX = `
varying vec3 vDirection;
void main() {
  vDirection = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const SKY_FRAGMENT = `
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uSunColor;
uniform vec3 uSun;
uniform float uCloud;
uniform float uNight;
uniform float uTime;
uniform float uBow;
varying vec3 vDirection;
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y);
}
float cloudy(vec2 p) {
  float s = 0.0; float a = 0.5;
  for (int i = 0; i < 5; i++) { s += vnoise(p) * a; p = p * 2.03 + 11.3; a *= 0.5; }
  return s;
}
void main() {
  vec3 d = normalize(vDirection);
  float up = max(d.y, 0.0);
  vec3 sky = mix(uHorizon, uZenith, pow(smoothstep(0.0, 0.75, up), 0.6));
  float toSun = max(dot(d, uSun), 0.0);
  float open = 1.0 - uCloud;
  sky += uSunColor * (pow(toSun, 6.0) * 0.16 + pow(toSun, 60.0) * 0.35) * open;
  sky += uSunColor * smoothstep(0.9993, 0.9997, toSun) * 7.0 * open;
  vec2 plane = d.xz / (up + 0.16) * 1.5 + uTime * vec2(0.006, 0.002);
  float body = cloudy(plane);
  float amount = smoothstep(mix(0.52, 0.18, uCloud), mix(0.82, 0.62, uCloud), body) * smoothstep(0.02, 0.2, up);
  float lit = smoothstep(0.75, 0.35, cloudy(plane + uSun.xz * 0.18));
  vec3 cloud = mix(uHorizon * 0.78, mix(uHorizon, uSunColor, 0.45 * open) * 1.12, lit);
  sky = mix(sky, cloud, amount * mix(0.8, 0.9, uCloud));
  vec2 cell = floor(d.xz / (up + 0.4) * 90.0);
  vec2 spot = fract(d.xz / (up + 0.4) * 90.0) - 0.5 + (vec2(h21(cell + 3.0), h21(cell + 9.0)) - 0.5) * 0.6;
  float star = step(0.975, h21(cell)) * smoothstep(0.16, 0.02, length(spot)) * uNight * (1.0 - amount) * smoothstep(0.12, 0.5, up);
  sky += vec3(0.9, 0.92, 1.0) * star * 0.9;
  // The rainbow stands opposite the sun, held a little higher than a real one so the wall never hides it.
  float off = acos(clamp(dot(d, normalize(vec3(-uSun.x * 0.7, -0.16, -uSun.z))), -1.0, 1.0));
  float band = (off - 0.56) / 0.085;
  vec3 bow = clamp(vec3(1.5 - abs(band - 0.95) * 2.6, 1.35 - abs(band - 0.52) * 3.0, 1.4 - abs(band - 0.12) * 3.2), 0.0, 1.0);
  sky += bow * step(0.0, band + 0.4) * uBow * 0.27 * smoothstep(-0.02, 0.1, d.y);
  sky += vec3(0.05) * smoothstep(0.56, 0.4, off) * uBow;
  // The moon comes up as the light goes.
  vec3 toMoon = normalize(vec3(0.09, 0.3, -0.95));
  float moon = dot(d, toMoon);
  float dark = smoothstep(0.99935, 0.9996, dot(d, normalize(toMoon + vec3(0.017, 0.011, 0.0))));
  float face = smoothstep(0.9993, 0.99945, moon);
  float cloudless = 1.0 - amount * 0.75;
  sky += (vec3(1.0, 0.96, 0.84) * face * (1.0 - dark) * 1.5 + vec3(0.5, 0.56, 0.75) * (pow(max(moon, 0.0), 260.0) * 0.4 + face * 0.05)) * uNight * cloudless;
  gl_FragColor = vec4(sky, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Garden {
  /** `bow`: how bright the rainbow is. */
  update(day: Daylight, cloud: number, bow: number, camera: THREE.Camera): void;
}

export function buildGarden(kit: Kit, scene: THREE.Scene, uniforms: GardenUniforms, turf: Surface, bark: Surface): Garden {
  const rand = seeded(2024);
  const detail = kit.quality === 'high' ? 1 : kit.quality === 'medium' ? 0.65 : 0.35;
  const dummy = new THREE.Object3D();
  const tint = new THREE.Color();

  // ---- sky -----------------------------------------------------------------
  const sky = {
    uZenith: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() }, uSunColor: { value: new THREE.Color() },
    uSun: { value: new THREE.Vector3(0, 1, 0) }, uCloud: { value: 0 }, uNight: { value: 0 }, uBow: { value: 0 }, uTime: uniforms.uTime,
  };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 20), new THREE.ShaderMaterial({ uniforms: sky, vertexShader: SKY_VERTEX, fragmentShader: SKY_FRAGMENT, side: THREE.BackSide, depthWrite: false, fog: false }));
  dome.renderOrder = -10;
  dome.frustumCulled = false;
  scene.add(dome);

  // ---- ground --------------------------------------------------------------
  const rings = 70;
  const spokes = 96;
  const position: number[] = [];
  const color: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  const meadow = new THREE.Color(0x7f9448);
  const pale = new THREE.Color(0xa9a65a);
  const wood = new THREE.Color(0x4d6638);
  const soil = new THREE.Color(0x5b5236);
  for (let j = 0; j <= rings; j += 1) {
    const r = 520 * Math.pow(j / rings, 2.1);
    for (let i = 0; i <= spokes; i += 1) {
      const a = (i / spokes) * Math.PI * 2;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const far = smooth(150, 430, r);
      const hill = far * (18 + 62 * fbm(Math.cos(a) * 2.6 + 8, Math.sin(a) * 2.6 + r * 0.004, 3));
      position.push(x, groundHeight(x, z) + hill, z);
      tint.copy(meadow).lerp(pale, smooth(0.35, 0.7, fbm(x * 0.03 + 50, z * 0.03, 3)));
      tint.lerp(wood, smooth(0.45, 0.6, noise(x * 0.02 + 9, z * 0.02 + 30)) * smooth(120, 200, r));
      tint.lerp(soil, (1 - smooth(3, 9, Math.abs(z))) * (1 - smooth(HALF, HALF + 12, Math.abs(x))) * 0.8);
      tint.toArray(color, color.length);
      uv.push(x / 14, z / 14);
      if (j < rings && i < spokes) {
        const k = j * (spokes + 1) + i;
        index.push(k, k + 1, k + spokes + 1, k + 1, k + spokes + 2, k + spokes + 1);
      }
    }
  }
  const field = new THREE.BufferGeometry();
  field.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  field.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
  field.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  field.setIndex(index);
  field.computeVertexNormals();
  const ground = new THREE.Mesh(field, new THREE.MeshStandardMaterial({ map: turf.map, bumpMap: turf.relief, bumpScale: 1.3, vertexColors: true, roughness: 0.96 }));
  ground.receiveShadow = true;
  scene.add(ground);

  const pondMaterial = new THREE.MeshStandardMaterial({ color: 0x3d5a60, roughness: 0.08, metalness: 0.55, bumpMap: turf.relief, bumpScale: 0.15, envMapIntensity: 2.4 });
  const pond = new THREE.Mesh(new THREE.CircleGeometry(POND.r + 6, 48).rotateX(-Math.PI / 2), pondMaterial);
  pond.position.set(POND.x, -0.9, POND.z);
  scene.add(pond);

  // ---- trees, in three shapes ------------------------------------------------
  const barkMaterial = new THREE.MeshStandardMaterial({ map: bark.map, bumpMap: bark.relief, bumpScale: 4, color: 0x7d6c58, roughness: 0.95 });
  const crownMaterial = new THREE.MeshStandardMaterial({ map: turf.map, bumpMap: turf.relief, bumpScale: 1.2, roughness: 0.9, side: THREE.DoubleSide });
  const places: Array<{ x: number; z: number; s: number }> = [];
  for (let i = 0; i < 900 && places.length < 66; i += 1) {
    const a = rand() * Math.PI * 2;
    const r = 62 + Math.pow(rand(), 0.8) * 210;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (Math.hypot(x - POND.x, z - POND.z) < POND.r + 14) continue;
    if (Math.abs(x) < 34 && z > 0 && z < 96) continue;       // the view from far back in front
    if (Math.abs(x + 12) < 30 && z < 0 && z > -130) continue; // the view over the coping, down to the water
    if (places.some((p) => Math.hypot(p.x - x, p.z - z) < 15)) continue;
    places.push({ x, z, s: 0.75 + rand() * 0.75 });
  }
  for (let kind = 0; kind < 3; kind += 1) {
    const blobs: THREE.BufferGeometry[] = [];
    const lumps = kind === 1 ? 5 : 8;
    for (let i = 0; i < lumps; i += 1) {
      const a = (i / lumps) * Math.PI * 2 + rand();
      const r = i === 0 ? 0 : 5 + rand() * 2.5;
      const blob = new THREE.IcosahedronGeometry(kind === 1 ? 5.5 - i * 0.6 : 5 + rand() * 2.4, 2);
      if (kind === 1) blob.translate(Math.cos(a) * 0.6, 13 + i * 5, Math.sin(a) * 0.6);
      else blob.translate(Math.cos(a) * r, 21 + rand() * 7 + (i === 0 ? 6 : 0), Math.sin(a) * r);
      blobs.push(blob);
    }
    for (const blob of blobs) { blob.deleteAttribute('normal'); blob.deleteAttribute('uv'); }
    const crown = mergeVertices(mergeGeometries(blobs), 0.01);
    const at = crown.attributes.position;
    for (let i = 0; i < at.count; i += 1) {
      const x = at.getX(i);
      const y = at.getY(i);
      const z = at.getZ(i);
      const n = (noise(x * 0.75 + 7, y * 0.75 + z * 0.6) + noise(z * 1.7, x * 1.7 + y) * 0.6 - 0.8) * 2.6;
      const l = Math.hypot(x, y - 22, z) || 1;
      at.setXYZ(i, x + (x / l) * n, y + ((y - 22) / l) * n, z + (z / l) * n);
    }
    crown.computeVertexNormals();
    const leafy = new THREE.Float32BufferAttribute(new Float32Array(at.count * 2), 2);
    crown.setAttribute('uv', leafy);
    for (let i = 0; i < at.count; i += 1) leafy.setXY(i, (at.getX(i) + at.getZ(i) * 0.7) / 5, (at.getY(i) + at.getZ(i) * 0.3) / 5);
    const full = mergeGeometries([crown.toNonIndexed(), sprays(crown, Math.round(200 + 240 * detail), rand)]);
    const trunk = limb([new THREE.Vector3(0, -2, 0), new THREE.Vector3(0.4, 7, 0.2), new THREE.Vector3(-0.2, 15, 0.3), new THREE.Vector3(0.2, 24, 0)], 1.7, 0.6, kind, 2);
    const mine = places.filter((_, i) => i % 3 === kind);
    const crowns = new THREE.InstancedMesh(full, crownMaterial, mine.length);
    const trunks = new THREE.InstancedMesh(trunk, barkMaterial, mine.length);
    mine.forEach((p, i) => {
      dummy.position.set(p.x, groundHeight(p.x, p.z), p.z);
      dummy.rotation.set(0, rand() * 6.28, 0);
      dummy.scale.set(p.s, p.s * (0.9 + rand() * 0.25), p.s);
      dummy.updateMatrix();
      crowns.setMatrixAt(i, dummy.matrix);
      trunks.setMatrixAt(i, dummy.matrix);
      crowns.setColorAt(i, tint.setHSL(0.2 + rand() * 0.09, 0.34 + rand() * 0.16, 0.3 + rand() * 0.14));
    });
    scene.add(crowns, trunks);
  }

  // ---- the apple tree over the wall ------------------------------------------
  const v = (x: number, y: number, z: number): THREE.Vector3 => new THREE.Vector3(x, y, z);
  const boughs: THREE.Vector3[][] = [
    [v(12, -1, -13), v(11.4, 7, -12.4), v(12.4, 14, -12), v(11.6, 21, -11.4), v(12.4, 30, -12)],
    [v(11.8, 19, -11.6), v(9.4, 23, -8.4), v(6.4, 24, -4), v(4.2, 23.2, -1.2), v(TWIG.x, TWIG.y + 0.2, TWIG.z)],
    [v(12, 21, -11.6), v(15.6, 25.5, -9.6), v(19, 27, -6), v(22, 26, -3.4)],
    [v(12, 25, -11.8), v(9, 31, -14), v(4, 34, -15.4), v(-1, 34, -14)],
    [v(12.2, 27, -12), v(16, 33, -14), v(20, 36, -17)],
    [v(6.4, 24, -4), v(3.4, 27, -4.4), v(0, 28, -3.4), v(-3, 27, -3)],
    [v(15.6, 25.5, -9.6), v(15, 29, -5.6), v(14.4, 30, -2.4)],
  ];
  const widths: Array<[number, number]> = [[2.1, 1.1], [0.95, 0.13], [0.85, 0.14], [0.85, 0.2], [0.8, 0.2], [0.42, 0.1], [0.5, 0.1]];
  const wood1 = mergeGeometries(boughs.map((points, i) => limb(points, widths[i][0], widths[i][1], i * 5)));
  const tree = new THREE.Mesh(wood1, barkMaterial);
  tree.castShadow = true;
  tree.receiveShadow = true;
  scene.add(tree);

  const leaf = new THREE.BufferGeometry();
  leaf.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, -0.27, 0.28, 0.07, 0, 0.32, -0.04, 0.27, 0.28, 0.07, -0.25, 0.68, 0.09, 0, 0.7, -0.02, 0.25, 0.68, 0.09, 0, 1.08, 0.12], 3));
  leaf.setAttribute('uv', new THREE.Float32BufferAttribute([0.1, 0, 0.04, 0.06, 0.1, 0.06, 0.16, 0.06, 0.04, 0.14, 0.1, 0.14, 0.16, 0.14, 0.1, 0.2], 2));
  leaf.setIndex([0, 2, 1, 0, 3, 2, 1, 2, 4, 2, 5, 4, 2, 3, 5, 3, 6, 5, 4, 5, 7, 5, 6, 7]);
  leaf.computeVertexNormals();
  const leafMaterial = new THREE.MeshStandardMaterial({ map: turf.map, bumpMap: turf.relief, bumpScale: 1, side: THREE.DoubleSide, roughness: 0.62 });
  sway(leafMaterial, uniforms, 0.1, 1);
  const leafCount = Math.round(3000 * (0.4 + detail * 0.6));
  const leaves = new THREE.InstancedMesh(leaf, leafMaterial, leafCount);
  const curves = boughs.slice(1).map((points) => new THREE.CatmullRomCurve3(points));
  const point = new THREE.Vector3();
  for (let i = 0; i < leafCount; i += 1) {
    const curve = curves[i % curves.length];
    const t = 0.3 + Math.pow(rand(), 0.7) * 0.7;
    curve.getPointAt(t, point);
    const spread = i % curves.length === 0 ? mix(3.4, 0.8, t) : 3.1;
    const cluster = Math.floor(t * 9) + (i % curves.length) * 20;
    point.x += (noise(cluster, 1) - 0.5) * 3 + (rand() + rand() - 1) * spread;
    point.y += (noise(cluster, 5) - 0.35) * 2.4 + (rand() + rand() - 1) * spread * 0.7;
    point.z += (noise(cluster, 9) - 0.5) * 3 + (rand() + rand() - 1) * spread;
    if (point.y < 19 && Math.abs(point.z) < 5) point.y += 4;
    dummy.position.copy(point);
    dummy.rotation.set(1.3 + rand() * 1.6, rand() * 6.28, (rand() - 0.5) * 1.4);
    dummy.scale.setScalar(0.85 + rand() * 0.75);
    dummy.updateMatrix();
    leaves.setMatrixAt(i, dummy.matrix);
    leaves.setColorAt(i, tint.setHSL(0.2 + rand() * 0.07, 0.5 + rand() * 0.2, 0.34 + rand() * 0.2));
  }
  leaves.castShadow = true;
  leaves.receiveShadow = true;
  leaves.frustumCulled = false;
  scene.add(leaves);

  // ---- grass at the foot of the wall -------------------------------------------
  const blade = new THREE.BufferGeometry();
  blade.setAttribute('position', new THREE.Float32BufferAttribute([-0.07, 0, 0, 0.07, 0, 0, -0.055, 0.45, 0.03, 0.055, 0.45, 0.03, -0.03, 0.8, 0.12, 0.03, 0.8, 0.12, 0, 1.05, 0.26], 3));
  blade.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0.8, 0.6, 0, 0.8, 0.6, 0, 0.8, 0.6, 0, 0.8, 0.6, 0, 0.8, 0.6, 0, 0.8, 0.6, 0, 0.8, 0.6], 3));
  blade.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 0.02, 0, 0, 0.1, 0.02, 0.1, 0, 0.18, 0.02, 0.18, 0.01, 0.24], 2));
  blade.setAttribute('color', new THREE.Float32BufferAttribute([0.35, 0.4, 0.3, 0.35, 0.4, 0.3, 0.75, 0.8, 0.7, 0.75, 0.8, 0.7, 1, 1, 0.9, 1, 1, 0.9, 1.15, 1.1, 0.9], 3));
  blade.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4, 4, 5, 6]);
  const bladeMaterial = new THREE.MeshStandardMaterial({ map: turf.map, bumpMap: turf.relief, bumpScale: 0.6, vertexColors: true, side: THREE.DoubleSide, roughness: 0.7 });
  sway(bladeMaterial, uniforms, 0.12, 1.6);
  const bladeCount = Math.round(11000 * detail);
  const grass = new THREE.InstancedMesh(blade, bladeMaterial, bladeCount);
  for (let i = 0; i < bladeCount; i += 1) {
    const front = rand() < 0.68;
    const away = Math.pow(rand(), 1.7) * (front ? 38 : 46);
    const x = (rand() * 2 - 1) * (HALF + 14);
    let z = front ? 4.4 + away : -4.6 - away;
    // The camera lives in this strip, so most of what would grow there grows nearer the wall.
    if (z > 7.5 && z < 16 && rand() < 0.8) z = 4.3 + rand() * 2.6;
    const clump = noise(x * 0.4 + 70, z * 0.4 + 70);
    const near = 1 - smooth(0, 5, away);
    dummy.position.set(x, groundHeight(x, z) - 0.05, z);
    dummy.rotation.set((rand() - 0.5) * 0.5, rand() * 6.28, (rand() - 0.5) * 0.4);
    // Low in front of the wall, so it never hides the moss; long against the stone and out in the meadow.
    const tall = (0.45 + clump * 0.75 + near * 0.55 + smooth(14, 26, away) * 1.1) * (0.7 + rand() * 0.6);
    dummy.scale.set(1.1 + rand() * 0.8, tall, 1);
    dummy.updateMatrix();
    grass.setMatrixAt(i, dummy.matrix);
    grass.setColorAt(i, tint.setHSL(0.18 + clump * 0.08 + rand() * 0.02, 0.42 + rand() * 0.2, 0.3 + rand() * 0.18));
  }
  grass.receiveShadow = true;
  grass.frustumCulled = false;
  scene.add(grass);

  // A few ferns with their feet against the stone.
  const fronds: THREE.BufferGeometry[] = [];
  for (let f = 0; f < 9; f += 1) {
    const turn = (f / 9) * Math.PI * 2 + rand() * 0.4;
    const long = 2.6 + rand() * 1.4;
    const at: number[] = [];
    const uvs: number[] = [];
    const tri: number[] = [];
    const steps = 30;
    for (let i = 0; i < steps; i += 1) {
      const t = i / (steps - 1);
      const out = t * long * 0.9;
      const y = Math.sin(t * 2.2) * long * 0.62;
      const half = Math.sin(Math.min(1, t * 1.05 + 0.14) * Math.PI) * 0.74 + 0.03;
      const k = at.length / 3;
      const wide = (long * 0.9) / (steps - 1);
      const ahead = Math.sin((t + 1 / (steps - 1)) * 2.2) * long * 0.62;
      at.push(out, y, 0, out + wide * 2.6, y - half * 0.28, half, out + wide * 2.6, y - half * 0.28, -half, out + wide * 0.8, y + (ahead - y) * 0.8, 0);
      uvs.push(0.1, t * 0.2, 0.2, t * 0.2, 0, t * 0.2, 0.1, t * 0.2 + 0.01);
      tri.push(k, k + 1, k + 3, k, k + 3, k + 2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.setIndex(tri);
    g.rotateY(turn);
    fronds.push(g);
  }
  const fern = mergeGeometries(fronds);
  fern.computeVertexNormals();
  const fernMaterial = new THREE.MeshStandardMaterial({ map: turf.map, bumpMap: turf.relief, bumpScale: 1, side: THREE.DoubleSide, roughness: 0.75 });
  sway(fernMaterial, uniforms, 0.04, 1.3);
  const spots: Array<[number, number, number]> = [[-23, 5.2, 1], [-15.5, 5.4, 0.8], [-1.2, 5.6, 1.1], [8.6, 5.2, 0.85], [17.6, 5.6, 1.15], [26.5, 7.4, 1], [-28, 6.6, 1.2], [-9, -5, 1], [19, -5.4, 1.1]];
  const ferns = new THREE.InstancedMesh(fern, fernMaterial, spots.length);
  spots.forEach(([x, z, s], i) => {
    dummy.position.set(x, groundHeight(x, z), z);
    dummy.rotation.set(0, rand() * 6.28, 0);
    dummy.scale.setScalar(s);
    dummy.updateMatrix();
    ferns.setMatrixAt(i, dummy.matrix);
    ferns.setColorAt(i, tint.setHSL(0.24 + rand() * 0.03, 0.45, 0.33 + rand() * 0.08));
  });
  ferns.castShadow = true;
  ferns.receiveShadow = true;
  scene.add(ferns);

  // Loose stones in the grass.
  const pebble = new THREE.InstancedMesh(rough(new THREE.SphereGeometry(0.6, 16, 11), 0.35, 0.9, 4), new THREE.MeshStandardMaterial({ map: bark.map, bumpMap: bark.relief, bumpScale: 1, color: 0xa39a8a, roughness: 0.95 }), 46);
  for (let i = 0; i < 46; i += 1) {
    const x = (rand() * 2 - 1) * 34;
    const z = (rand() < 0.75 ? 1 : -1) * (5 + rand() * 12);
    dummy.position.set(x, groundHeight(x, z) + 0.05, z);
    dummy.rotation.set(rand() * 3, rand() * 3, rand() * 3);
    dummy.scale.setScalar(0.4 + rand() * rand() * 1.5);
    dummy.updateMatrix();
    pebble.setMatrixAt(i, dummy.matrix);
  }
  pebble.castShadow = true;
  pebble.receiveShadow = true;
  scene.add(pebble);

  return {
    update(day, cloud, bow, camera) {
      dome.position.copy(camera.position);
      sky.uZenith.value.copy(day.zenith);
      sky.uHorizon.value.copy(day.horizon);
      sky.uSunColor.value.copy(day.sunColor);
      sky.uSun.value.copy(day.sun);
      sky.uCloud.value = clamp(cloud, 0, 1);
      sky.uNight.value = day.night;
      sky.uBow.value = bow;
      // The pond gives back the evening sky, which the fixed reflection knows nothing of.
      pondMaterial.emissive.copy(day.horizon).lerp(day.zenith, 0.35).multiplyScalar(0.5 * day.night);
    },
  };
}
