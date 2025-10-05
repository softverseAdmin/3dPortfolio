'use client';

import React, { useRef } from 'react';
import { Group } from 'three';

interface MonitorProps {
  position?: [number, number, number];
}

const Monitor: React.FC<MonitorProps> = ({ position = [0, 0, 0] }) => {
  const monitorRef = useRef<Group>(null);

  // Monitor dimensions
  const screenWidth = 2.4;
  const screenHeight = 1.35;
  const screenDepth = 0.08;
  const frameThickness = 0.12;
  const standWidth = 0.8;
  const standDepth = 0.6;
  const standHeight = 0.4;
  const neckHeight = 0.3;
  const neckRadius = 0.06;

  return (
    <group ref={monitorRef} position={position}>
      {/* Monitor Stand Base */}
      <mesh position={[0, standHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[standWidth, standHeight, standDepth]} />
        <meshStandardMaterial color="#1A1A1A" roughness={0.3} metalness={0.7} />
      </mesh>

      {/* Monitor Neck */}
      <mesh position={[0, standHeight + neckHeight / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[neckRadius, neckRadius, neckHeight]} />
        <meshStandardMaterial color="#2A2A2A" roughness={0.4} metalness={0.6} />
      </mesh>

      {/* Monitor Frame */}
      <mesh position={[0, standHeight + neckHeight + screenHeight / 2, -screenDepth / 2]} castShadow receiveShadow>
        <boxGeometry args={[screenWidth + frameThickness, screenHeight + frameThickness, screenDepth]} />
        <meshStandardMaterial color="#0F0F0F" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Monitor Screen */}
      <mesh position={[0, standHeight + neckHeight + screenHeight / 2, -screenDepth / 2 + 0.01]} receiveShadow>
        <boxGeometry args={[screenWidth, screenHeight, 0.02]} />
        <meshStandardMaterial 
          color="#000015" 
          emissive="#001122"
          emissiveIntensity={0.1}
          roughness={0.05} 
          metalness={0.0} 
        />
      </mesh>

      {/* Screen Content/Glow Effect */}
      <mesh position={[0, standHeight + neckHeight + screenHeight / 2, -screenDepth / 2 + 0.015]} receiveShadow>
        <boxGeometry args={[screenWidth * 0.95, screenHeight * 0.95, 0.01]} />
        <meshStandardMaterial 
          color="#003366" 
          emissive="#004488"
          emissiveIntensity={0.3}
          roughness={0.1} 
          metalness={0.0}
          transparent={true}
          opacity={0.8}
        />
      </mesh>

      {/* Monitor Brand Logo (small detail) */}
      <mesh position={[0, standHeight + neckHeight + screenHeight + frameThickness / 4, -screenDepth / 2 + 0.005]} castShadow>
        <boxGeometry args={[0.2, 0.04, 0.01]} />
        <meshStandardMaterial color="#444444" roughness={0.3} metalness={0.5} />
      </mesh>

      {/* Power Button */}
      <mesh position={[screenWidth / 2 + frameThickness / 3, standHeight + neckHeight + frameThickness / 2, -screenDepth / 2 + 0.005]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.02]} />
        <meshStandardMaterial 
          color="#FF3333" 
          emissive="#330000"
          emissiveIntensity={0.2}
          roughness={0.4} 
          metalness={0.0} 
        />
      </mesh>

      {/* Monitor Light Effect */}
      <pointLight
        position={[0, standHeight + neckHeight + screenHeight / 2, -0.5]}
        intensity={0.5}
        distance={3}
        color="#4488CC"
      />
    </group>
  );
};

export default Monitor;