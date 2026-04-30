import { PIECES, BOARD_LAYOUT } from './constants';
import type { PlacedPiece } from './types';

export function solvePuzzle(
  currentPlaced: PlacedPiece[],
  targetDate: { month: number; day: number }
): PlacedPiece[] | null {
  // Convert current board to 7x7 grid
  const board: number[][] = Array(7).fill(0).map(() => Array(7).fill(0));
  let remainingPieces = PIECES.filter(p => !currentPlaced.find(cp => cp.id === p.id));

  // Mark unavailable cells
  BOARD_LAYOUT.forEach((row, y) => {
    row.forEach((cell, x) => {
      if (cell.type === 'empty') board[y][x] = 1;
      if (cell.type === 'month' && cell.index === targetDate.month) board[y][x] = 1;
      if (cell.type === 'day' && cell.index === targetDate.day) board[y][x] = 1;
    });
  });

  // Mark already placed pieces
  const getTransformedShape = (shape: number[][], rotation: number, isFlipped: boolean) => {
    let newShape = [...shape.map(r => [...r])];
    if (isFlipped) newShape = newShape.map(row => [...row].reverse());
    const rot = rotation % 360;
    if (rot === 90) newShape = newShape[0].map((_, i) => newShape.map(row => row[i]).reverse());
    else if (rot === 180) newShape = newShape.map(row => [...row].reverse()).reverse();
    else if (rot === 270) newShape = newShape[0].map((_, i) => newShape.map(row => row[row.length - 1 - i]));
    return newShape;
  };

  for (const placed of currentPlaced) {
    const pDef = PIECES.find(p => p.id === placed.id)!;
    const shape = getTransformedShape(pDef.shape, placed.rotation, placed.isFlipped);
    for (let r = 0; r < shape.length; r++) {
      for (let c = 0; c < shape[r].length; c++) {
        if (shape[r][c]) board[placed.y + r][placed.x + c] = 1;
      }
    }
  }

  // Precompute all unique variations for remaining pieces to speed up
  const variationsMap = new Map<string, { rotation: number, isFlipped: boolean, shape: number[][] }[]>();
  for (const piece of remainingPieces) {
    const variations: any[] = [];
    const seen = new Set<string>();
    
    for (const isFlipped of [false, true]) {
      for (const rotation of [0, 90, 180, 270]) {
        const shape = getTransformedShape(piece.shape, rotation, isFlipped);
        const str = JSON.stringify(shape);
        if (!seen.has(str)) {
          seen.add(str);
          variations.push({ rotation, isFlipped, shape });
        }
      }
    }
    variationsMap.set(piece.id, variations);
  }

  let solution: PlacedPiece[] = [...currentPlaced];

  const backtrack = (piecesLeft: typeof remainingPieces): boolean => {
    // Find first empty cell
    let startY = -1, startX = -1;
    for (let y = 0; y < 7; y++) {
      for (let x = 0; x < 7; x++) {
        if (board[y][x] === 0) {
          startY = y; startX = x; break;
        }
      }
      if (startY !== -1) break;
    }

    // If no empty cells, puzzle solved
    if (startY === -1) return true;

    for (let i = 0; i < piecesLeft.length; i++) {
      const piece = piecesLeft[i];
      const variations = variationsMap.get(piece.id)!;
      
      for (const v of variations) {
        // We want the piece to cover the (startX, startY) cell.
        // The first block of the piece's shape might not be at 0,0, so we must try offsets.
        // Find all blocks in the variation's shape.
        const blocks: {r: number, c: number}[] = [];
        for (let r = 0; r < v.shape.length; r++) {
          for (let c = 0; c < v.shape[r].length; c++) {
            if (v.shape[r][c]) blocks.push({r, c});
          }
        }

        // Try aligning each block of the shape with (startX, startY)
        for (const block of blocks) {
          const tryX = startX - block.c;
          const tryY = startY - block.r;

          if (tryX < 0 || tryY < 0) continue;
          if (tryY + v.shape.length > 7 || tryX + v.shape[0].length > 7) continue;

          // Check if valid
          let canPlace = true;
          for (let r = 0; r < v.shape.length; r++) {
            for (let c = 0; c < v.shape[r].length; c++) {
              if (v.shape[r][c] && board[tryY + r][tryX + c] === 1) {
                canPlace = false; break;
              }
            }
            if (!canPlace) break;
          }

          if (canPlace) {
            // Place
            for (let r = 0; r < v.shape.length; r++) {
              for (let c = 0; c < v.shape[r].length; c++) {
                if (v.shape[r][c]) board[tryY + r][tryX + c] = 1;
              }
            }
            solution.push({ id: piece.id, x: tryX, y: tryY, rotation: v.rotation, isFlipped: v.isFlipped });

            const nextPieces = piecesLeft.slice();
            nextPieces.splice(i, 1);

            if (backtrack(nextPieces)) return true;

            // Remove
            solution.pop();
            for (let r = 0; r < v.shape.length; r++) {
              for (let c = 0; c < v.shape[r].length; c++) {
                if (v.shape[r][c]) board[tryY + r][tryX + c] = 0;
              }
            }
          }
        }
      }
    }
    return false;
  };

  if (backtrack(remainingPieces)) {
    return solution;
  }
  return null;
}
