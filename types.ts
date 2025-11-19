export interface BrickData {
  id: string;
  position: [number, number, number];
  color: string;
  type: BrickType;
  rotation: number; // 0, 1, 2, 3 (multiples of 90 deg)
}

export type BrickType = '1x1' | '2x2' | '2x4';

export interface BrickDimensions {
  width: number;
  depth: number;
  height: number;
}

export interface SceneState {
  bricks: BrickData[];
  selectedColor: string;
  selectedType: BrickType;
  mode: 'build' | 'delete' | 'rotate';
  isAiThinking: boolean;
}

export interface AIResponseBrick {
  x: number;
  y: number;
  z: number;
  color: string;
  type?: string;
}
