'use client'

import { useRef, useEffect, useState } from 'react'
import { useFrame, useLoader, useThree } from '@react-three/fiber'
import { AnimationMixer, Vector3, AnimationAction, Raycaster, Mesh } from 'three'
import { FBXLoader } from 'three-stdlib'
import { MessageManager } from '../../utils/characterMessages'

interface CharacterProps {
  onCharacterClick?: (position: Vector3, message: string) => void
}

export default function Character({ onCharacterClick }: CharacterProps = {}) {
  const groupRef = useRef<any>(null)
  const mixerRef = useRef<AnimationMixer | null>(null)
  const [animationState, setAnimationState] = useState<'idle' | 'turning' | 'moving' | 'sitting' | 'typing'>('typing')
  const [startPosition] = useState(new Vector3(-2, -5, -1))
  const [targetPosition] = useState(new Vector3(-4, -2.85, -8))
  const [animationProgress, setAnimationProgress] = useState(0)
  const [currentAction, setCurrentAction] = useState<AnimationAction | null>(null)
  const [walkingSteps, setWalkingSteps] = useState(0)
  const [messageManager] = useState(() => new MessageManager())
  const [isFirstClick, setIsFirstClick] = useState(true)
  
  // Three.js context for screen projection
  const { camera, gl } = useThree()
  
  // Load animation FBX files
  const characterFBX = useLoader(FBXLoader, '/character.fbx')
  const sittingFBX = useLoader(FBXLoader, '/Sitting.fbx')
  const walkingFBX = useLoader(FBXLoader, '/Walking.fbx')
  const turnBackFBX = useLoader(FBXLoader, '/turn-back-character.fbx')
  const typingFBX = useLoader(FBXLoader, '/Typing.fbx')

  useEffect(() => {
    if (characterFBX && typingFBX !== undefined) {
      try {
        // Scale the character to fit in the room
        characterFBX.scale.setScalar(0.03)
        
        // Set initial position for typing (at desk)
        characterFBX.position.set(-3.4, -4.2, -6.3)
        
        // Enable shadows for the character
        characterFBX.traverse((child: any) => {
          if (child.isMesh) {
            child.castShadow = true
            child.receiveShadow = true
          }
        })
        
        // Set up animation mixer
        const mixer = new AnimationMixer(characterFBX)
        mixerRef.current = mixer
        
        // Set up typing animation if available
        if (typingFBX?.animations && typingFBX.animations.length > 0) {
          try {
            const typingAction = mixer.clipAction(typingFBX.animations[0])
            typingAction.setLoop(2201, Infinity)
            typingAction.play()
            setCurrentAction(typingAction)
          } catch (error) {
            console.warn('Failed to set up typing animation:', error)
          }
        }
        
      } catch (error) {
        console.warn('Failed to set up character:', error)
      }
    }
  }, [characterFBX, typingFBX])

  // Handle character click
  const handleCharacterClick = (event: any) => {
    if (!onCharacterClick) return
    
    event.stopPropagation()
    
    // Position tooltip above character and left of the clock
    const tooltipPosition = new Vector3()
    
    if (characterFBX) {
      // Position tooltip above character and to the left of clock at [2, 3, -9.5]
      tooltipPosition.set(
        0,    // Centered horizontally (between character and clock)
        2.5,  // Above character at good height
        -7    // Forward from back wall, left of clock
      )
    } else {
      // Fallback position - same area
      tooltipPosition.set(0, 2.5, -7) // Above character, left of clock
    }
    
    // Get appropriate message
    const message = isFirstClick 
      ? messageManager.getGreetingMessage()
      : messageManager.getRandomMessage()
    
    setIsFirstClick(false)
    
    onCharacterClick(tooltipPosition, message.text)
  }

  // Function to switch animations
  const switchAnimation = (newState: 'idle' | 'turning' | 'moving' | 'sitting' | 'typing') => {
    if (!mixerRef.current) return
    
    // Stop all current actions to prevent conflicts
    if (currentAction) {
      currentAction.fadeOut(0.2)
      currentAction.stop()
    }
    
    // Stop all actions on the mixer to ensure clean state
    mixerRef.current.stopAllAction()
    
    // Fade in new animation
    let newAction: AnimationAction | null = null
    
    switch (newState) {
      case 'idle':
        if (characterFBX?.animations && characterFBX.animations.length > 0) {
          newAction = mixerRef.current.clipAction(characterFBX.animations[0])
        }
        break
      case 'turning':
        // Use turn animation from turn-back-character.fbx
        if (turnBackFBX?.animations && turnBackFBX.animations.length > 0) {
          newAction = mixerRef.current.clipAction(turnBackFBX.animations[0])
          newAction.setLoop(2200, 1) // Play turn animation once
          newAction.clampWhenFinished = true
        }
        break
      case 'moving':
        // Use walking animation during movement towards chair
        if (walkingFBX?.animations && walkingFBX.animations.length > 0) {
          newAction = mixerRef.current.clipAction(walkingFBX.animations[0])
          newAction.setLoop(2201, Infinity) // Loop walking animation during movement
        }
        break
      case 'sitting':
        if (sittingFBX?.animations && sittingFBX.animations.length > 0) {
          newAction = mixerRef.current.clipAction(sittingFBX.animations[0])
        }
        break
      case 'typing':
        // Use the dedicated typing animation from Typing.fbx
        if (typingFBX?.animations && typingFBX.animations.length > 0) {
          newAction = mixerRef.current.clipAction(typingFBX.animations[0])
          newAction.setLoop(2201, Infinity) // Loop the typing animation continuously
        }
        break
    }
    
    if (newAction) {
      newAction.reset()
      newAction.clampWhenFinished = false
      newAction.fadeIn(0.2)
      newAction.play()
      setCurrentAction(newAction)
    }
    
    setAnimationState(newState)
  }

  // Function to start turn then walk to chair animation sequence
  const startWalkToChair = () => {
    switchAnimation('turning')
    setAnimationProgress(0)
    setWalkingSteps(0)
  }

  // Removed keyboard event handler - typing animation starts automatically

  // Update animation mixer - typing animation runs continuously
  useFrame((state, delta) => {
    if (mixerRef.current) {
      mixerRef.current.update(delta)
    }

    if (characterFBX && animationState === 'typing') {
      // Keep character in typing position and facing forward
      characterFBX.position.set(-3.4, -4.2, -6.3)
      characterFBX.rotation.y = 0
    }

    // COMMENTED OUT: Walking animation
    // if (characterFBX && animationState === 'walking') {
    //   // Animate walking to chair - simplified approach
    //   const walkSpeed = 0.5 // Moderate walking speed
    //   const newProgress = Math.min(animationProgress + delta * walkSpeed, 1)
    //   setAnimationProgress(newProgress)
    //   
    //   // Interpolate position between start and target
    //   const currentPos = new Vector3()
    //   currentPos.lerpVectors(startPosition, targetPosition, newProgress)
    //   characterFBX.position.copy(currentPos)
    //   
    //   // Rotate character to face the chair
    //   const direction = new Vector3()
    //   direction.subVectors(targetPosition, startPosition).normalize()
    //   const angle = Math.atan2(direction.x, direction.z)
    //   characterFBX.rotation.y = angle
    //   
    //   // Check if walking is complete
    //   if (newProgress >= 1) {
    //     switchAnimation('sitting')
    //     // Adjust final sitting position for chair behind character
    //     characterFBX.position.set(-2, -4.35, -2.8) // Sit on chair seat behind starting position
    //     // Face forward when sitting (toward original direction)
    //     characterFBX.rotation.y = 0 // Face forward after turning around
    //   }
    // }
  })

  // Show a placeholder if character failed to load
  if (!characterFBX) {
    return (
      <group ref={groupRef} position={[-3.4, -4.2, -6.3]}>
        {/* Placeholder cube for when character fails to load - also clickable */}
        <mesh 
          castShadow 
          receiveShadow
          onClick={handleCharacterClick}
          onPointerOver={(e: any) => {
            e.stopPropagation()
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={(e: any) => {
            e.stopPropagation()
            document.body.style.cursor = 'default'
          }}
        >
          <boxGeometry args={[0.5, 1.8, 0.3]} />
          <meshStandardMaterial color="#4A90E2" />
        </mesh>
        <mesh position={[0, 1, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial color="#E8A87C" />
        </mesh>
      </group>
    )
  }

  return (
    <group ref={groupRef}>
      {/* Character Model - Clickable */}
      <primitive 
        object={characterFBX} 
        onClick={handleCharacterClick}
        onPointerOver={(e: any) => {
          e.stopPropagation()
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={(e: any) => {
          e.stopPropagation()
          document.body.style.cursor = 'default'
        }}
      />
      
      {/* Invisible click area for better interaction */}
      <mesh
        position={[0, 0.6, 0]}
        onClick={handleCharacterClick}
        onPointerOver={(e: any) => {
          e.stopPropagation()
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={(e: any) => {
          e.stopPropagation()
          document.body.style.cursor = 'default'
        }}
      >
        <boxGeometry args={[1, 1.8, 0.8]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
      
      {/* Character Lighting */}
      {/* Main spotlight from above */}
      <spotLight
        position={[-2, 3, 1]}
        target={characterFBX}
        intensity={2}
        angle={Math.PI / 4}
        penumbra={0.3}
        castShadow
        color="#ffffff"
      />
      
      {/* Front fill light */}
      <pointLight
        position={[-2, 0, 2]}
        intensity={1.5}
        color="#ffffff"
        distance={10}
      />
      
      {/* Back rim light */}
      <pointLight
        position={[-2, 1, -3]}
        intensity={1}
        color="#87CEEB"
        distance={8}
      />
      
      {/* Side accent lights */}
      <pointLight
        position={[-4, 0, -1]}
        intensity={0.8}
        color="#FFE4B5"
        distance={6}
      />
      <pointLight
        position={[0, 0, -1]}
        intensity={0.8}
        color="#FFE4B5"
        distance={6}
      />
    </group>
  )
}