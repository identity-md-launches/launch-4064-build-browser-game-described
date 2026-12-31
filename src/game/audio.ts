// Every sound, made here from oscillators and noise. Under it all: wind, leaves,
// rain, running water, birds in the morning, bees at midday, crickets and an owl
// in the evening, and a slow music that keeps to one scale, so that a note for
// anything the player does always sits with it.
import type { Kit } from '../platform/kit/types';
import { clamp, mix, smooth } from './math';

export type SoundName = 'bud' | 'open' | 'join' | 'found' | 'tuck' | 'wake' | 'dusk' | 'empty' | 'dew' | 'seed' | 'plant' | 'grown' | 'aim' | 'firefly' | 'wren' | 'wings';

export interface SoundState {
  /** The share of the day gone by. */
  day: number;
  rain: number;
  /** 0 to 1: how fast the moss is creeping. */
  creep: number;
  /** 0 to 1: how much has been joined up, which fills out the music. */
  life: number;
  asleep: boolean;
  /** 0 to 1: how near running water is. */
  water: number;
  /** 0 to 1: how much is in flower, which brings the bees. */
  flowers: number;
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
/** Held chords, in semitones: a bright set for the day, a darker one from evening on. */
const DAY: number[][] = [[0, 7, 12, 16], [-3, 4, 9, 14], [-5, 2, 7, 14], [-8, 4, 7, 12]];
const EVENING: number[][] = [[-3, 4, 9, 12], [-8, -1, 4, 7], [-5, 2, 4, 9], [-10, -3, 2, 7]];
/** Small tunes, as steps from where the phrase starts, and how long each note is held, in beats. */
const TUNES: Array<{ steps: number[]; beats: number[] }> = [
  { steps: [0, 2, 1, 3], beats: [1, 1, 1, 3] },
  { steps: [0, 1, 3, 2, 0], beats: [1, 0.5, 1.5, 1, 3] },
  { steps: [0, -1, 1, 2], beats: [1.5, 0.5, 1, 3] },
  { steps: [0, 3, 2, 1, 2], beats: [1, 1, 0.5, 0.5, 3] },
];
const CHORD_SECONDS = 9;
const BEAT = 0.75;

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  // Everything meets in one gentle limiter, so many things at once never crackle.
  const glue = ctx.createDynamicsCompressor();
  glue.threshold.value = -14;
  glue.knee.value = 12;
  glue.ratio.value = 4;
  glue.attack.value = 0.01;
  glue.release.value = 0.25;
  glue.connect(out);
  const dry = ctx.createGain();
  dry.gain.value = 1.3;
  dry.connect(glue);

