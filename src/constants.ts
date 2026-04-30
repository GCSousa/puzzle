import type { PieceDef, BoardCell } from './types';

// The 8 pieces (Shapes can be updated later to ensure 100% solvability)
export const PIECES: PieceDef[] = [
  { 
    id: '1', 
    color: 'bg-emerald-500', 
    shape: [
      [0, 1],
      [0, 1],
      [0, 1],
      [1, 1]
    ]
  },
  { 
    id: '2', 
    color: 'bg-blue-500', 
    shape: [
      [1, 1],
      [1, 1],
      [1, 1]
    ]
  },
  { 
    id: '3', 
    color: 'bg-amber-500', 
    shape: [
      [0, 1],
      [0, 1],
      [1, 1],
      [0, 1]
    ]
  },
  { 
    id: '4', 
    color: 'bg-red-500', 
    shape: [
      [1, 1],
      [1, 0],
      [1, 1]
    ]
  },
  { 
    id: '5', 
    color: 'bg-purple-500', 
    shape: [
      [0, 1],
      [0, 1],
      [1, 1],
      [1, 0]
    ]
  },
  { 
    id: '6', 
    color: 'bg-pink-500', 
    shape: [
      [1, 0],
      [1, 1],
      [1, 1]
    ]
  },
  { 
    id: '7', 
    color: 'bg-cyan-500', 
    shape: [
      [0, 0, 1],
      [0, 0, 1],
      [1, 1, 1]
    ]
  },
  { 
    id: '8', 
    color: 'bg-indigo-500', 
    shape: [
      [0, 1, 1],
      [0, 1, 0],
      [1, 1, 0]
    ]
  }
];

export const BOARD_LAYOUT: BoardCell[][] = [
  // Row 0
  [
    { label: 'Jan', type: 'month', index: 0 },
    { label: 'Feb', type: 'month', index: 1 },
    { label: 'Mar', type: 'month', index: 2 },
    { label: 'Apr', type: 'month', index: 3 },
    { label: 'May', type: 'month', index: 4 },
    { label: 'Jun', type: 'month', index: 5 },
    { label: '', type: 'empty', index: -1 }
  ],
  // Row 1
  [
    { label: 'Jul', type: 'month', index: 6 },
    { label: 'Aug', type: 'month', index: 7 },
    { label: 'Sep', type: 'month', index: 8 },
    { label: 'Oct', type: 'month', index: 9 },
    { label: 'Nov', type: 'month', index: 10 },
    { label: 'Dec', type: 'month', index: 11 },
    { label: '', type: 'empty', index: -1 }
  ],
  // Row 2
  [
    { label: '1', type: 'day', index: 1 },
    { label: '2', type: 'day', index: 2 },
    { label: '3', type: 'day', index: 3 },
    { label: '4', type: 'day', index: 4 },
    { label: '5', type: 'day', index: 5 },
    { label: '6', type: 'day', index: 6 },
    { label: '7', type: 'day', index: 7 }
  ],
  // Row 3
  [
    { label: '8', type: 'day', index: 8 },
    { label: '9', type: 'day', index: 9 },
    { label: '10', type: 'day', index: 10 },
    { label: '11', type: 'day', index: 11 },
    { label: '12', type: 'day', index: 12 },
    { label: '13', type: 'day', index: 13 },
    { label: '14', type: 'day', index: 14 }
  ],
  // Row 4
  [
    { label: '15', type: 'day', index: 15 },
    { label: '16', type: 'day', index: 16 },
    { label: '17', type: 'day', index: 17 },
    { label: '18', type: 'day', index: 18 },
    { label: '19', type: 'day', index: 19 },
    { label: '20', type: 'day', index: 20 },
    { label: '21', type: 'day', index: 21 }
  ],
  // Row 5
  [
    { label: '22', type: 'day', index: 22 },
    { label: '23', type: 'day', index: 23 },
    { label: '24', type: 'day', index: 24 },
    { label: '25', type: 'day', index: 25 },
    { label: '26', type: 'day', index: 26 },
    { label: '27', type: 'day', index: 27 },
    { label: '28', type: 'day', index: 28 }
  ],
  // Row 6
  [
    { label: '29', type: 'day', index: 29 },
    { label: '30', type: 'day', index: 30 },
    { label: '31', type: 'day', index: 31 },
    { label: '', type: 'empty', index: -1 },
    { label: '', type: 'empty', index: -1 },
    { label: '', type: 'empty', index: -1 },
    { label: '', type: 'empty', index: -1 }
  ]
];
