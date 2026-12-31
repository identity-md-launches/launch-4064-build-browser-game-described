// Leaves and petals are thin: with the sun behind them they glow instead of
// going dark. This adds that to any lit material's shader.

/** `share`: how much of the sunlight on the far side comes through. */
export function letLightThrough(fragment: string, share: number): string {
  return fragment.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
  #if NUM_DIR_LIGHTS > 0
    float behind = max(0.0, -dot(normal, directionalLights[0].direction));
    reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.12, 1.08, 0.72) * directionalLights[0].color * behind * ${share.toFixed(3)} * RECIPROCAL_PI;
    reflectedLight.indirectDiffuse += diffuseColor.rgb * hemisphereLights[0].skyColor * ${(share * 0.3).toFixed(3)} * RECIPROCAL_PI;
  #endif`);
}
