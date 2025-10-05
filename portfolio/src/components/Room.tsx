'use client'

import React, { Suspense, useState } from 'react'
import type { JSX } from 'react'
import { Canvas, useLoader } from '@react-three/fiber'
import { OrbitControls, Plane, Box } from '@react-three/drei'
import { TextureLoader, RepeatWrapping, Vector3 } from 'three'
import Character from './modal/Character'
import ThreeJSTooltip from './ThreeJSTooltip'
import Lamp from './modal/Lamp'
import Chair, { ChairConfig } from './modal/Chair'
import Table from './modal/Table'
import Keyboard from './modal/Keyboard'
import Mouse from './modal/Mouse'
import Monitor from './modal/Monitor'
import CeilingLight from './modal/CeilingLight'
import WallClock from './modal/WallClock'
import CoffeeCup from './modal/CoffeeCup'
import BookStack from './modal/BookStack'
import Ceiling from './modal/Ceiling'
import { LightProvider } from '../contexts/LightContext'
import ErrorBoundary from './ErrorBoundary'

function Floor() {
  const texture = useLoader(TextureLoader, '/wood-floor.jpg')
  
  // Configure texture for seamless wood floor tiling
  texture.wrapS = RepeatWrapping
  texture.wrapT = RepeatWrapping
  texture.repeat.set(8, 8) // More repetitions for realistic wood plank size
  
  return (
    <Plane 
      args={[20, 20]} 
      rotation={[-Math.PI / 2, 0, 0]} 
      position={[0, -5, 0]}
      receiveShadow
    >
      <meshStandardMaterial 
        map={texture}
        roughness={0.9}
        metalness={0.05}
      />
    </Plane>
  )
}

function RoomInterior({ 
  chairConfig, 
  onCharacterClick 
}: { 
  chairConfig: ChairConfig
  onCharacterClick?: (position: Vector3, message: string) => void
}) {
  return (
    <>
      {/* Floor with Wood Texture */}
      <Suspense fallback={
        <Plane args={[20, 20]} rotation={[-Math.PI / 2, 0, 0]} position={[0, -5, 0]} receiveShadow>
          <meshStandardMaterial color="#D4A574" roughness={0.9} metalness={0.05} />
        </Plane>
      }>
        <Floor />
      </Suspense>

      {/* Back Wall */}
      <Plane 
        args={[20, 10]} 
        position={[0, 0, -10]}
      >
        <meshStandardMaterial color="#FFFFFF" />
      </Plane>

      {/* Left Wall */}
      <Plane 
        args={[20, 10]} 
        rotation={[0, Math.PI / 2, 0]} 
        position={[-10, 0, 0]}
      >
        <meshStandardMaterial color="#FFFFFF" />
      </Plane>

      {/* Right Wall */}
      <Plane 
        args={[20, 10]} 
        rotation={[0, -Math.PI / 2, 0]} 
        position={[10, 0, 0]}
      >
        <meshStandardMaterial color="#FFFFFF" />
      </Plane>

      {/* Ceiling with Texture */}
      <ErrorBoundary>
        <Suspense fallback={
          <Plane 
            args={[20, 20]} 
            rotation={[Math.PI / 2, 0, 0]} 
            position={[0, 5, 0]}
          >
            <meshStandardMaterial color="#FFFFFF" />
          </Plane>
        }>
          <Ceiling position={[0, 5, 0]} args={[20, 20]} />
        </Suspense>
      </ErrorBoundary>

      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <pointLight position={[-5, 2, 5]} intensity={0.8} />
      <pointLight position={[5, 2, 5]} intensity={0.8} />
      
      {/* Ceiling Light Fixture */}
      <Suspense fallback={null}>
        <CeilingLight position={[0, 4.5, 0]} />
      </Suspense>
      
      {/* Character Model */}
      <ErrorBoundary>
        <Suspense fallback={null}>
          <Character onCharacterClick={onCharacterClick} />
        </Suspense>
      </ErrorBoundary>
      
      {/* Lamp Model */}
      <ErrorBoundary>
        <Suspense fallback={null}>
          <Lamp />
        </Suspense>
      </ErrorBoundary>
      
      {/* Chair Model */}
      <ErrorBoundary>
        <Suspense fallback={null}>
          <Chair position={[-4, -5, -8]} config={chairConfig} />
        </Suspense>
      </ErrorBoundary>
      
      {/* Table Model - positioned in front of chair */}
      <ErrorBoundary>
        <Suspense fallback={null}>
          <Table position={[-4, -5, -4.0]} />
        </Suspense>
      </ErrorBoundary>
      
      {/* Keyboard - positioned on the right side of desktop */}
      <ErrorBoundary>
        <Suspense fallback={null}>
          <Keyboard position={[-3.0, -2.3, -5.0]} />
        </Suspense>
      </ErrorBoundary>
      
      {/* Mouse - positioned on the left side for left hand access */}
      <ErrorBoundary>
        <Suspense fallback={null}>
          <Mouse position={[-4.8, -2.3, -5.0]} />
        </Suspense>
      </ErrorBoundary>
      
      {/* Monitor - centered behind keyboard and mouse */}
      <ErrorBoundary>
        <Suspense fallback={null}>
          <Monitor position={[-4, -2.5, -3.5]} />
        </Suspense>
      </ErrorBoundary>
      
      {/* Wall Clock - positioned on back wall, centered and visible */}
      <ErrorBoundary>
        <Suspense fallback={null}>
          <WallClock position={[2, 3, -9.5]} rotation={[0, 0, 0]} />
        </Suspense>
      </ErrorBoundary>
      
      {/* Coffee Cup - positioned beside keyboard setup for cozy workspace feel */}
      <ErrorBoundary>
        <Suspense fallback={null}>
          <CoffeeCup position={[-2.2, -2.6, -4.8]} rotation={[0, Math.PI / 6, 0]} />
        </Suspense>
      </ErrorBoundary>
      
      {/* Book Stack - positioned on left side of table */}
      <ErrorBoundary>
        <Suspense fallback={null}>
          <BookStack position={[-5.5, -2.3, -4]} rotation={[0, 0, 0]} />
        </Suspense>
      </ErrorBoundary>
    </>
  )
}

