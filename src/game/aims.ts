// The day's five small aims. Each shows as a counter for as long as the day
// lasts. None has to be met, and one left alone costs nothing.
import type { Hud } from '../platform/kit/types';

export type AimId = 'drips' | 'flowers' | 'plants' | 'naps' | 'fireflies';

export interface Aim { id: AimId; label: string; goal: number; have: number; met: boolean; line: string }

const START: ReadonlyArray<{ id: AimId; label: string; goal: number; line: string }> = [
  { id: 'drips', label: 'Drips', goal: 5, line: 'Five drips reached. The moss has all the water it wants.' },
  { id: 'flowers', label: 'Flowers', goal: 150, line: 'A hundred and fifty flowers are open.' },
  { id: 'plants', label: 'Plants', goal: 4, line: 'Four seeds are planted. Watch what they turn into.' },
  { id: 'naps', label: 'Naps', goal: 2, line: 'The snail has slept twice in the moss.' },
  { id: 'fireflies', label: 'Fireflies', goal: 5, line: 'Five fireflies are going about with you.' },
];

export class Aims {
  readonly list: Aim[] = START.map((a) => ({ ...a, have: 0, met: false }));

  /** Whether there is room to say "done" in the labels: on a phone a met aim shows its count over its goal, 7/5. */
  private roomy = true;

  clear(): void { for (const a of this.list) { a.have = 0; a.met = false; } }

  get met(): number { return this.list.filter((a) => a.met).length; }

  isMet(id: AimId): boolean { return this.list.some((a) => a.id === id && a.met); }

  /** Counts, shows (as done, once it is met), and returns whatever has just been met. */
  update(count: Record<AimId, number>, hud: Hud): Aim[] {
    const fresh: Aim[] = [];
    for (const a of this.list) {
      a.have = count[a.id];
      if (!a.met && a.have >= a.goal) { a.met = true; fresh.push(a); }
    }
    // A counter keeps the label it was made with, so they are made again, in order, when a label changes.
    const roomy = hud.layout().shape === 'wide';
    const again = fresh.length > 0 || roomy !== this.roomy;
    this.roomy = roomy;
    if (again) for (const a of this.list) hud.counter(a.id, '', null);
    for (const a of this.list) hud.counter(a.id, a.met && roomy ? `${a.label} done` : a.label, a.met && roomy ? String(a.have) : `${a.have}/${a.goal}`);
    return fresh;
  }
}

/** The hour in a word, for the day's meter. */
export function hourName(progress: number): string {
  if (progress < 0.1) return 'Dawn';
  if (progress < 0.32) return 'Morning';
  if (progress < 0.52) return 'Midday';
  if (progress < 0.76) return 'Afternoon';
  if (progress < 0.93) return 'Evening';
  return 'Dusk';
}
