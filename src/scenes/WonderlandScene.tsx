import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

export function WonderlandScene() {
  const ringRef = useRef<THREE.Mesh>(null);
  const elapsedRef = useRef(0);

  useFrame((_, delta) => {
    elapsedRef.current += delta;
    if (ringRef.current) {
      ringRef.current.rotation.z = elapsedRef.current * 0.4;
      ringRef.current.rotation.x = Math.sin(elapsedRef.current * 0.5) * 0.2;
    }
  });

  return (
    <group position={[0, 0, -100]}>
      <Text
        position={[0, 4.6, 0]}
        fontSize={0.6}
        color="#c084fc"
        anchorX="center"
        anchorY="middle"
      >
        06 · WONDERLAND
      </Text>

      <mesh ref={ringRef} position={[0, 2.4, -2]}>
        <torusGeometry args={[2.2, 0.08, 16, 64]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={1.2}
        />
      </mesh>

      {[-4.5, 4.5].map((x, i) => (
        <mesh key={i} position={[x, 1.8, -1]} castShadow>
          <octahedronGeometry args={[0.85, 0]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={0.6}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}
