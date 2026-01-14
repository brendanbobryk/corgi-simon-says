import { useEffect, useState } from "react";
import "./App.css";

const COLORS = ["red", "green", "blue", "yellow"];

export default function App() {
  const [sequence, setSequence] = useState([]);
  const [playerInput, setPlayerInput] = useState([]);
  const [activeColor, setActiveColor] = useState(null);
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
    const next = [...prev, COLORS[Math.floor(Math.random() * COLORS.length)]];
    setSequence(next);
    setRound(next.length);
    playSequence(next);
  };

  const playSequence = async (seq) => {
    setIsPlaying(true);
    for (let color of seq) {
      setActiveColor(color);
      await wait(500);
      setActiveColor(null);
      await wait(200);
    }
    setIsPlaying(false);
    setPlayerInput([]);
  };

  const handleClick = (color) => {
    if (isPlaying || gameOver) return;

    const nextInput = [...playerInput, color];
    setPlayerInput(nextInput);

    if (color !== sequence[nextInput.length - 1]) {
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
        {COLORS.map((color) => (
          <button
            key={color}
            className={`tile ${color} ${
              activeColor === color ? "active" : ""
            }`}
            onClick={() => handleClick(color)}
          />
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
