'use client';

import React, { useRef } from 'react';
import { Group } from 'three';

interface MouseProps {
  position?: [number, number, number];
}

const Mouse: React.FC<MouseProps> = ({ position = [0, 0, 0] }) => {
  const mouseRef = useRef<Group>(null);

  // Mouse dimensions
  const mouseWidth = 0.25;
  const mouseLength = 0.4;
  const mouseHeight = 0.12;

  return (
    <group ref={mouseRef} position={position}>
      {/* Mouse Body - Main curved shape */}
      <mesh position={[0, mouseHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[mouseWidth, mouseHeight, mouseLength]} />
        <meshStandardMaterial color="#1C1C1C" roughness={0.2} metalness={0.1} />
      </mesh>

      {/* Left Click Button */}
      <mesh position={[-mouseWidth / 4, mouseHeight + 0.01, -mouseLength / 6]} castShadow receiveShadow>
        <boxGeometry args={[mouseWidth / 2.2, 0.02, mouseLength / 2.5]} />
        <meshStandardMaterial color="#2A2A2A" roughness={0.3} metalness={0.0} />
      </mesh>

      {/* Right Click Button */}
      <mesh position={[mouseWidth / 4, mouseHeight + 0.01, -mouseLength / 6]} castShadow receiveShadow>
        <boxGeometry args={[mouseWidth / 2.2, 0.02, mouseLength / 2.5]} />
        <meshStandardMaterial color="#2A2A2A" roughness={0.3} metalness={0.0} />
      </mesh>

      {/* Scroll Wheel */}
      <mesh position={[0, mouseHeight + 0.02, -mouseLength / 8]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.02, 0.02, mouseWidth / 3]} />
        <meshStandardMaterial color="#404040" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Mouse Pad/Base (optional subtle detail) */}
      <mesh position={[0, -0.005, 0]} receiveShadow>
        <cylinderGeometry args={[mouseWidth / 1.5, mouseWidth / 1.5, 0.01]} />
        <meshStandardMaterial color="#333333" roughness={0.8} metalness={0.0} />
      </mesh>

      {/* LED Light (small accent) */}
      <mesh position={[0, mouseHeight + 0.005, mouseLength / 3]} castShadow>
        <sphereGeometry args={[0.01]} />
        <meshStandardMaterial 
          color="#FF0000" 
          emissive="#660000" 
          emissiveIntensity={0.3}
          roughness={0.1} 
          metalness={0.0} 
        />
      </mesh>
    </group>
  );
};

export default Mouse;