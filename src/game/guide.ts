// What the player is told: one line at a time for notices, and one thing at a
// time for the objective. The first hour teaches by asking for the next small
// thing, and moves on by itself if the player would sooner do something else.
import type { Hud, InputState } from '../platform/kit/types';

interface Line { text: string; seconds: number; stale: number }

/** Notices wait their turn, so one never wipes out another half read. */
export class Notes {
  private waiting: Line[] = [];
  private left = 0;
  private clock = 0;

  constructor(private hud: Hud) {}

  clear(): void { this.waiting.length = 0; this.left = 0; }

  /** Says something now if nothing is being said, or after it. Dropped if it could not be said within `keeps` seconds. */
  say(text: string, seconds = 5, keeps = 9): void {
    if (this.waiting.some((l) => l.text === text)) return;
    this.waiting.push({ text, seconds, stale: this.clock + keeps });
  }

  /** Puts everything else aside. */
  now(text: string, seconds = 5): void { this.waiting.length = 0; this.left = seconds; this.hud.say(text, seconds); }

  update(dt: number): void {
    this.clock += dt;
    this.left -= dt;
    if (this.left > 0.4) return;
    while (this.waiting.length > 0) {
      const line = this.waiting.splice(0, 1)[0];
      if (line.stale < this.clock) continue;
      this.left = line.seconds + 0.4;
      this.hud.say(line.text, line.seconds);
      return;
    }
  }
}

/** Names a control the way the player in front of it knows it. */
export type Control = 'bloom' | 'plant' | 'shelter' | 'gaze';
const KEYS: Record<Control, { touch: string; pad: string; keys: string }> = {
  bloom: { touch: 'Bloom', pad: 'the right trigger', keys: 'left click or F' },
  plant: { touch: 'Plant', pad: 'A', keys: 'Space' },
  shelter: { touch: 'Shelter', pad: 'X', keys: 'E' },
  gaze: { touch: 'Gaze', pad: 'the left trigger', keys: 'right click or G' },
};
export function control(input: InputState, name: Control): string {
  const k = KEYS[name];
  return input.device === 'touch' ? k.touch : input.device === 'gamepad' ? k.pad : k.keys;
}

/** The same, short enough for the objective line. */
function brief(input: InputState, name: Control): string {
  if (input.device === 'keyboard' && name === 'bloom') return 'F';
  if (input.device === 'gamepad' && name === 'bloom') return 'RT';
  return control(input, name);
}

export interface Now {
  progress: number;
  time: number;
  rain: number;
  /** How far the player has crept, how much dew was drunk and how many buds were set by hand. */
  crept: number;
  dew: number;
  buds: number;
  drips: number;
  dripsLeft: number;
  dripsMet: boolean;
  flowersMet: boolean;
  plantsMet: boolean;
  carried: number;
  seedNear: boolean;
  canPlant: boolean;
  snailWants: boolean;
  snailInReach: boolean;
  snailNear: boolean;
  /** It has slept, and is on its way to something nobody has found. */
  snailLeads: boolean;
  fireflies: boolean;
  /** True when there are fireflies about the moss and closed buds for them to light. */
  canLight: boolean;
  firefliesMet: boolean;
}

export function objective(now: Now, input: InputState): string {
  if (now.progress > 0.955) return 'Rest. The day is done';
  if (now.snailWants && now.snailInReach) return `Hold ${brief(input, 'shelter')} to shelter the snail`;
  // The first minute, one step after another.
  if (now.time < 75) {
    if (now.crept < 1.6) return 'Creep along the stone';
    if (now.dew < 4 && now.progress < 0.14) return 'Drink the dew';
    if (now.drips === 0) return 'Grow to the nearest drip';
    if (now.buds < 5) return `Hold ${brief(input, 'bloom')} to set buds`;
  }
  if (now.fireflies && !now.firefliesMet) return 'Go up to the fireflies';
  if (now.rain > 0.2 && !now.flowersMet) return `Hold ${brief(input, 'bloom')}: flowers open in rain`;
  if (now.snailWants && now.snailNear) return 'Find the tired snail';
  if (now.carried > 0 && !now.plantsMet) return now.canPlant ? `Press ${brief(input, 'plant')} to plant a seed` : 'Find room to plant a seed';
  if (now.seedNear && !now.plantsMet) return 'Pick up the seed';
  if (now.dripsLeft > 0 && !now.dripsMet) return 'Grow to the next drip';
  if (now.carried > 0 && now.canPlant && now.progress < 0.8) return `Press ${brief(input, 'plant')} to plant a seed`;
  if (now.canLight) return 'Light the last buds';
  if (!now.flowersMet) return `Hold ${brief(input, 'bloom')} to set buds`;
  if (now.snailLeads) return 'Follow the snail';
  if (now.dripsLeft > 0) return 'Grow to the next drip';
  return 'Green the wall until dusk';
}
