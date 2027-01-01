import * as THREE from 'three';

export interface InputState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  run: boolean;
}

export type CharacterState = 'idle' | 'walk' | 'run';

export class MovementController {
  public position = new THREE.Vector3(0, 0, 0);
  public rotationY = Math.PI; // Facing down the road (-Z)
  public speed = 0;
  public state: CharacterState = 'idle';

  private readonly walkSpeed = 2.6;
  private readonly runSpeed = 5.4;
  private readonly turnSpeed = 8.0;

  public update(input: InputState, delta: number): void {
    const moveDir = new THREE.Vector3(0, 0, 0);

    if (input.forward) moveDir.z -= 1;
    if (input.backward) moveDir.z += 1;
    if (input.left) moveDir.x -= 1;
    if (input.right) moveDir.x += 1;

    if (moveDir.lengthSq() > 0) {
      moveDir.normalize();
      const targetSpeed = input.run ? this.runSpeed : this.walkSpeed;
      this.speed = THREE.MathUtils.lerp(this.speed, targetSpeed, Math.min(1, delta * 8));
      this.state = input.run ? 'run' : 'walk';

      const targetAngle = Math.atan2(moveDir.x, moveDir.z);
      let angleDiff = targetAngle - this.rotationY;
      while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
      while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
      this.rotationY += angleDiff * Math.min(1, delta * this.turnSpeed);

      this.position.x += moveDir.x * this.speed * delta;
      this.position.z += moveDir.z * this.speed * delta;

      // Keep character within road bounds
      this.position.x = THREE.MathUtils.clamp(this.position.x, -2.4, 2.4);
      this.position.z = THREE.MathUtils.clamp(this.position.z, -40, 8);
    } else {
      this.speed = THREE.MathUtils.lerp(this.speed, 0, Math.min(1, delta * 10));
      this.state = this.speed > 0.15 ? 'walk' : 'idle';
    }
  }
}
