import { useState, useCallback } from 'react';
import { checkGuess } from '../utils/checkGuess';

const MAX_TURNS = 6;
const WORD_LENGTH = 5;
const RANK = { absent: 0, present: 1, correct: 2 };

export default function useWordle(answer) {
  const [turn, setTurn] = useState(0);
  const [currentGuess, setCurrentGuess] = useState('');
  const [guesses, setGuesses] = useState(Array(MAX_TURNS).fill(null));
  const [isCorrect, setIsCorrect] = useState(false);
  const [usedKeys, setUsedKeys] = useState({});

  const submitGuess = useCallback(() => {
    if (isCorrect || turn >= MAX_TURNS) return;
    if (currentGuess.length !== WORD_LENGTH) return;

    const formattedGuess = checkGuess(currentGuess, answer);

    setGuesses((prev) => {
      const newGuesses = [...prev]; // copy, never mutate
      newGuesses[turn] = formattedGuess;
      return newGuesses;
    });

    // Keyboard colours only ever upgrade (green never falls back to grey)
    setUsedKeys((prev) => {
      const next = { ...prev };
      for (const { letter, status } of formattedGuess) {
        const old = next[letter];
        if (old === undefined || RANK[status] > RANK[old]) next[letter] = status;
      }
      return next;
    });

    if (currentGuess === answer) setIsCorrect(true);
    setTurn((t) => t + 1);
    setCurrentGuess('');
  }, [answer, currentGuess, isCorrect, turn]);

  const handleKeyup = useCallback(
    (key) => {
      if (key === 'Enter') return submitGuess();
      if (key === 'Backspace') return setCurrentGuess((g) => g.slice(0, -1));
      if (/^[a-zA-Z]$/.test(key)) {
        setCurrentGuess((g) => (g.length < WORD_LENGTH ? g + key.toLowerCase() : g));
      }
    },
    [submitGuess]
  );

  return { turn, currentGuess, guesses, isCorrect, usedKeys, handleKeyup };
}
