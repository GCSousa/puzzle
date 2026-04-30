import React, { useState, useEffect } from 'react';
import { Trophy, RefreshCw, Lightbulb, Eye, EyeOff, RotateCw, FlipHorizontal, X, Moon, Sun } from 'lucide-react';
import { PIECES, BOARD_LAYOUT } from './constants';
import type { PlacedPiece, PieceDef } from './types';
import { solvePuzzle } from './solver';

const App = () => {
  const getInitialDate = () => {
    const saved = localStorage.getItem('puzzleTargetDate');
    if (saved) return JSON.parse(saved);
    const today = new Date();
    return { month: today.getMonth(), day: today.getDate() };
  };

  const getInitialPieces = () => {
    const saved = localStorage.getItem('puzzlePlacedPieces');
    if (saved) return JSON.parse(saved);
    return [];
  };

  const getInitialTransforms = () => {
    const saved = localStorage.getItem('puzzleTransforms');
    if (saved) return JSON.parse(saved);
    return {};
  };

  const getInitialTheme = () => {
    const saved = localStorage.getItem('puzzleTheme');
    if (saved) return saved === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  };

  const [targetDate, setTargetDate] = useState(getInitialDate);
  const [placedPieces, setPlacedPieces] = useState<PlacedPiece[]>(getInitialPieces);
  const [selectedPieceId, setSelectedPieceId] = useState<string | null>(null);
  const [pieceTransforms, setPieceTransforms] = useState<Record<string, { rotation: number, isFlipped: boolean }>>(getInitialTransforms);
  const [draggedPieceId, setDraggedPieceId] = useState<string | null>(null);
  const [hoveredCell, setHoveredCell] = useState<{r: number, c: number} | null>(null);
  const [isSolving, setIsSolving] = useState(false);
  const [showWinModal, setShowWinModal] = useState(false);
  const [hidePieces, setHidePieces] = useState(false);
  const [darkMode, setDarkMode] = useState(getInitialTheme);

  // Persistence Effects
  useEffect(() => { localStorage.setItem('puzzleTargetDate', JSON.stringify(targetDate)); }, [targetDate]);
  useEffect(() => { localStorage.setItem('puzzlePlacedPieces', JSON.stringify(placedPieces)); }, [placedPieces]);
  useEffect(() => { localStorage.setItem('puzzleTransforms', JSON.stringify(pieceTransforms)); }, [pieceTransforms]);
  useEffect(() => { 
    localStorage.setItem('puzzleTheme', darkMode ? 'dark' : 'light');
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    if (placedPieces.length === PIECES.length && PIECES.length > 0) {
      setShowWinModal(true);
    }
  }, [placedPieces.length]);

  const getMonthAbbr = (idx: number) => {
    return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][idx];
  };

  const getTransformedShape = (shape: number[][], transform?: { rotation: number, isFlipped: boolean }) => {
    if (!transform) return shape;
    let newShape = [...shape.map(r => [...r])];
    
    if (transform.isFlipped) {
      newShape = newShape.map(row => [...row].reverse());
    }
  
    const rot = transform.rotation % 360;
    if (rot === 90) {
      newShape = newShape[0].map((_, index) => newShape.map(row => row[index]).reverse());
    } else if (rot === 180) {
      newShape = newShape.map(row => [...row].reverse()).reverse();
    } else if (rot === 270) {
      newShape = newShape[0].map((_, index) => newShape.map(row => row[row.length - 1 - index]));
    }
    
    return newShape;
  };

  const getPieceOccupiedCells = (pieceId: string, x: number, y: number, rotation: number, isFlipped: boolean) => {
    const pieceDef = PIECES.find(p => p.id === pieceId);
    if (!pieceDef) return [];
    const shape = getTransformedShape(pieceDef.shape, { rotation, isFlipped });
    const cells: {x: number, y: number}[] = [];
    shape.forEach((row, rIdx) => {
      row.forEach((cell, cIdx) => {
        if (cell) cells.push({ x: x + cIdx, y: y + rIdx });
      });
    });
    return cells;
  };

  const handleRotate = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setPieceTransforms(prev => ({
      ...prev,
      [id]: { rotation: (((prev[id]?.rotation || 0) + 90) % 360), isFlipped: prev[id]?.isFlipped || false }
    }));
  };

  const handleFlip = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setPieceTransforms(prev => ({
      ...prev,
      [id]: { rotation: prev[id]?.rotation || 0, isFlipped: !(prev[id]?.isFlipped || false) }
    }));
  };

  const attemptPlacement = (id: string, rIdx: number, cIdx: number) => {
    const transform = pieceTransforms[id] || { rotation: 0, isFlipped: false };
    const intendedCells = getPieceOccupiedCells(id, cIdx, rIdx, transform.rotation, transform.isFlipped);
    
    const isOutOfBoundsOrTarget = intendedCells.some(cell => {
      if (cell.x < 0 || cell.x > 6 || cell.y < 0 || cell.y > 6) return true;
      const boardCell = BOARD_LAYOUT[cell.y][cell.x];
      if (boardCell.type === 'empty') return true;
      
      const isTargetMonth = boardCell.type === 'month' && boardCell.index === targetDate.month;
      const isTargetDay = boardCell.type === 'day' && boardCell.index === targetDate.day;
      return isTargetMonth || isTargetDay;
    });

    if (isOutOfBoundsOrTarget) return false;

    const otherPieces = placedPieces.filter(p => p.id !== id);
    const occupiedByOthers = otherPieces.flatMap(p => 
      getPieceOccupiedCells(p.id, p.x, p.y, p.rotation, p.isFlipped)
    );
    
    const hasCollision = intendedCells.some(cell => 
      occupiedByOthers.some(occ => occ.x === cell.x && occ.y === cell.y)
    );

    if (hasCollision) return false;
    
    setPlacedPieces(prev => {
      const filtered = prev.filter(p => p.id !== id);
      return [...filtered, { id, x: cIdx, y: rIdx, rotation: transform.rotation, isFlipped: transform.isFlipped }];
    });
    setSelectedPieceId(null);
    return true;
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('text/plain', id);
    e.dataTransfer.effectAllowed = 'move';
    setSelectedPieceId(id);
    setDraggedPieceId(id);
  };

  const handleDragOverCell = (e: React.DragEvent, rIdx: number, cIdx: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (hoveredCell?.r !== rIdx || hoveredCell?.c !== cIdx) {
      setHoveredCell({ r: rIdx, c: cIdx });
    }
  };

  const handleDragLeaveBoard = () => {
    setHoveredCell(null);
  };

  const handleDragEnd = () => {
    setDraggedPieceId(null);
    setHoveredCell(null);
  };

  const handleDrop = (e: React.DragEvent, rIdx: number, cIdx: number) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    if (!id) return;
    attemptPlacement(id, rIdx, cIdx);
    setDraggedPieceId(null);
    setHoveredCell(null);
  };

  const handleCellClick = (rIdx: number, cIdx: number) => {
    if (selectedPieceId) {
      attemptPlacement(selectedPieceId, rIdx, cIdx);
    }
  };

  const handleHint = () => {
    if (isSolving) return;
    setIsSolving(true);
    setTimeout(() => {
      const solution = solvePuzzle(placedPieces, targetDate);
      if (solution && solution.length > placedPieces.length) {
        // Find the first piece in the solution that isn't placed yet
        const nextPiece = solution.find(p => !placedPieces.find(cp => cp.id === p.id));
        if (nextPiece) {
          setPlacedPieces(prev => [...prev, nextPiece]);
        }
      } else if (!solution) {
        alert("Nenhuma solução possível a partir desta posição! Tente remover algumas peças.");
      }
      setIsSolving(false);
    }, 50);
  };

  const handleViewToggle = () => {
    setHidePieces(prev => !prev);
  };

  const removePlacedPiece = (id: string) => {
    setPlacedPieces(prev => prev.filter(p => p.id !== id));
  };

  const resetBoard = () => {
    setPlacedPieces([]);
    setPieceTransforms({});
    setSelectedPieceId(null);
  };

  const renderPieceTray = (piece: PieceDef) => {
    const transform = pieceTransforms[piece.id];
    const transformedShape = getTransformedShape(piece.shape, transform);
    const rows = transformedShape.length;
    const cols = Math.max(...transformedShape.map(r => r.length));

    return (
      <div 
        key={piece.id}
        draggable
        onDragStart={(e) => handleDragStart(e, piece.id)}
        onDragEnd={handleDragEnd}
        onClick={() => setSelectedPieceId(piece.id === selectedPieceId ? null : piece.id)}
        className={`flex-none snap-center relative group cursor-grab active:cursor-grabbing ${selectedPieceId === piece.id ? 'ring-2 ring-primary rounded-lg' : ''}`}
      >
        <div className="w-[80px] h-[80px] bg-surface-container-lowest rounded-lg border border-surface-variant shadow-sm flex items-center justify-center p-2 group-hover:border-outline transition-colors">
          <div className="grid gap-[2px] pointer-events-none" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`, width: `${cols * 16}px`, height: `${rows * 16}px`}}>
            {transformedShape.flatMap((row, rIdx) => 
              row.map((cell, cIdx) => (
                <div key={`${rIdx}-${cIdx}`} className={cell ? `${piece.color} rounded-[2px] shadow-[inset_0_1px_2px_rgba(255,255,255,0.4)]` : 'bg-transparent'}></div>
              ))
            )}
          </div>
        </div>

        {selectedPieceId === piece.id && (
          <div className="absolute -top-3 -right-3 flex gap-1 z-10">
            <button onClick={(e) => handleRotate(e, piece.id)} className="w-8 h-8 bg-surface-container-highest rounded-full shadow-md flex items-center justify-center text-on-surface hover:bg-surface-variant active:scale-95 transition-all">
              <RotateCw size={16} />
            </button>
            <button onClick={(e) => handleFlip(e, piece.id)} className="w-8 h-8 bg-surface-container-highest rounded-full shadow-md flex items-center justify-center text-on-surface hover:bg-surface-variant active:scale-95 transition-all">
              <FlipHorizontal size={16} />
            </button>
          </div>
        )}
      </div>
    );
  };

  const trayPieces = PIECES.filter(p => !placedPieces.find(placed => placed.id === p.id));

  const dragIntendedCells = (draggedPieceId && hoveredCell) 
    ? getPieceOccupiedCells(
        draggedPieceId, 
        hoveredCell.c, 
        hoveredCell.r, 
        pieceTransforms[draggedPieceId]?.rotation || 0, 
        pieceTransforms[draggedPieceId]?.isFlipped || false
      )
    : [];

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-base overflow-hidden">
      <header className="bg-white dark:bg-neutral-900 docked full-width top-0 border-b border-neutral-100 dark:border-neutral-800 flat no shadows fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 h-14">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold font-display text-lg">P</span>
          </div>
          <h1 className="font-display font-bold text-xl text-on-surface tracking-tight">Puzzle a Day</h1>
        </div>
        <button className="text-on-surface hover:bg-surface-container-high p-2 rounded-full transition-colors" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <Sun size={24} /> : <Moon size={24} />}
        </button>
      </header>

      <main className="flex-1 mt-14 mb-20 overflow-y-auto px-4 pt-6 pb-8 flex flex-col items-stretch w-full max-w-md mx-auto">
        <div className="w-full flex justify-between items-center mb-4">
          <div className="flex gap-2">
            <button className="bg-surface-container text-on-surface px-3 py-1.5 rounded-full font-label-bold text-label-bold hover:bg-surface-container-high transition-colors">
              Jogo Diário
            </button>
          </div>
          <div className="font-label-bold text-label-bold text-outline uppercase tracking-wider relative flex items-center">
            {getMonthAbbr(targetDate.month)} {targetDate.day}
            <input 
              type="date" 
              className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
              onChange={(e) => {
                if (e.target.value) {
                  const parts = e.target.value.split('-');
                  setTargetDate({ month: parseInt(parts[1]) - 1, day: parseInt(parts[2]) });
                  resetBoard();
                }
              }}
            />
          </div>
        </div>

        {/* Calendar Board */}
        <div className="w-full aspect-square bg-surface-container-lowest rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.05)] border border-surface-variant p-3 mb-6 relative">
          <div className="grid grid-cols-7 grid-rows-7 gap-[2px] w-full h-full relative" onMouseLeave={handleDragLeaveBoard}>
            
            {/* Background Cells */}
            {BOARD_LAYOUT.flatMap((row, rIdx) => 
              row.map((cell, cIdx) => {
                const isTargetMonth = cell.type === 'month' && cell.index === targetDate.month;
                const isTargetDay = cell.type === 'day' && cell.index === targetDate.day;
                const isTarget = isTargetMonth || isTargetDay;

                const isHoverTarget = dragIntendedCells.some(c => c.x === cIdx && c.y === rIdx);

                let cellClass = "";
                if (cell.type === 'empty') cellClass = "bg-transparent";
                else if (isTarget) cellClass = "bg-primary/10 rounded-sm flex items-center justify-center font-puzzle-num text-puzzle-num text-primary border-2 border-primary shadow-[inset_0_0_8px_rgba(45,212,191,0.2)] relative";
                else cellClass = "bg-surface-container-low rounded-sm flex items-center justify-center font-puzzle-num text-puzzle-num text-on-surface-variant border border-outline-variant/30";

                if (isHoverTarget && cell.type !== 'empty' && !isTarget) {
                  cellClass += " brightness-90 bg-primary/30 text-primary border-primary transition-colors duration-150 scale-95";
                }

                return (
                  <div 
                    key={`${rIdx}-${cIdx}`} 
                    onClick={() => handleCellClick(rIdx, cIdx)}
                    onDragOver={(e) => handleDragOverCell(e, rIdx, cIdx)}
                    onDrop={(e) => handleDrop(e, rIdx, cIdx)}
                    style={{ gridRowStart: rIdx + 1, gridColumnStart: cIdx + 1 }}
                    className={cellClass}
                  >
                    {cell.type !== 'empty' && cell.label}
                    {isTarget && <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-primary rounded-full"></div>}
                  </div>
                );
              })
            )}

            {/* Placed Pieces overlay */}
            {placedPieces.map(placed => {
              const pieceDef = PIECES.find(p => p.id === placed.id);
              if (!pieceDef) return null;
              const transformedShape = getTransformedShape(pieceDef.shape, placed);
              const rows = transformedShape.length;
              const cols = Math.max(...transformedShape.map(r => r.length));

              return (
                <div
                  key={placed.id}
                  onClick={() => removePlacedPiece(placed.id)}
                  draggable
                  onDragStart={(e) => handleDragStart(e, placed.id)}
                  onDragEnd={handleDragEnd}
                  className={`grid gap-[2px] pointer-events-auto cursor-grab active:cursor-grabbing hover:brightness-110 transition-all z-10 ${hidePieces ? 'opacity-20 pointer-events-none' : 'opacity-100'}`}
                  style={{
                    gridRowStart: placed.y + 1,
                    gridRowEnd: `span ${rows}`,
                    gridColumnStart: placed.x + 1,
                    gridColumnEnd: `span ${cols}`,
                    gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                    gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`
                  }}
                >
                  {transformedShape.flatMap((row, r) => 
                    row.map((cell, c) => (
                      <div 
                        key={`${r}-${c}`} 
                        className={cell ? `${pieceDef.color} rounded-sm shadow-[inset_0_2px_4px_rgba(255,255,255,0.3)] drop-shadow-md` : 'bg-transparent pointer-events-none'}
                      ></div>
                    ))
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Tray */}
        <div className="w-full mt-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Available Pieces ({trayPieces.length})</span>
            <button onClick={resetBoard} className="text-primary text-sm flex items-center gap-1 hover:text-primary-container transition-colors">
              <RefreshCw size={18} />
              <span className="font-label-bold text-label-bold">Reset</span>
            </button>
          </div>

          <div className="flex overflow-x-auto no-scrollbar gap-4 pb-4 pt-2 -mx-4 px-4 snap-x min-h-[100px]">
            {trayPieces.map(piece => renderPieceTray(piece))}
            {trayPieces.length === 0 && (
              <div className="w-full text-center text-on-surface-variant text-sm mt-4">
                Todas as peças no tabuleiro!
              </div>
            )}
          </div>
        </div>
      </main>

      <nav className="bg-white dark:bg-neutral-900 docked full-width bottom-0 rounded-t-2xl border-t border-neutral-100 dark:border-neutral-800 shadow-[0_-4px_12px_rgba(0,0,0,0.05)] fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-6 pb-safe h-20">
        <button onClick={resetBoard} className="flex flex-col items-center justify-center text-neutral-400 dark:text-neutral-500 p-2 hover:text-teal-500 dark:hover:text-teal-300 transition-transform">
          <RefreshCw size={24} />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">reset</span>
        </button>
        <button onClick={handleHint} disabled={isSolving} className="flex flex-col items-center justify-center bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 rounded-xl p-2 hover:text-teal-500 dark:hover:text-teal-300 transition-transform disabled:opacity-50">
          <Lightbulb size={24} fill="currentColor" />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">{isSolving ? '...' : 'dica'}</span>
        </button>
                <button onClick={handleViewToggle} className={`flex flex-col items-center justify-center p-2 transition-transform ${hidePieces ? 'text-teal-500 dark:text-teal-300' : 'text-neutral-400 dark:text-neutral-500 hover:text-teal-500 dark:hover:text-teal-300'}`}>
          {hidePieces ? <EyeOff size={24} /> : <Eye size={24} />}
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">ver</span>
        </button>
      </nav>

      {/* Victory Modal */}
      {showWinModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 animate-in fade-in">
          <div className="bg-surface-container rounded-3xl p-8 max-w-sm w-full mx-4 text-center shadow-2xl relative">
            <button 
              onClick={() => setShowWinModal(false)} 
              className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface bg-surface-container-high p-2 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
            <Trophy className="w-20 h-20 text-yellow-400 mx-auto mb-6" />
            <h2 className="text-3xl font-display text-on-surface mb-2">Incrível!</h2>
            <p className="text-on-surface-variant mb-8 text-lg">Você encontrou a solução diária!</p>
            <button 
              onClick={() => {
                setShowWinModal(false);
                resetBoard();
              }}
              className="w-full bg-primary text-on-primary py-4 rounded-xl font-label-bold text-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30"
            >
              Jogar Novamente
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
