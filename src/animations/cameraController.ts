import * as THREE from 'three';

export interface CameraTarget {
  position: THREE.Vector3;
  lookAt: THREE.Vector3;
}

export function getCameraTargetForProgress(progress: number): CameraTarget {
  // Smoothly zoom into the sphere over the first 45% of scroll, then hold constant at the center
  const zoomPhase = Math.min(1, progress / 0.45);
  const eased = zoomPhase * (2 - zoomPhase); // ease-out
  const z = 5.5 - eased * 5.0; // 5.5 -> 0.5, then stays constant

  return {
    position: new THREE.Vector3(0, 1.35, z),
    lookAt: new THREE.Vector3(0, 1.35, -1.8),
  };
}
