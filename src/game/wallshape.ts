// The shape of the wall as numbers. Everything that lives on it (the moss, the
// snail, the drips) moves in two coordinates: u along the wall, and v up the
// face, over the rounded coping and across the flat of it. This file turns
// (u, v) into a place in the world.
//
// One unit is about ten centimetres, so the wall stands a metre and a half.
import * as THREE from 'three';
import { clamp, fbm, mix, noise, seeded, smooth } from './math';

export const HALF = 26;
export const FACE = 13;
export const ROUND = 1.3;
const ARC = (ROUND * Math.PI) / 2;
const DEPTH = 4.2;
export const V_TOP = FACE + ARC;
export const V_FAR = V_TOP + DEPTH;
export const V_BACK = V_FAR + ARC;
export const V_END = V_BACK + FACE;
/** Where the moss can go: from just above the grass to the far edge of the coping. */
export const V_MIN = 0.6;
export const V_MAX = V_FAR + 0.5;
export const U_LIMIT = HALF - 1;

interface Outline { y: number; z: number; ny: number; nz: number }

function outline(v: number, out: Outline): void {
  const slope = 0.06;
  if (v <= FACE) {
    out.y = v; out.z = DEPTH / 2 + ROUND + (FACE - v) * slope; out.ny = slope; out.nz = 1;
  } else if (v < V_TOP) {
    const a = (v - FACE) / ROUND;
    out.y = FACE + Math.sin(a) * ROUND; out.z = DEPTH / 2 + Math.cos(a) * ROUND; out.ny = Math.sin(a); out.nz = Math.cos(a);
  } else if (v <= V_FAR) {
    out.y = FACE + ROUND; out.z = DEPTH / 2 - (v - V_TOP); out.ny = 1; out.nz = 0;
  } else if (v < V_BACK) {
    const a = (v - V_FAR) / ROUND;
    out.y = FACE + Math.cos(a) * ROUND; out.z = -DEPTH / 2 - Math.sin(a) * ROUND; out.ny = Math.cos(a); out.nz = -Math.sin(a);
  } else {
    out.y = FACE - (v - V_BACK); out.z = -DEPTH / 2 - ROUND - (v - V_BACK) * slope; out.ny = slope; out.nz = -1;
  }
}

/** How tall the wall stands here, as a share of its full height. The right-hand end has fallen away. */
export function crown(u: number): number {
  return 1 + Math.sin(u * 0.23 + 0.8) * 0.022 - smooth(16.5, 25, u) * 0.34 - smooth(19.5, 20.6, u) * 0.05;
}

interface Course { v0: number; v1: number; joints: number[]; tones: number[] }

const courses: Course[] = [];
{
  const rand = seeded(4117);
  const row = (v0: number, v1: number, short: number, long: number): void => {
    const joints: number[] = [-HALF - 3];
    const tones: number[] = [];
    while (joints[joints.length - 1] < HALF + 3) {
      joints.push(joints[joints.length - 1] + mix(short, long, rand()));
      tones.push(rand());
    }
    courses.push({ v0, v1, joints, tones });
  };
  const heights = [2.5, 1.7, 2.3, 1.5, 2.1, 1.3, 1.4];
  let v = -0.4;
  heights.forEach((h, i) => {
    row(i === 0 ? -3 : v, v + h, 2.2 + h * 0.5, 3.4 + h * 1.3);
    v += h;
  });
  row(v, V_BACK + 0.4, 3.6, 5.6); // the coping: one long stone from front to back
  v = V_BACK + 0.4;
  while (v < V_END + 1) {
    const h = 1.5 + rand();
    row(v, v + h, 3, 6);
    v += h;
  }
}

export interface Relief {
  /** How far the stone stands out from the wall's plane. */
  h: number;
  /** A number of its own for each stone, 0 to 1. */
  tone: number;
  /** 1 down in the joint between stones, 0 on a stone. */
  joint: number;
}

