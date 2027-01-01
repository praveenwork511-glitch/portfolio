import { Text } from '@react-three/drei';

export function BengaluruScene() {
  const towers = [
    { x: -6.5, z: -18, h: 7.5, w: 2.2, color: '#1e293b' },
    { x: -9.5, z: -22, h: 10, w: 2.6, color: '#0f172a' },
    { x: 6.5, z: -19, h: 8.5, w: 2.4, color: '#1e293b' },
    { x: 9.5, z: -24, h: 11, w: 2.8, color: '#0f172a' },
  ];

  return (
    <group position={[0, 0, 0]}>
      <Text
        position={[-4.5, 4.5, -18]}
        fontSize={0.55}
        color="#5eead4"
        anchorX="center"
        anchorY="middle"
      >
        02 · BENGALURU
      </Text>
      {towers.map((t, i) => (
        <group key={i} position={[t.x, t.h / 2, t.z]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[t.w, t.h, t.w]} />
            <meshStandardMaterial color={t.color} roughness={0.4} metalness={0.5} />
          </mesh>
          <mesh position={[0, t.h * 0.15, t.w / 2 + 0.02]}>
            <planeGeometry args={[t.w * 0.65, t.h * 0.55]} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.35} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
