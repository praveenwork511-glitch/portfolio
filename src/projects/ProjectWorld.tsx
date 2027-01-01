import { useState } from 'react';
import { Text } from '@react-three/drei';
import { projects, type ProjectEntry } from './projectData';

interface ProjectWorldProps {
  onSelectProject: (project: ProjectEntry) => void;
}

const COLORS = ['#38bdf8', '#c084fc', '#f5b971', '#34d399', '#f472b6', '#60a5fa'];

export function ProjectWorld({ onSelectProject }: ProjectWorldProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <group>
      <Text
        position={[0, 4.8, -72]}
        fontSize={0.65}
        color="#5eead4"
        anchorX="center"
        anchorY="middle"
      >
        05 · TECHVERSE
      </Text>

      {projects.map((project, index) => {
        const isLeft = index % 2 === 0;
        const x = isLeft ? -4.8 : 4.8;
        const z = -74 - index * 3.2;
        const color = COLORS[index % COLORS.length];
        const isHovered = hoveredId === project.id;

        return (
          <group
            key={project.id}
            position={[x, 0, z]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectProject(project);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredId(project.id);
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              setHoveredId(null);
              document.body.style.cursor = 'none';
            }}
          >
            {/* Base Pedestal */}
            <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[1.4, 1.6, 0.7, 8]} />
              <meshStandardMaterial color="#111827" metalness={0.6} roughness={0.35} />
            </mesh>

            {/* Interactive Core */}
            <mesh position={[0, 1.5, 0]} scale={isHovered ? 1.12 : 1} castShadow>
              <boxGeometry args={[1.4, 1.4, 1.4]} />
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={isHovered ? 0.85 : 0.35}
                roughness={0.25}
                metalness={0.4}
              />
            </mesh>

            {/* Environment Label */}
            <Text
              position={[0, 2.75, 0]}
              fontSize={0.26}
              color="#f5f7fa"
              anchorX="center"
              anchorY="middle"
              maxWidth={3.2}
            >
              {`${project.number} · ${project.environmentName}`}
            </Text>
          </group>
        );
      })}
    </group>
  );
}
