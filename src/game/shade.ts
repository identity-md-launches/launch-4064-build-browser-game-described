// Dark patches where one thing rests on another. The sun's shadows only reach a
// little way round the moss, and on the low setting there are none; these hold
// everything to the ground whatever the light is doing.
import * as THREE from 'three';
import type { Frame } from './wallshape';

export class Shade {
  private material: THREE.MeshBasicMaterial;
  private shape = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2);

  constructor(private scene: THREE.Scene, soft: THREE.Texture) {
    this.material = new THREE.MeshBasicMaterial({ map: soft, color: 0x000000, transparent: true, opacity: 0.62, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 });
  }

  /** One patch, to be moved about with `under`. */
  patch(): THREE.Mesh {
    const mesh = new THREE.Mesh(this.shape, this.material);
    mesh.renderOrder = 1;
    mesh.visible = false;
    this.scene.add(mesh);
    return mesh;
  }

  /** Many patches that never move: one at each place, lying along the ground there. */
  spread(places: ReadonlyArray<{ x: number; z: number; r: number }>, height: (x: number, z: number) => number): void {
    const mesh = new THREE.InstancedMesh(this.shape, this.material, places.length);
    const up = new THREE.Vector3(0, 1, 0);
    const normal = new THREE.Vector3();
    const dummy = new THREE.Object3D();
    places.forEach(({ x, z, r }, i) => {
      normal.set(height(x - r, z) - height(x + r, z), r * 2, height(x, z - r) - height(x, z + r)).normalize();
      dummy.position.set(x, height(x, z) + 0.12, z);
      dummy.quaternion.setFromUnitVectors(up, normal);
      dummy.scale.set(r, 1, r);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.renderOrder = 1;
    mesh.frustumCulled = false;
    this.scene.add(mesh);
  }
}

/** Lays a patch flat against the wall at a place. */
export function under(patch: THREE.Mesh, frame: Frame, turn: THREE.Quaternion, long: number, wide: number): void {
  patch.visible = true;
  patch.position.copy(frame.position).addScaledVector(frame.normal, 0.05);
  patch.quaternion.copy(turn);
  patch.scale.set(long, 1, wide);
}
