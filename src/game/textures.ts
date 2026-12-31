// Every texture, computed into a canvas from the kit. Colour maps are kept near
// white and tinted by the material or by vertex colours; relief maps are greys.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, fbm, mix, noise, seeded, smooth } from './math';

export interface Surface { map: THREE.Texture; relief: THREE.Texture }

function paint(kit: Kit, size: number, color: boolean, at: (x: number, y: number) => [number, number, number]): THREE.CanvasTexture {
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const image = ctx.createImageData(size, size);
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        const [r, g, b] = at(x / size, y / size);
        const o = (y * size + x) * 4;
        image.data[o] = clamp(r, 0, 1) * 255;
        image.data[o + 1] = clamp(g, 0, 1) * 255;
        image.data[o + 2] = clamp(b, 0, 1) * 255;
        image.data[o + 3] = 255;
      }
    }
    ctx.putImageData(image, 0, 0);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = kit.quality === 'low' ? 2 : 4;
  if (color) texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function pair(kit: Kit, size: number, height: (x: number, y: number) => number, tint: (h: number, x: number, y: number) => [number, number, number]): Surface {
  const heights = new Float32Array(size * size);
  for (let i = 0; i < heights.length; i += 1) heights[i] = height((i % size) / size, Math.floor(i / size) / size);
  const at = (x: number, y: number): number => heights[Math.round(y * size) * size + Math.round(x * size)];
  return {
    map: paint(kit, size, true, (x, y) => tint(at(x, y), x, y)),
    relief: paint(kit, size, false, (x, y) => { const h = at(x, y); return [h, h, h]; }),
  };
}

const size = (kit: Kit): number => (kit.quality === 'low' ? 256 : 512);

/** Weathered stone: broad stains, a fine sandy grain, hairline cracks and a few worn pits. */
export function stoneSurface(kit: Kit): Surface {
  return pair(kit, size(kit), (x, y) => {
    const broad = fbm(x * 6, y * 6, 4, 6);
    const grain = noise(x * 128, y * 128, 128) * 0.6 + noise(x * 64 + 5, y * 64, 64) * 0.4;
    const pit = smooth(0.7, 0.95, noise(x * 22 + 3, y * 22 + 8, 22) * 0.75 + noise(x * 9, y * 9 + 4, 9) * 0.3);
    const crack = 1 - smooth(0, 0.035, Math.abs(fbm(x * 4 + 2, y * 4 + 6, 4, 4) - 0.5));
    return 0.34 + broad * 0.5 + grain * 0.13 - pit * 0.22 - crack * 0.07;
  }, (h, x, y) => {
    const warm = noise(x * 5 + 2, y * 5, 5) * 0.06;
    const l = 0.52 + h * 0.5;
    return [l + warm, l + warm * 0.4, l - warm * 0.6];
  });
}

/** Moss close to: a dense pile of small bright heads over dark gaps. */
export function mossSurface(kit: Kit): Surface {
  const rand = seeded(77);
  const cells = 26;
  const px: number[] = [];
  const py: number[] = [];
  for (let i = 0; i < cells * cells; i += 1) { px.push(rand()); py.push(rand()); }
  const height = (x: number, y: number): number => {
    const gx = Math.floor(x * cells);
    const gy = Math.floor(y * cells);
    let near = 9;
    for (let j = -1; j <= 1; j += 1) {
      for (let i = -1; i <= 1; i += 1) {
        const k = ((gy + j + cells) % cells) * cells + ((gx + i + cells) % cells);
        near = Math.min(near, Math.hypot(gx + i + px[k] - x * cells, gy + j + py[k] - y * cells));
      }
    }
    return clamp(1 - near, 0, 1) * 0.8 + fbm(x * 8, y * 8, 2, 8) * 0.3;
  };
  return pair(kit, 256, height, (h) => [0.3 + h * 0.68, 0.36 + h * 0.66, 0.26 + h * 0.5]);
}

/** Makes a pattern meet itself at its edges, by fading each edge into what lies one tile over. */
const tiled = (at: (x: number, y: number) => number) => (x: number, y: number): number => {
  const fx = smooth(0.78, 1, x);
  const fy = smooth(0.86, 1, y);
  const row = (j: number): number => (fx > 0 ? mix(at(x, j), at(x - 1, j), fx) : at(x, j));
  return fy > 0 ? mix(row(y), row(y - 1), fy) : row(y);
};

