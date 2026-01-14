import { useState } from "react";
import "./App.css";

const TILES = [
  { id: 0, emoji: "🐶" },
  { id: 1, emoji: "🦴" },
  { id: 2, emoji: "🧸" },
  { id: 3, emoji: "🐾" },
];

export default function App() {
  const [sequence, setSequence] = useState([]);
  const [playerSequence, setPlayerSequence] = useState([]);
  const [activeTile, setActiveTile] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const randomTile = () => Math.floor(Math.random() * TILES.length);

  const startGame = () => {
    const firstTile = randomTile();
    const newSequence = [firstTile];

    setSequence(newSequence);
    setPlayerSequence([]);
    setGameOver(false);

    playSequence(newSequence);
  };

  const playSequence = async (seq) => {
    setIsPlaying(true);
    setPlayerSequence([]);

    for (let i = 0; i < seq.length; i++) {
      setActiveTile(seq[i]);
      await delay(600);
      setActiveTile(null);
      await delay(250);
    }

    setIsPlaying(false);
  };

  const handleTileClick = (tileId) => {
    if (isPlaying || gameOver) return;

    const newPlayerSequence = [...playerSequence, tileId];
    setPlayerSequence(newPlayerSequence);

    if (tileId !== sequence[newPlayerSequence.length - 1]) {
      setGameOver(true);
      return;
    }

    if (newPlayerSequence.length === sequence.length) {
      const nextSequence = [...sequence, randomTile()];
      setSequence(nextSequence);
      setTimeout(() => playSequence(nextSequence), 600);
    }
  };

  const delay = (ms) => new Promise((res) => setTimeout(res, ms));

  return (
    <div className="container">
      <h1>🐶 Corgi Simon Says</h1>

      <div className="round">
        {gameOver
          ? `Final Round: ${sequence.length}`
          : `Round: ${sequence.length}`}
      </div>

      {gameOver && <div className="game-over">Game Over!</div>}

      <div className="board">
        {TILES.map((tile) => (
          <div
            key={tile.id}
            className={`tile ${
              isPlaying && activeTile === tile.id ? "active" : ""
            }`}
            onClick={(e) => {
              e.currentTarget.blur();
              handleTileClick(tile.id);
            }}
          >
            {tile.emoji}
          </div>
        ))}
      </div>

      <button className="start" onClick={startGame}>
        {sequence.length === 0 || gameOver ? "Start Game" : "Restart"}
      </button>
    </div>
  );
}
