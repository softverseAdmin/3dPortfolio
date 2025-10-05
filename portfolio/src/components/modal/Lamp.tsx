'use client'

import { useRef, useEffect } from 'react'
import { useLoader } from '@react-three/fiber'
import { FBXLoader } from 'three-stdlib'
import { useLights } from '../../contexts/LightContext'

export default function Lamp() {
  const groupRef = useRef<any>(null)
  const { isLampOn, toggleLamp } = useLights()

  // Load the FBX model
  const fbx = useLoader(FBXLoader, '/Lamp.fbx')

  useEffect(() => {
    if (fbx) {
      console.log('Lamp loaded:', fbx)
      
      // Scale the lamp to match character size
      fbx.scale.setScalar(0.003) // Same scale as character for consistency
      
      // Position the lamp in the corner of the room (back-right corner)
      fbx.position.set(8, -5, -8) // Corner position, on the floor
        
      // Make lamp vertical (upright) - rotate -90 degrees on X-axis to stand up
      fbx.rotation.set(-Math.PI / 2, 0, 0) // Rotate -90 degrees on X-axis to make vertical
      
      // Enable shadows for the lamp
      fbx.traverse((child: any) => {
        if (child.isMesh) {
          child.castShadow = true
          child.receiveShadow = true
        }
      })
    }
  }, [fbx])

  const handleLampClick = () => {
    toggleLamp()
  }

  return (
    <group ref={groupRef}>
      {/* Lamp Model - Clickable */}
      {fbx && (
        <primitive 
          object={fbx} 
          onClick={handleLampClick}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'default'
          }}
        />
      )}
      
      {/* Lamp Lighting Effects - Only show when lamp is ON */}
      {isLampOn && (
        <>
          {/* Main lamp light from top of vertical lamp */}
          <pointLight
            position={[8, -1, -8]}
            intensity={2}
            color="#FFF8DC"
            distance={8}
            decay={2}
          />
          
          {/* Downward spotlight from lamp shade */}
          <spotLight
            position={[8, -1.5, -8]}
            target-position={[8, -5, -8]}
            intensity={1.2}
            angle={Math.PI / 4}
            penumbra={0.5}
            color="#FFEBCD"
            distance={6}
            castShadow
          />
          
          {/* Ambient lamp base lighting */}
          <pointLight
            position={[8, -4, -8]}
            intensity={0.5}
            color="#F5DEB3"
            distance={3}
          />
        </>
      )}
    </group>
  )
}