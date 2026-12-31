// A small kit for building plants out of stems, leaves and flowers. Every
// vertex knows the point on the stem it opens from (aHub) and when in the
// plant's life it opens (aWhen), so one number per plant makes it grow: the
// stems lengthen, then the leaves unfold along them, then the flowers.
import * as THREE from 'three';

const side = new THREE.Vector3();
const other = new THREE.Vector3();
const along = new THREE.Vector3();
const point = new THREE.Vector3();

export class Sprig {
  private position: number[] = [];
  private color: number[] = [];
  private uv: number[] = [];
  private hub: number[] = [];
  private when: number[] = [];
  private index: number[] = [];

  private put(p: THREE.Vector3, hub: THREE.Vector3, when: number, color: THREE.Color, shade: number, u: number, v: number): number {
    this.position.push(p.x, p.y, p.z);
    this.hub.push(hub.x, hub.y, hub.z);
    this.color.push(color.r * shade, color.g * shade, color.b * shade);
    this.uv.push(u, v);
    this.when.push(when);
    return this.when.length - 1;
  }

  /** A thin round stem through `points`. It lengthens during the part of the plant's life it is given. */
  stem(points: THREE.Vector3[], thick: number, thin: number, from: number, to: number, color: THREE.Color): void {
    const sides = 5;
    const last = points.length - 1;
    for (let i = 0; i <= last; i += 1) {
      const t = i / last;
      along.copy(points[Math.min(last, i + 1)]).sub(points[Math.max(0, i - 1)]).normalize();
      side.set(0.31, 0.17, 0.94).cross(along).normalize();
      other.crossVectors(along, side);
      const r = thick + (thin - thick) * t;
      for (let j = 0; j < sides; j += 1) {
        const a = (j / sides) * Math.PI * 2;
        point.copy(points[i]).addScaledVector(side, Math.cos(a) * r).addScaledVector(other, Math.sin(a) * r);
        const k = this.put(point, points[i], from + (to - from) * t, color, 0.6 + 0.4 * t, j / sides, t * 2);
        if (i < last) {
          const n = k - j + ((j + 1) % sides);
          this.index.push(k, n, k + sides, n, n + sides, k + sides);
        }
      }
    }
  }

  /** A narrow leaf that starts at a point and runs along a line, its tip carried out of its own plane by "curl". */
  leaf(base: THREE.Vector3, dir: THREE.Vector3, across: THREE.Vector3, long: number, wide: number, curl: number, when: number, color: THREE.Color): void {
    other.crossVectors(across, dir).normalize();
    const spot = (t: number, w: number, c: number): number => {
      point.copy(base).addScaledVector(dir, long * t).addScaledVector(across, w * wide).addScaledVector(other, c * curl);
      return this.put(point, base, when, color, 0.62 + t * 0.45, 0.5 + w * 0.2, t * 0.5);
    };
    const k = [spot(0, 0, 0), spot(0.32, -1, 0.02), spot(0.32, 1, 0.02), spot(0.7, -0.72, 0.42), spot(0.7, 0.72, 0.42), spot(1, 0, 1)];
    this.index.push(k[0], k[2], k[1], k[1], k[2], k[3], k[2], k[4], k[3], k[3], k[4], k[5]);
  }

  /** A round of petals, or a lobed leaf, facing `facing`. `cup` lifts its rim. */
  round(hub: THREE.Vector3, stalk: THREE.Vector3, facing: THREE.Vector3, radius: number, lobes: number, depth: number, cup: number, when: number, heart: THREE.Color, rim: THREE.Color): void {
    side.set(0.2, 0.9, 0.13).cross(facing).normalize();
    other.crossVectors(facing, side);
    const middle = this.put(stalk, hub, when, heart, 1, 0.5, 0.5);
    const steps = lobes * 4;
    for (let i = 0; i < steps; i += 1) {
      const a = (i / steps) * Math.PI * 2;
      const r = radius * (1 - depth * (0.5 + 0.5 * Math.cos(a * lobes)));
      point.copy(stalk).addScaledVector(side, Math.cos(a) * r).addScaledVector(other, Math.sin(a) * r).addScaledVector(facing, cup * r);
      const k = this.put(point, hub, when, rim, 0.86 + 0.18 * (r / radius), 0.5 + Math.cos(a) * 0.3, 0.5 + Math.sin(a) * 0.3);
      this.index.push(middle, k, middle + 1 + ((i + 1) % steps));
    }
  }

  /** A hanging bell, its mouth turned the way of `down`. */
  bell(hub: THREE.Vector3, down: THREE.Vector3, radius: number, long: number, when: number, color: THREE.Color, mouth: THREE.Color): void {
    side.set(0.31, 0.17, 0.94).cross(down).normalize();
    other.crossVectors(down, side);
    const rings: Array<[number, number]> = [[0, 0.12], [0.12, 0.62], [0.4, 0.86], [0.75, 0.94], [1, 1.35]];
    const steps = 15;
    const tint = new THREE.Color();
    rings.forEach(([t, wide], i) => {
      for (let j = 0; j <= steps; j += 1) {
        const a = (j / steps) * Math.PI * 2;
        const lobe = i === rings.length - 1 ? Math.cos(a * 5) * 0.2 : 0;
        point.copy(hub).addScaledVector(down, long * (t + lobe * 0.7)).addScaledVector(side, Math.cos(a) * radius * wide).addScaledVector(other, Math.sin(a) * radius * wide);
        tint.copy(color).lerp(mouth, t * t);
        const k = this.put(point, hub, when, tint, 0.85 + t * 0.2, j / steps, t);
        if (i < rings.length - 1 && j < steps) this.index.push(k, k + 1, k + steps + 1, k + 1, k + steps + 2, k + steps + 1);
      }
    });
  }

  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.position, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.color, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('aHub', new THREE.Float32BufferAttribute(this.hub, 3));
    g.setAttribute('aWhen', new THREE.Float32BufferAttribute(this.when, 1));
    g.setIndex(this.index);
    g.computeVertexNormals();
    return g;
  }
}
