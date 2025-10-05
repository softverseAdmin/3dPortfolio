'use client'

import React, { Suspense } from 'react'
import { useLoader } from '@react-three/fiber'
import { Plane } from '@react-three/drei'
import { TextureLoader, RepeatWrapping } from 'three'

interface CeilingProps {
  position?: [number, number, number]
  args?: [number, number]
}

function CeilingWithTexture({ position = [0, 5, 0], args = [20, 20] }: CeilingProps) {
  const texture = useLoader(TextureLoader, '/ceiling-texture.jpg')
  
  // Configure texture for proper ceiling appearance
  texture.wrapS = RepeatWrapping
  texture.wrapT = RepeatWrapping
  texture.repeat.set(3, 3) // Adjust repetition for appropriate ceiling texture scale
  
  return (
    <Plane 
      args={args} 
      rotation={[Math.PI / 2, 0, 0]} 
      position={position}
      receiveShadow
    >
      <meshStandardMaterial 
        map={texture}
        roughness={0.8}
        metalness={0.1}
      />
    </Plane>
  )
}

const Ceiling: React.FC<CeilingProps> = ({ position, args }) => {
  return (
    <Suspense fallback={
      <Plane 
        args={args || [20, 20]} 
        rotation={[Math.PI / 2, 0, 0]} 
        position={position || [0, 5, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#FFFFFF" />
      </Plane>
    }>
      <CeilingWithTexture position={position} args={args} />
    </Suspense>
  )
}

export default Ceiling