'use client'

import React from 'react'

interface BookProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
  color?: string
  title?: string
  thickness?: number
}

function Book({ 
  position = [0, 0, 0], 
  rotation = [0, 0, 0], 
  color = "#8B4513",
  thickness = 0.08
}: BookProps) {
  return (
    <group position={position} rotation={rotation}>
      {/* Book Cover with subtle wear */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[thickness, 0.8, 0.6]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.6}
          metalness={0.05}
          clearcoat={0.2}
          clearcoatRoughness={0.4}
        />
      </mesh>
      
      {/* Book Pages - slightly smaller and aged */}
      <mesh position={[0.005, -0.02, 0]} castShadow>
        <boxGeometry args={[thickness - 0.01, 0.76, 0.58]} />
        <meshStandardMaterial
          color="#f0e68c"
          roughness={0.9}
          metalness={0.0}
        />
      </mesh>
      
      {/* Book Spine - facing outward */}
      <mesh position={[-thickness/2, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.005, 0.8, 0.6]} />
        <meshStandardMaterial
          color={color}
          roughness={0.5}
          metalness={0.1}
        />
      </mesh>
      
      {/* Spine Text Area - slightly darker for wear */}
      <mesh position={[-thickness/2 - 0.001, 0, 0]}>
        <boxGeometry args={[0.002, 0.6, 0.4]} />
        <meshStandardMaterial
          color={color}
          roughness={0.7}
          metalness={0.05}
        />
      </mesh>
    </group>
  )
}

interface BookStackProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
}

export default function BookStack({ 
  position = [0, 0, 0], 
  rotation = [0, 0, 0] 
}: BookStackProps) {
  return (
    <group position={position} rotation={rotation}>
      {/* First Book - JavaScript Guide - Lying flat (bottom) */}
      <Book 
        position={[0, 0.04, 0]} 
        rotation={[0, 0, -Math.PI / 2]}
        color="#D2691E"
        thickness={0.08}
      />
      
      {/* Second Book - React Handbook - Stacked on first book */}
      <Book 
        position={[0, 0.12, 0]} 
        rotation={[0, 0, -Math.PI / 2]}
        color="#2F4F4F"
        thickness={0.1}
      />
      
      {/* Third Book - Design Principles - Stacked on second book */}
      <Book 
        position={[0, 0.22, 0]} 
        rotation={[0, 0, -Math.PI / 2]}
        color="#8B0000"
        thickness={0.06}
      />
    </group>
  )
}