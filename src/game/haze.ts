// The air. The kit's own fog only thickens with distance. This one also lies
// low over the meadow when it is damp, at dawn and after rain, and takes a
// little of the sun's colour when you look toward it.
import * as THREE from 'three';

/** Call once, before anything is drawn. It changes how every fogged material reads the scene's one fog. */
export function layMist(): void {
  THREE.ShaderChunk.fog_pars_vertex = `
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogAt;
#endif`;
  THREE.ShaderChunk.fog_vertex = `
#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
  vFogAt = (vec4(mvPosition.xyz, 0.0) * viewMatrix).xyz + cameraPosition;
#endif`;
  THREE.ShaderChunk.fog_pars_fragment = `
#ifdef USE_FOG
  uniform vec3 fogColor;
  uniform float fogDensity;
  varying float vFogDepth;
  varying vec3 vFogAt;
#endif`;
  THREE.ShaderChunk.fog_fragment = `
#ifdef USE_FOG
  float seen = exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
  float mist = max(0.0, fogDensity - 0.0044) * 1.8;
  seen *= exp(-mist * max(0.0, vFogDepth - 8.0) * exp(-max(vFogAt.y + 1.0, 0.0) * 0.17));
  vec3 air = fogColor;
  #if defined(STANDARD) && NUM_DIR_LIGHTS > 0
    float toward = max(dot(normalize(-vViewPosition), directionalLights[0].direction), 0.0);
    air += directionalLights[0].color * pow(toward, 5.0) * 0.06;
  #endif
  gl_FragColor.rgb = mix(air, gl_FragColor.rgb, seen);
#endif`;
}