  const room = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 3), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = room.getChannelData(channel);
    let held = 0;
    for (let i = 0; i < data.length; i += 1) {
      // The tail loses its brightness as it goes, as it does out of doors.
      const t = i / data.length;
      held += (Math.random() * 2 - 1 - held) * mix(0.75, 0.16, t);
      data[i] = held * Math.pow(1 - t, 3.2);
    }
  }
  const echo = ctx.createConvolver();
  echo.buffer = room;
  const wet = ctx.createGain();
  wet.gain.value = 0.62;
  echo.connect(wet).connect(glue);

  const hiss = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
  const samples = hiss.getChannelData(0);
  for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;

  /** A band of looping noise with its own level. */
  const band = (type: BiquadFilterType, frequency: number, q: number, side = 0): { gain: GainNode; filter: BiquadFilterNode } => {
    const source = ctx.createBufferSource();
    source.buffer = hiss;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    const pan = ctx.createStereoPanner();
    pan.pan.value = side;
    source.connect(filter).connect(gain).connect(pan).connect(dry);
    source.start(0, Math.random() * 3);
    return { gain, filter };
  };
  const wind = band('bandpass', 340, 0.6, -0.25);
  const leaves = band('bandpass', 2600, 0.5, 0.35);
  const patterLeft = band('highpass', 2400, 0.3, -0.7);
  const patterRight = band('highpass', 3100, 0.3, 0.7);
  const downpour = band('lowpass', 620, 0.4);
  const rustle = band('bandpass', 1500, 1.1);
  const trickle = band('bandpass', 1250, 3.2, 0.15);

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

  /** One held voice of a chord: two notes a hair apart, softened, swelling and going. */
  const warm = ctx.createBiquadFilter();
  warm.type = 'lowpass';
  warm.frequency.value = 900;
  warm.Q.value = 0.3;
  const warmSend = ctx.createGain();
  warmSend.gain.value = 0.7;
  warm.connect(dry);
  warm.connect(warmSend).connect(echo);
  const voice = (frequency: number, at: number, length: number, level: number, side: number): void => {
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(level, at + length * 0.38);
    gain.gain.linearRampToValueAtTime(level * 0.8, at + length * 0.62);
    gain.gain.linearRampToValueAtTime(0, at + length);
    const pan = ctx.createStereoPanner();
    pan.pan.value = side;
    gain.connect(pan).connect(warm);
    for (const cents of [-4, 4]) {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = frequency;
      osc.detune.value = cents;
      osc.connect(gain);
      osc.start(at);
      osc.stop(at + length + 0.05);
    }
  };

  /** A plucked wooden key: a sine with a quick high partial. */
  const key = (frequency: number, at: number, level: number, side: number): void => {
    tone('sine', frequency, at, 0.006, 1.5, level, side, 0.8);
    tone('sine', frequency * 3.01, at, 0.003, 0.22, level * 0.28, side, 0.3);
  };
  /** The same tune by night: slower to speak and longer to go, like glass. */
  const glass = (frequency: number, at: number, level: number, side: number): void => {
    tone('sine', frequency, at, 0.05, 2.8, level * 0.9, side, 1);
    tone('sine', frequency * 2.002, at, 0.09, 1.7, level * 0.2, -side, 1);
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
  /** A bee going by, from one side to the other. */
  const bee = (at: number, from: number, level: number): void => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    const soft = ctx.createBiquadFilter();
    soft.type = 'lowpass';
    soft.frequency.value = 680;
    const gain = ctx.createGain();
    const pan = ctx.createStereoPanner();
    const long = 3.2 + Math.random() * 1.6;
    const hum = 182 + Math.random() * 34;
    osc.frequency.setValueAtTime(hum * 1.03, at);
    for (let i = 1; i <= 8; i += 1) osc.frequency.linearRampToValueAtTime(hum * (1.03 - i * 0.008 + (Math.random() - 0.5) * 0.05), at + (long * i) / 8);
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(level, at + long * 0.5);
    gain.gain.linearRampToValueAtTime(0, at + long);
    pan.pan.setValueAtTime(from, at);
    pan.pan.linearRampToValueAtTime(-from * 0.8, at + long);
    osc.connect(soft).connect(gain).connect(pan).connect(dry);
    osc.start(at);
    osc.stop(at + long + 0.05);
  };
  const hoot = (at: number, long: number, level: number, side: number): void => {
    const osc = ctx.createOscillator();
    osc.frequency.setValueAtTime(372, at);
    osc.frequency.linearRampToValueAtTime(392, at + long * 0.3);
    osc.frequency.linearRampToValueAtTime(349, at + long);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(level, at + 0.09);
    gain.gain.linearRampToValueAtTime(level * 0.8, at + long * 0.6);
    gain.gain.linearRampToValueAtTime(0, at + long);
    const pan = ctx.createStereoPanner();
    pan.pan.value = side;
    osc.connect(gain).connect(pan);
    pan.connect(echo);
    osc.start(at);
    osc.stop(at + long + 0.05);
  };
  /** A short breath of noise. */
  const puff = (at: number, frequency: number, long: number, level: number, side: number): void => {
    const source = ctx.createBufferSource();
    source.buffer = hiss;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = frequency;
    filter.Q.value = 0.8;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(level, at + long * 0.3);
    gain.gain.linearRampToValueAtTime(0, at + long);
    const pan = ctx.createStereoPanner();
    pan.pan.value = clamp(side, -1, 1);
    source.connect(filter).connect(gain).connect(pan).connect(dry);
    source.start(at, Math.random() * 3);
    source.stop(at + long + 0.05);
  };

  let clock = 0;
  let nextChord = 0.6;
  let chord = 0;
  let nextBird = 1.5;
  let nextCricket = 0.5;
  let nextPatter = 0;
  let nextBee = 6;
  let nextOwl = 3;
  let nextGrain = 0;
  let tune = TUNES[0];
  let start = 4;
  let lastBud = 0;
  let lastDew = 0;
  let dewStep = 0;
  let fly = 0;

  /** One tune over the chord that has just begun. The same tune comes back, ending a little differently, before another does. */
  const phrase = (now: number, state: SoundState): void => {
    const turn = chord % 4;
    if (turn === 1) { tune = TUNES[Math.floor(Math.random() * TUNES.length)]; start = 3 + Math.floor(Math.random() * 4); }
    if (turn === 0 && Math.random() < 0.6) return; // a rest
    const late = smooth(0.8, 0.92, state.day);
    const sing = late > 0.5 ? glass : key;
    const beat = BEAT * mix(1, 1.35, late);
    let at = now + beat * (Math.random() < 0.5 ? 1 : 2);
    tune.steps.forEach((step, i) => {
      const last = i === tune.steps.length - 1;
      const moved = turn === 3 && last ? step - 1 : step;
      const side = Math.sin(i * 1.7 + chord) * 0.45;
      const level = (0.036 + state.life * 0.014) * (i === 0 ? 1.1 : 0.92);
      sing(pitch(start + moved), at, level, side);
      if (last && state.life > 0.25) sing(pitch(start + moved + 2), at + 0.02, level * 0.6, -side);
      at += beat * tune.beats[i];
    });
    // Once there is more growing, a second, higher voice answers.
    if (state.life > 0.4) for (const [i, s] of [[0, 4], [1, 3]]) sing(pitch(start + s, 1), at + beat * i, 0.017, 0.5 - i);
  };

  return {
    update(dt, state) {
      clock += dt;
      const now = ctx.currentTime;
      const set = (param: AudioParam, value: number): void => { param.setTargetAtTime(value, now, 0.3); };
      const gust = 0.5 + 0.5 * Math.sin(clock * 0.23) * Math.sin(clock * 0.41 + 1);
      const late = smooth(0.8, 0.95, state.day);
      set(wind.gain.gain, 0.034 + gust * 0.042 + state.rain * 0.03);
      set(wind.filter.frequency, 250 + gust * 270);
      set(leaves.gain.gain, (0.004 + gust * gust * 0.02) * (1 - late * 0.6));
      set(patterLeft.gain.gain, state.rain * (0.036 + gust * 0.01));
      set(patterRight.gain.gain, state.rain * (0.04 - gust * 0.008));
      set(downpour.gain.gain, state.rain * 0.1);
      set(trickle.gain.gain, state.water * state.water * (0.02 + 0.008 * Math.sin(clock * 5.3) * Math.sin(clock * 3.1)));
      set(trickle.filter.frequency, 1150 + Math.sin(clock * 2.3) * 190 + Math.sin(clock * 7.1) * 90);
      set(warm.frequency, mix(820 + state.life * 420, 620, late));

      // Growing: a soft tearing and settling, in grains, louder the faster it goes.
      set(rustle.gain.gain, state.creep * 0.008);
      if (state.creep > 0.12 && clock >= nextGrain) {
        nextGrain = clock + 0.05 + Math.random() * 0.13;
        puff(now + 0.01, 900 + Math.random() * 2100, 0.05 + Math.random() * 0.07, state.creep * (0.02 + Math.random() * 0.03), (Math.random() - 0.5) * 0.7);
      }

      // The music: a held chord, and a small tune over it.
      if (clock >= nextChord) {
        const notes = (state.day > 0.8 ? EVENING : DAY)[chord % 4];
        chord += 1;
        nextChord = clock + CHORD_SECONDS;
        notes.forEach((n, i) => {
          if (i === 3 && state.life < 0.12) return;
          // The lowest note is felt more than heard; the others stand high enough for a small speaker.
          voice((i === 0 ? ROOT / 2 : ROOT) * Math.pow(2, n / 12), now + 0.02 + i * 0.2, CHORD_SECONDS + 2.6, i === 0 ? 0.026 : 0.017, (i - 1.5) * 0.4);
        });
        if (state.asleep) voice(ROOT / 2, now + 0.02, CHORD_SECONDS, 0.022, 0);
        phrase(now + 0.02, state);
      }

      // Rain on leaves: small drops of the same scale, too quiet to be a tune.
      if (state.rain > 0.15 && clock >= nextPatter) {
        nextPatter = clock + (0.07 + Math.random() * 0.24) / Math.max(0.3, state.rain);
        tone('sine', pitch(4 + Math.random() * 8, 1), now + 0.01, 0.003, 0.09, 0.006 + Math.random() * 0.009, Math.random() * 1.8 - 0.9, 0.35);
      }

      // Birds: a chorus at dawn, a few through the day, one or two at dusk. Quiet in the rain.
      if (clock >= nextBird) {
        const chorus = state.day < 0.14 ? 1 - state.day * 4 : state.day > 0.78 && state.day < 0.94 ? 0.5 : 0.22;
        nextBird = clock + (0.7 + Math.random() * 3.2) / Math.max(0.12, chorus);
        if (state.rain < 0.3 && state.day < 0.95) chirp(now + 0.02, Math.random() * 1.8 - 0.9, 0.01 + Math.random() * 0.018);
      }
      if (clock >= nextBee) {
        nextBee = clock + 7 + Math.random() * 9;
        const busy = state.flowers * smooth(0.18, 0.3, state.day) * (1 - smooth(0.72, 0.8, state.day)) * (1 - state.rain);
        if (busy > 0.1) bee(now + 0.02, Math.random() < 0.5 ? -0.9 : 0.9, 0.016 * mix(0.5, 1, busy));
      }
      if (clock >= nextCricket) {
        nextCricket = clock + 0.5 + Math.random() * 0.35;
        const dark = clamp((state.day - 0.84) * 8, 0, 1) * (1 - state.rain);
        if (dark > 0.05) cricket(now + 0.02, Math.random() < 0.5 ? -0.6 : 0.5, 0.012 * dark);
      }
      if (state.day > 0.9 && clock >= nextOwl) {
        nextOwl = clock + 12 + Math.random() * 8;
        hoot(now + 0.02, 0.55, 0.09, 0.6);
        hoot(now + 1.15, 0.24, 0.06, 0.6);
        hoot(now + 1.5, 0.95, 0.09, 0.6);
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
        key(pitch(5 + Math.random() * 7, 1), now, 0.03, (Math.random() - 0.5) * 1.2);
      } else if (name === 'join') {
        [0, 2, 3, 5, 7, 10].forEach((n, i) => key(pitch(n), now + i * 0.11, 0.09, (i - 2.5) * 0.22));
        tone('triangle', pitch(0, -1), now, 0.5, 3.4, 0.07, 0, 0.6);
        for (let i = 0; i < 5; i += 1) drop(pitch(6 + i, 1), now + 0.1 + i * 0.13, 0.03, (i - 2) * 0.3);
      } else if (name === 'found') {
        [7, 9, 12].forEach((n, i) => key(pitch(n), now + i * 0.14, 0.07, 0.1 * i));
        tone('sine', pitch(12, 1), now + 0.42, 0.01, 2.2, 0.02, 0.2, 1);
      } else if (name === 'tuck') {
        puff(now, 700, 0.9, 0.05, 0);
        [7, 5, 3, 0].forEach((n, i) => key(pitch(n), now + i * 0.24, 0.065, 0));
        tone('sine', pitch(0, -1), now + 0.4, 0.8, 3, 0.08, 0, 0.5);
      } else if (name === 'wake') {
        [3, 5, 8].forEach((n, i) => key(pitch(n), now + i * 0.16, 0.05, 0.2));
      } else if (name === 'dusk') {
        [0, 3, 5, 8, 10].forEach((n, i) => glass(pitch(n), now + i * 0.5, 0.075, (i - 2) * 0.2));
        tone('triangle', pitch(0, -1), now, 2, 7, 0.08, 0, 0.8);
      } else if (name === 'dew') {
        if (now - lastDew < 0.05) return;
        lastDew = now;
        dewStep = (dewStep + 1) % 6;
        drop(pitch(5 + dewStep, 1), now, 0.045, (Math.random() - 0.5) * 0.8);
      } else if (name === 'seed') {
        [6, 8, 11].forEach((n, i) => key(pitch(n), now + i * 0.08, 0.05, (i - 1) * 0.3));
        puff(now, 3200, 0.35, 0.02, 0);
      } else if (name === 'plant') {
        puff(now, 420, 0.3, 0.12, 0);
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
        glass(pitch(4 + fly, 1), now, 0.045, (Math.random() - 0.5));
        glass(pitch(6 + fly, 1), now + 0.16, 0.03, (Math.random() - 0.5));
      } else if (name === 'wings') {
        // Small wings, very fast, coming nearer or going off.
        for (let i = 0; i < 22; i += 1) puff(now + i * 0.062, 1300 + (i % 2) * 500, 0.055, 0.045 * Math.sin((i / 21) * Math.PI), 0.7 - i * 0.03);
      } else if (name === 'wren') {
        // Loud for its size: a quick run up, a rattle, and a last sweet note.
        for (let i = 0; i < 17; i += 1) {
          const trill = i > 6 && i < 14;
          tone('sine', trill ? 3500 + (i % 2) * 520 : 2700 + ((i * 7) % 5) * 330, now + i * (trill ? 0.062 : 0.095) + (trill ? 0.2 : 0), 0.008, trill ? 0.045 : 0.075, 0.022, 0.25, 0.5);
        }
      } else {
        tone('sine', pitch(0), now, 0.01, 0.25, 0.03, 0, 0.3);
      }
    },
  };
}
