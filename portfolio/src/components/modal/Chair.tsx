'use client';

import React, { useRef } from 'react';
import { Mesh, MeshStandardMaterial, BoxGeometry, CylinderGeometry, Group } from 'three';

export interface ChairConfig {
  seatColor: string;
  backrestColor: string;
  legsColor: string;
  armrestsColor: string;
  seatMaterial: 'leather' | 'fabric' | 'wood' | 'metal';
  backrestMaterial: 'leather' | 'fabric' | 'wood' | 'metal';
  legsMaterial: 'wood' | 'metal' | 'plastic';
  armrestsMaterial: 'wood' | 'metal' | 'plastic';
  showArmrests: boolean;
}

interface ChairProps {
  position?: [number, number, number];
  config: ChairConfig;
  onConfigChange?: (config: ChairConfig) => void;
}

const Chair: React.FC<ChairProps> = ({ position = [0, 0, 0], config }) => {
  const chairRef = useRef<Group>(null);

  // Material configurations
  const getMaterial = (materialType: string, color: string) => {
    const baseColor = color;
    
    switch (materialType) {
      case 'leather':
        return new MeshStandardMaterial({
          color: baseColor,
          roughness: 0.3,
          metalness: 0.1,
        });
      case 'fabric':
        return new MeshStandardMaterial({
          color: baseColor,
          roughness: 0.8,
          metalness: 0.0,
        });
      case 'wood':
        return new MeshStandardMaterial({
          color: baseColor,
          roughness: 0.6,
          metalness: 0.0,
        });
      case 'metal':
        return new MeshStandardMaterial({
          color: baseColor,
          roughness: 0.2,
          metalness: 0.8,
        });
      case 'plastic':
        return new MeshStandardMaterial({
          color: baseColor,
          roughness: 0.4,
          metalness: 0.1,
        });
      default:
        return new MeshStandardMaterial({ color: baseColor });
    }
  };

  return (
    <group ref={chairRef} position={position}>
      {/* Chair Seat */}
      <mesh position={[0, 2.0, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 0.4, 3.0]} />
        <primitive object={getMaterial(config.seatMaterial, config.seatColor)} />
      </mesh>

      {/* Chair Backrest */}
      <mesh position={[0, 3.4, -0.8]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 3.4, 0.4]} />
        <primitive object={getMaterial(config.backrestMaterial, config.backrestColor)} />
      </mesh>

      {/* Chair Legs */}
      {/* Front Left Leg */}
      <mesh position={[-1.5, 1.0, 1.2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.12, 0.12, 2.0]} />
        <primitive object={getMaterial(config.legsMaterial, config.legsColor)} />
      </mesh>

      {/* Front Right Leg */}
      <mesh position={[1.5, 1.0, 1.2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.12, 0.12, 2.0]} />
        <primitive object={getMaterial(config.legsMaterial, config.legsColor)} />
      </mesh>

      {/* Back Left Leg */}
      <mesh position={[-1.5, 1.0, -1.2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.12, 0.12, 2.0]} />
        <primitive object={getMaterial(config.legsMaterial, config.legsColor)} />
      </mesh>

      {/* Back Right Leg */}
      <mesh position={[1.5, 1.0, -1.2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.12, 0.12, 2.0]} />
        <primitive object={getMaterial(config.legsMaterial, config.legsColor)} />
      </mesh>

      {/* Armrests (conditional) */}
      {config.showArmrests && (
        <>
          {/* Left Armrest */}
          <mesh position={[-2.0, 2.6, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.4, 0.4, 2.4]} />
            <primitive object={getMaterial(config.armrestsMaterial, config.armrestsColor)} />
          </mesh>

          {/* Right Armrest */}
          <mesh position={[2.0, 2.6, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.4, 0.4, 2.4]} />
            <primitive object={getMaterial(config.armrestsMaterial, config.armrestsColor)} />
          </mesh>
        </>
      )}
    </group>
  );
};

export default Chair;