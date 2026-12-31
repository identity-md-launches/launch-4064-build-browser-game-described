// The end of the day: a heading, a sentence and six lines, all taken from what
// the player did. There is no other way for a day to end.
import type { RunResult } from '../platform/kit/types';

export interface DayDone {
  aimsMet: number;
  aims: number;
  share: number;
  flowers: number;
  planted: number;
  grown: number;
  naps: number;
  drips: number;
  dripsAll: number;
  finds: number;
  findsAll: number;
  fireflies: number;
  snailAsleep: boolean;
}

export function summary(day: DayDone): RunResult {
  const title = day.aimsMet === day.aims ? 'A full day, well spent'
    : day.drips === day.dripsAll ? 'Water from end to end'
      : day.grown >= 5 ? 'A garden on a wall'
        : day.flowers > 300 ? 'A wall in flower'
          : day.naps > 2 ? 'Good company'
            : 'A quiet day';
  const light = day.fireflies > 1 ? `${day.fireflies} fireflies are still about you` : 'The first stars are out';
  const friend = day.snailAsleep ? 'and the snail is asleep in the moss.' : 'and the stone is still warm.';
  const lost = day.finds === 0 ? '' : day.finds === day.findsAll ? ' You found everything that was lost here.' : ` You found ${day.finds === 1 ? 'one lost thing' : `${day.finds} lost things`}.`;
  return {
    won: true,
    title,
    reason: `The sun is down. ${light}, ${friend}${lost}`,
    results: [
      { label: 'Aims met', value: `${day.aimsMet} of ${day.aims}` },
      { label: 'Wall covered', value: `${Math.round(day.share * 100)}%` },
      { label: 'Drips reached', value: `${day.drips} of ${day.dripsAll}` },
      { label: 'Flowers opened', value: String(day.flowers) },
      { label: 'Plants grown', value: day.planted === 0 ? 'None' : `${day.grown} of ${day.planted} set` },
      { label: 'Snail naps', value: String(day.naps) },
    ],
  };
}