function RoomContent() {
  // Default chair configuration
  const [chairConfig, setChairConfig] = useState<ChairConfig>({
    seatColor: '#8B4513',
    backrestColor: '#8B4513',
    legsColor: '#654321',
    armrestsColor: '#654321',
    seatMaterial: 'leather',
    backrestMaterial: 'leather',
    legsMaterial: 'wood',
    armrestsMaterial: 'wood',
    showArmrests: true,
  });

  // Tooltip state
  const [tooltipData, setTooltipData] = useState<{
    position: Vector3
    message: string
    isVisible: boolean
  }>({
    position: new Vector3(0, 0, 0),
    message: '',
    isVisible: false
  });

  // Handle character click - show tooltip
  const handleCharacterClick = (position: Vector3, message: string) => {
    setTooltipData({
      position: position.clone(),
      message,
      isVisible: true
    });
  };

  return (
    <div className="w-full h-screen relative">
      <Canvas
        shadows
        camera={{
          position: [0, 0, 6],
          fov: 110,
          near: 0.1,
          far: 1000
        }}
        style={{
          background: 'linear-gradient(to bottom, #87CEEB, #E0F6FF)',
        }}
      >
        <Suspense fallback={null}>
          <RoomInterior chairConfig={chairConfig} onCharacterClick={handleCharacterClick} />
        </Suspense>
        <OrbitControls 
          enablePan={false}
          enableZoom={false}
          enableRotate={false}
          target={[0, 0, 0]}
        />

        {/* 3D Tooltip */}
        <ThreeJSTooltip
          isVisible={tooltipData.isVisible}
          position={tooltipData.position}
          message={tooltipData.message}
          onClose={() => setTooltipData(prev => ({ ...prev, isVisible: false }))}
        />
      </Canvas>
    </div>
  )
}

export default function Room() {
  return (
    <LightProvider children={<RoomContent />} />
  )
}