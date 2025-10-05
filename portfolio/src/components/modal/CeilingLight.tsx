'use client';

import React, { useRef, useEffect } from 'react';
import { useLoader } from '@react-three/fiber';
import { FBXLoader } from 'three-stdlib';
import { Group } from 'three';
import { useLights } from '../../contexts/LightContext';

interface CeilingLightProps {
  position?: [number, number, number];
}

const CeilingLight: React.FC<CeilingLightProps> = ({ position = [0, 4.5, 0] }) => {
  const lightRef = useRef<Group>(null);
  const { isCeilingLightOn, toggleCeilingLight } = useLights();

  // Load the FBX model
  const fbx = useLoader(FBXLoader, '/ceiling-light.fbx');

  useEffect(() => {
    if (fbx) {
      console.log('Ceiling light FBX loaded:', fbx);
      
      // Scale and orient the ceiling light model
      fbx.scale.setScalar(0.0125); // Half the previous size
      
      // Rotate to hang from ceiling (if needed)
      fbx.rotation.set(0, 0, 0); // Adjust rotation as needed
      
      // Enable shadows for the ceiling light
      fbx.traverse((child: any) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
    }
  }, [fbx]);

  const handleCeilingLightClick = () => {
    toggleCeilingLight();
  };

  return (
    <group ref={lightRef} position={position}>
      {/* FBX Ceiling Light Model - Clickable */}
      {fbx && (
        <primitive 
          object={fbx}
          position={[0, 0.1, 0]}
          onClick={handleCeilingLightClick}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'default';
          }}
        />
      )}

      {/* Light Source - Only show when ON */}
      {isCeilingLightOn && (
        <>
          {/* Main light from the fixture */}
          <pointLight 
            position={[0, -0.3, 0]} 
            intensity={5.5} 
            distance={25}
            decay={1.2}
            color="#FFFACD"
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-camera-near={0.1}
            shadow-camera-far={50}
          />
          {/* Additional ambient glow around the fixture */}
          <pointLight 
            position={[0, 0, 0]} 
            intensity={2.0} 
            distance={8}
            decay={2}
            color="#FFF8DC"
          />
        </>
      )}
    </group>
  );
};

export default CeilingLight;