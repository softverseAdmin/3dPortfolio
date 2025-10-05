'use client';

import React, { useRef } from 'react';
import { Group } from 'three';

interface TableProps {
  position?: [number, number, number];
}

const Table: React.FC<TableProps> = ({ position = [0, 0, 0] }) => {
  const tableRef = useRef<Group>(null);

  return (
    <group ref={tableRef} position={position}>
      {/* Table Top */}
      <mesh position={[0, 2.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[6.0, 0.2, 4.0]} />
        <meshStandardMaterial color="#8B4513" roughness={0.6} metalness={0.0} />
      </mesh>

      {/* Table Legs */}
      {/* Front Left Leg */}
      <mesh position={[-2.6, 1.25, 1.6]} castShadow receiveShadow>
        <cylinderGeometry args={[0.16, 0.16, 2.5]} />
        <meshStandardMaterial color="#654321" roughness={0.6} metalness={0.0} />
      </mesh>

      {/* Front Right Leg */}
      <mesh position={[2.6, 1.25, 1.6]} castShadow receiveShadow>
        <cylinderGeometry args={[0.16, 0.16, 2.5]} />
        <meshStandardMaterial color="#654321" roughness={0.6} metalness={0.0} />
      </mesh>

      {/* Back Left Leg */}
      <mesh position={[-2.6, 1.25, -1.6]} castShadow receiveShadow>
        <cylinderGeometry args={[0.16, 0.16, 2.5]} />
        <meshStandardMaterial color="#654321" roughness={0.6} metalness={0.0} />
      </mesh>

      {/* Back Right Leg */}
      <mesh position={[2.6, 1.25, -1.6]} castShadow receiveShadow>
        <cylinderGeometry args={[0.16, 0.16, 2.5]} />
        <meshStandardMaterial color="#654321" roughness={0.6} metalness={0.0} />
      </mesh>
    </group>
  );
};

export default Table;