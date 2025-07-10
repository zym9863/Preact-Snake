import { h } from 'preact';
import { useState, useEffect, useRef } from 'preact/hooks';
import '../Snake.css';

const GRID_SIZE = 20;
const CELL_SIZE = 25;
const INITIAL_SPEED = 150;

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
type Position = { x: number; y: number };

export const Snake = () => {
  const [snake, setSnake] = useState<Position[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Position>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [particles, setParticles] = useState<Position[]>([]);
  
  const directionRef = useRef(direction);
  const foodRef = useRef(food);
  const boardRef = useRef<HTMLDivElement>(null);
  
  directionRef.current = direction;
  foodRef.current = food;

  const generateFood = (snake: Position[]): Position => {
    let newFood: Position;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
    } while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
  };

  const createParticles = (position: Position) => {
    const newParticles: Position[] = [];
    for (let i = 0; i < 6; i++) {
      newParticles.push({
        x: position.x,
        y: position.y
      });
    }
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 600);
  };

  const moveSnake = () => {
    if (gameOver || isPaused) return;

    setSnake(currentSnake => {
      const newSnake = [...currentSnake];
      const head = { ...newSnake[0] };

      switch (directionRef.current) {
        case 'UP':
          head.y -= 1;
          break;
        case 'DOWN':
          head.y += 1;
          break;
        case 'LEFT':
          head.x -= 1;
          break;
        case 'RIGHT':
          head.x += 1;
          break;
      }

      // Check wall collision
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setGameOver(true);
        return currentSnake;
      }

      // Check self collision
      if (newSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
        setGameOver(true);
        return currentSnake;
      }

      newSnake.unshift(head);

      // Check food collision
      if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
        setScore(prev => prev + 10);
        createParticles(foodRef.current);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === ' ') {
        setIsPaused(prev => !prev);
        return;
      }

      const newDirection = (() => {
        switch (e.key) {
          case 'ArrowUp':
            return directionRef.current !== 'DOWN' ? 'UP' : directionRef.current;
          case 'ArrowDown':
            return directionRef.current !== 'UP' ? 'DOWN' : directionRef.current;
          case 'ArrowLeft':
            return directionRef.current !== 'RIGHT' ? 'LEFT' : directionRef.current;
          case 'ArrowRight':
            return directionRef.current !== 'LEFT' ? 'RIGHT' : directionRef.current;
          default:
            return directionRef.current;
        }
      })();

      setDirection(newDirection);
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  useEffect(() => {
    const gameInterval = setInterval(moveSnake, INITIAL_SPEED);
    return () => clearInterval(gameInterval);
  }, [gameOver, isPaused]);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 15, y: 15 });
    setDirection('RIGHT');
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  return (
    <div class="snake-game-container">
      <div class="game-header">
        <h1>Snake Game</h1>
        <div class="score-display">
          Score: <span class="score-value">{score}</span>
        </div>
      </div>
      
      <div 
        ref={boardRef}
        class="game-board" 
        style={{
          width: `${GRID_SIZE * CELL_SIZE}px`,
          height: `${GRID_SIZE * CELL_SIZE}px`,
          position: 'relative'
        }}
      >
        {/* Snake segments */}
        {snake.map((segment, index) => (
          <div
            key={`snake-${index}`}
            class={`snake-cell ${index === 0 ? 'snake-head' : 'snake-body'}`}
            style={{
              left: `${segment.x * CELL_SIZE}px`,
              top: `${segment.y * CELL_SIZE}px`,
              width: `${CELL_SIZE}px`,
              height: `${CELL_SIZE}px`
            }}
          />
        ))}
        
        {/* Food */}
        <div
          class="snake-cell food"
          style={{
            left: `${food.x * CELL_SIZE}px`,
            top: `${food.y * CELL_SIZE}px`,
            width: `${CELL_SIZE}px`,
            height: `${CELL_SIZE}px`
          }}
        />
        
        {/* Particles */}
        {particles.map((particle, index) => (
          <div
            key={`particle-${index}`}
            class="particle"
            style={{
              left: `${particle.x * CELL_SIZE + CELL_SIZE / 2}px`,
              top: `${particle.y * CELL_SIZE + CELL_SIZE / 2}px`,
              '--x': `${(Math.random() - 0.5) * 50}px`,
              '--y': `${(Math.random() - 0.5) * 50}px`
            }}
          />
        ))}

        {/* Game Over Overlay */}
        {gameOver && (
          <div class="game-overlay">
            <div class="game-over-content">
              <h2 class="game-over-title">Game Over!</h2>
              <p class="final-score">
                Final Score: <span class="final-score-value">{score}</span>
              </p>
              <button onClick={resetGame}>Play Again</button>
            </div>
          </div>
        )}

        {/* Pause Overlay */}
        {isPaused && !gameOver && (
          <div class="game-overlay">
            <div class="pause-content">
              <h2 class="pause-title">Game Paused</h2>
              <p>Press SPACE to continue</p>
            </div>
          </div>
        )}
      </div>

      <div class="controls-info">
        <h3 class="controls-title">🎮 Controls</h3>
        <div class="controls-list">
          <div class="control-item">
            <span class="control-key">↑ ↓ ← →</span>
            <span class="control-desc">Move snake</span>
          </div>
          <div class="control-item">
            <span class="control-key">SPACE</span>
            <span class="control-desc">Pause/Resume</span>
          </div>
        </div>
      </div>
    </div>
  );
};