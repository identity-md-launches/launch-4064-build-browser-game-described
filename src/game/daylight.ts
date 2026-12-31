// The day: where the sun is, what colour the light and the sky are, and when it
// rains. Everything is read from one number, the share of the day gone by.
import * as THREE from 'three';
import { clamp, mix, smooth, type Rand } from './math';

export interface Daylight {
  sun: THREE.Vector3;
  sunColor: THREE.Color;
  sunPower: number;
  zenith: THREE.Color;
  horizon: THREE.Color;
  bounce: THREE.Color;
  fill: number;
  /** 0 by day, 1 when the stars are out. */
  night: number;
}

interface Hour { at: number; zenith: THREE.Color; horizon: THREE.Color; sun: THREE.Color; power: number; fill: number }
const hour = (at: number, zenith: number, horizon: number, sun: number, power: number, fill: number): Hour =>
  ({ at, zenith: new THREE.Color(zenith), horizon: new THREE.Color(horizon), sun: new THREE.Color(sun), power, fill });

const HOURS: Hour[] = [
  hour(0, 0x5c7199, 0xf0b594, 0xffc09a, 2.5, 1.05),
  hour(0.12, 0x6f9ac4, 0xf4d9b4, 0xffd6a8, 3.2, 1.05),
  hour(0.35, 0x4f8fcb, 0xcfe3e6, 0xfff0d6, 3.5, 1.1),
  hour(0.6, 0x4c89c4, 0xd6e4df, 0xfff1d8, 3.4, 1.1),
  hour(0.74, 0x6188b4, 0xf3d6a6, 0xffcd8a, 3.1, 1),
  hour(0.83, 0x54628f, 0xf2a878, 0xffa968, 2.5, 0.9),
  hour(0.91, 0x39477a, 0xb9788a, 0xe07a66, 1.05, 0.78),
  hour(1, 0x1d2a55, 0x55567f, 0xa9b8ec, 0.75, 0.82),
];

const GREY_HIGH = new THREE.Color(0x76858f);
const GREY_LOW = new THREE.Color(0xa9b6b8);
const EARTH = new THREE.Color(0x4a5230);

export const makeDaylight = (): Daylight => ({
  sun: new THREE.Vector3(), sunColor: new THREE.Color(), sunPower: 1, zenith: new THREE.Color(), horizon: new THREE.Color(), bounce: new THREE.Color(), fill: 1, night: 0,
});

/** Fills `out` for the share of the day `p`, with `cloud` from 0 (clear) to 1 (raining). */
export function daylight(p: number, cloud: number, out: Daylight): void {
  let i = 0;
  while (i < HOURS.length - 2 && p > HOURS[i + 1].at) i += 1;
  const a = HOURS[i];
  const b = HOURS[i + 1];
  const t = clamp((p - a.at) / (b.at - a.at), 0, 1);
  const angle = mix(0.16, Math.PI - 0.1, p);
  // The sun crosses in front of the wall, so its face is lit all day: raking from the right at dawn, from the left at dusk.
  out.sun.set(Math.cos(angle) * 1.15, Math.sin(angle) * 0.95 + 0.08, 0.85).normalize();
  out.sunColor.copy(a.sun).lerp(b.sun, t);
  out.sunPower = mix(a.power, b.power, t) * (1 - cloud * 0.82);
  const dim = mix(1, 0.72, smooth(0.8, 1, p));
  out.zenith.copy(a.zenith).lerp(b.zenith, t);
  out.horizon.copy(a.horizon).lerp(b.horizon, t);
  const grey = cloud * 0.8;
  out.zenith.lerp(GREY_HIGH, grey).multiplyScalar(mix(1, dim, grey));
  out.horizon.lerp(GREY_LOW, grey).multiplyScalar(mix(1, dim, grey));
  out.bounce.copy(EARTH).lerp(out.horizon, 0.25);
  out.fill = mix(a.fill, b.fill, t) * (1 - cloud * 0.1);
  out.night = smooth(0.82, 0.97, p);
}

export interface Shower { from: number; to: number }

/** Two showers a day, never quite at the same hour. */
export function forecast(rand: Rand): Shower[] {
  const first = 0.25 + rand() * 0.05;
  const second = 0.55 + rand() * 0.05;
  return [{ from: first, to: first + 0.13 }, { from: second, to: second + 0.14 }];
}

/** How hard it rains (0 to 1) and how cloudy it is, which comes a little sooner and goes a little later. */
export function weather(p: number, showers: Shower[]): { rain: number; cloud: number } {
  let rain = 0;
  let cloud = 0;
  for (const s of showers) {
    rain = Math.max(rain, smooth(s.from, s.from + 0.02, p) * (1 - smooth(s.to - 0.025, s.to, p)));
    cloud = Math.max(cloud, smooth(s.from - 0.05, s.from + 0.01, p) * (1 - smooth(s.to - 0.02, s.to + 0.04, p)));
  }
  return { rain, cloud };
}

/** How bright the rainbow is: it comes as the second shower goes, while the sun is still up. */
export function rainbow(p: number, showers: Shower[]): number {
  const last = showers[showers.length - 1];
  return last ? smooth(last.to - 0.03, last.to + 0.02, p) * (1 - smooth(last.to + 0.07, last.to + 0.13, p)) : 0;
}