/** Bark: long ridges, broken across, with darker furrows between. */
export function barkSurface(kit: Kit): Surface {
  return pair(kit, size(kit), tiled((x, y) => {
    const wave = noise(x * 6 + 9, y * 3 + 9) * 0.12;
    const ridge = Math.abs(noise((x + wave) * 18 + 40, y * 4 + 7) - 0.5) * 1.5;
    const plates = smooth(0.06, 0.2, Math.abs(noise(x * 9 + 60, y * 11 + 30) - 0.5));
    return ridge * (0.6 + plates * 0.4) + fbm(x * 30 + 50, y * 16 + 50, 2) * 0.35;
  }), (h, x, y) => {
    const green = smooth(0.55, 0.8, noise(x * 5, y * 5, 5)) * 0.14;
    const l = 0.32 + h * 0.68;
    return [l * (1 - green), l * 0.97, l * (0.9 - green)];
  });
}

/** Feathers: small rounded tips, each row lying over the next, with fine barbs. */
export function featherSurface(kit: Kit): Surface {
  const rows = 14;
  const height = (x: number, y: number): number => {
    let best = 0;
    for (let k = 0; k <= 1; k += 1) {
      const row = Math.floor(y * rows) + k;
      const cx = x * rows + (row % 2) * 0.5;
      const dx = cx - Math.floor(cx) - 0.5;
      const dy = y * rows - row;
      const edge = 0.9 - dx * dx * 2.6 - dy;
      if (edge > 0 && dy > -1) best = Math.max(best, 0.35 + dy * 0.24 + smooth(0, 0.3, edge) * 0.3 + (k === 0 ? 0.1 : 0));
    }
    return best + noise(x * 120, y * 30, 0) * 0.14;
  };
  return pair(kit, 256, height, (h) => { const l = 0.62 + h * 0.42; return [l, l, l]; });
}

/** Draws on a clear square: for leaves and grass cut out of a card. What is clear keeps the drawing's middle colour, so no dark rim shows. */
function cutout(kit: Kit, size: number, draw: (ctx: CanvasRenderingContext2D, size: number) => void): THREE.DataTexture {
  const data = new Uint8Array(size * size * 4);
  const ctx = kit.canvas2d(size, size).getContext('2d');
  if (ctx) {
    draw(ctx, size);
    const drawn = ctx.getImageData(0, 0, size, size).data;
    const sum = [0, 0, 0, 0];
    for (let i = 0; i < drawn.length; i += 4) if (drawn[i + 3] > 200) { sum[0] += drawn[i]; sum[1] += drawn[i + 1]; sum[2] += drawn[i + 2]; sum[3] += 1; }
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        const from = ((size - 1 - y) * size + x) * 4;
        const to = (y * size + x) * 4;
        const solid = drawn[from + 3] > 100;
        for (let k = 0; k < 3; k += 1) data[to + k] = solid || sum[3] === 0 ? drawn[from + k] : sum[k] / sum[3];
        data[to + 3] = drawn[from + 3];
      }
    }
  }
  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = kit.quality === 'low' ? 1 : 2;
  texture.needsUpdate = true;
  return texture;
}

const grey = (l: number): string => { const n = Math.round(clamp(l, 0, 1) * 255); return `rgb(${n}, ${n}, ${Math.round(n * 0.86)})`; };

/** A bunch of leaves on their twigs. Tinted by whatever it is laid on. */
export function leafCard(kit: Kit): THREE.Texture {
  const rand = seeded(311);
  return cutout(kit, 256, (ctx, size) => {
    for (let i = 0; i < 118; i += 1) {
      const back = i / 118;
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * size * 0.4;
      const long = size * (0.075 + rand() * 0.04);
      ctx.save();
      ctx.translate(size / 2 + Math.cos(a) * r, size / 2 + Math.sin(a) * r * 0.92);
      ctx.rotate(a + (rand() - 0.5) * 1.8);
      const light = 0.42 + back * 0.42 + rand() * 0.16;
      ctx.fillStyle = grey(light);
      ctx.beginPath();
      ctx.moveTo(-long, 0);
      ctx.quadraticCurveTo(-long * 0.1, -long * 0.62, long, 0);
      ctx.quadraticCurveTo(-long * 0.1, long * 0.62, -long, 0);
      ctx.fill();
      ctx.strokeStyle = grey(light * 0.72);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-long * 0.9, 0);
      ctx.lineTo(long * 0.8, 0);
      ctx.stroke();
      ctx.restore();
    }
  });
}

