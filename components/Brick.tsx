import React, { useMemo } from 'react';
import { ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { BrickData, BrickType } from '../types';
import { BRICK_SIZE, STUD_HEIGHT, STUD_RADIUS, getBrickDimensions } from '../constants';

interface BrickProps {
  data: BrickData;
  onClick?: (e: ThreeEvent<MouseEvent>, brickId: string) => void;
}

export const Brick: React.FC<BrickProps> = ({ data, onClick }) => {
  const { width, depth } = getBrickDimensions(data.type);
  const height = BRICK_SIZE;

  const studs = useMemo(() => {
    const studArray = [];
    // Center the geometry
    const startX = - (width * BRICK_SIZE) / 2 + BRICK_SIZE / 2;
    const startZ = - (depth * BRICK_SIZE) / 2 + BRICK_SIZE / 2;

    for (let i = 0; i < width; i++) {
      for (let j = 0; j < depth; j++) {
        studArray.push({
          x: startX + i * BRICK_SIZE,
          y: height / 2 + STUD_HEIGHT / 2,
          z: startZ + j * BRICK_SIZE,
        });
      }
    }
    return studArray;
  }, [width, depth, height]);

  // Adjust rotation pivot logic if needed, here standard mesh rotation
  // 2x4 bricks need careful centering based on rotation
  const rotationY = (data.rotation || 0) * (Math.PI / 2);

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (onClick) onClick(e, data.id);
  };

  return (
    <group position={new THREE.Vector3(...data.position)} rotation={[0, rotationY, 0]}>
      {/* Main Block */}
      <mesh onClick={handleClick} castShadow receiveShadow>
        <boxGeometry args={[width * BRICK_SIZE - 0.05, height, depth * BRICK_SIZE - 0.05]} />
        <meshStandardMaterial color={data.color} roughness={0.3} metalness={0.1} />
      </mesh>

      {/* Studs */}
      {studs.map((stud, idx) => (
        <mesh key={idx} position={[stud.x, stud.y, stud.z]} castShadow receiveShadow>
          <cylinderGeometry args={[STUD_RADIUS, STUD_RADIUS, STUD_HEIGHT, 16]} />
          <meshStandardMaterial color={data.color} roughness={0.3} metalness={0.1} />
        </mesh>
      ))}
    </group>
  );
};
