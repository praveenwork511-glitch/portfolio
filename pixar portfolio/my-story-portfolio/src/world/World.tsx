import { Float } from "@react-three/drei";
import FirstPersonController from "../controls/FirstPersonController";

function Tree({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.8, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.25, 1.6, 10]} />
        <meshStandardMaterial color="#805239" />
      </mesh>
      <Float speed={1.2} floatIntensity={0.12}>
        <mesh position={[0, 2, 0]} castShadow>
          <sphereGeometry args={[1, 20, 20]} />
          <meshStandardMaterial color="#69A96C" roughness={1} />
        </mesh>
      </Float>
    </group>
  );
}

function House({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.5, 0]} castShadow>
        <boxGeometry args={[3, 3, 3]} />
        <meshStandardMaterial color="#F2B879" />
      </mesh>
      <mesh position={[0, 3.4, 0]} castShadow>
        <coneGeometry args={[2.4, 1.4, 4]} />
        <meshStandardMaterial color="#A95643" />
      </mesh>
      <mesh position={[0, 0.9, 1.51]}>
        <boxGeometry args={[0.8, 1.8, 0.08]} />
        <meshStandardMaterial color="#684735" />
      </mesh>
    </group>
  );
}

export default function World() {
  return (
    <>
      <color attach="background" args={["#A9D5ED"]} />
      <fog attach="fog" args={["#A9D5ED", 15, 55]} />
      <ambientLight intensity={1.5} />
      <directionalLight position={[10, 15, 5]} intensity={2.5} castShadow />

      {/* Grass */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#8BBE79" />
      </mesh>

      {/* Main road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -4]}>
        <planeGeometry args={[9, 70]} />
        <meshStandardMaterial color="#B4A99A" />
      </mesh>

      {/* Houses */}
      <House position={[-8, 0, -8]} />
      <House position={[8, 0, -14]} />
      <House position={[-8, 0, -22]} />

      {/* Trees */}
      <Tree position={[6, 0, -5]} />
      <Tree position={[-6, 0, -15]} />
      <Tree position={[6, 0, -24]} />
      <Tree position={[-6, 0, -30]} />

      {/* First-person controls */}
      <FirstPersonController />
    </>
  );
}
