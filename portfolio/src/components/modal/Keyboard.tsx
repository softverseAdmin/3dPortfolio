'use client';

import React, { useRef } from 'react';
import { Group } from 'three';

interface KeyboardProps {
  position?: [number, number, number];
}

const Keyboard: React.FC<KeyboardProps> = ({ position = [0, 0, 0] }) => {
  const keyboardRef = useRef<Group>(null);

  // Keyboard dimensions
  const keyboardWidth = 1.8;
  const keyboardDepth = 0.6;
  const keyboardHeight = 0.08;
  const keySize = 0.06;
  const keyHeight = 0.02;
  const keySpacing = 0.07;

  // Key layout - simplified QWERTY layout
  const keyRows = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
  ];

  return (
    <group ref={keyboardRef} position={position}>
      {/* Keyboard Base */}
      <mesh position={[0, keyboardHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[keyboardWidth, keyboardHeight, keyboardDepth]} />
        <meshStandardMaterial color="#2C2C2C" roughness={0.4} metalness={0.1} />
      </mesh>

      {/* Individual Keys */}
      {keyRows.map((row, rowIndex) => {
        return row.map((key, keyIndex) => {
          const xOffset = (keyIndex - (row.length - 1) / 2) * keySpacing;
          const zOffset = (rowIndex - 1) * -keySpacing;
          
          return (
            <mesh 
              key={`${rowIndex}-${keyIndex}`}
              position={[xOffset, keyboardHeight + keyHeight / 2, zOffset]}
              castShadow 
              receiveShadow
            >
              <boxGeometry args={[keySize, keyHeight, keySize]} />
              <meshStandardMaterial color="#404040" roughness={0.3} metalness={0.0} />
            </mesh>
          );
        });
      })}

      {/* Spacebar */}
      <mesh position={[0, keyboardHeight + keyHeight / 2, keySpacing * 2]} castShadow receiveShadow>
        <boxGeometry args={[keyboardWidth * 0.4, keyHeight, keySize]} />
        <meshStandardMaterial color="#404040" roughness={0.3} metalness={0.0} />
      </mesh>

      {/* Arrow Keys */}
      {/* Up Arrow */}
      <mesh position={[keyboardWidth * 0.35, keyboardHeight + keyHeight / 2, keySpacing]} castShadow receiveShadow>
        <boxGeometry args={[keySize * 0.8, keyHeight, keySize * 0.8]} />
        <meshStandardMaterial color="#404040" roughness={0.3} metalness={0.0} />
      </mesh>

      {/* Left Arrow */}
      <mesh position={[keyboardWidth * 0.28, keyboardHeight + keyHeight / 2, keySpacing * 1.7]} castShadow receiveShadow>
        <boxGeometry args={[keySize * 0.8, keyHeight, keySize * 0.8]} />
        <meshStandardMaterial color="#404040" roughness={0.3} metalness={0.0} />
      </mesh>

      {/* Down Arrow */}
      <mesh position={[keyboardWidth * 0.35, keyboardHeight + keyHeight / 2, keySpacing * 1.7]} castShadow receiveShadow>
        <boxGeometry args={[keySize * 0.8, keyHeight, keySize * 0.8]} />
        <meshStandardMaterial color="#404040" roughness={0.3} metalness={0.0} />
      </mesh>

      {/* Right Arrow */}
      <mesh position={[keyboardWidth * 0.42, keyboardHeight + keyHeight / 2, keySpacing * 1.7]} castShadow receiveShadow>
        <boxGeometry args={[keySize * 0.8, keyHeight, keySize * 0.8]} />
        <meshStandardMaterial color="#404040" roughness={0.3} metalness={0.0} />
      </mesh>
    </group>
  );
};

export default Keyboard;