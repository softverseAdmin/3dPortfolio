'use client'

import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh, Vector3, BufferGeometry, BufferAttribute, Points, PointsMaterial, AdditiveBlending } from 'three'

interface CoffeeCupProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
}

// Steam particle system component
function Steam({ position }: { position: [number, number, number] }) {
  const pointsRef = useRef<Points>(null)
  const particleCount = 50
  
  // Create steam particles
  const { positions, velocities, opacities } = useMemo(() => {
    const positions = new Float32Array(particleCount * 3)
    const velocities = new Float32Array(particleCount * 3)
    const opacities = new Float32Array(particleCount)
    
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      
      // Start particles at cup rim with slight randomness
      positions[i3] = position[0] + (Math.random() - 0.5) * 0.15 // x
      positions[i3 + 1] = position[1] + 0.8 + Math.random() * 0.2 // y (above cup)
      positions[i3 + 2] = position[2] + (Math.random() - 0.5) * 0.15 // z
      
      // Upward velocities with slight randomness
      velocities[i3] = (Math.random() - 0.5) * 0.02 // x drift
      velocities[i3 + 1] = 0.01 + Math.random() * 0.01 // y upward
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.02 // z drift
      
      // Random initial opacity
      opacities[i] = Math.random() * 0.8
    }
    
    return { positions, velocities, opacities }
  }, [position])
  
  // Create geometry
  const geometry = useMemo(() => {
    const geo = new BufferGeometry()
    geo.setAttribute('position', new BufferAttribute(positions, 3))
    geo.setAttribute('opacity', new BufferAttribute(opacities, 1))
    return geo
  }, [positions, opacities])
  
  // Animate steam particles
  useFrame((state) => {
    if (!pointsRef.current) return
    
    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array
    const opacities = pointsRef.current.geometry.attributes.opacity.array as Float32Array
    
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      
      // Update positions with velocities
      positions[i3] += velocities[i3] + Math.sin(state.clock.elapsedTime + i) * 0.002
      positions[i3 + 1] += velocities[i3 + 1]
      positions[i3 + 2] += velocities[i3 + 2] + Math.cos(state.clock.elapsedTime + i) * 0.002
      
      // Fade out as particles rise
      const height = positions[i3 + 1] - (position[1] + 0.8)
      opacities[i] = Math.max(0, 0.8 - height * 2)
      
      // Reset particles when they get too high or fade out
      if (positions[i3 + 1] > position[1] + 2 || opacities[i] <= 0) {
        positions[i3] = position[0] + (Math.random() - 0.5) * 0.15
        positions[i3 + 1] = position[1] + 0.8 + Math.random() * 0.1
        positions[i3 + 2] = position[2] + (Math.random() - 0.5) * 0.15
        opacities[i] = Math.random() * 0.8
      }
    }
    
    pointsRef.current.geometry.attributes.position.needsUpdate = true
    pointsRef.current.geometry.attributes.opacity.needsUpdate = true
  })
  
  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.05}
        color="#f0f0f0"
        transparent
        opacity={0.6}
        blending={AdditiveBlending}
        vertexColors={false}
        sizeAttenuation={true}
      />
    </points>
  )
}

export default function CoffeeCup({ 
  position = [0, 0, 0], 
  rotation = [0, 0, 0] 
}: CoffeeCupProps) {
  const cupRef = useRef<Mesh>(null)
  
  // Gentle floating animation for the cup
  useFrame((state) => {
    if (cupRef.current) {
      cupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.005
    }
  })
  
  return (
    <group position={position} rotation={rotation}>
      {/* Cup Body - Ceramic white with glossy finish */}
      <mesh ref={cupRef} position={[0, 0.4, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.18, 0.15, 0.25, 32]} />
        <meshPhysicalMaterial
          color="#f8f8f8"
          roughness={0.1}
          metalness={0.05}
          clearcoat={0.8}
          clearcoatRoughness={0.1}
          reflectivity={0.9}
        />
      </mesh>
      
      {/* Cup Handle */}
      <mesh position={[0.25, 0.45, 0]} rotation={[0, 0, 0]} castShadow>
        <torusGeometry args={[0.08, 0.02, 8, 16, Math.PI]} />
        <meshPhysicalMaterial
          color="#f5f5f5"
          roughness={0.15}
          metalness={0.05}
          clearcoat={0.6}
          clearcoatRoughness={0.2}
        />
      </mesh>
      
      {/* Coffee/Tea Liquid Surface */}
      <mesh position={[0, 0.62, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.01, 32]} />
        <meshPhysicalMaterial
          color="#3d2914"
          roughness={0.2}
          metalness={0.1}
          reflectivity={0.3}
          transparent
          opacity={0.9}
        />
      </mesh>
      
      {/* Cup Saucer/Base */}
      <mesh position={[0, 0.25, 0]} receiveShadow>
        <cylinderGeometry args={[0.22, 0.22, 0.02, 32]} />
        <meshPhysicalMaterial
          color="#f0f0f0"
          roughness={0.1}
          metalness={0.05}
          clearcoat={0.7}
          clearcoatRoughness={0.1}
        />
      </mesh>
      
      {/* Inner Cup Shadow/Depth */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.16, 0.14, 0.2, 32]} />
        <meshStandardMaterial
          color="#2a1f15"
          transparent
          opacity={0.3}
        />
      </mesh>
      
      {/* Steam Effect */}
      <Steam position={[position[0], position[1] + 0.2, position[2]]} />
      
      {/* Ambient Steam Glow */}
      <mesh position={[0, 0.8, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={0.05}
          emissive="#ffffff"
          emissiveIntensity={0.1}
        />
      </mesh>
    </group>
  )
}