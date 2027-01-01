import { useFrame, useThree } from "@react-three/fiber";
import { PointerLockControls, useKeyboardControls } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

export const controlsMap = [
  { name: "forward", keys: ["KeyW", "ArrowUp"] },
  { name: "backward", keys: ["KeyS", "ArrowDown"] },
  { name: "left", keys: ["KeyA", "ArrowLeft"] },
  { name: "right", keys: ["KeyD", "ArrowRight"] },
  { name: "run", keys: ["Shift"] },
];

export default function FirstPersonController() {
  const { camera } = useThree();
  const [, getKeys] = useKeyboardControls();
  const velocity = useRef(new THREE.Vector3());
  const forward = useRef(new THREE.Vector3());
  const right = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const keys = getKeys();
    forward.current.set(0, 0, -1);
    forward.current.applyQuaternion(camera.quaternion);
    forward.current.y = 0;
    forward.current.normalize();

    right.current.crossVectors(forward.current, camera.up).normalize();

    velocity.current.set(0, 0, 0);

    if (keys.forward) velocity.current.add(forward.current);
    if (keys.backward) velocity.current.sub(forward.current);
    if (keys.right) velocity.current.sub(right.current);
    if (keys.left) velocity.current.add(right.current);

    const speed = keys.run ? 8 : 4;
    if (velocity.current.lengthSq() > 0) {
      velocity.current.normalize().multiplyScalar(speed * delta);
      camera.position.add(velocity.current);
    }

    // Keep the camera at a consistent eye height.
    camera.position.y = 1.7;

    // Initial playable area boundaries.
    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -12, 12);
    camera.position.z = THREE.MathUtils.clamp(camera.position.z, -12, 12);
  });

  return <PointerLockControls />;
}
