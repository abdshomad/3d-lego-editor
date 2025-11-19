import React, { useRef } from 'react';
import { ThreeEvent } from '@react-three/fiber';
import { BRICK_SIZE } from '../constants';

interface GroundProps {
  onPlaneClick: (point: [number, number, number]) => void;
}

export const Ground: React.FC<GroundProps> = ({ onPlaneClick }) => {
  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    // Ensure we click the top face
    if (e.face?.normal.y === 1) {
        // Snap logic handled in parent, just pass raw point
        onPlaneClick([e.point.x, e.point.y, e.point.z]);
    }
  };

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -BRICK_SIZE / 2, 0]} receiveShadow onClick={handleClick}>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#e5e7eb" />
      </mesh>
      <gridHelper args={[100, 100, 0x888888, 0xcccccc]} position={[0, -BRICK_SIZE / 2 + 0.01, 0]} />
    </group>
  );
};
