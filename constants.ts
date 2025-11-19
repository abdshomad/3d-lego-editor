import { BrickType, BrickData } from './types';

export const COLORS = [
  '#dc2626', // Red
  '#2563eb', // Blue
  '#16a34a', // Green
  '#ca8a04', // Yellow
  '#fcd34d', // Light Yellow
  '#ffffff', // White
  '#1f2937', // Black
  '#9ca3af', // Grey
  '#9333ea', // Purple
  '#ea580c', // Orange
  '#ec4899', // Pink
  '#57534e', // Stone
];

export const BRICK_TYPES: BrickType[] = ['1x1', '2x2', '2x4'];

export const BRICK_SIZE = 1; // Base unit size
export const STUD_HEIGHT = 0.2;
export const STUD_RADIUS = 0.3;

export const getBrickDimensions = (type: BrickType) => {
  switch (type) {
    case '1x1': return { width: 1, depth: 1 };
    case '2x2': return { width: 2, depth: 2 };
    case '2x4': return { width: 4, depth: 2 };
    default: return { width: 1, depth: 1 };
  }
};

export const getRotatedDimensions = (type: BrickType, rotation: number) => {
  const { width, depth } = getBrickDimensions(type);
  const isRotated = rotation % 2 !== 0;
  return {
    width: isRotated ? depth : width,
    depth: isRotated ? width : depth,
    height: 1
  };
};

export const snapToGrid = (x: number, y: number, z: number, type: BrickType, rotation: number) => {
  const dims = getRotatedDimensions(type, rotation);
  
  // If dimension is even, it sits on 0.5. If odd, sits on 0.0
  const offsetX = dims.width % 2 === 0 ? 0.5 : 0;
  const offsetZ = dims.depth % 2 === 0 ? 0.5 : 0;

  const snappedX = Math.round(x - offsetX) + offsetX;
  // Vertical is always integer steps for standard bricks (h=1).
  // We assume y comes in as the bottom of the brick + 0.5 (center).
  // Actually, simpler: Math.round(y) if we assume inputs are close to x.5
  // But let's be precise.
  const snappedY = Math.round(y); 
  const snappedZ = Math.round(z - offsetZ) + offsetZ;
  
  return [snappedX, snappedY, snappedZ] as [number, number, number];
};

export const checkCollision = (
  pos: [number, number, number], 
  type: BrickType, 
  rotation: number, 
  existingBricks: BrickData[]
) => {
  const dims = getRotatedDimensions(type, rotation);
  const margin = 0.05; // Allow slight overlap for touching faces
  
  const minX = pos[0] - dims.width / 2 * BRICK_SIZE + margin;
  const maxX = pos[0] + dims.width / 2 * BRICK_SIZE - margin;
  const minY = pos[1] - dims.height / 2 * BRICK_SIZE + margin;
  const maxY = pos[1] + dims.height / 2 * BRICK_SIZE - margin;
  const minZ = pos[2] - dims.depth / 2 * BRICK_SIZE + margin;
  const maxZ = pos[2] + dims.depth / 2 * BRICK_SIZE - margin;

  for (const brick of existingBricks) {
    const bDims = getRotatedDimensions(brick.type, brick.rotation);
    const bMinX = brick.position[0] - bDims.width / 2 * BRICK_SIZE;
    const bMaxX = brick.position[0] + bDims.width / 2 * BRICK_SIZE;
    const bMinY = brick.position[1] - bDims.height / 2 * BRICK_SIZE;
    const bMaxY = brick.position[1] + bDims.height / 2 * BRICK_SIZE;
    const bMinZ = brick.position[2] - bDims.depth / 2 * BRICK_SIZE;
    const bMaxZ = brick.position[2] + bDims.depth / 2 * BRICK_SIZE;

    const overlapX = minX < bMaxX && maxX > bMinX;
    const overlapY = minY < bMaxY && maxY > bMinY;
    const overlapZ = minZ < bMaxZ && maxZ > bMinZ;

    if (overlapX && overlapY && overlapZ) return true;
  }
  return false;
};