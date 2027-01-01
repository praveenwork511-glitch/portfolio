import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MovementController, type InputState } from './Movement';
import { animateCharacter } from './CharacterAnimation';

export function Player() {
  const rootRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);

  const movementRef = useRef(new MovementController());
  const elapsedRef = useRef(0);
  const inputRef = useRef<InputState>({
    forward: false,
    backward: false,
    left: false,
    right: false,
    run: false,
  });

  useEffect(() => {
    const handleKey = (e: KeyboardEvent, isDown: boolean) => {
      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          inputRef.current.forward = isDown;
          break;
        case 'KeyS':
        case 'ArrowDown':
          inputRef.current.backward = isDown;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          inputRef.current.left = isDown;
          break;
        case 'KeyD':
        case 'ArrowRight':
          inputRef.current.right = isDown;
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
          inputRef.current.run = isDown;
          break;
      }
    };

    const onKeyDown = (e: KeyboardEvent) => handleKey(e, true);
    const onKeyUp = (e: KeyboardEvent) => handleKey(e, false);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  useFrame(({ camera, pointer }, delta) => {
    elapsedRef.current += delta;
    const movement = movementRef.current;
    movement.update(inputRef.current, delta);

    if (rootRef.current) {
      rootRef.current.position.copy(movement.position);
      rootRef.current.rotation.y = movement.rotationY;
    }

    animateCharacter(
      {
        body: bodyRef.current,
        head: headRef.current,
        leftArm: leftArmRef.current,
        rightArm: rightArmRef.current,
        leftLeg: leftLegRef.current,
        rightLeg: rightLegRef.current,
      },
      movement.state,
      elapsedRef.current,
      delta
    );

    // Smooth third-person camera follow + subtle mouse parallax
    const targetCamX = movement.position.x + pointer.x * 0.55;
    const targetCamY = movement.position.y + 1.85 + pointer.y * 0.25;
    const targetCamZ = movement.position.z + 5.2;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.06);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.06);

    camera.lookAt(movement.position.x, movement.position.y + 1.25, movement.position.z - 3.5);
  });

  return (
    <group ref={rootRef}>
      <group ref={bodyRef}>
        {/* Torso — Red crewneck sweatshirt */}
        <mesh position={[0, 1.18, 0]} castShadow>
          <capsuleGeometry args={[0.22, 0.44, 8, 16]} />
          <meshStandardMaterial color="#b93835" roughness={0.75} />
        </mesh>

        {/* Head & Hair */}
        <group ref={headRef} position={[0, 1.68, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.16, 24, 24]} />
            <meshStandardMaterial color="#c89476" roughness={0.55} />
          </mesh>
          {/* Hair cap */}
          <mesh position={[0, 0.06, -0.01]} castShadow>
            <sphereGeometry args={[0.168, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
            <meshStandardMaterial color="#18181b" roughness={0.85} />
          </mesh>
          {/* Trimmed beard */}
          <mesh position={[0, -0.04, 0.04]} castShadow>
            <sphereGeometry args={[0.145, 16, 16, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.5]} />
            <meshStandardMaterial color="#18181b" roughness={0.9} />
          </mesh>
        </group>

        {/* Left Arm */}
        <group ref={leftArmRef} position={[-0.28, 1.38, 0]}>
          <mesh position={[0, -0.22, 0]} castShadow>
            <capsuleGeometry args={[0.065, 0.36, 6, 12]} />
            <meshStandardMaterial color="#b93835" roughness={0.75} />
          </mesh>
          <mesh position={[0, -0.46, 0]} castShadow>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshStandardMaterial color="#c89476" roughness={0.6} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group ref={rightArmRef} position={[0.28, 1.38, 0]}>
          <mesh position={[0, -0.22, 0]} castShadow>
            <capsuleGeometry args={[0.065, 0.36, 6, 12]} />
            <meshStandardMaterial color="#b93835" roughness={0.75} />
          </mesh>
          <mesh position={[0, -0.46, 0]} castShadow>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshStandardMaterial color="#c89476" roughness={0.6} />
          </mesh>
        </group>

        {/* Left Leg — Dark cargo pants + white sneaker */}
        <group ref={leftLegRef} position={[-0.11, 0.82, 0]}>
          <mesh position={[0, -0.34, 0]} castShadow>
            <capsuleGeometry args={[0.085, 0.52, 6, 12]} />
            <meshStandardMaterial color="#1e2229" roughness={0.8} />
          </mesh>
          <mesh position={[0, -0.74, 0.03]} castShadow>
            <boxGeometry args={[0.12, 0.1, 0.22]} />
            <meshStandardMaterial color="#f3f4f6" roughness={0.5} />
          </mesh>
        </group>

        {/* Right Leg — Dark cargo pants + white sneaker */}
        <group ref={rightLegRef} position={[0.11, 0.82, 0]}>
          <mesh position={[0, -0.34, 0]} castShadow>
            <capsuleGeometry args={[0.085, 0.52, 6, 12]} />
            <meshStandardMaterial color="#1e2229" roughness={0.8} />
          </mesh>
          <mesh position={[0, -0.74, 0.03]} castShadow>
            <boxGeometry args={[0.12, 0.1, 0.22]} />
            <meshStandardMaterial color="#f3f4f6" roughness={0.5} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
