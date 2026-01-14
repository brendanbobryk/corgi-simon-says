import { useEffect, useState } from "react";
import "./App.css";

// Corgi-themed tiles
const TILES = ["🐶", "🦴", "🧸", "🐾"];

export default function App() {
  const [sequence, setSequence] = useState([]);
  const [playerInput, setPlayerInput] = useState([]);
  const [activeTile, setActiveTile] = useState(null);
  const [round, setRound] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const startGame = () => {
    setSequence([]);
    setPlayerInput([]);
    setRound(0);
    setGameOver(false);
    addStep([]);
  };

  const addStep = (prev) => {
    const next = [...prev, TILES[Math.floor(Math.random() * TILES.length)]];
    setSequence(next);
    setRound(next.length);
    playSequence(next);
  };

  const playSequence = async (seq) => {
    setIsPlaying(true);
    for (let tile of seq) {
      setActiveTile(tile);
      await wait(500);
      setActiveTile(null);
      await wait(200);
    }
    setIsPlaying(false);
    setPlayerInput([]);
  };

  const handleClick = (tile) => {
    if (isPlaying || gameOver) return;

    const nextInput = [...playerInput, tile];
    setPlayerInput(nextInput);

    if (tile !== sequence[nextInput.length - 1]) {
      setGameOver(true);
      return;
    }

    if (nextInput.length === sequence.length) {
      setTimeout(() => addStep(sequence), 600);
    }
  };

  return (
    <div className="container">
      <h1>🐶 Corgi Simon Says</h1>
      <p>Round: {round}</p>

      <div className="board">
        {TILES.map((tile) => (
          <button
            key={tile}
            className={`tile ${activeTile === tile ? "active" : ""}`}
            onClick={() => handleClick(tile)}
          >
            {tile}
          </button>
        ))}
      </div>

      {gameOver && <p className="game-over">Game Over! Try again 🐾</p>}

      <button className="start" onClick={startGame}>
        {round === 0 ? "Start Game" : "Restart"}
      </button>
    </div>
  );
}

const wait = (ms) => new Promise((res) => setTimeout(res, ms));