/** A tuft of meadow grass, some of it gone to seed. */
export function grassCard(kit: Kit): THREE.Texture {
  const rand = seeded(87);
  return cutout(kit, 256, (ctx, size) => {
    for (let i = 0; i < 64; i += 1) {
      const x = size * (0.2 + rand() * 0.6);
      const tall = size * (0.35 + rand() * 0.6) * (1 - Math.abs(x / size - 0.5) * 0.7);
      const lean = (x - size / 2) * 0.6 + (rand() - 0.5) * size * 0.24;
      const wide = 2.6 + rand() * 3.4;
      ctx.fillStyle = grey(0.4 + (i / 64) * 0.36 + rand() * 0.16);
      ctx.beginPath();
      ctx.moveTo(x - wide, size);
      ctx.quadraticCurveTo(x - wide * 0.6, size - tall * 0.6, x + lean, size - tall);
      ctx.quadraticCurveTo(x + wide, size - tall * 0.55, x + wide, size);
      ctx.fill();
      if (i % 9 === 0) {
        for (let k = 0; k < 6; k += 1) {
          ctx.beginPath();
          ctx.ellipse(x + lean * (1 - k * 0.035), size - tall + k * 6, 3.4, 5, lean * 0.004, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  });
}

/** A soft dark round, clear at the rim. */
export function softPatch(kit: Kit): THREE.Texture {
  return cutout(kit, 64, (ctx, size) => {
    const fade = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    for (let i = 0; i <= 8; i += 1) { const t = i / 8; fade.addColorStop(t, `rgba(0, 0, 0, ${((1 - t) * (1 - t) * (1 + t * 0.8)).toFixed(3)})`); }
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, size, size);
  });
}

/** Turf and leaves seen from a distance. */
export function turfSurface(kit: Kit): Surface {
  return pair(kit, 256, (x, y) => fbm(x * 12, y * 12, 4, 12) * 0.7 + noise(x * 90, y * 90, 90) * 0.4, (h) => [0.42 + h * 0.55, 0.45 + h * 0.55, 0.36 + h * 0.5]);
}

/** A soft round light, for glints. */
export function glowTexture(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 64, true, (x, y) => {
    const d = clamp(1 - Math.hypot(x - 0.5, y - 0.5) * 2, 0, 1);
    const a = d * d * d;
    return [a, a, a];
  });
}

/** A mild sky for everything to reflect. The day's own light does the lighting. */
export function skyReflection(kit: Kit): THREE.Texture {
  const scene = new THREE.Scene();
  const dome = new THREE.SphereGeometry(20, 24, 16);
  const colors = new Float32Array(dome.attributes.position.count * 3);
  const c = new THREE.Color();
  const low = new THREE.Color(0x3d4a2a);
  const mid = new THREE.Color(0xe6e2d0);
  const high = new THREE.Color(0x6f9cc8);
  for (let i = 0; i < dome.attributes.position.count; i += 1) {
    const h = dome.attributes.position.getY(i) / 20;
    if (h < 0) c.copy(mid).lerp(low, smooth(0, 0.16, -h)); else c.copy(mid).lerp(high, smooth(0, 0.7, h));
    c.toArray(colors, i * 3);
  }
  dome.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  scene.add(new THREE.Mesh(dome, new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true })));
  const lamp = new THREE.MeshBasicMaterial();
  lamp.color.setRGB(7, 6.4, 5.4);
  const sun = new THREE.Mesh(new THREE.SphereGeometry(2.6, 12, 8), lamp);
  sun.position.set(8, 13, 9);
  scene.add(sun);
  const generator = new THREE.PMREMGenerator(kit.renderer);
  const texture = generator.fromScene(scene, 0.04).texture;
  generator.dispose();
  return texture;
}
