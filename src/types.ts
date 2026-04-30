export type Position = { x: number; y: number };

export type PieceDef = {
  id: string;
  color: string; // Tailwind class like 'bg-primary'
  shape: number[][]; // 2D array where 1 is block, 0 is empty
};

export type PlacedPiece = {
  id: string;
  x: number;
  y: number;
  rotation: number; // 0, 90, 180, 270
  isFlipped: boolean;
};

export type BoardCell = {
  label: string;
  type: 'month' | 'day' | 'empty';
  index: number; // For months: 0-11. For days: 1-31.
};
