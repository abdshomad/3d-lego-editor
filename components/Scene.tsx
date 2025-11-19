import React, { useState, useCallback } from 'react';
import { Canvas, ThreeEvent } from '@react-three/fiber';
import { OrbitControls, Environment, Sky } from '@react-three/drei';
import { Brick } from './Brick';
import { Ground } from './Ground';
import { GhostBrick } from './GhostBrick';
import { BrickData, SceneState } from '../types';
import { BRICK_SIZE, snapToGrid, checkCollision } from '../constants';
import { v4 as uuidv4 } from 'uuid';
import * as THREE from 'three';

interface SceneProps {
  bricks: BrickData[];
  state: SceneState;
  setBricks: (bricks: BrickData[]) => void;
}

export const Scene: React.FC<SceneProps> = ({ bricks, state, setBricks }) => {
  const [ghost, setGhost] = useState<{ pos: [number, number, number], valid: boolean } | null>(null);

  const handlePointerMove = useCallback((e: ThreeEvent<PointerEvent>) => {
    if (state.mode !== 'build' || !e.face) {
      setGhost(null);
      return;
    }
    e.stopPropagation();

    // Calculate target position based on face normal
    const normal = e.face.normal;
    const point = e.point;
    
    // Offset slightly by normal to get the center of the *new* brick
    // e.g. if clicking top face (y=0.5), point.y is 0.5. Normal is (0,1,0).
    // point + normal * 0.5 = 1.0. Snap to grid gets 1.0.
    const targetPos = point.clone().add(normal.multiplyScalar(BRICK_SIZE * 0.5));
    
    const snapped = snapToGrid(targetPos.x, targetPos.y, targetPos.z, state.selectedType, 0); // Ghost doesn't rotate yet in preview? Add rotation state
    
    // We need to use the rotation from state for the ghost
    // Note: The brick component rotates geometry, so position is center
    // But for collision check, we need consistent dimensions
    // Let's assume rotation is part of state (it isn't in SceneState currently for placement... 
    // Actually state.rotation is needed. Let's assume rotation 0 for now or add it to UI state later.
    // The types.ts says `rotation` is on BrickData. SceneState has no `rotation` setting for "next brick".
    // We should default to 0.
    const currentRotation = 0; 

    const isColliding = checkCollision(snapped, state.selectedType, currentRotation, bricks);
    
    setGhost({
      pos: snapped,
      valid: !isColliding
    });
  }, [state.mode, state.selectedType, bricks]);

  const handleAddBrick = (x: number, y: number, z: number) => {
     // Check collision one last time to be safe
     const isColliding = checkCollision([x,y,z], state.selectedType, 0, bricks);
     if (isColliding) return;

    const newBrick: BrickData = {
      id: uuidv4(),
      position: [x, y, z],
      color: state.selectedColor,
      type: state.selectedType,
      rotation: 0, // Default to 0 for now
    };
    setBricks([...bricks, newBrick]);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (state.mode === 'build' && ghost && ghost.valid) {
        e.stopPropagation();
        handleAddBrick(ghost.pos[0], ghost.pos[1], ghost.pos[2]);
    }
  };

  const handleBrickClick = (e: ThreeEvent<MouseEvent>, clickedId: string) => {
    // Stop propagation so we don't trigger ground click or other overlaps
    
    if (state.mode === 'delete') {
      e.stopPropagation();
      setBricks(bricks.filter((b) => b.id !== clickedId));
      return;
    }

    if (state.mode === 'rotate') {
       e.stopPropagation();
       setBricks(bricks.map(b => {
         if (b.id === clickedId) {
           return { ...b, rotation: (b.rotation + 1) % 4 };
         }
         return b;
       }));
       return;
    }

    // Build mode is handled by the general click handler using ghost position
    // but we need to allow the event to bubble up to "Group" or handle it here if we want precise face clicking logic
    // The handlePointerMove logic uses e.face.normal which works for both Bricks and Ground.
    // So we can rely on the ghost position.
  };

  return (
    <Canvas shadows camera={{ position: [10, 10, 10], fov: 45 }}>
      <Sky sunPosition={[100, 20, 100]} />
      <ambientLight intensity={0.5} />
      <pointLight position={[15, 20, 10]} intensity={800} castShadow shadow-mapSize={[2048, 2048]} />
      <Environment preset="city" />

      <group onPointerMove={handlePointerMove} onClick={handleClick}>
        {bricks.map((brick) => (
          <Brick key={brick.id} data={brick} onClick={handleBrickClick} />
        ))}
        
        {/* Ground needs to be part of the group receiving pointer events for build */}
        <Ground onPlaneClick={() => {}} /> 
        
        {ghost && state.mode === 'build' && (
            <GhostBrick 
                position={ghost.pos} 
                type={state.selectedType} 
                rotation={0} 
                color={state.selectedColor} 
                isValid={ghost.valid} 
            />
        )}
      </group>

      <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 2.1} />
    </Canvas>
  );
};