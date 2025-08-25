import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, OrbitControls, Edges, Text } from '@react-three/drei';
import type { Group } from 'three';

type LogoCubeProps = {
  companyName?: string;
  height?: number;
};

function SpinningCube({ companyName = 'xbuild' }: { companyName?: string }) {
  const groupRef = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);
  const targetRotation = useRef<[number, number]>([0.35, 0.6]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    // Smoothly follow target rotation
    group.rotation.x += (targetRotation.current[0] - group.rotation.x) * 3 * delta;
    group.rotation.y += (targetRotation.current[1] - group.rotation.y) * 3 * delta;
    // Subtle idle rotation
    if (!hovered) {
      group.rotation.y += 0.2 * delta;
    }
  });

  const onPointerMove = (e: any) => {
    setHovered(true);
    const x = (e.uv?.x ?? 0.5) * 2 - 1;
    const y = (e.uv?.y ?? 0.5) * 2 - 1;
    targetRotation.current = [y * -0.6, x * 0.8];
  };

  const onPointerLeave = () => {
    setHovered(false);
  };

  return (
    <group ref={groupRef} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <mesh>
        <boxGeometry args={[2, 2, 2]} />
        <meshPhysicalMaterial
          color="black"
          metalness={0.9}
          roughness={0.2}
          clearcoat={1}
          reflectivity={1}
        />
        <Edges threshold={15} color="#ffffff" />
      </mesh>

      {/* Text on faces */}
      {/* Front */}
      <Text
        position={[0, 0, 1.02]}
        fontSize={0.45}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.005}
        outlineColor="rgba(255,255,255,0.4)"
      >
        {companyName}
      </Text>
      {/* Back */}
      <Text
        position={[0, 0, -1.02]}
        rotation={[0, Math.PI, 0]}
        fontSize={0.45}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.005}
        outlineColor="rgba(255,255,255,0.4)"
      >
        {companyName}
      </Text>
      {/* Right */}
      <Text
        position={[1.02, 0, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        fontSize={0.45}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.005}
        outlineColor="rgba(255,255,255,0.4)"
      >
        {companyName}
      </Text>
      {/* Left */}
      <Text
        position={[-1.02, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        fontSize={0.45}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.005}
        outlineColor="rgba(255,255,255,0.4)"
      >
        {companyName}
      </Text>
    </group>
  );
}

export default function LogoCube({ companyName = 'xbuild', height = 280 }: LogoCubeProps) {
  return (
    <div className="rounded-2xl overflow-hidden border border-border shadow-2xl"
      style={{ width: 340, height }}
    >
      <Canvas camera={{ position: [4, 3, 5], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 6, 4]} intensity={1.2} />
        <SpinningCube companyName={companyName} />
        <Environment background={false}>
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={0.8} />
        </Environment>
        <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.1} />
      </Canvas>
    </div>
  );
}


