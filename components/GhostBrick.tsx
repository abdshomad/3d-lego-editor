import React from 'react';
import * as THREE from 'three';
import { BrickType } from '../types';
import { BRICK_SIZE, getRotatedDimensions } from '../constants';

interface GhostBrickProps {
  position: [number, number, number];
  type: BrickType;
  rotation: number;
  color: string;
  isValid: boolean;
}

export const GhostBrick: React.FC<GhostBrickProps> = ({ position, type, rotation, color, isValid }) => {
  const { width, depth } = getRotatedDimensions(type, rotation);
  const height = BRICK_SIZE;
  const opacity = 0.6;
  const finalColor = isValid ? color : '#ef4444'; 

  const rotationY = (rotation || 0) * (Math.PI / 2);

  return (
    <group position={new THREE.Vector3(...position)} rotation={[0, rotationY, 0]}>
       {/* Main Block */}
       <mesh>
         <boxGeometry args={[width * BRICK_SIZE, height, depth * BRICK_SIZE]} />
         <meshStandardMaterial 
            color={finalColor} 
            transparent 
            opacity={opacity} 
            roughness={0.3}
         />
       </mesh>
       {/* Wireframe for better visibility */}
       <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(width * BRICK_SIZE, height, depth * BRICK_SIZE)]} />
          <lineBasicMaterial color={isValid ? "white" : "red"} transparent opacity={0.5} />
       </lineSegments>
    </group>
  );
};