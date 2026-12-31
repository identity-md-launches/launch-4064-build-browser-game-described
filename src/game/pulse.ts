// Rings of light that run outward through the moss when something good has
// happened. The wall and everything that grows on it read the same few rings.
import * as THREE from 'three';

const RINGS = 4;
const LASTS = 2.4;
const PACE = 6.5;

export interface PulseUniforms {
  /** Where each ring began (xyz) and how wide it has grown (w). */
  uPulse: { value: THREE.Vector4[] };
  uPulseColor: { value: THREE.Color[] };
}

/** For any shader that should catch the light: `pulseLight(worldPosition)`. */
export const PULSE_GLSL = `
uniform vec4 uPulse[${RINGS}];
uniform vec3 uPulseColor[${RINGS}];
vec3 pulseLight(vec3 at) {
  vec3 sum = vec3(0.0);
  for (int i = 0; i < ${RINGS}; i++) {
    float d = distance(at, uPulse[i].xyz) - uPulse[i].w;
    sum += uPulseColor[i] * exp(-d * d * (d > 0.0 ? 3.0 : 0.55));
  }
  return sum;
}`;

export class Pulses {
  readonly uniforms: PulseUniforms = { uPulse: { value: [] }, uPulseColor: { value: [] } };
  private ages: number[] = [];
  private tints: THREE.Color[] = [];
  private powers: number[] = [];
  private next = 0;

  constructor() {
    for (let i = 0; i < RINGS; i += 1) {
      this.uniforms.uPulse.value.push(new THREE.Vector4(0, -99, 0, 0));
      this.uniforms.uPulseColor.value.push(new THREE.Color(0, 0, 0));
      this.ages.push(LASTS);
      this.tints.push(new THREE.Color());
      this.powers.push(0);
    }
  }

  send(at: THREE.Vector3, color: THREE.Color, power: number): void {
    const i = this.next;
    this.next = (this.next + 1) % RINGS;
    this.ages[i] = 0;
    this.powers[i] = power;
    this.tints[i].copy(color);
    this.uniforms.uPulse.value[i].set(at.x, at.y, at.z, 0);
  }

  clear(): void { this.ages.fill(LASTS); }

  update(dt: number): void {
    for (let i = 0; i < RINGS; i += 1) {
      this.ages[i] = Math.min(LASTS, this.ages[i] + dt);
      const left = 1 - this.ages[i] / LASTS;
      this.uniforms.uPulse.value[i].w = Math.pow(this.ages[i], 0.8) * PACE;
      this.uniforms.uPulseColor.value[i].copy(this.tints[i]).multiplyScalar(left * left * this.powers[i]);
    }
  }
}
