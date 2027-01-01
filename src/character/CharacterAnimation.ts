import * as THREE from 'three';
import type { CharacterState } from './Movement';

export interface CharacterLimbs {
  body: THREE.Group | null;
  leftArm: THREE.Group | null;
  rightArm: THREE.Group | null;
  leftLeg: THREE.Group | null;
  rightLeg: THREE.Group | null;
  head: THREE.Group | null;
}

export function animateCharacter(
  limbs: CharacterLimbs,
  state: CharacterState,
  elapsed: number,
  delta: number
): void {
  const lerpFactor = Math.min(1, delta * 10);

  if (state === 'idle') {
    const breath = Math.sin(elapsed * 2.0) * 0.02;
    if (limbs.body) {
      limbs.body.position.y = THREE.MathUtils.lerp(limbs.body.position.y, breath, lerpFactor);
      limbs.body.rotation.x = THREE.MathUtils.lerp(limbs.body.rotation.x, 0, lerpFactor);
    }
    if (limbs.leftArm) {
      limbs.leftArm.rotation.x = THREE.MathUtils.lerp(limbs.leftArm.rotation.x, 0.05, lerpFactor);
      limbs.leftArm.rotation.z = THREE.MathUtils.lerp(limbs.leftArm.rotation.z, 0.12, lerpFactor);
    }
    if (limbs.rightArm) {
      limbs.rightArm.rotation.x = THREE.MathUtils.lerp(limbs.rightArm.rotation.x, -0.05, lerpFactor);
      limbs.rightArm.rotation.z = THREE.MathUtils.lerp(limbs.rightArm.rotation.z, -0.12, lerpFactor);
    }
    if (limbs.leftLeg) {
      limbs.leftLeg.rotation.x = THREE.MathUtils.lerp(limbs.leftLeg.rotation.x, 0, lerpFactor);
    }
    if (limbs.rightLeg) {
      limbs.rightLeg.rotation.x = THREE.MathUtils.lerp(limbs.rightLeg.rotation.x, 0, lerpFactor);
    }
    return;
  }

  const freq = state === 'run' ? 11.5 : 6.5;
  const armAmp = state === 'run' ? 0.85 : 0.45;
  const legAmp = state === 'run' ? 0.9 : 0.5;
  const lean = state === 'run' ? 0.14 : 0.04;
  const bob = Math.abs(Math.sin(elapsed * freq)) * (state === 'run' ? 0.08 : 0.035);

  const swing = Math.sin(elapsed * freq);

  if (limbs.body) {
    limbs.body.position.y = THREE.MathUtils.lerp(limbs.body.position.y, bob, lerpFactor);
    limbs.body.rotation.x = THREE.MathUtils.lerp(limbs.body.rotation.x, lean, lerpFactor);
  }
  if (limbs.leftArm) {
    limbs.leftArm.rotation.x = THREE.MathUtils.lerp(limbs.leftArm.rotation.x, swing * armAmp, lerpFactor);
    limbs.leftArm.rotation.z = THREE.MathUtils.lerp(limbs.leftArm.rotation.z, 0.08, lerpFactor);
  }
  if (limbs.rightArm) {
    limbs.rightArm.rotation.x = THREE.MathUtils.lerp(limbs.rightArm.rotation.x, -swing * armAmp, lerpFactor);
    limbs.rightArm.rotation.z = THREE.MathUtils.lerp(limbs.rightArm.rotation.z, -0.08, lerpFactor);
  }
  if (limbs.leftLeg) {
    limbs.leftLeg.rotation.x = THREE.MathUtils.lerp(limbs.leftLeg.rotation.x, -swing * legAmp, lerpFactor);
  }
  if (limbs.rightLeg) {
    limbs.rightLeg.rotation.x = THREE.MathUtils.lerp(limbs.rightLeg.rotation.x, swing * legAmp, lerpFactor);
  }
}
