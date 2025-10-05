'use client'

import React, { useRef, useEffect, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import { Group, Vector3 } from 'three'

interface ThreeJSTooltipProps {
  isVisible: boolean
  position: Vector3
  message: string
  onClose: () => void
}

const ThreeJSTooltip: React.FC<ThreeJSTooltipProps> = ({ 
  isVisible, 
  position, 
  message, 
  onClose 
}) => {
  const groupRef = useRef<Group>(null)
  const [displayedMessage, setDisplayedMessage] = useState('')
  const [charIndex, setCharIndex] = useState(0)
  const [scale, setScale] = useState(0)

  // Typewriter effect - NPC style
  useEffect(() => {
    if (!isVisible) {
      setDisplayedMessage('')
      setCharIndex(0)
      setScale(0)
      return
    }

    console.log('NPC dialogue appearing:', { message, position })
    setScale(1) // Show speech bubble

    if (charIndex < message.length) {
      const timer = setTimeout(() => {
        setDisplayedMessage(message.slice(0, charIndex + 1))
        setCharIndex(charIndex + 1)
      }, 80) // Slower typing for NPC dialogue feel
      return () => clearTimeout(timer)
    }
  }, [isVisible, message, charIndex])

  // Auto-close after reading time
  useEffect(() => {
    if (isVisible && displayedMessage === message) {
      const timer = setTimeout(() => {
        onClose()
      }, 3000 + message.length * 50) // Base time + reading time
      return () => clearTimeout(timer)
    }
  }, [isVisible, displayedMessage, message, onClose])

  // NPC Speech bubble animation
  useFrame((state) => {
    if (groupRef.current && isVisible) {
      const time = state.clock.elapsedTime
      // Gentle floating like NPC dialogue
      groupRef.current.position.setY(position.y + Math.sin(time * 1.5) * 0.05)
      // Always face camera for readability
      groupRef.current.lookAt(state.camera.position)
    }
  })

  if (!isVisible) return null

  return (
    <group 
      ref={groupRef} 
      position={[position.x, position.y, position.z]}
      scale={[1.5, 1.5, 1.5]}
    >
      {/* Speech Bubble Background - Playful Gradient */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[Math.max(5, displayedMessage.length * 0.25), 2]} />
        <meshStandardMaterial 
          color="#fef7f0" 
          transparent 
          opacity={0.95}
          roughness={0.2}
          metalness={0.1}
        />
      </mesh>

      {/* Speech Bubble Shadow - Soft Drop Shadow */}
      <mesh position={[0.05, -0.05, -0.02]}>
        <planeGeometry args={[Math.max(5, displayedMessage.length * 0.25), 2]} />
        <meshStandardMaterial 
          color="#d4b8a3" 
          transparent 
          opacity={0.3}
        />
      </mesh>

      {/* Decorative Border - Warm Gold */}
      <mesh position={[0, 0, -0.01]}>
        <planeGeometry args={[Math.max(5.2, displayedMessage.length * 0.25 + 0.2), 2.2]} />
        <meshStandardMaterial 
          color="#d4af37" 
          transparent 
          opacity={0.7}
        />
      </mesh>

      {/* Inner Border - Soft Gradient Effect */}
      <mesh position={[0, 0, 0.001]}>
        <planeGeometry args={[Math.max(4.8, displayedMessage.length * 0.25 - 0.2), 1.8]} />
        <meshStandardMaterial 
          color="#f8e8d8" 
          transparent 
          opacity={0.5}
        />
      </mesh>

      {/* Speech Bubble Tail - Elegant Rounded Pointer */}
      <mesh position={[0, -0.8, 0]} rotation={[0, 0, 0]}>
        <coneGeometry args={[0.15, 0.4, 8]} />
        <meshStandardMaterial 
          color="#fefbf7" 
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>

      {/* Speech Bubble Tail Border - Gold Accent */}
      <mesh position={[0, -0.8, -0.01]} rotation={[0, 0, 0]}>
        <coneGeometry args={[0.18, 0.42, 8]} />
        <meshStandardMaterial 
          color="#d4af37"
          emissive="#d4af37"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Decorative Corner Stars */}
      <mesh position={[Math.max(2.2, displayedMessage.length * 0.12), 0.8, 0.02]}>
        <cylinderGeometry args={[0.03, 0.03, 0.02, 6]} />
        <meshStandardMaterial 
          color="#ffb6c1" 
          emissive="#ffb6c1"
          emissiveIntensity={0.2}
        />
      </mesh>
      <mesh position={[-Math.max(2.2, displayedMessage.length * 0.12), 0.8, 0.02]}>
        <cylinderGeometry args={[0.03, 0.03, 0.02, 6]} />
        <meshStandardMaterial 
          color="#98fb98" 
          emissive="#98fb98"
          emissiveIntensity={0.2}
        />
      </mesh>
      <mesh position={[Math.max(2.2, displayedMessage.length * 0.12), -0.8, 0.02]}>
        <cylinderGeometry args={[0.03, 0.03, 0.02, 6]} />
        <meshStandardMaterial 
          color="#87ceeb" 
          emissive="#87ceeb"
          emissiveIntensity={0.2}
        />
      </mesh>
      <mesh position={[-Math.max(2.2, displayedMessage.length * 0.12), -0.8, 0.02]}>
        <cylinderGeometry args={[0.03, 0.03, 0.02, 6]} />
        <meshStandardMaterial 
          color="#dda0dd" 
          emissive="#dda0dd"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* NPC Dialogue Text - Elegant and Readable */}
      {/* @ts-ignore */}
      <Text
        position={[0, 0, 0.03]}
        fontSize={0.4}
        color="#2c1810"
        anchorX={'center' as const}
        anchorY={'middle' as const}
        maxWidth={Math.max(6, displayedMessage.length * 0.3)}
        textAlign={'center' as const}
      >
        {displayedMessage}
      </Text>

      {/* Text Shadow for Better Readability */}
      {/* @ts-ignore */}
      <Text
        position={[0.02, -0.02, 0.025]}
        fontSize={0.4}
        color="#d4af37"
        anchorX={'center' as const}
        anchorY={'middle' as const}
        maxWidth={Math.max(6, displayedMessage.length * 0.3)}
        textAlign={'center' as const}
      >
        {displayedMessage}
      </Text>

      {/* Typing cursor for NPC effect - Animated */}
      {charIndex < message.length && (
        // @ts-ignore
        <Text
          position={[displayedMessage.length * 0.08, 0, 0.03]}
          fontSize={0.4}
          color="#d4af37"
          anchorX={'left' as const}
          anchorY={'middle' as const}
        >
          ✨
        </Text>
      )}
    </group>
  )
}

export default ThreeJSTooltip