export function relief(u: number, v: number, out: Relief): Relief {
  const uu = u + (noise(u * 0.4 + 9, v * 0.4) - 0.5) * 1.2;
  const vv = v + (noise(u * 0.24 + 60, v * 0.22) - 0.5) * 1.9 * smooth(0, 3, v) * smooth(V_BACK, FACE, v) + (noise(u * 0.7 + 20, v * 0.6) - 0.5) * 0.35;
  let course = courses[0];
  for (const c of courses) if (vv >= c.v0) course = c;
  let i = 0;
  while (i < course.tones.length - 1 && uu > course.joints[i + 1]) i += 1;
  const ex = Math.min(uu - course.joints[i], course.joints[i + 1] - uu);
  const ey = Math.min(vv - course.v0, course.v1 - vv);
  const r = 0.55;
  const d = ex < r && ey < r ? r - Math.hypot(r - ex, r - ey) : Math.min(ex, ey);
  const on = smooth(0.04, 0.34, d);
  out.tone = course.tones[i];
  out.joint = 1 - on;
  const rough = (fbm(u * 0.9 + 3, v * 0.9 + 7, 3) - 0.5) * 0.36;
  // No stone sits quite square: each leans a little out at one side and at its foot or its head.
  const across = (uu - (course.joints[i] + course.joints[i + 1]) / 2) * ((out.tone * 5.1) % 1 - 0.5) * 0.12;
  const down = clamp(vv - (course.v0 + course.v1) / 2, -1.4, 1.4) * ((out.tone * 9.7) % 1 - 0.5) * 0.3;
  out.h = mix(-0.3, (out.tone * 7.3 % 1) * 0.42 - 0.06 + smooth(0, 1.2, d) * 0.08 + across + down, on) + rough;
  return out;
}

const line: Outline = { y: 0, z: 0, ny: 0, nz: 1 };
const bump: Relief = { h: 0, tone: 0, joint: 0 };

/** The point of the stone's surface at (u, v), lifted off it by `lift`. */
export function surface(u: number, v: number, target: THREE.Vector3, lift = 0): THREE.Vector3 {
  outline(v, line);
  const h = relief(u, v, bump).h + lift;
  return target.set(u, (line.y + line.ny * h) * crown(u), line.z + line.nz * h);
}

/** The same with the joints smoothed over, for things that glide across the stones. */
export function softSurface(u: number, v: number, target: THREE.Vector3, lift = 0): THREE.Vector3 {
  let h = relief(u, v, bump).h * 2;
  h += relief(u + 0.45, v, bump).h + relief(u - 0.45, v, bump).h + relief(u, v + 0.45, bump).h + relief(u, v - 0.45, bump).h;
  h = h / 6 + lift;
  outline(v, line);
  return target.set(u, (line.y + line.ny * h) * crown(u), line.z + line.nz * h);
}

export interface Frame {
  position: THREE.Vector3;
  /** Straight out from the stone. */
  normal: THREE.Vector3;
  /** Along the wall, toward greater u. */
  along: THREE.Vector3;
  /** Up the face, and on the coping toward the far edge. */
  up: THREE.Vector3;
}

export const makeFrame = (): Frame => ({ position: new THREE.Vector3(), normal: new THREE.Vector3(), along: new THREE.Vector3(), up: new THREE.Vector3() });
const before = new THREE.Vector3();

export function frameAt(u: number, v: number, out: Frame, soft: boolean, lift = 0): Frame {
  const step = soft ? 0.6 : 0.22;
  const at = soft ? softSurface : surface;
  out.along.copy(at(u + step, v, out.position)).sub(at(u - step, v, before)).normalize();
  out.up.copy(at(u, v + step, out.position)).sub(at(u, v - step, before)).normalize();
  out.normal.crossVectors(out.along, out.up).normalize();
  out.up.crossVectors(out.normal, out.along).normalize();
  at(u, v, out.position, lift);
  return out;
}

const basis = new THREE.Matrix4();
/** Stands an object on the wall: its y axis out from the stone, turned by `turn` about it. */
export function stand(frame: Frame, turn: number, target: THREE.Quaternion): THREE.Quaternion {
  const c = Math.cos(turn);
  const s = Math.sin(turn);
  const x = new THREE.Vector3().copy(frame.along).multiplyScalar(c).addScaledVector(frame.up, s);
  const z = new THREE.Vector3().crossVectors(x, frame.normal).normalize();
  basis.makeBasis(x, frame.normal, z);
  return target.setFromRotationMatrix(basis);
}

/** 0 on the face, 1 on the flat of the coping. */
export const topness = (v: number): number => clamp(smooth(FACE - 1.5, V_TOP + 0.4, v), 0, 1);
