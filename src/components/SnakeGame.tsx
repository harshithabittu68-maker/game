import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GAME_CONFIG } from '../constants';
import { RefreshCw, Play, ShieldAlert } from 'lucide-react';

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(GAME_CONFIG.INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Point>(GAME_CONFIG.INITIAL_DIRECTION);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [highScore, setHighScore] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);

  const spawnFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GAME_CONFIG.GRID_SIZE),
        y: Math.floor(Math.random() * GAME_CONFIG.GRID_SIZE),
      };
      const onSnake = snake.some(part => part.x === newFood.x && part.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake(GAME_CONFIG.INITIAL_SNAKE);
    setDirection(GAME_CONFIG.INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsStarted(true);
    setFood({ x: 15, y: 10 });
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
      case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
      case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
      case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
    }
  }, [direction]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const update = useCallback((time: number) => {
    if (!isStarted || isGameOver) return;
    if (time - lastUpdateRef.current > GAME_CONFIG.TICK_RATE) {
      lastUpdateRef.current = time;
      const newHead = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };
      if (newHead.x < 0 || newHead.x >= GAME_CONFIG.GRID_SIZE || newHead.y < 0 || newHead.y >= GAME_CONFIG.GRID_SIZE || snake.some(p => p.x === newHead.x && p.y === newHead.y)) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return;
      }
      const newSnake = [newHead, ...snake];
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(spawnFood());
      } else {
        newSnake.pop();
      }
      setSnake(newSnake);
    }
    gameLoopRef.current = requestAnimationFrame(update);
  }, [snake, direction, food, isStarted, isGameOver, score, highScore, spawnFood]);

  useEffect(() => {
    if (isStarted && !isGameOver) gameLoopRef.current = requestAnimationFrame(update);
    return () => { if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current); };
  }, [isStarted, isGameOver, update]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const cellSize = canvas.width / GAME_CONFIG.GRID_SIZE;
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // SCAN_LINES
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.height; i += 4) {
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(canvas.width, i); ctx.stroke();
    }

    // FOOD (Magenta Rect)
    ctx.fillStyle = '#ff00ff';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#ff00ff';
    ctx.fillRect(food.x * cellSize + 2, food.y * cellSize + 2, cellSize - 4, cellSize - 4);

    // SNAKE (Cyan Outlined)
    ctx.shadowBlur = 5;
    ctx.shadowColor = '#00ffff';
    snake.forEach((part, index) => {
      ctx.strokeStyle = index === 0 ? '#ffffff' : '#00ffff';
      ctx.lineWidth = index === 0 ? 3 : 2;
      ctx.strokeRect(part.x * cellSize + 1, part.y * cellSize + 1, cellSize - 2, cellSize - 2);
      if (index === 0) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(part.x * cellSize + cellSize/3, part.y * cellSize + cellSize/3, cellSize/3, cellSize/3);
      }
    });
    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-12 w-full max-w-[500px]">
      {/* HUD (Jarring Contrast) */}
      <div className="w-full grid grid-cols-2 gap-4">
        <div className="border-2 border-cyan p-4 bg-cyan/5 skew-x-[-2deg] relative">
          <div className="absolute top-0 left-0 bg-cyan text-black px-1 text-[8px] font-pixel">DATA_STREAM_0</div>
          <p className="text-[10px] font-pixel text-cyan uppercase mb-2">Current Score</p>
          <p className="text-3xl font-pixel text-white glitch-text tracking-widest">{score.toString().padStart(4, '0')}</p>
        </div>
        <div className="border-2 border-magenta p-4 bg-magenta/5 skew-x-[2deg] relative">
          <div className="absolute top-0 right-0 bg-magenta text-black px-1 text-[8px] font-pixel">RECORD_STORE</div>
          <p className="text-[10px] font-pixel text-magenta uppercase mb-2 text-right">Highest Integrity</p>
          <p className="text-3xl font-pixel text-white text-right tracking-widest">{highScore.toString().padStart(4, '0')}</p>
        </div>
      </div>

      {/* GAME_WINDOW (Screen Tear Styled) */}
      <div className="relative border-4 border-white/20 p-2 bg-zinc-900 group">
        <div className="absolute -top-6 left-0 text-[10px] font-pixel text-white/40 group-hover:text-cyan transition-colors">
          ::VIDEO_FEED::LOCKED
        </div>
        
        <canvas ref={canvasRef} width={400} height={400} className="bg-black w-full aspect-square" />

        <AnimatePresence>
          {!isStarted && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center p-8 text-center font-pixel">
               <h2 className="text-2xl text-cyan mb-8 glitch-text uppercase tracking-tighter underline">Initialize_Process</h2>
               <button onClick={resetGame} className="w-full py-4 bg-cyan text-black hover:bg-white transition-colors flex items-center justify-center gap-4 text-xs font-pixel active:translate-y-1">
                 <Play size={16} fill="currentColor" /> START_EXECUTION
               </button>
               <p className="mt-8 text-[8px] text-zinc-500 leading-relaxed uppercase">
                 By clicking you agree to the Nebula-OS data consumption protocols.
               </p>
            </motion.div>
          )}

          {isGameOver && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-magenta/20 backdrop-blur-sm flex flex-col items-center justify-center font-pixel border-4 border-magenta">
               <div className="bg-black p-8 flex flex-col items-center border-2 border-magenta shadow-[0_0_50px_rgba(255,0,255,0.3)]">
                 <ShieldAlert size={48} className="text-magenta animate-bounce mb-4" />
                 <h2 className="text-3xl text-white glitch-text mb-2 uppercase">Core_Leak</h2>
                 <p className="text-[10px] text-magenta mb-8">INTEGRITY_TERMINATED_AT: {score}</p>
                 <button onClick={resetGame} className="px-8 py-3 bg-magenta text-white hover:bg-cyan hover:text-black transition-all text-xs font-pixel flex items-center gap-3">
                   <RefreshCw size={16} /> REBOOT_SYSTEM
                 </button>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex justify-between w-full text-[8px] font-pixel text-zinc-500 uppercase px-2">
        <span>Kernel: v4.12.0-nebula</span>
        <span className="animate-pulse">Memory: 4096KB</span>
      </div>
    </div>
  );
}

