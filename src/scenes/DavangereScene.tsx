import { Text } from '@react-three/drei';

export function DavangereScene() {
  return (
    <group position={[0, 0, 0]}>
      <Text
        position={[4.8, 3.8, -40]}
        fontSize={0.5}
        color="#f5b971"
        anchorX="center"
        anchorY="middle"
      >
        03 · DAVANGERE
      </Text>

      {/* Cozy Dosa Restaurant Pavilion */}
      <group position={[5.2, 0, -40]}>
        <mesh position={[0, 1.4, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.2, 2.8, 3.6]} />
          <meshStandardMaterial color="#3b2314" roughness={0.8} />
        </mesh>
        {/* Warm glowing storefront */}
        <mesh position={[-2.12, 1.2, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[2.4, 1.4]} />
          <meshBasicMaterial color="#fbbf24" transparent opacity={0.75} />
        </mesh>
        {/* Roof */}
        <mesh position={[0, 3.1, 0]} castShadow>
          <coneGeometry args={[3.4, 1.2, 4]} />
          <meshStandardMaterial color="#7c2d12" roughness={0.7} />
        </mesh>
        <pointLight position={[-2.8, 2.2, 0]} intensity={1.8} color="#f59e0b" distance={10} />
      </group>
    </group>
  );
}
