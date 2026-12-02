import { useState, useEffect } from 'react';
import { getRandomWord } from './data/words';
import useWordle from './hooks/useWordle';
import Board from './components/Board';
import Keyboard from './components/Keyboard';

function Game({ answer, onPlayAgain }) {
  const { turn, currentGuess, guesses, isCorrect, usedKeys, handleKeyup } =
    useWordle(answer);

  const isGameOver = isCorrect || turn >= 6;

  // Listen to the physical keyboard (side effect)
  useEffect(() => {
    if (isGameOver) return;
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      handleKeyup(e.key);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKeyup, isGameOver]);

  return (
    <>
      <Board guesses={guesses} currentGuess={currentGuess} turn={turn} />

      {isGameOver && (
        <div className="message">
          <p>
            {isCorrect
              ? `You got it in ${turn} ${turn === 1 ? 'try' : 'tries'}!`
              : `Out of tries. The word was "${answer.toUpperCase()}".`}
          </p>
          <button className="play-again" onClick={onPlayAgain}>
            Play Again
          </button>
        </div>
      )}

      <Keyboard usedKeys={usedKeys} onKeyPress={handleKeyup} />
    </>
  );
}

export default function App() {
  const [answer, setAnswer] = useState(() => getRandomWord());
  const [gameId, setGameId] = useState(0);

  // Changing `key` remounts Game, which resets all of its state
  const playAgain = () => {
    setAnswer(getRandomWord());
    setGameId((id) => id + 1);
  };

  return (
    <div className="app">
      <h1>Wordle</h1>
      <Game key={gameId} answer={answer} onPlayAgain={playAgain} />
    </div>
  );
}
