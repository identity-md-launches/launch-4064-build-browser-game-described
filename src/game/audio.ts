// Every sound, made here from oscillators and noise: wind and leaves, birds in
// the morning, crickets in the evening, the rain, a slow soft music under it
// all, and a note for each thing that happens. All notes come from one scale,
// so nothing the player does can sound wrong.
import type { Kit } from '../platform/kit/types';
import { clamp, mix } from './math';

export type SoundName = 'bud' | 'open' | 'join' | 'found' | 'tuck' | 'wake' | 'dusk' | 'empty' | 'dew' | 'seed' | 'plant' | 'grown' | 'aim' | 'firefly' | 'wren';

export interface SoundState {
  /** The share of the day gone by. */
  day: number;
  rain: number;
  /** 0 to 1: how fast the moss is creeping. */
  creep: number;
  /** 0 to 1: how much has been joined up, which fills out the music. */
  life: number;
  asleep: boolean;
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  play(name: SoundName): void;
  /** A drop landing. `near` is 0 to 1, `side` -1 to 1. */
  drip(note: number, near: number, side: number): void;
}

const ROOT = 174.61;
/** Steps of a pentatonic scale, in semitones. */
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28];
const pitch = (step: number, octave = 0): number => ROOT * Math.pow(2, SCALE[clamp(Math.round(step), 0, SCALE.length - 1)] / 12 + octave);
const CHORDS: number[][] = [[0, 7, 12, 16], [-3, 4, 9, 14], [-5, 2, 7, 14], [-8, 4, 7, 12]];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const dry = ctx.createGain();
  dry.gain.value = 0.9;
  dry.connect(out);

  const room = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 3), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = room.getChannelData(channel);
    for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3.4);
  }
  const echo = ctx.createConvolver();
  echo.buffer = room;
  const wet = ctx.createGain();
  wet.gain.value = 0.34;
  echo.connect(wet).connect(out);

  const hiss = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
  const samples = hiss.getChannelData(0);
  for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;

  /** A band of looping noise with its own level. */
  const band = (type: BiquadFilterType, frequency: number, q: number): { gain: GainNode; filter: BiquadFilterNode } => {
    const source = ctx.createBufferSource();
    source.buffer = hiss;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    source.connect(filter).connect(gain).connect(dry);
    source.start(0, Math.random() * 2);
    return { gain, filter };
  };
  const wind = band('bandpass', 340, 0.6);
  const leaves = band('bandpass', 2600, 0.5);
  const patter = band('highpass', 2400, 0.3);
  const downpour = band('lowpass', 620, 0.4);
  const rustle = band('bandpass', 1500, 1.1);

  /** One note with a soft edge. */
  const tone = (type: OscillatorType, frequency: number, at: number, attack: number, length: number, level: number, side: number, reach: number): void => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = frequency;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.linearRampToValueAtTime(level, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + attack + length);
    const pan = ctx.createStereoPanner();
    pan.pan.value = clamp(side, -1, 1);
    osc.connect(gain).connect(pan);
    pan.connect(dry);
    if (reach > 0) { const send = ctx.createGain(); send.gain.value = reach; pan.connect(send).connect(echo); }
    osc.start(at);
    osc.stop(at + attack + length + 0.05);
  };
  /** A plucked wooden key: a sine with a quick high partial. */
  const key = (frequency: number, at: number, level: number, side: number): void => {
    tone('sine', frequency, at, 0.006, 1.5, level, side, 0.8);
    tone('sine', frequency * 3.01, at, 0.003, 0.22, level * 0.28, side, 0.3);
  };
  const drop = (frequency: number, at: number, level: number, side: number): void => {
    const osc = ctx.createOscillator();
    osc.frequency.setValueAtTime(frequency * 0.72, at);
    osc.frequency.exponentialRampToValueAtTime(frequency * 1.5, at + 0.06);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.linearRampToValueAtTime(level, at + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.2);
    const pan = ctx.createStereoPanner();
    pan.pan.value = clamp(side, -1, 1);
    osc.connect(gain).connect(pan);
    pan.connect(dry);
    pan.connect(echo);
    osc.start(at);
    osc.stop(at + 0.25);
    tone('sine', frequency * 1.5, at + 0.05, 0.01, 0.9, level * 0.35, side, 1);
  };
  const chirp = (at: number, side: number, level: number): void => {
    const base = 2300 + Math.random() * 1700;
    const notes = 2 + Math.floor(Math.random() * 5);
    const shape = Math.random();
    for (let i = 0; i < notes; i += 1) {
      const t = at + i * (0.09 + shape * 0.08);
      const osc = ctx.createOscillator();
      const f = base * (1 + Math.sin(i * 1.9 + shape * 6) * 0.16);
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.exponentialRampToValueAtTime(f * (shape > 0.5 ? 1.25 : 0.8), t + 0.07);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(level, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      const pan = ctx.createStereoPanner();
      pan.pan.value = side;
      osc.connect(gain).connect(pan);
      pan.connect(dry);
      pan.connect(echo);
      osc.start(t);
      osc.stop(t + 0.12);
    }
  };
  const cricket = (at: number, side: number, level: number): void => {
    for (let i = 0; i < 3; i += 1) tone('triangle', 4300 + side * 260, at + i * 0.055, 0.008, 0.04, level, side, 0.15);
  };

  let clock = 0;
  let nextChord = 1;
  let chord = 0;
  let nextNote = 3;
  let nextBird = 1.5;
  let nextCricket = 0.5;
  let step = 5;
  let lastBud = 0;
  let lastDew = 0;
  let dewStep = 0;
  let fly = 0;

  return {
    update(dt, state) {
      clock += dt;
      const now = ctx.currentTime;
      const set = (param: AudioParam, value: number): void => { param.setTargetAtTime(value, now, 0.3); };
      const gust = 0.5 + 0.5 * Math.sin(clock * 0.23) * Math.sin(clock * 0.41 + 1);
      set(wind.gain.gain, 0.035 + gust * 0.04 + state.rain * 0.03);
      set(wind.filter.frequency, 260 + gust * 260);
      set(leaves.gain.gain, 0.004 + gust * gust * 0.016);
      set(patter.gain.gain, state.rain * 0.055);
      set(downpour.gain.gain, state.rain * 0.11);
      set(rustle.gain.gain, state.creep * (0.012 + 0.01 * Math.sin(clock * 11)));

      // The music: a held chord, and single notes wandering over it.
      if (clock >= nextChord) {
        const hold = 9;
        const notes = CHORDS[chord % CHORDS.length];
        chord += 1;
        nextChord = clock + hold;
        const late = state.day > 0.85 ? -0.5 : 0;
        notes.forEach((n, i) => {
          if (i === 3 && state.life < 0.2) return;
          tone('triangle', (ROOT / 2) * Math.pow(2, n / 12), now + i * 0.16, 3.4, hold - 1.5, 0.026 + (i === 0 ? 0.012 : 0) + late * 0.01, (i - 1.5) * 0.35, 0.6);
        });
        if (state.asleep) tone('sine', ROOT / 2, now, 3, hold - 2, 0.03, 0, 0.4);
      }
      if (clock >= nextNote) {
        nextNote = clock + mix(3.4, 1.3, state.life) * (0.6 + Math.random() * 1.1);
        step = clamp(step + Math.round((Math.random() - 0.5) * 5), 1, 11);
        key(pitch(step), now, 0.034 + state.life * 0.012, (Math.random() - 0.5) * 1.1);
        if (Math.random() < 0.22 + state.life * 0.25) key(pitch(step + 2), now + 0.32, 0.024, (Math.random() - 0.5) * 1.1);
      }

      // Birds: a chorus at dawn, a few through the day, one or two at dusk. Quiet in the rain.
      if (clock >= nextBird) {
        const chorus = state.day < 0.14 ? 1 - state.day * 4 : state.day > 0.78 && state.day < 0.94 ? 0.6 : 0.22;
        nextBird = clock + (0.7 + Math.random() * 3.2) / Math.max(0.12, chorus);
        if (state.rain < 0.3) chirp(now + 0.02, Math.random() * 1.8 - 0.9, 0.012 + Math.random() * 0.02);
      }
      if (clock >= nextCricket) {
        nextCricket = clock + 0.5 + Math.random() * 0.35;
        const late = clamp((state.day - 0.84) * 8, 0, 1) * (1 - state.rain);
        if (late > 0.05) cricket(now + 0.02, Math.random() < 0.5 ? -0.6 : 0.5, 0.013 * late);
      }
    },
    drip(note, near, side) {
      if (near <= 0.02) return;
      drop(pitch(4 + note, 1), ctx.currentTime + 0.01, 0.1 * near, side);
    },
    play(name) {
      const now = ctx.currentTime + 0.01;
      if (name === 'bud') {
        if (now - lastBud < 0.07) return;
        lastBud = now;
        tone('sine', pitch(3 + Math.random() * 5, 1), now, 0.005, 0.18, 0.024, Math.random() - 0.5, 0.4);
      } else if (name === 'open') {
        if (now - lastBud < 0.09) return;
        lastBud = now;
        key(pitch(5 + Math.random() * 7, 1), now, 0.032, (Math.random() - 0.5) * 1.2);
      } else if (name === 'join') {
        [0, 2, 3, 5, 7, 10].forEach((n, i) => key(pitch(n), now + i * 0.11, 0.09, (i - 2.5) * 0.22));
        tone('triangle', pitch(0, -1), now, 0.5, 3.4, 0.07, 0, 0.6);
      } else if (name === 'found') {
        [7, 9, 12].forEach((n, i) => key(pitch(n), now + i * 0.14, 0.07, 0.1 * i));
      } else if (name === 'tuck') {
        [7, 5, 3, 0].forEach((n, i) => key(pitch(n), now + i * 0.24, 0.065, 0));
        tone('sine', pitch(0, -1), now + 0.4, 0.8, 3, 0.08, 0, 0.5);
      } else if (name === 'wake') {
        [3, 5, 8].forEach((n, i) => key(pitch(n), now + i * 0.16, 0.05, 0.2));
      } else if (name === 'dusk') {
        [0, 3, 5, 8, 10].forEach((n, i) => key(pitch(n), now + i * 0.5, 0.075, (i - 2) * 0.2));
        tone('triangle', pitch(0, -1), now, 2, 7, 0.08, 0, 0.8);
      } else if (name === 'dew') {
        if (now - lastDew < 0.05) return;
        lastDew = now;
        dewStep = (dewStep + 1) % 6;
        drop(pitch(5 + dewStep, 1), now, 0.045, (Math.random() - 0.5) * 0.8);
      } else if (name === 'seed') {
        [6, 8, 11].forEach((n, i) => key(pitch(n), now + i * 0.08, 0.05, (i - 1) * 0.3));
      } else if (name === 'plant') {
        [2, 0].forEach((n, i) => tone('triangle', pitch(n, -1), now + i * 0.13, 0.012, 0.5, 0.11, 0, 0.3));
        [5, 7, 9].forEach((n, i) => key(pitch(n), now + 0.45 + i * 0.12, 0.05, (i - 1) * 0.25));
      } else if (name === 'grown') {
        [0, 3, 5, 7, 9, 12].forEach((n, i) => key(pitch(n), now + i * 0.17, 0.06, (i - 2.5) * 0.2));
        tone('triangle', pitch(3, -1), now, 0.9, 3, 0.05, 0, 0.7);
      } else if (name === 'aim') {
        [[0, 5], [3, 8], [5, 10], [7, 12]].forEach((two, i) => two.forEach((n) => key(pitch(n), now + i * 0.2, 0.06, (i - 1.5) * 0.25)));
        tone('triangle', pitch(0, -1), now, 0.4, 4, 0.08, 0, 0.8);
      } else if (name === 'firefly') {
        fly = (fly + 1) % 6;
        key(pitch(4 + fly, 1), now, 0.045, (Math.random() - 0.5));
        key(pitch(6 + fly, 1), now + 0.16, 0.03, (Math.random() - 0.5));
      } else if (name === 'wren') {
        // Loud for its size: a quick run up, a rattle, and a last sweet note.
        for (let i = 0; i < 17; i += 1) {
          const trill = i > 6 && i < 14;
          tone('sine', trill ? 3500 + (i % 2) * 520 : 2700 + ((i * 7) % 5) * 330, now + i * (trill ? 0.062 : 0.095) + (trill ? 0.2 : i >= 14 ? 0.0 : 0), 0.008, trill ? 0.045 : 0.075, 0.022, 0.25, 0.5);
        }
      } else {
        tone('sine', pitch(0), now, 0.01, 0.25, 0.03, 0, 0.3);
      }
    },
  };
}
