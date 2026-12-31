// What the game draws over the view: a small mark toward the next drip, the
// snail when it wants a bed, a seed or a firefly, and the ring that fills while the moss
// closes over it. Placed from the kit's own layout, read every frame, so it
// never sits on the kit's pieces or runs off the view.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';
import { clamp } from './math';

export type MarkKind = 'drip' | 'snail' | 'seed' | 'firefly';
export interface Mark { at: THREE.Vector3; kind: MarkKind; strength: number }

const COLOURS: Record<MarkKind, string> = { drip: '#d9f3f7', snail: '#ffe2ad', seed: '#fff8e6', firefly: '#dcff8a' };

const point = new THREE.Vector3();

export function clearOverlay(canvas: HTMLCanvasElement): void {
  canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
}

function drawDrop(ctx: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  ctx.beginPath();
  ctx.moveTo(x, y - r * 1.5);
  ctx.bezierCurveTo(x + r * 0.5, y - r * 0.6, x + r, y - r * 0.1, x + r, y + r * 0.3);
  ctx.arc(x, y + r * 0.3, r, 0, Math.PI);
  ctx.bezierCurveTo(x - r, y - r * 0.1, x - r * 0.5, y - r * 0.6, x, y - r * 1.5);
  ctx.closePath();
}

function drawSnail(ctx: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  ctx.beginPath();
  for (let a = 0; a < Math.PI * 4.4; a += 0.25) {
    const s = r * 0.95 * (1 - a / (Math.PI * 5));
    const px = x + Math.cos(-a + 1.4) * s;
    const py = y - r * 0.2 + Math.sin(-a + 1.4) * s;
    if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.moveTo(x - r * 1.2, y + r * 0.82);
  ctx.lineTo(x + r * 1.1, y + r * 0.82);
  ctx.quadraticCurveTo(x + r * 1.55, y + r * 0.7, x + r * 1.5, y - r * 0.15);
}

function drawSeed(ctx: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  ctx.beginPath();
  for (let i = -3; i <= 3; i += 1) {
    const a = -Math.PI / 2 + i * 0.42;
    ctx.moveTo(x, y + r * 0.35);
    ctx.lineTo(x + Math.cos(a) * r * 1.25, y + r * 0.35 + Math.sin(a) * r * 1.35);
  }
  ctx.moveTo(x, y + r * 0.35);
  ctx.lineTo(x, y + r * 1.35);
}

function drawFirefly(ctx: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    ctx.moveTo(x + Math.cos(a) * r * 0.85, y + Math.sin(a) * r * 0.85);
    ctx.lineTo(x + Math.cos(a) * r * 1.35, y + Math.sin(a) * r * 1.35);
  }
  ctx.moveTo(x + r * 0.38, y);
  ctx.arc(x, y, r * 0.38, 0, Math.PI * 2);
}

export function drawOverlay(canvas: HTMLCanvasElement, layout: HudLayout, camera: THREE.PerspectiveCamera, marks: Mark[], ring: { at: THREE.Vector3; part: number } | null, clock: number, still: boolean): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const { free } = layout;
  const margin = layout.shape === 'wide' ? 35 : 32;
  const l = free.left + margin;
  const r = free.right - margin;
  const t = free.top + margin;
  const b = free.bottom - margin;
  if (r - l < 40 || b - t < 40) return;
  const size = layout.shape === 'wide' ? 9 : 8;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const used: Array<{ x: number; y: number }> = [];
  for (const mark of marks) {
    if (mark.strength <= 0.02) continue;
    point.copy(mark.at).project(camera);
    const behind = point.z > 1;
    let x = (point.x * 0.5 + 0.5) * layout.width * (behind ? -1 : 1) + (behind ? layout.width : 0);
    let y = (-point.y * 0.5 + 0.5) * layout.height - size * 4.4;
    if (behind) y = b;
    const inside = !behind && x > l && x < r && y > t && y < b;
    const toX = x;
    const toY = y;
    x = clamp(x, l, r);
    y = clamp(y, t, b);
    // Two marks pushed to the same spot on the edge stand one above the other.
    for (const other of used) if (Math.hypot(other.x - x, other.y - y) < size * 4.5) y = y + size * 4.5 > b ? other.y - size * 4.5 : other.y + size * 4.5;
    y = clamp(y, t, b);
    used.push({ x, y });
    const bob = still ? 0 : Math.sin(clock * 2.4) * 2;
    ctx.save();
    ctx.globalAlpha = clamp(mark.strength, 0, 1);
    ctx.beginPath();
    ctx.arc(x, y + bob, size * 1.95, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(16, 24, 14, 0.55)';
    ctx.fill();
    if (mark.kind === 'drip') {
      drawDrop(ctx, x, y + bob + 1, size * 0.72);
      ctx.fillStyle = COLOURS.drip;
      ctx.fill();
    } else {
      if (mark.kind === 'snail') drawSnail(ctx, x - 1, y + bob, size * 0.78);
      else if (mark.kind === 'seed') drawSeed(ctx, x, y + bob, size * 0.9);
      else drawFirefly(ctx, x, y + bob, size * 0.95);
      ctx.strokeStyle = COLOURS[mark.kind];
      ctx.lineWidth = mark.kind === 'seed' ? 1.4 : 1.8;
      ctx.stroke();
    }
    if (!inside) {
      const a = Math.atan2(toY - y, toX - x);
      const reach = size * 2.6;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a - 0.28) * reach, y + bob + Math.sin(a - 0.28) * reach);
      ctx.lineTo(x + Math.cos(a) * (reach + 6), y + bob + Math.sin(a) * (reach + 6));
      ctx.lineTo(x + Math.cos(a + 0.28) * reach, y + bob + Math.sin(a + 0.28) * reach);
      ctx.strokeStyle = COLOURS[mark.kind];
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }
    ctx.restore();
  }

  if (ring && ring.part > 0) {
    point.copy(ring.at).project(camera);
    if (point.z < 1) {
      // The ring is wider than a mark, so it keeps a little further in.
      const x = clamp((point.x * 0.5 + 0.5) * layout.width, l + 6, r - 6);
      const y = clamp((-point.y * 0.5 + 0.5) * layout.height, t + 6, b - 6);
      ctx.lineWidth = 5;
      ctx.strokeStyle = 'rgba(16, 24, 14, 0.5)';
      ctx.beginPath();
      ctx.arc(x, y, 30, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#cbe86b';
      ctx.beginPath();
      ctx.arc(x, y, 30, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(ring.part, 0, 1));
      ctx.stroke();
    }
  }
}
