'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Group, Mesh } from 'three';
import { useFrame } from '@react-three/fiber';

interface WallClockProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
}

const WallClock: React.FC<WallClockProps> = ({ 
  position = [-8, 2, -9.8], 
  rotation = [0, 0, 0] 
}) => {
  const clockRef = useRef<Group>(null);
  const hourHandRef = useRef<Mesh>(null);
  const minuteHandRef = useRef<Mesh>(null);
  const secondHandRef = useRef<Mesh>(null);
  
  const [time, setTime] = useState(new Date());

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Update clock hands based on current time
  useFrame(() => {
    if (hourHandRef.current && minuteHandRef.current && secondHandRef.current) {
      const hours = time.getHours() % 12;
      const minutes = time.getMinutes();
      const seconds = time.getSeconds();

      // Calculate rotations (clockwise)
      const secondAngle = (seconds * 6) * (Math.PI / 180); // 6 degrees per second
      const minuteAngle = (minutes * 6 + seconds * 0.1) * (Math.PI / 180); // 6 degrees per minute
      const hourAngle = (hours * 30 + minutes * 0.5) * (Math.PI / 180); // 30 degrees per hour

      // Apply rotations (negative for clockwise)
      secondHandRef.current.rotation.z = -secondAngle;
      minuteHandRef.current.rotation.z = -minuteAngle;
      hourHandRef.current.rotation.z = -hourAngle;
    }
  });

  return (
    <group ref={clockRef} position={position} rotation={rotation}>


      {/* Hour Markers - Properly Positioned Lines */}
      {Array.from({ length: 12 }, (_, i) => {
        const hourNumber = i === 0 ? 12 : i;
        const angle = (i * 30) * (Math.PI / 180);
        const isMainNumber = (i === 0 || i === 3 || i === 6 || i === 9); // 12, 3, 6, 9 positions
        
        if (!isMainNumber) {
          // Position markers on the edge of clock face
          const radius = 0.95;
          const x = Math.sin(angle) * radius;
          const y = Math.cos(angle) * radius;
          
          return (
            <mesh key={i} position={[x, y, 0.09]} rotation={[0, 0, -angle]} castShadow receiveShadow>
              <boxGeometry args={[0.02, 0.1, 0.01]} />
              <meshStandardMaterial color="#000000" />
            </mesh>
          );
        }
        return null;
      }).filter(Boolean)}

      {/* Center Hub - Black Circle */}
      <mesh position={[0, 0, 0.1]} castShadow receiveShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.02]} />
        <meshStandardMaterial color="#000000" />
      </mesh>

      {/* Hour Hand - Thick Black */}
      <group ref={hourHandRef}>
        <mesh position={[0, 0.25, 0.1]} castShadow receiveShadow>
          <boxGeometry args={[0.04, 0.5, 0.015]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
      </group>

      {/* Minute Hand - Thin Black */}
      <group ref={minuteHandRef}>
        <mesh position={[0, 0.4, 0.1]} castShadow receiveShadow>
          <boxGeometry args={[0.025, 0.8, 0.015]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
      </group>

      {/* Second Hand - Thin Red */}
      <group ref={secondHandRef}>
        <mesh position={[0, 0.45, 0.1]} castShadow receiveShadow>
          <boxGeometry args={[0.01, 0.9, 0.01]} />
          <meshStandardMaterial color="#FF0000" />
        </mesh>
      </group>

      {/* Numbers 12, 3, 6, 9 - Bold Typography */}
      {[
        { num: 12, pos: [0, 0.8, 0.09] },
        { num: 3, pos: [0.8, 0, 0.09] },
        { num: 6, pos: [0, -0.8, 0.09] },
        { num: 9, pos: [-0.8, 0, 0.09] }
      ].map(({ num, pos }) => (
        <group key={num} position={pos as [number, number, number]}>
          {/* Number 12 */}
          {num === 12 && (
            <>
              <mesh position={[-0.05, 0, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.04, 0.15, 0.01]} />
                <meshStandardMaterial color="#000000" />
              </mesh>
              <mesh position={[0.05, 0.05, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.08, 0.04, 0.01]} />
                <meshStandardMaterial color="#000000" />
              </mesh>
              <mesh position={[0.05, -0.05, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.08, 0.04, 0.01]} />
                <meshStandardMaterial color="#000000" />
              </mesh>
              <mesh position={[0.09, 0, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.04, 0.15, 0.01]} />
                <meshStandardMaterial color="#000000" />
              </mesh>
            </>
          )}
          {/* Number 3 */}
          {num === 3 && (
            <>
              <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.08, 0.03, 0.01]} />
                <meshStandardMaterial color="#000000" />
              </mesh>
              <mesh position={[0, -0.05, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.08, 0.03, 0.01]} />
                <meshStandardMaterial color="#000000" />
              </mesh>
              <mesh position={[0.06, 0, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.04, 0.15, 0.01]} />
                <meshStandardMaterial color="#000000" />
              </mesh>
            </>
          )}
          {/* Number 6 - Simplified */}
          {num === 6 && (
            <>
              <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.08, 0.03, 0.01]} />
                <meshStandardMaterial color="#000000" />
              </mesh>
              <mesh position={[0, -0.05, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.08, 0.03, 0.01]} />
                <meshStandardMaterial color="#000000" />
              </mesh>
              <mesh position={[-0.04, 0, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.03, 0.12, 0.01]} />
                <meshStandardMaterial color="#000000" />
              </mesh>
              <mesh position={[0.04, -0.025, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.03, 0.06, 0.01]} />
                <meshStandardMaterial color="#000000" />
              </mesh>
            </>
          )}
          {/* Number 9 - Simplified */}
          {num === 9 && (
            <>
              <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.08, 0.03, 0.01]} />
                <meshStandardMaterial color="#000000" />
              </mesh>
              <mesh position={[0, -0.05, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.08, 0.03, 0.01]} />
                <meshStandardMaterial color="#000000" />
              </mesh>
              <mesh position={[0.04, 0, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.03, 0.12, 0.01]} />
                <meshStandardMaterial color="#000000" />
              </mesh>
              <mesh position={[-0.04, 0.025, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.03, 0.06, 0.01]} />
                <meshStandardMaterial color="#000000" />
              </mesh>
            </>
          )}
        </group>
      ))}
    </group>
  );
};

export default WallClock;