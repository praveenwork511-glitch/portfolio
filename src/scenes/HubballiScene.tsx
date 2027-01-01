import { Text } from '@react-three/drei';

export function HubballiScene() {
  return (
    <group position={[0, 0, 0]}>
      <Text
        position={[-5.2, 4.0, -60]}
        fontSize={0.5}
        color="#93c5fd"
        anchorX="center"
        anchorY="middle"
      >
        04 · HUBBALLI JUNCTION
      </Text>

      {/* Railway Station Canopy */}
      <group position={[-5.5, 0, -60]}>
        <mesh position={[0, 2.8, 0]} castShadow>
          <boxGeometry args={[4.5, 0.25, 8]} />
          <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.4} />
        </mesh>
        {[-3, 3].map((zOff, idx) => (
          <mesh key={idx} position={[0, 1.4, zOff]} castShadow>
            <cylinderGeometry args={[0.14, 0.14, 2.8, 12]} />
            <meshStandardMaterial color="#64748b" metalness={0.7} />
          </mesh>
        ))}
        {/* Railway Track Rails */}
        {[-0.6, 0.6].map((xOff, idx) => (
          <mesh key={idx} position={[xOff, 0.04, 0]}>
            <boxGeometry args={[0.08, 0.06, 14]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.3} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
